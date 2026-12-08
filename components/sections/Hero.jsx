"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui";
import { experience as curatedExperience, heroMetrics, siteConfig, socialLinks } from "@/lib/data";

const EASE = [0.25, 0.4, 0.25, 1];

function Reveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

const TERMINAL_MAX_PRS = 5;

function mergedPullRequests(experience) {
  return experience
    .flatMap((job) => job.contributions)
    .filter((pr) => pr.status === "merged")
    // Newest first when merge dates are known (live data); snapshot order otherwise.
    .sort((a, b) => (b.mergedAt ?? "").localeCompare(a.mergedAt ?? ""));
}

function Terminal({ merged }) {
  return (
    <div className="card overflow-hidden shadow-card-lg">
      <div className="flex items-center gap-2 border-b border-border bg-surface-alt px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]/80" />
        <span className="ml-3 font-mono text-[11px] text-text-tertiary">gaurav@iitj: ~</span>
      </div>
      <div className="space-y-4 p-5 font-mono text-[12.5px] leading-relaxed sm:text-[13px]">
        <div>
          <p>
            <span className="text-accent">$</span> <span className="text-text-primary">whoami</span>
          </p>
          <p className="text-text-secondary">
            {siteConfig.name.toLowerCase()} · {siteConfig.education.degree.toLowerCase()} @ iit
            jodhpur
          </p>
        </div>
        <div>
          <p>
            <span className="text-accent">$</span>{" "}
            <span className="text-text-primary">cat focus.txt</span>
          </p>
          <p className="text-text-secondary">
            backend · distributed systems · concurrency · llm infra
          </p>
        </div>
        <div>
          <p>
            <span className="text-accent">$</span>{" "}
            <span className="text-text-primary">gh pr list --author @me --state merged</span>
          </p>
          <ul className="mt-1 space-y-1">
            {merged.slice(0, TERMINAL_MAX_PRS).map((pr) => (
              <li key={pr.url} className="flex gap-2">
                <span className="shrink-0 text-merged">#{pr.number}</span>
                <span className="truncate text-text-secondary">{pr.title}</span>
              </li>
            ))}
          </ul>
        </div>
        <p>
          <span className="text-accent">$</span>{" "}
          <span className="inline-block h-4 w-2 translate-y-0.5 animate-blink bg-accent" />
        </p>
      </div>
    </div>
  );
}

export function Hero({ experience }) {
  const merged = mergedPullRequests(experience);
  const metrics = [{ value: String(merged.length), label: "Merged upstream PRs" }, ...heroMetrics];

  return (
    <section id="home" className="relative overflow-hidden pt-16">
      <div className="pointer-events-none absolute inset-0 bg-grid mask-fade-b" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[880px] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative px-5 pb-20 pt-16 sm:px-6 sm:pt-24 lg:px-8 lg:pb-24">
        <div className="section-container">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-14">
            <div>
              <Reveal>
                <a
                  href={curatedExperience[0].orgUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full border border-border-strong bg-surface/70 px-3.5 py-1.5 text-xs text-text-secondary backdrop-blur transition-colors hover:border-accent/50 hover:text-text-primary"
                >
                  <span className="h-2 w-2 rounded-full bg-accent animate-pulse-dot" />
                  Contributing to OpenTelemetry Collector (CNCF)
                  <ArrowRight className="h-3 w-3" />
                </a>
              </Reveal>

              <Reveal delay={0.08}>
                <h1 className="mt-7 text-5xl font-semibold tracking-[-0.035em] text-text-primary sm:text-6xl lg:text-7xl">
                  {siteConfig.name}
                </h1>
              </Reveal>

              <Reveal delay={0.14}>
                <p className="mt-4 text-xl font-medium tracking-tight text-text-secondary sm:text-2xl">
                  {siteConfig.role}
                </p>
              </Reveal>

              <Reveal delay={0.2}>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-text-secondary sm:text-[17px]">
                  I build infrastructure that has to stay correct under load — a Redis-style database
                  in C++, a crash-recoverable job queue, and an LLM gateway in Go — and I fix
                  concurrency and resource-leak bugs in the{" "}
                  <span className="text-text-primary">OpenTelemetry Collector</span>.
                </p>
              </Reveal>

              <Reveal delay={0.26}>
                <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-text-tertiary">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4" />
                    {siteConfig.education.short} · Class of 2028
                  </span>
                  <a
                    href={socialLinks.github.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-text-primary"
                  >
                    <Github className="h-4 w-4" />
                    GitHub
                  </a>
                  <a
                    href={socialLinks.linkedin.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-text-primary"
                  >
                    <Linkedin className="h-4 w-4" />
                    LinkedIn
                  </a>
                </div>
              </Reveal>

              <Reveal delay={0.32}>
                <div className="mt-9 flex flex-wrap gap-3">
                  <Button href="#projects" size="lg">
                    View my work
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                  <Button href={siteConfig.resumeUrl} variant="secondary" size="lg" external>
                    <Download className="h-4 w-4" />
                    Resume
                  </Button>
                  <Button href={`mailto:${siteConfig.email}`} variant="ghost" size="lg">
                    <Mail className="h-4 w-4" />
                    Email me
                  </Button>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.25}>
              <Terminal merged={merged} />
            </Reveal>
          </div>

          <Reveal delay={0.4}>
            <dl className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-card border border-border bg-border sm:mt-20 lg:grid-cols-4">
              {metrics.map((m) => (
                <div key={m.label} className="flex flex-col-reverse justify-end bg-surface p-5 sm:p-6">
                  <dt className="mt-1.5 text-xs leading-snug text-text-tertiary sm:text-sm">
                    {m.label}
                  </dt>
                  <dd className="text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl">
                    {m.value}
                    {m.unit && (
                      <span className="ml-1 font-mono text-sm font-normal text-accent">{m.unit}</span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
