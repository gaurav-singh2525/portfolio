// Live open-source contribution data from GitHub.
//
// GitHub cannot push PR events for repos we don't administer (upstream
// projects), so instead we pull: the page is statically generated and
// re-generated in the background at most once per REVALIDATE_SECONDS (ISR).
// Server-only: this reads GITHUB_TOKEN and must never be imported by a
// client component.

import { PHASE_PRODUCTION_BUILD } from "next/constants";
import { experience as curated, socialLinks } from "@/lib/data";

// Keep in sync with `revalidate` exported from app/page.js.
export const REVALIDATE_SECONDS = 3600;

const SEARCH_URL = "https://api.github.com/search/issues";
const REPO_API_PREFIX = "https://api.github.com/repos/";

async function fetchAuthoredPullRequests(username) {
  // Public PRs authored by `username` in repos owned by someone else.
  const query = `type:pr author:${username} -user:${username} is:public`;
  const url = `${SEARCH_URL}?q=${encodeURIComponent(query)}&per_page=100`;

  const headers = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "portfolio-site",
  };
  // Optional. Unauthenticated search is limited to 10 req/min per IP, and
  // serverless hosts share egress IPs. A token with no scopes is enough.
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  // Next only caches 200 responses, so a rate-limited reply is never cached.
  const res = await fetch(url, { headers, next: { revalidate: REVALIDATE_SECONDS } });
  if (!res.ok) {
    throw new Error(`GitHub search failed: ${res.status} ${res.statusText}`);
  }

  const body = await res.json();
  if (!Array.isArray(body.items)) {
    throw new Error("GitHub search returned an unexpected payload");
  }

  return body.items.flatMap((item) => {
    const mergedAt = item.pull_request?.merged_at ?? null;
    // Closed without merging: not worth showing.
    if (!mergedAt && item.state !== "open") return [];

    return [
      {
        number: item.number,
        title: item.title.trim(),
        url: item.html_url,
        repo: item.repository_url.slice(REPO_API_PREFIX.length),
        status: mergedAt ? "merged" : "open",
        createdAt: item.created_at,
        mergedAt,
      },
    ];
  });
}

// Merged first, then in review; newest first within each group.
function comparePullRequests(a, b) {
  if (a.status !== b.status) return a.status === "merged" ? -1 : 1;
  const key = a.status === "merged" ? "mergedAt" : "createdAt";
  return b[key].localeCompare(a[key]);
}

function formatPeriod(prs) {
  const earliest = prs.reduce((min, pr) => (pr.createdAt < min ? pr.createdAt : min), prs[0].createdAt);
  const since = new Date(earliest).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
  return `${since} – Present`;
}

function basicCard(repo) {
  const [owner, name] = repo.split("/");
  return {
    repo,
    role: "Open Source Contributor",
    org: name,
    orgTag: owner,
    orgUrl: `https://github.com/${repo}`,
    stack: [],
  };
}

function latestActivity(prs) {
  return prs.reduce((max, pr) => {
    const t = pr.mergedAt ?? pr.createdAt;
    return t > max ? t : max;
  }, "");
}

function buildExperience(prs) {
  const byRepo = new Map();
  for (const pr of prs) {
    if (!byRepo.has(pr.repo)) byRepo.set(pr.repo, []);
    byRepo.get(pr.repo).push(pr);
  }

  const curatedRepos = new Set(curated.map((job) => job.repo));
  const uncuratedRepos = [...byRepo.keys()]
    .filter((repo) => !curatedRepos.has(repo))
    .sort((a, b) => latestActivity(byRepo.get(b)).localeCompare(latestActivity(byRepo.get(a))));

  const cards = [...curated, ...uncuratedRepos.map(basicCard)];

  return cards.flatMap((job) => {
    const live = byRepo.get(job.repo);
    if (!live) return [];

    const titleOverrides = new Map((job.contributions ?? []).map((c) => [c.number, c.title]));
    const contributions = live
      .map((pr) => ({ ...pr, title: titleOverrides.get(pr.number) ?? pr.title }))
      .sort(comparePullRequests);

    return [{ ...job, period: formatPeriod(live), contributions }];
  });
}

function shouldFallBack() {
  // At build time and in dev, a GitHub outage must not break the page, so we
  // render the curated snapshot. In production at runtime we rethrow instead:
  // Next then keeps serving the last successfully generated page, which is
  // fresher than the snapshot.
  return (
    process.env.NEXT_PHASE === PHASE_PRODUCTION_BUILD || process.env.NODE_ENV === "development"
  );
}

export async function getExperience() {
  try {
    const prs = await fetchAuthoredPullRequests(socialLinks.github.handle);
    return buildExperience(prs);
  } catch (err) {
    if (!shouldFallBack()) throw err;
    console.warn(`[github] ${err.message}; rendering the curated snapshot instead.`);
    return curated;
  }
}
