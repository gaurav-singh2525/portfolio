"use client";

import { ArrowUpRight, GitMerge, GitPullRequest } from "lucide-react";
import { Card, SectionHeading, StatusPill } from "@/components/ui";
import { FadeIn } from "@/components/ui/animations";
import { experience } from "@/lib/data";

function ContributionList({ contributions }) {
  return (
    <ul className="divide-y divide-border overflow-hidden rounded-lg border border-border">
      {contributions.map((pr) => {
        const Icon = pr.status === "merged" ? GitMerge : GitPullRequest;
        return (
          <li key={pr.number}>
            <a
              href={pr.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 bg-background/40 px-4 py-3 transition-colors hover:bg-surface-hover"
            >
              <Icon
                className={
                  pr.status === "merged"
                    ? "h-4 w-4 shrink-0 text-merged"
                    : "h-4 w-4 shrink-0 text-pending"
                }
                aria-hidden="true"
              />
              <span className="shrink-0 font-mono text-xs text-text-tertiary">#{pr.number}</span>
              <span className="min-w-0 flex-1 truncate text-sm text-text-secondary group-hover:text-text-primary">
                {pr.title}
              </span>
              <span className="hidden sm:inline-flex">
                <StatusPill status={pr.status} />
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-text-tertiary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-text-primary" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export function Experience() {
  return (
    <section id="experience" className="section-padding border-t border-border">
      <div className="section-container">
        <FadeIn>
          <SectionHeading
            index="02"
            label="Experience"
            title="Open source, reviewed by maintainers."
            description="Concurrency, shutdown and resource-leak fixes in widely used open-source infrastructure — each one shipped with regression tests and through upstream maintainer review."
          />
        </FadeIn>

        <ol className="relative space-y-8 border-l border-border pl-6 sm:pl-10">
          {experience.map((job) => {
            const mergedCount = job.contributions.filter((c) => c.status === "merged").length;
            return (
              <li key={job.org} className="relative">
                <span
                  className="absolute -left-[31px] top-7 h-3 w-3 rounded-full border-2 border-accent bg-background sm:-left-[47px]"
                  aria-hidden="true"
                />
                <FadeIn>
                  <Card hover={false} className="p-6 sm:p-8">
                    <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
                      <div>
                        <h3 className="text-lg font-semibold text-text-primary sm:text-xl">
                          {job.role}
                        </h3>
                        <a
                          href={job.orgUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 inline-flex items-center gap-2 text-text-secondary hover:text-accent"
                        >
                          {job.org}
                          <span className="rounded border border-border-strong px-1.5 py-px font-mono text-[10px] text-text-tertiary">
                            {job.orgTag}
                          </span>
                        </a>
                      </div>
                      <p className="font-mono text-xs text-text-tertiary sm:pt-1.5">{job.period}</p>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {job.stack.map((s) => (
                        <span key={s} className="chip">
                          {s}
                        </span>
                      ))}
                    </div>

                    <ul className="mt-6 space-y-3">
                      {job.bullets.map((b) => (
                        <li key={b} className="flex gap-3 text-[15px] leading-relaxed text-text-secondary">
                          <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                          {b}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7">
                      <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-text-tertiary">
                        Pull requests · {mergedCount} merged · {job.contributions.length - mergedCount} in review
                      </p>
                      <ContributionList contributions={job.contributions} />
                    </div>
                  </Card>
                </FadeIn>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
