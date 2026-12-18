"use client";

import Icon from "@/components/ui/Icon";
import { STUDIO_VERSION } from "@/lib/constants";

const EXPLORE_LINKS = [
  { href: "#demos", label: "Demos" },
  { href: "#how-it-works", label: "How to Generate" },
  { href: "#parts", label: "Swappable Parts & Director" },
  { href: "#packs", label: "Studio Packs" },
  { href: "#faq", label: "FAQ" },
];

export function FooterSection() {
  return (
    <footer className="relative bg-dark-surface-container-lowest border-t border-dark-outline-variant">
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-dark-primary/70 to-transparent"
      />
      <div className="max-w-7xl mx-auto px-gutter-xl py-gutter-xl grid grid-cols-1 md:grid-cols-12 gap-gutter-xl">
        <div className="md:col-span-5 flex flex-col gap-gutter-xs">
          <span className="font-headline text-title-md text-dark-on-surface tracking-widest uppercase">
            OSSIVARA V2
          </span>
          <p className="font-body text-body-md text-dark-on-surface-variant max-w-sm">
            A universal studio for AI-made short videos. Four swappable parts plus an optional
            director, a rules authority, an 8-step agent workflow and FFmpeg assembly under MIT.
          </p>
          <span className="font-label text-label-sm text-dark-on-surface-variant pt-gutter-sm">
            © 2026 OSSIVARA · MIT License
          </span>
        </div>

        <div className="md:col-span-3 flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-dark-primary">EXPLORE</span>
          {EXPLORE_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group inline-flex items-center gap-1.5 w-fit font-body text-body-md text-dark-on-surface-variant hover:text-dark-primary transition-all duration-200 hover:translate-x-1"
            >
              <span className="h-px w-0 bg-dark-primary transition-all duration-300 group-hover:w-2.5" />
              {link.label}
            </a>
          ))}
        </div>

        <div className="md:col-span-4 flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-dark-primary">RESOURCES</span>
          <a
            href="#how-it-works"
            className="group inline-flex items-center gap-1.5 w-fit font-body text-body-md text-dark-on-surface-variant hover:text-dark-primary transition-all duration-200 hover:translate-x-1"
          >
            <span className="h-px w-0 bg-dark-primary transition-all duration-300 group-hover:w-2.5" />
            CLI &amp; Studio Structure
          </a>
          <a
            href="#changelog"
            className="group inline-flex items-center gap-1.5 w-fit font-body text-body-md text-dark-on-surface-variant hover:text-dark-primary transition-all duration-200 hover:translate-x-1"
          >
            <span className="h-px w-0 bg-dark-primary transition-all duration-300 group-hover:w-2.5" />
            Changelog ({STUDIO_VERSION})
          </a>
          <a
            href="/docs"
            className="group inline-flex items-center gap-1.5 w-fit font-body text-body-md text-dark-on-surface-variant hover:text-dark-primary transition-all duration-200 hover:translate-x-1"
          >
            <span className="h-px w-0 bg-dark-primary transition-all duration-300 group-hover:w-2.5" />
            <span>Documentation</span>
            <Icon
              name="north_east"
              size="small"
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
