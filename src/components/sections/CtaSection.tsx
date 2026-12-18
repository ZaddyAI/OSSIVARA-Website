"use client";

import Icon from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";

export function CtaSection() {
  return (
    <section id="cta" className="relative isolate overflow-hidden max-w-7xl mx-auto mb-gutter-xl sm:mb-section px-gutter-xl py-section border-b border-dark-outline-variant bg-dark-surface-container-lowest">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-32 left-1/4 w-[340px] h-[340px] rounded-full bg-dark-primary/10 blur-3xl animate-glow-pulse" />
        <div className="absolute -bottom-36 right-1/4 w-[300px] h-[300px] rounded-full bg-dark-primary-container/10 blur-3xl animate-float-slow" />
      </div>

      <Reveal className="max-w-2xl mx-auto text-center">
        <h2 className="font-display text-display-md text-dark-on-surface mb-gutter-md">
          Start making AI Shorts with <span className="text-gradient-primary">V2</span>
        </h2>
        <p className="font-body text-body-lg text-dark-on-surface-variant mb-gutter-xl max-w-prose mx-auto">
          Clone OSSIVARA-V2, pick your four packs (plus an optional director) with{" "}
          <code className="text-dark-primary">studio.py new</code>, and assemble your first vertical Short with FFmpeg.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-gutter-md">
          <a
            href="/docs"
            className="group btn-sheen inline-flex items-center justify-center gap-gutter-xs min-h-10 px-gutter-lg py-gutter-sm bg-dark-primary text-dark-on-primary rounded-xs font-headline text-label-lg uppercase tracking-wider transition-all duration-300 ease-out hover:bg-dark-primary-container hover:-translate-y-0.5 hover:shadow-[0_14px_38px_-14px_rgba(76,214,251,0.75)] active:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-primary"
          >
            Read the Docs
            <Icon
              name="arrow_forward"
              size="small"
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
          <a
            href="#demos"
            className="group btn-sheen inline-flex items-center justify-center gap-gutter-xs min-h-10 px-gutter-lg py-gutter-sm bg-dark-surface-container-high text-dark-on-surface border border-dark-outline-variant rounded-xs font-headline text-label-lg uppercase tracking-wider transition-all duration-300 ease-out hover:border-dark-primary hover:text-dark-primary hover:-translate-y-0.5 hover:shadow-[0_14px_38px_-16px_rgba(76,214,251,0.55)] active:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-primary"
          >
            <Icon
              name="play_arrow"
              size="small"
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:scale-110"
            />
            View Demos
          </a>
        </div>
      </Reveal>
    </section>
  );
}
