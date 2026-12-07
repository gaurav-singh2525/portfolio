"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Download, Github, Linkedin, Mail, Code2 } from "lucide-react";
import { Button, Card } from "@/components/ui";
import { FadeIn } from "@/components/ui/animations";
import { siteConfig, socialLinks } from "@/lib/data";

const channels = [
  { ...socialLinks.linkedin, icon: Linkedin },
  { ...socialLinks.github, icon: Github },
  { ...socialLinks.leetcode, icon: Code2 },
];

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be unavailable (insecure context / permissions); fall back to mailto.
      window.location.href = `mailto:${siteConfig.email}`;
    }
  };

  return (
    <section id="contact" className="section-padding border-t border-border">
      <div className="section-container">
        <FadeIn>
          <Card hover={false} className="relative overflow-hidden p-8 sm:p-12">
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/10 blur-[90px]"
              aria-hidden="true"
            />
            <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-end">
              <div>
                <p className="mb-3 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-accent">
                  <span className="text-text-tertiary">06</span>
                  Contact
                </p>
                <h2 className="text-balance text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl">
                  Let&apos;s build something reliable.
                </h2>
                <p className="mt-4 max-w-lg text-base leading-relaxed text-text-secondary">
                  I&apos;m interested in software engineering internships and backend / systems roles.
                  The fastest way to reach me is email.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Button href={`mailto:${siteConfig.email}`} size="lg">
                    <Mail className="h-4 w-4" />
                    <span className="sm:hidden">Email me</span>
                    <span className="hidden sm:inline">{siteConfig.email}</span>
                  </Button>
                  <Button
                    variant="secondary"
                    size="lg"
                    onClick={copyEmail}
                    aria-label="Copy email address"
                  >
                    {copied ? (
                      <Check className="h-4 w-4 text-accent" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                    <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                {channels.map((c) => (
                  <a
                    key={c.label}
                    href={c.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 rounded-lg border border-border bg-background/50 px-4 py-3 transition-colors hover:border-border-strong hover:bg-surface-hover"
                  >
                    <c.icon className="h-5 w-5 text-text-secondary group-hover:text-text-primary" />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-text-primary">{c.label}</p>
                      <p className="truncate font-mono text-xs text-text-tertiary">{c.handle}</p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-text-tertiary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-text-primary" />
                  </a>
                ))}
                <a
                  href={siteConfig.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-lg border border-accent/30 bg-accent/5 px-4 py-3 transition-colors hover:bg-accent/10"
                >
                  <Download className="h-5 w-5 text-accent" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-text-primary">Resume</p>
                    <p className="font-mono text-xs text-text-tertiary">PDF · 1 page</p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-accent" />
                </a>
              </div>
            </div>
          </Card>
        </FadeIn>
      </div>
    </section>
  );
}
