"use client";

import type { CSSProperties } from "react";
import { HERO } from "@/lib/constants";
import Icon from "@/components/Icon";
import Starfield from "@/components/Starfield";

const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

/** Scroll to the demo showcase (the single player) and start playback. */
const watchDemo = () => {
  document.getElementById("showcase")?.scrollIntoView({ behavior: "smooth" });
  window.setTimeout(() => {
    window.dispatchEvent(new CustomEvent("playHeroFilm"));
  }, 450);
};

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative scroll-mt-16 bg-dark-surface-container-lowest border-b border-dark-outline-variant overflow-hidden"
    >
      {/* Ambient wash */}
      <div
        className="pointer-events-none absolute -right-40 top-0 h-[480px] w-[480px] rounded-full bg-dark-primary/10 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-1/2 top-24 h-[380px] w-[560px] -translate-x-1/2 rounded-full bg-dark-primary/8 blur-[120px]"
        aria-hidden="true"
      />

      <Starfield className="pointer-events-none absolute inset-0 h-full w-full" />

      <div className="relative mx-auto flex max-w-4xl flex-col items-center gap-gutter-lg px-gutter-md py-section text-center sm:px-gutter-xl">
        <span
          data-reveal
          className="font-label text-label-md uppercase tracking-[0.35em] text-dark-primary"
        >
          OSSIVARA
        </span>

        <h1
          data-reveal
          style={delay(80)}
          className="font-display text-display-lg text-dark-on-surface tracking-tight text-balance"
        >
          {HERO.headline}
        </h1>

        <p
          data-reveal
          style={delay(160)}
          className="font-body text-body-lg text-dark-on-surface-variant max-w-2xl text-pretty"
        >
          {HERO.body}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-gutter-md" data-reveal style={delay(240)}>
          <a
            href="/docs"
            className="glow-primary inline-flex items-center gap-gutter-sm min-h-10 px-gutter-lg py-gutter-sm bg-dark-primary text-dark-on-primary rounded-xs font-headline text-label-lg uppercase tracking-wider transition-colors duration-state-change hover:bg-dark-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-primary"
          >
            <span>{HERO.ctaPrimary}</span>
            <Icon name="arrow_forward" className="text-[18px]" />
          </a>

          <button
            type="button"
            onClick={watchDemo}
            className="inline-flex items-center gap-gutter-sm min-h-10 px-gutter-lg py-gutter-sm bg-dark-surface-container-high text-dark-on-surface border border-dark-outline-variant rounded-xs font-headline text-label-lg uppercase tracking-wider transition-colors duration-state-change hover:border-dark-primary hover:text-dark-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-primary"
          >
            <Icon name="play_arrow" className="text-[20px]" />
            <span>{HERO.ctaSecondary}</span>
          </button>
        </div>

        <p
          className="font-label text-label-md uppercase tracking-wider text-dark-on-surface"
          data-reveal
          style={delay(280)}
        >
          Windows · Python CLI · Bring your own API keys — OpenRouter free tier works
        </p>
      </div>
    </section>
  );
}
