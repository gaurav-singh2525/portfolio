"use client";

import { Cpu, GraduationCap, Network, Server, Sparkles } from "lucide-react";
import { Card, SectionHeading } from "@/components/ui";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/animations";
import { focusAreas, siteConfig } from "@/lib/data";

const icons = { server: Server, network: Network, cpu: Cpu, sparkles: Sparkles };

export function About() {
  const { education } = siteConfig;

  return (
    <section id="about" className="section-padding border-t border-border">
      <div className="section-container">
        <FadeIn>
          <SectionHeading
            index="01"
            label="About"
            title="Engineer who cares about what happens under load."
          />
        </FadeIn>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-14">
          <FadeIn className="space-y-5 text-base leading-relaxed text-text-secondary sm:text-[17px]">
            <p>
              I&apos;m a 3rd-year Electrical Engineering student at{" "}
              <span className="text-text-primary">IIT Jodhpur</span> who ended up spending most of
              my time on software — specifically the parts that sit below the product: servers,
              queues, caches and the concurrency that holds them together.
            </p>
            <p>
              I learn by building things from first principles and measuring them. That has meant
              writing a RESP-speaking database with a WAL in C++, a job queue that survives worker
              crashes, and an LLM gateway with semantic caching. Since October 2026 I&apos;ve been
              contributing to the{" "}
              <span className="text-text-primary">OpenTelemetry Collector</span>, fixing goroutine
              leaks, shutdown races and connection leaks with race-detector tests to prove them.
            </p>
            <p>
              Away from the keyboard: music, story-driven movies, badminton and exploring new
              places.
            </p>

            <Card hover={false} className="mt-8 flex items-start gap-4 p-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border-strong bg-surface-alt">
                <GraduationCap className="h-5 w-5 text-accent" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <p className="font-medium text-text-primary">{education.institution}</p>
                  <p className="font-mono text-xs text-text-tertiary">{education.period}</p>
                </div>
                <p className="mt-1 text-sm text-text-secondary">
                  {education.degree} · CGPA {education.cgpa}
                </p>
              </div>
            </Card>
          </FadeIn>

          <StaggerContainer className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {focusAreas.map((area) => {
              const Icon = icons[area.icon];
              return (
                <StaggerItem key={area.title}>
                  <Card className="h-full p-5">
                    <Icon className="h-5 w-5 text-accent" />
                    <h3 className="mt-4 text-sm font-semibold text-text-primary">{area.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-text-tertiary">
                      {area.description}
                    </p>
                  </Card>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
