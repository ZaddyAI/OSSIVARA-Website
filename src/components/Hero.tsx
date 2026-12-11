"use client";

import type { CSSProperties } from "react";
import { HERO } from "@/lib/constants";
import VideoPlayer from "@/components/video/VideoPlayer";
import Icon from "@/components/Icon";
import type { PlayerTrack } from "@/components/video/useVideoEngine";

const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

const HERO_TRACKS: PlayerTrack[] = HERO.chapters.map((chapter) => ({
  id: chapter.id,
  title: chapter.title,
  src: HERO.film.sourceVideo,
  poster: chapter.image,
  time: chapter.time,
  durationLabel: chapter.duration,
  meta: "9:16 · 01:04",
  aspect: "9:16",
  backdrop: chapter.image,
  position: chapter.position,
  downloadName: "the-little-star.mp4",
}));

const playFilm = () => {
  window.dispatchEvent(new CustomEvent("playHeroFilm"));
};

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative bg-dark-surface-container-lowest border-b border-dark-outline-variant overflow-hidden"
    >
      {/* Ambient wash */}
      <div
        className="pointer-events-none absolute -right-40 top-0 h-[480px] w-[480px] rounded-full bg-dark-primary/10 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-gutter-md sm:px-gutter-xl py-section grid grid-cols-12 gap-gutter-md lg:gap-gutter-xl items-center">
        {/* Left Editorial Block */}
        <div className="col-span-12 lg:col-span-5 flex flex-col gap-gutter-lg z-10">
          <div className="flex flex-col gap-gutter-md">
            <div className="inline-flex items-center gap-gutter-sm self-start" data-reveal>
              <span className="inline-flex items-center px-gutter-sm py-gutter-xs bg-dark-inverse-surface text-dark-inverse-on-surface rounded-xs font-headline text-label-lg uppercase tracking-wider">
                <span>{HERO.statusLabel}</span>
              </span>
              <span className="font-label text-label-md text-dark-primary tabular-nums">
                {HERO.statusMeta}
              </span>
            </div>

            <h1
              data-reveal
              style={delay(80)}
              className="font-display text-display-lg text-dark-on-surface tracking-tight"
            >
              {HERO.headline}
            </h1>

            <p
              data-reveal
              style={delay(160)}
              className="font-body text-body-lg text-dark-on-surface-variant max-w-prose text-pretty"
            >
              {HERO.body}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md" data-reveal style={delay(240)}>
            <button
              type="button"
              onClick={playFilm}
              className="glow-primary inline-flex items-center gap-gutter-sm min-h-10 px-gutter-lg py-gutter-sm bg-dark-inverse-surface text-dark-inverse-on-surface rounded-xs font-headline text-label-lg uppercase tracking-wider transition-colors duration-state-change hover:bg-dark-primary hover:text-dark-on-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-primary"
            >
              <Icon name="play_arrow" className="text-[20px]" />
              <span>{HERO.ctaPrimary}</span>
            </button>

            <a
              href="#patch-notes"
              className="inline-flex items-center justify-center min-h-10 px-gutter-lg py-gutter-sm bg-dark-surface-container-high text-dark-on-surface border border-dark-outline-variant rounded-xs font-headline text-label-lg uppercase tracking-wider transition-colors duration-state-change hover:border-dark-primary hover:text-dark-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-primary"
            >
              <span>{HERO.ctaSecondary}</span>
            </a>
          </div>

          {/* Editorial Caption Block */}
          <div
            data-reveal
            style={delay(320)}
            className="bg-dark-surface-container border border-dark-outline-variant rounded-sm p-gutter-md flex items-center justify-between gap-gutter-md"
          >
            <p className="font-body text-body-md text-dark-on-surface">{HERO.captionLine1}</p>
            <span className="font-label text-label-md text-dark-primary shrink-0 tabular-nums">
              {HERO.captionRange}
            </span>
          </div>
        </div>

        {/* Right: vertical 9:16 source film in the centered stage frame (swapped with the demo section) */}
        <div className="col-span-12 lg:col-span-7 relative" data-reveal="right" style={delay(180)}>
          <VideoPlayer
            tracks={HERO_TRACKS}
            project="THE LITTLE STAR"
            autoPlay
            listenForPlay
            downloadName="the-little-star.mp4"
            className="shadow-[0_30px_80px_-40px_rgba(0,0,0,0.9)]"
          />
        </div>
      </div>
    </section>
  );
}
