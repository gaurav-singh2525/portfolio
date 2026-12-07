"use client";

import { ArrowUpRight, Trophy, Users } from "lucide-react";
import { Card, SectionHeading } from "@/components/ui";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/animations";
import { achievements, leadership } from "@/lib/data";

export function Achievements() {
  return (
    <section id="achievements" className="section-padding border-t border-border">
      <div className="section-container">
        <FadeIn>
          <SectionHeading
            index="05"
            label="Achievements & Leadership"
            title="Problem solving, and helping others get there."
          />
        </FadeIn>

        <div className="grid gap-6 lg:grid-cols-2">
          <StaggerContainer className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {achievements.map((a) => {
              const content = (
                <>
                  <div className="flex items-start justify-between">
                    <Trophy className="h-5 w-5 text-accent" />
                    {a.href && (
                      <ArrowUpRight className="h-4 w-4 text-text-tertiary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-text-primary" />
                    )}
                  </div>
                  <p className="mt-6 text-4xl font-semibold tracking-tight text-text-primary">
                    {a.value}
                  </p>
                  <h3 className="mt-2 font-medium text-text-primary">{a.title}</h3>
                  <p className="mt-1 text-sm text-text-tertiary">{a.description}</p>
                </>
              );
              return (
                <StaggerItem key={a.title} className="h-full">
                  {a.href ? (
                    <Card
                      as="a"
                      href={a.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block h-full p-6"
                    >
                      {content}
                    </Card>
                  ) : (
                    <Card className="h-full p-6">{content}</Card>
                  )}
                </StaggerItem>
              );
            })}
          </StaggerContainer>

          <FadeIn>
            <Card hover={false} className="h-full p-6">
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-accent" />
                <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-text-tertiary">
                  Leadership
                </h3>
              </div>
              <ul className="mt-6 divide-y divide-border">
                {leadership.map((l) => (
                  <li key={l.title} className="py-4 first:pt-0 last:pb-0">
                    <p className="font-medium text-text-primary">{l.title}</p>
                    <p className="text-sm text-text-tertiary">{l.org}</p>
                    <p className="mt-2 text-[15px] text-text-secondary">{l.description}</p>
                  </li>
                ))}
              </ul>
            </Card>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
