"use client";

import { Card, SectionHeading } from "@/components/ui";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/animations";
import { skills } from "@/lib/data";

export function Skills() {
  return (
    <section id="skills" className="section-padding border-t border-border">
      <div className="section-container">
        <FadeIn>
          <SectionHeading
            index="04"
            label="Skills"
            title="Tools I reach for."
            description="Languages and infrastructure I've used in shipped projects and upstream contributions — not just coursework."
          />
        </FadeIn>

        <StaggerContainer className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group) => (
            <StaggerItem key={group.category} className="h-full">
              <Card className="h-full p-6">
                <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-text-tertiary">
                  {group.category}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-badge border border-border-strong bg-background/60 px-2.5 py-1.5 text-sm text-text-secondary"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </Card>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
