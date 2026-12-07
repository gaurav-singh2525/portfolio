"use client";

import { ArrowUpRight, Github } from "lucide-react";
import { Card, SectionHeading } from "@/components/ui";
import { FadeIn } from "@/components/ui/animations";
import { projects } from "@/lib/data";

function ProjectCard({ project, index }) {
  return (
    <Card className="group overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em]">
            <span className="text-text-tertiary">{String(index + 1).padStart(2, "0")}</span>
            <span className="text-accent">{project.category}</span>
            {project.inProgress && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-pending/30 bg-pending/10 px-2 py-0.5 text-[10px] text-pending">
                <span className="h-1.5 w-1.5 rounded-full bg-pending" aria-hidden="true" />
                In progress
              </span>
            )}
          </div>

          <h3 className="mt-4 text-2xl font-semibold tracking-tight text-text-primary">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-accent"
            >
              {project.title}
              <ArrowUpRight className="h-5 w-5 text-text-tertiary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </h3>
          <p className="mt-1.5 text-text-secondary">{project.tagline}</p>

          <ul className="mt-6 space-y-3">
            {project.bullets.map((b) => (
              <li key={b} className="flex gap-3 text-[15px] leading-relaxed text-text-secondary">
                <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                {b}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col justify-between gap-8 border-t border-border bg-surface-alt/50 p-6 sm:p-8 lg:border-l lg:border-t-0">
          <dl className="grid grid-cols-3 gap-4 lg:grid-cols-1 lg:gap-5">
            {project.metrics.map((m) => (
              <div key={m.label} className="flex flex-col-reverse">
                <dt className="mt-1 text-xs leading-snug text-text-tertiary">{m.label}</dt>
                <dd className="text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl">
                  {m.value}
                </dd>
              </div>
            ))}
          </dl>

          <div>
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((t) => (
                <span key={t} className="chip">
                  {t}
                </span>
              ))}
            </div>
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm text-text-secondary hover:text-accent"
              aria-label={`${project.title} source code on GitHub`}
            >
              <Github className="h-4 w-4" />
              Source code
            </a>
          </div>
        </div>
      </div>
    </Card>
  );
}

export function Projects() {
  return (
    <section id="projects" className="section-padding border-t border-border">
      <div className="section-container">
        <FadeIn>
          <SectionHeading
            index="03"
            label="Projects"
            title="Systems I've designed, built and benchmarked."
            description="Each project started from a question about how real infrastructure works — and ended with numbers to back the answer."
          />
        </FadeIn>

        <div className="space-y-6">
          {projects.map((project, i) => (
            <FadeIn key={project.id}>
              <ProjectCard project={project} index={i} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
