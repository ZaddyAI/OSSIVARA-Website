"use client";

import Icon from "../ui/Icon";
import { REELS } from "../../lib/constants";

export function HeroSection() {
  const leadReel = REELS[0];

  return (
    <section id="hero" className="relative isolate bg-dark-surface-container-lowest border-b border-dark-outline-variant overflow-hidden">
      {/* Ambient animated glows */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-32 -left-24 w-[420px] h-[420px] rounded-full bg-dark-primary/10 blur-3xl animate-glow-pulse" />
        <div className="absolute -bottom-40 right-1/4 w-[380px] h-[380px] rounded-full bg-dark-primary-container/10 blur-3xl animate-float-slow" />
        <div className="absolute top-1/3 right-0 w-[260px] h-[260px] rounded-full bg-dark-primary/5 blur-3xl animate-glow-pulse [animation-delay:2s]" />
      </div>

      <div className="max-w-7xl mx-auto px-gutter-xl py-section grid grid-cols-12 gap-gutter-xl items-center">
        <div className="col-span-12 lg:col-span-6 flex flex-col gap-gutter-lg z-10">
          <div className="flex flex-col gap-gutter-md">
            <h1
              className="animate-fade-up font-display text-display-lg text-dark-on-surface tracking-tight text-balance"
              style={{ animationDelay: "60ms" }}
            >
              A universal studio for AI-made <span className="text-gradient-primary">short videos</span>.
            </h1>
            <p
              className="animate-fade-up font-body text-body-lg text-dark-on-surface-variant max-w-prose text-pretty"
              style={{ animationDelay: "160ms" }}
            >
              Choose four swappable parts — story skill, visual style, prompt writer, and delivery
              format — plus an optional director, and an AI agent runs the job from topic to final
              FFmpeg assembly.
            </p>
            <p
              className="animate-fade-up font-label text-label-md text-dark-on-surface flex flex-wrap items-center gap-gutter-sm"
              style={{ animationDelay: "250ms" }}
            >
              <span className="text-dark-primary">OPEN SOURCE · MIT</span>
              <span aria-hidden="true">·</span>
              <span>Python 3.9+ &amp; FFmpeg</span>
              <span aria-hidden="true">·</span>
              <span>Bring your own generators</span>
            </p>
          </div>
          <div
            className="animate-fade-up flex flex-wrap items-center gap-gutter-md"
            style={{ animationDelay: "340ms" }}
          >
            <a
              href="#how-it-works"
              className="group btn-sheen inline-flex items-center justify-center min-h-10 px-gutter-lg py-gutter-sm bg-dark-primary text-dark-on-primary rounded-xs font-headline text-label-lg uppercase tracking-wider transition-all duration-300 ease-out hover:bg-dark-primary-container hover:-translate-y-0.5 hover:shadow-[0_12px_35px_-12px_rgba(76,214,251,0.7)] active:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-primary"
            >
              How to Generate
              <Icon
                name="arrow_forward"
                size="small"
                aria-hidden="true"
                className="ml-1.5 transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
            <a
              href="#demos"
              className="group btn-sheen inline-flex items-center gap-gutter-sm min-h-10 px-gutter-lg py-gutter-sm bg-dark-surface-container-high text-dark-on-surface border border-dark-outline-variant rounded-xs font-headline text-label-lg uppercase tracking-wider transition-all duration-300 ease-out hover:border-dark-primary hover:text-dark-primary hover:bg-dark-surface-container-high hover:-translate-y-0.5 hover:shadow-[0_12px_35px_-14px_rgba(76,214,251,0.5)] active:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-primary"
            >
              <Icon
                name="play_arrow"
                size="base"
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:scale-110"
              />
              <span>View Showcase</span>
            </a>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-6 animate-scale-in" style={{ animationDelay: "200ms" }}>
          <a
            href="#demos"
            className="group block relative aspect-video rounded-md overflow-hidden border border-dark-outline-variant hover:border-dark-primary transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_24px_70px_-24px_rgba(76,214,251,0.55)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-primary"
          >
            <img
              src={leadReel?.img || "/images/film-my-film.jpg"}
              alt={leadReel?.title || "my-film — RedPixel Short"}
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-dark-surface-container-lowest/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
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
              <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs bg-dark-inverse-surface text-dark-inverse-on-surface rounded-xs font-label text-label-md shrink-0 tabular-nums transition-all duration-300 group-hover:bg-dark-primary group-hover:text-dark-on-primary group-hover:scale-105">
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
