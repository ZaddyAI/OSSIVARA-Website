"use client";

import Icon from "@/components/ui/Icon";
import { STEPS, CAPABILITIES, STUDIO_TREE } from "@/lib/constants";

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="max-w-7xl mx-auto px-gutter-xl py-section border-b border-dark-outline-variant">
      <div className="flex flex-wrap items-end justify-between gap-gutter-md mb-gutter-xl">
        <h2 className="font-headline text-headline-lg text-dark-on-surface">How to Generate Videos</h2>
        <p className="font-body text-body-md text-dark-on-surface-variant max-w-md">
          Scaffold a film with <code className="text-dark-primary">studio.py</code>, run the 8-step
          agent workflow with <code className="text-dark-primary">CONTEXT.md</code>, and assemble with FFmpeg.
        </p>
      </div>

      <div className="grid grid-cols-12 gap-gutter-xl items-start mb-gutter-xl">
        <div className="col-span-12 lg:col-span-6 flex flex-col gap-gutter-lg">
          <div className="bg-dark-surface-container-lowest border border-dark-outline-variant rounded-md overflow-hidden">
            <div className="px-gutter-lg py-gutter-sm bg-dark-surface-container border-b border-dark-outline-variant flex items-center justify-between">
              <span className="font-label text-label-md text-dark-on-surface">studio.py — Quickstart CLI</span>
              <span className="font-label text-label-sm text-dark-primary">PYTHON 3.9+</span>
            </div>
            <div className="p-gutter-lg flex flex-col gap-gutter-xs font-label text-label-md overflow-x-auto whitespace-nowrap">
              <div className="text-dark-on-surface">$ python3 studio.py list</div>
              <div className="text-dark-primary">✓ 3 skills · 2 styles · 2 prompters · 3 formats</div>
              <div className="text-dark-on-surface pt-gutter-xs">
                $ python3 studio.py new my-film --skill redpixel-story-shorts --style redpixel-creative-style --prompter image-then-animate --format vertical-short-100s
              </div>
              <div className="text-dark-primary">✓ created films/my-film/film.json</div>
              <div className="text-dark-on-surface pt-gutter-xs">$ python3 studio.py context my-film</div>
              <div className="text-dark-primary">✓ built films/my-film/CONTEXT.md for your AI agent</div>
              <div className="text-dark-on-surface-variant pt-gutter-xs">
                # Follow prompts/01_setup.md → 06_animation_prompts.md
              </div>
              <div className="text-dark-on-surface pt-gutter-xs">$ python3 studio.py assemble my-film</div>
              <div className="text-dark-primary">✓ wrote renders/final.mp4 &amp; caption.srt</div>
              <div className="text-dark-on-surface pt-gutter-xs">$ python3 tools/check_video.py films/my-film/renders/final.mp4</div>
              <div className="text-dark-primary">✓ resolution, fps, audio &amp; motion check passed</div>
            </div>
          </div>

          <div className="bg-dark-surface-container-lowest border border-dark-outline-variant rounded-md overflow-hidden">
            <div className="px-gutter-lg py-gutter-sm bg-dark-surface-container border-b border-dark-outline-variant flex items-center justify-between">
              <span className="font-label text-label-md text-dark-on-surface">Studio Structure</span>
              <span className="font-label text-label-sm text-dark-primary">OSSIVARA-V2</span>
            </div>
            <pre className="p-gutter-lg font-label text-label-sm text-dark-on-surface-variant overflow-x-auto leading-relaxed">
              {STUDIO_TREE}
            </pre>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-6 flex flex-col gap-gutter-sm">
          {STEPS.map((step) => (
            <article key={step.n} className="bg-dark-surface-container-low border border-dark-outline-variant rounded-md p-gutter-md flex items-start gap-gutter-md">
              <span className="font-label text-label-md text-dark-primary shrink-0 pt-0.5 tabular-nums">{step.n}</span>
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-md text-dark-on-surface">{step.name}</h3>
                <p className="font-body text-body-md text-dark-on-surface-variant">{step.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
        {CAPABILITIES.map((cap) => (
          <article key={cap.title} className="bg-dark-surface-container-low border border-dark-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm h-full">
            <div className="flex items-center gap-gutter-sm">
              <Icon name={cap.icon} size="large" className="text-dark-primary" aria-hidden="true" />
              <h3 className="font-title text-title-md text-dark-on-surface">{cap.title}</h3>
            </div>
            <p className="font-body text-body-md text-dark-on-surface-variant">{cap.desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
