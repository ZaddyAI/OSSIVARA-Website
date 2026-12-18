"use client";

import Icon from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { STEPS, CAPABILITIES, STUDIO_TREE } from "@/lib/constants";

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="max-w-7xl mx-auto px-gutter-xl py-section border-b border-dark-outline-variant">
      <Reveal className="flex flex-wrap items-end justify-between gap-gutter-md mb-gutter-xl">
        <h2 className="font-headline text-headline-lg text-dark-on-surface">How to Generate Videos</h2>
        <p className="font-body text-body-md text-dark-on-surface-variant max-w-md">
          Scaffold a film with <code className="text-dark-primary">studio.py</code>, run the 8-step
          agent workflow with <code className="text-dark-primary">CONTEXT.md</code> and{" "}
          <code className="text-dark-primary">rules/</code>, and assemble with FFmpeg.
        </p>
      </Reveal>

      <div className="grid grid-cols-12 gap-gutter-xl items-start mb-gutter-xl">
        <div className="col-span-12 lg:col-span-6 flex flex-col gap-gutter-lg">
          <Reveal>
            <div className="group bg-dark-surface-container-lowest border border-dark-outline-variant hover:border-dark-primary/60 rounded-md overflow-hidden transition-all duration-300 ease-out hover:shadow-[0_18px_50px_-24px_rgba(76,214,251,0.45)]">
              <div className="px-gutter-lg py-gutter-sm bg-dark-surface-container border-b border-dark-outline-variant flex items-center justify-between">
                <div className="flex items-center gap-gutter-sm">
                  <span aria-hidden="true" className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-dark-tertiary/70 transition-transform duration-300 group-hover:scale-110" />
                    <span className="w-2 h-2 rounded-full bg-dark-primary/60 transition-transform duration-300 delay-75 group-hover:scale-110" />
                    <span className="w-2 h-2 rounded-full bg-dark-secondary/60 transition-transform duration-300 delay-150 group-hover:scale-110" />
                  </span>
                  <span className="font-label text-label-md text-dark-on-surface">studio.py — Quickstart CLI</span>
                </div>
                <span className="font-label text-label-sm text-dark-primary">PYTHON 3.9+</span>
              </div>
              <div className="p-gutter-lg flex flex-col gap-gutter-xs font-label text-label-md overflow-x-auto whitespace-nowrap">
                <div className="text-dark-on-surface">$ python3 studio.py list</div>
                <div className="text-dark-primary">✓ 3 skills · 2 styles · 1 director · 2 prompters · 3 formats</div>
                <div className="text-dark-on-surface pt-gutter-xs">
                  $ python3 studio.py new my-film --skill redpixel-story-shorts --style redpixel-creative-style --director cinematic-director --prompter image-then-animate --format vertical-short-100s
                </div>
                <div className="text-dark-primary">✓ created films/my-film/film.json</div>
                <div className="text-dark-on-surface pt-gutter-xs">$ python3 studio.py context my-film</div>
                <div className="text-dark-primary">✓ built films/my-film/CONTEXT.md (rules/ + packs)</div>
                <div className="text-dark-on-surface pt-gutter-xs">$ python3 studio.py cast my-film --speakers narrator,hero</div>
                <div className="text-dark-primary">✓ wrote voices.json (one locked voice per speaker)</div>
                <div className="text-dark-on-surface-variant pt-gutter-xs">
                  # Follow prompts/01_setup.md → 06_animation_prompts.md (04a voices · 04b director)
                </div>
                <div className="text-dark-on-surface pt-gutter-xs">$ python3 studio.py check my-film</div>
                <div className="text-dark-primary">✓ rules, voices &amp; shotlist checks passed</div>
                <div className="text-dark-on-surface pt-gutter-xs">$ python3 studio.py assemble my-film</div>
                <div className="text-dark-primary">✓ wrote renders/final.mp4 &amp; caption.srt</div>
                <div className="text-dark-on-surface pt-gutter-xs">$ python3 tools/check_video.py films/my-film/renders/final.mp4</div>
                <div className="text-dark-primary">✓ resolution, fps, audio &amp; motion check passed</div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="group bg-dark-surface-container-lowest border border-dark-outline-variant hover:border-dark-primary/60 rounded-md overflow-hidden transition-all duration-300 ease-out hover:shadow-[0_18px_50px_-24px_rgba(76,214,251,0.45)]">
              <div className="px-gutter-lg py-gutter-sm bg-dark-surface-container border-b border-dark-outline-variant flex items-center justify-between">
                <span className="font-label text-label-md text-dark-on-surface">Studio Structure</span>
                <span className="font-label text-label-sm text-dark-primary">OSSIVARA-V2</span>
              </div>
              <pre className="p-gutter-lg font-label text-label-sm text-dark-on-surface-variant overflow-x-auto leading-relaxed">
                {STUDIO_TREE}
              </pre>
            </div>
          </Reveal>
        </div>

        <div className="col-span-12 lg:col-span-6 flex flex-col gap-gutter-sm">
          {STEPS.map((step, idx) => (
            <Reveal key={step.n} delay={idx * 60}>
              <article className="group bg-dark-surface-container-low border border-dark-outline-variant hover:border-dark-primary/70 hover:bg-dark-surface-container rounded-md p-gutter-md flex items-start gap-gutter-md transition-all duration-300 ease-out hover:translate-x-1.5 hover:shadow-[0_12px_30px_-18px_rgba(76,214,251,0.5)]">
                <span className="font-label text-label-md text-dark-primary shrink-0 pt-0.5 tabular-nums transition-transform duration-300 group-hover:scale-110">
                  {step.n}
                </span>
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-title text-title-md text-dark-on-surface transition-colors duration-200 group-hover:text-dark-primary">
                    {step.name}
                  </h3>
                  <p className="font-body text-body-md text-dark-on-surface-variant">{step.desc}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
        {CAPABILITIES.map((cap, idx) => (
          <Reveal key={cap.title} delay={idx * 80} className="h-full">
            <article className="card-spotlight group bg-dark-surface-container-low border border-dark-outline-variant hover:border-dark-primary rounded-md p-gutter-lg flex flex-col gap-gutter-sm h-full transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0_18px_45px_-24px_rgba(76,214,251,0.55)]">
              <div className="flex items-center gap-gutter-sm relative z-10">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-sm bg-dark-secondary-container/60 text-dark-primary transition-all duration-300 ease-out group-hover:bg-dark-primary group-hover:text-dark-on-primary group-hover:scale-110 group-hover:-rotate-6">
                  <Icon name={cap.icon} size="base" aria-hidden="true" />
                </span>
                <h3 className="font-title text-title-md text-dark-on-surface transition-colors duration-200 group-hover:text-dark-primary">
                  {cap.title}
                </h3>
              </div>
              <p className="relative z-10 font-body text-body-md text-dark-on-surface-variant">{cap.desc}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
