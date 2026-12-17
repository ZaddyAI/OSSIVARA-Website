"use client";

import Icon from "../ui/Icon";
import { REELS } from "../../lib/constants";

export function HeroSection() {
  const leadReel = REELS[0];

  return (
    <section id="hero" className="relative bg-dark-surface-container-lowest border-b border-dark-outline-variant overflow-hidden">
      <div className="max-w-7xl mx-auto px-gutter-xl py-section grid grid-cols-12 gap-gutter-xl items-center">
        <div className="col-span-12 lg:col-span-6 flex flex-col gap-gutter-lg z-10">
          <div className="flex flex-col gap-gutter-md">
            <h1 className="font-display text-display-lg text-dark-on-surface tracking-tight text-balance">
              A universal studio for AI-made short videos.
            </h1>
            <p className="font-body text-body-lg text-dark-on-surface-variant max-w-prose text-pretty">
              Choose four swappable parts — story skill, visual style, prompt writer, and delivery
              format — and an AI agent runs the job from topic to final FFmpeg assembly.
            </p>
            <p className="font-label text-label-md text-dark-on-surface flex flex-wrap items-center gap-gutter-sm">
              <span className="text-dark-primary">OPEN SOURCE · MIT</span>
              <span aria-hidden="true">·</span>
              <span>Python 3.9+ &amp; FFmpeg</span>
              <span aria-hidden="true">·</span>
              <span>Bring your own generators</span>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-gutter-md">
            <a
              href="#how-it-works"
              className="inline-flex items-center justify-center min-h-10 px-gutter-lg py-gutter-sm bg-dark-primary text-dark-on-primary rounded-xs font-headline text-label-lg uppercase tracking-wider transition-colors duration-state-change hover:bg-dark-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-primary"
            >
              How to Generate
            </a>
            <a
              href="#demos"
              className="inline-flex items-center gap-gutter-sm min-h-10 px-gutter-lg py-gutter-sm bg-dark-surface-container-high text-dark-on-surface border border-dark-outline-variant rounded-xs font-headline text-label-lg uppercase tracking-wider transition-colors duration-state-change hover:border-dark-primary hover:text-dark-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-primary"
            >
              <Icon name="play_arrow" size="base" />
              <span>View Showcase</span>
            </a>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-6">
          <a
            href="#demos"
            className="group block relative aspect-video rounded-md overflow-hidden border border-dark-outline-variant hover:border-dark-primary transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-primary"
          >
            <img
              src={leadReel?.img || "/images/film-my-film.jpg"}
              alt={leadReel?.title || "my-film — RedPixel Short"}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 p-gutter-md bg-dark-surface-container-lowest/90 border-t border-dark-outline-variant flex items-center justify-between gap-gutter-md">
              <div className="flex flex-col min-w-0">
                <span className="font-title text-title-md text-dark-on-surface group-hover:text-dark-primary transition-colors duration-state-change truncate">
                  {leadReel?.title || "my-film — RedPixel Short"}
                </span>
                <span className="font-body text-body-md text-dark-on-surface-variant truncate">
                  13 eight-second clips · burned yellow captions · FFmpeg assembly
                </span>
              </div>
              <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs bg-dark-inverse-surface text-dark-inverse-on-surface rounded-xs font-label text-label-md shrink-0 tabular-nums">
                <Icon name="play_arrow" size="small" />
                <span>01:43</span>
              </span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
