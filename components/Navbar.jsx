"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { ScrollProgress } from "@/components/ScrollProgress";
import { GitHubIcon } from "@/components/SocialIcons";
import { PROFILE } from "@/lib/portfolio-data";

const NAV_ITEMS = [
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/85 backdrop-blur-md transition-colors">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a
          href="#"
          className="group inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-foreground"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface-elevated font-mono text-xs text-accent transition-all duration-300 group-hover:scale-105 group-hover:border-accent/60 group-hover:shadow-[0_0_16px_rgba(52,211,153,0.22)]">
            {PROFILE.initials}
          </span>
          <span className="transition-colors group-hover:text-accent">
            {PROFILE.name}
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="nav-link text-xs font-medium uppercase tracking-[0.14em] text-muted transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-elevated px-4 py-1.5 text-xs font-medium text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent hover:shadow-[0_0_16px_rgba(52,211,153,0.16)]"
          >
            <GitHubIcon className="h-3.5 w-3.5" />
            GitHub
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle menu"
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border text-foreground transition-transform active:scale-95 md:hidden"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {open && (
        <div className="animate-nav-drawer border-t border-border bg-background px-6 py-4 md:hidden">
          <nav className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-xs font-medium uppercase tracking-[0.14em] text-muted transition-colors hover:text-accent"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}

      <ScrollProgress />
    </header>
  );
}
