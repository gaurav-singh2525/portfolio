// Single source of truth for all portfolio content.
// Facts here are taken from the resume. Open-source PR data is fetched live
// from GitHub; see `experience` below.

export const siteConfig = {
  name: "Gaurav Singh",
  title: "Gaurav Singh | Backend & Systems Engineer",
  role: "Backend & Systems Engineer",
  description:
    "Gaurav Singh — B.Tech Electrical Engineering student at IIT Jodhpur building backend and distributed systems in Go, C++ and Node.js. OpenTelemetry Collector contributor.",
  url: "https://portfolio-lovat-tau-65.vercel.app",
  email: "gauravkumarsingh70398@gmail.com",
  location: "Jodhpur, Rajasthan, India",
  // Update the date whenever public/resume.pdf changes, so browsers holding an
  // old cached copy fetch the new file.
  resumeUrl: "/resume.pdf?v=2026-12-14",
  education: {
    institution: "Indian Institute of Technology Jodhpur",
    short: "IIT Jodhpur",
    degree: "B.Tech, Electrical Engineering",
    period: "2024 – 2028",
    cgpa: "7.66 / 10",
  },
};

export const socialLinks = {
  github: {
    label: "GitHub",
    url: "https://github.com/gaurav-singh2525",
    handle: "gaurav-singh2525",
  },
  linkedin: {
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/gaurav-kumar-singh-565abb27b/",
    handle: "gaurav-kumar-singh",
  },
  leetcode: {
    label: "LeetCode",
    url: "https://leetcode.com/u/Karamatsu_Shinjuu/",
    handle: "Karamatsu_Shinjuu",
  },
  instagram: {
    label: "Instagram",
    url: "https://www.instagram.com/gaurav_singh.2811/",
    handle: "gaurav_singh.2811",
  },
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

// The "Merged PRs" metric is computed live from GitHub and prepended in Hero.
export const heroMetrics = [
  { value: "95K", unit: "ops/s", label: "Mini Redis throughput" },
  { value: "1900+", label: "LeetCode rating · Knight" },
  { value: "800+", label: "DSA problems solved" },
];

export const focusAreas = [
  {
    icon: "server",
    title: "Backend Engineering",
    description:
      "APIs, reverse proxies, auth, rate limiting and data layers in Go and Node.js.",
  },
  {
    icon: "network",
    title: "Distributed Systems",
    description:
      "Job queues, at-least-once delivery, crash recovery and Redis/PostgreSQL persistence.",
  },
  {
    icon: "cpu",
    title: "Systems & Concurrency",
    description:
      "TCP servers, thread pools, WAL durability and race-free shutdown paths in C++ and Go.",
  },
  {
    icon: "sparkles",
    title: "LLM Infrastructure",
    description:
      "Semantic caching, token-aware rate limiting, structured outputs and tool-calling agents.",
  },
];

// Open-source contributions.
//
// PR lists and statuses are fetched live from GitHub (see lib/github.js) and
// refreshed hourly, so nothing here needs editing when a PR is opened or
// merged. PRs to repos not listed here still appear, as a basic card.
//
// Per repo you can optionally curate how the card looks (org, orgTag, stack).
// `contributions` serves two purposes:
//   1. `title` overrides GitHub's PR title for that PR number (optional).
//   2. The whole list is the fallback snapshot rendered only if GitHub is
//      unreachable during a build. status: "merged" | "open"
export const experience = [
  {
    repo: "open-telemetry/opentelemetry-collector-contrib",
    role: "Open Source Contributor",
    org: "OpenTelemetry Collector Contrib",
    orgTag: "CNCF",
    orgUrl: "https://github.com/open-telemetry/opentelemetry-collector-contrib",
    stack: ["Go", "Concurrency", "Unit Testing", "CI/CD"],
    contributions: [
      {
        number: 51755,
        title: "[extension/dockerobserver] Fix network endpoint flapping on multi-network containers",
        status: "merged",
        url: "https://github.com/open-telemetry/opentelemetry-collector-contrib/pull/51755",
      },
      {
        number: 51975,
        title: "internal/docker: close underlying Docker SDK client on Close()",
        status: "merged",
        url: "https://github.com/open-telemetry/opentelemetry-collector-contrib/pull/51975",
      },
      {
        number: 52484,
        title: "[extension/observer/k8sobserver] Fix goroutine and ticker leak on shutdown",
        status: "merged",
        url: "https://github.com/open-telemetry/opentelemetry-collector-contrib/pull/52484",
      },
      {
        number: 52135,
        title: "[extension/observer] Fix panic on repeated StopListAndWatch / Shutdown calls",
        status: "open",
        url: "https://github.com/open-telemetry/opentelemetry-collector-contrib/pull/52135",
      },
      {
        number: 52572,
        title: "Fix endpoint collisions in multi-container pods",
        status: "open",
        url: "https://github.com/open-telemetry/opentelemetry-collector-contrib/pull/52572",
      },
      {
        number: 53933,
        title: "[pkg/stanza/fileconsumer] Run end-of-poll steps when max_batches stops a poll early",
        status: "open",
        url: "https://github.com/open-telemetry/opentelemetry-collector-contrib/pull/53933",
      },
    ],
  },
  {
    repo: "openvinotoolkit/model_server",
    role: "Open Source Contributor",
    org: "OpenVINO Model Server",
    orgTag: "Intel",
    orgUrl: "https://github.com/openvinotoolkit/model_server",
    stack: ["C++", "HTTP", "Memory Safety"],
    contributions: [
      {
        number: 4715,
        title: "Fix process crash on empty or non-string packet in HTTP onPacketReadySerializeImpl",
        status: "merged",
        url: "https://github.com/openvinotoolkit/model_server/pull/4715",
      },
      {
        number: 4734,
        title: "Fix missing virtual destructor in MultiPartParser; remove redundant shared_ptr",
        status: "merged",
        url: "https://github.com/openvinotoolkit/model_server/pull/4734",
      },
      {
        number: 4881,
        title: "Accept null max_tokens in OpenAI completions and chat completions",
        status: "merged",
        url: "https://github.com/openvinotoolkit/model_server/pull/4881",
      },
    ],
  },
];

export const projects = [
  {
    id: "mini-redis",
    title: "Mini Redis",
    tagline: "Redis-inspired in-memory database",
    category: "Systems",
    stack: ["C++17", "TCP Sockets", "Multithreading", "File I/O"],
    github: "https://github.com/gaurav-singh2525/redis-inspired-db",
    metrics: [
      { value: "95K", label: "ops/sec under concurrent load" },
      { value: "170 ms", label: "to recover 100K keys" },
      { value: "35K", label: "GET ops/sec single-client" },
    ],
    bullets: [
      "Key-value store with an 8-thread producer-consumer worker pool and a custom RESP parser serving concurrent TCP clients.",
      "Durability through snapshots and a Write-Ahead Log, restored via log replay and checkpoint restoration.",
      "O(1) LRU eviction plus active + lazy TTL expiration, sustaining 50K+ insertions under a fixed key-capacity limit; config-driven benchmarks for throughput, latency and recovery.",
    ],
  },
  {
    id: "async-tasker",
    title: "AsyncTasker",
    tagline: "Fault-tolerant distributed job queue",
    category: "Distributed Systems",
    stack: ["Node.js", "Express.js", "Redis", "PostgreSQL"],
    github: "https://github.com/gaurav-singh2525/AsyncTasker",
    metrics: [
      { value: "1,093", label: "jobs/sec (10 workers)" },
      { value: "<10 ms", label: "P99 submission latency" },
      { value: "2,176+", label: "jobs/sec crash recovery" },
    ],
    bullets: [
      "Redis priority queues with PostgreSQL persistence for at-least-once execution.",
      "Automated crash recovery rebuilds queue state from storage and reclaims abandoned in-flight jobs, restoring 10K jobs at 2,176+ jobs/sec.",
      "Concurrent worker pool with timeouts and job lifecycle management, priority-aware delayed scheduling and exponential-backoff retries on Redis Sorted Sets.",
    ],
  },
  {
    id: "llm-gateway",
    title: "Cloud-Native LLM API Gateway",
    tagline: "Semantic caching and token-aware rate limiting for LLM traffic",
    category: "Cloud · LLM Infra",
    stack: ["Go", "Redis Stack", "OpenAI API", "Docker", "Kubernetes", "GitHub Actions"],
    github: "https://github.com/gaurav-singh2525/Cloud-Native-API-gateway",
    metrics: [
      { value: "15 MB", label: "production Docker image" },
      { value: "KNN", label: "cosine semantic cache" },
      { value: "Zero", label: "downtime deploys via CI/CD" },
    ],
    bullets: [
      "Go gateway with dynamic reverse proxying, request context cancellation and Bearer-token authentication, shipped with Kubernetes probes.",
      "Semantic cache (OpenAI embeddings + Redis Stack KNN search) that skips upstream LLM calls for semantically equivalent prompts, cutting cost and latency on hits.",
      "Per-IP, per-minute token budgets with distributed, token-aware rate limiting on atomic Redis pipelines (INCRBY + EXPIRE).",
    ],
  },
  {
    id: "collab-platform",
    title: "Real-Time Collaborative Code Platform",
    tagline: "Multi-user IDE with sandboxed execution",
    category: "Full Stack",
    stack: ["Go (Gin)", "React", "PostgreSQL", "Docker", "WebSockets"],
    github: "https://github.com/gaurav-singh2525/collab_platform",
    metrics: [
      { value: "3", label: "sandboxed languages" },
      { value: "5", label: "resource limits per run" },
      { value: "JWT", label: "authenticated REST APIs" },
    ],
    bullets: [
      "Live code sync with debounced updates, presence tracking and shared execution output over WebSockets, on a Monaco Editor + React frontend.",
      "Room-based session model with PostgreSQL persistence and JWT-authenticated REST APIs.",
      "Sandboxed Python, JavaScript and C++ execution in Docker with CPU, memory, PID, network and time limits.",
    ],
  },
  {
    id: "earlybird",
    title: "Earlybird",
    tagline: "AI-powered job radar for early-career engineers",
    category: "AI Agents",
    inProgress: true,
    stack: ["Go", "Python", "LangGraph", "LLMs", "Cloudflare Workers / D1 / R2", "GitHub Actions"],
    github: "https://github.com/gaurav-singh2525/earlybird",
    metrics: [
      { value: "15 min", label: "ATS polling interval" },
      { value: "3", label: "ATS sources (Greenhouse, Lever, Ashby)" },
      { value: "₹0", label: "infra budget on free tiers" },
    ],
    bullets: [
      "Polls public ATS job-board APIs with conditional requests, adaptive per-board scheduling, change detection and dedupe of reposted roles.",
      "Hybrid rules + LLM extraction of batch, stipend, location and remote policy: regex first, then schema-validated LLM output that rejects any field whose evidence quote isn't verbatim in the JD.",
      "Tool-calling LangGraph agent that discovers and validates boards and opens GitHub PRs for human review; idempotent Telegram alerts matched to user filters.",
    ],
  },
];

export const skills = [
  { category: "Languages", items: ["C++", "Go", "Python", "JavaScript", "C", "SQL"] },
  {
    category: "Backend & APIs",
    items: ["Go (Gin, net/http)", "Node.js", "Express.js", "REST APIs", "WebSockets"],
  },
  {
    category: "Systems",
    items: ["Concurrency", "Multithreading", "TCP/IP", "Operating Systems", "Linux"],
  },
  {
    category: "Data & Infra",
    items: [
      "PostgreSQL",
      "Redis",
      "Docker",
      "Kubernetes",
      "GitHub Actions",
      "Cloudflare",
      "OpenTelemetry",
    ],
  },
  {
    category: "LLMs & Agents",
    items: [
      "Tool Calling",
      "Structured Outputs",
      "LangGraph",
      "Embeddings",
      "Semantic Search",
      "Prompt Engineering",
    ],
  },
  {
    category: "Core CS & Tools",
    items: ["Data Structures & Algorithms", "OOP", "DBMS", "React", "Git", "Unit Testing"],
  },
];

export const achievements = [
  {
    value: "1900+",
    title: "LeetCode Knight",
    description: "Contest rating of 1900+ through regular rated contests.",
    href: "https://leetcode.com/u/Karamatsu_Shinjuu/",
  },
  {
    value: "800+",
    title: "DSA Problems Solved",
    description: "Across LeetCode, GeeksforGeeks and Codeforces.",
  },
];

export const leadership = [
  {
    title: "Core Member, Programming Club",
    org: "IIT Jodhpur",
    description: "Co-organized competitive programming contests and workshops.",
  },
  {
    title: "Student Guide",
    org: "Student Well-being Committee, IIT Jodhpur",
    description: "Mentored 14 freshers academically and non-academically.",
  },
];
