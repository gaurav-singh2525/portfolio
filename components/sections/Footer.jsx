import { Github, Instagram, Linkedin } from "lucide-react";
import { siteConfig, socialLinks } from "@/lib/data";

const links = [
  { ...socialLinks.github, icon: Github },
  { ...socialLinks.linkedin, icon: Linkedin },
  { ...socialLinks.instagram, icon: Instagram },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-[calc(72rem+4rem)] flex-col items-center justify-between gap-4 px-5 py-8 sm:flex-row sm:px-6 lg:px-8">
        <p className="font-mono text-xs text-text-tertiary">
          © {year} {siteConfig.name} · Built with Next.js, deployed on Vercel
        </p>
        <ul className="flex items-center gap-1">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={l.label}
                className="flex h-9 w-9 items-center justify-center rounded-md text-text-tertiary transition-colors hover:bg-surface-alt hover:text-text-primary"
              >
                <l.icon className="h-4 w-4" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
