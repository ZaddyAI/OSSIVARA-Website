"use client";

import { GITHUB } from "@/lib/constants";

export function CtaSection() {
  return (
    <section id="cta" className="max-w-7xl mx-auto px-gutter-xl py-section border-b border-dark-outline-variant bg-dark-surface-container-lowest">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="font-display text-display-md text-dark-on-surface mb-gutter-md">Start making AI Shorts with V2</h2>
        <p className="font-body text-body-lg text-dark-on-surface-variant mb-gutter-xl max-w-prose mx-auto">
          Clone OSSIVARA-V2, pick your four packs with <code className="text-dark-primary">studio.py new</code>, and assemble your first vertical Short with FFmpeg.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-gutter-md">
          <a
            href={GITHUB}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center min-h-10 px-gutter-lg py-gutter-sm bg-dark-primary text-dark-on-primary rounded-xs font-headline text-label-lg uppercase tracking-wider hover:bg-dark-primary-container transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-primary"
          >
            Get Started on GitHub
          </a>
          <a
            href="#demos"
            className="inline-flex items-center justify-center min-h-10 px-gutter-lg py-gutter-sm bg-dark-surface-container-high text-dark-on-surface border border-dark-outline-variant rounded-xs font-headline text-label-lg uppercase tracking-wider hover:border-dark-primary hover:text-dark-primary transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-primary"
          >
            View Demos
          </a>
        </div>
      </div>
    </section>
  );
}
