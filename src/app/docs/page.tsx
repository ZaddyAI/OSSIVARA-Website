"use client";

import { Header } from "@/components/layout/Header";
import { FooterSection } from "@/components/sections/FooterSection";
import { FloatingBackToTop } from "@/components/layout/FloatingBackToTop";
import { GITHUB, PACKS, PARTS, STEPS, STUDIO_TREE } from "@/lib/constants";

const CLI_COMMANDS = [
  { cmd: "python3 studio.py list", desc: "Show all packs and films in the studio." },
  {
    cmd: "python3 studio.py new FILM --skill S --style Y --prompter P[,P2] --format F",
    desc: "Create films/FILM/ with film.json and notes.md.",
  },
  {
    cmd: "python3 studio.py context FILM",
    desc: "Build films/FILM/CONTEXT.md (STUDIO.md + chosen packs + credits + notes) for your AI agent.",
  },
  { cmd: "python3 studio.py check FILM", desc: "Verify packs and list required credits." },
  {
    cmd: "python3 studio.py assemble FILM [--music none|auto|file.mp3]",
    desc: "Join clips + voice, burn captions and credits, mix audio, write renders/final.mp4 and caption.srt.",
  },
  { cmd: "python3 studio.py newpack skill|style|prompter|format NAME", desc: "Copy a blank template pack." },
  { cmd: "python3 tools/check_video.py renders/final.mp4", desc: "Quality gate for a finished vertical Short." },
];

export default function DocsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-dark-surface text-dark-on-surface font-body antialiased">
      <Header />

      <main className="flex-1 max-w-7xl w-full mx-auto px-gutter-md sm:px-gutter-xl py-section flex flex-col gap-section">
        {/* Intro */}
        <section className="flex flex-col gap-gutter-md border-b border-dark-outline-variant pb-gutter-xl">
          <span className="font-label text-label-md text-dark-primary uppercase">OSSIVARA V2 · DOCUMENTATION</span>
          <h1 className="font-display text-display-md text-dark-on-surface tracking-tight">
            Studio Documentation
          </h1>
          <p className="font-body text-body-lg text-dark-on-surface-variant max-w-prose">
            A universal studio for AI-made short videos. Choose four swappable parts (story skill, visual
            style, prompt writer, delivery format) and an AI agent runs the job from topic to final FFmpeg
            assembly.
          </p>
          <div className="flex flex-wrap gap-gutter-md pt-gutter-sm">
            <a
              href={GITHUB}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-gutter-lg py-gutter-sm bg-dark-primary text-dark-on-primary rounded-xs font-headline text-label-lg uppercase tracking-wider hover:bg-dark-primary-container transition-colors duration-state-change"
            >
              View OSSIVARA-V2 on GitHub
            </a>
            <a
              href="/#how-it-works"
              className="inline-flex items-center justify-center px-gutter-lg py-gutter-sm bg-dark-surface-container border border-dark-outline-variant text-dark-on-surface rounded-xs font-headline text-label-lg uppercase tracking-wider hover:border-dark-primary hover:text-dark-primary transition-colors duration-state-change"
            >
              Back to Overview
            </a>
          </div>
        </section>

        {/* Requirements & Structure */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl border-b border-dark-outline-variant pb-gutter-xl">
          <div className="flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-md text-dark-on-surface">Requirements</h2>
            <ul className="list-disc pl-5 space-y-gutter-xs font-body text-body-md text-dark-on-surface-variant">
              <li>Python 3.9+</li>
              <li>FFmpeg and FFprobe (with libass for subtitles)</li>
              <li>An AI agent that can read files (Claude Code, Codex, or chat with CONTEXT.md)</li>
              <li>Your own tools for voiceover (e.g. ElevenLabs), image generation, and video generation</li>
              <li>Optional: <code className="text-dark-primary">pip install faster-whisper</code> for exact word timing</li>
            </ul>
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
        </section>

        {/* 8-Step Workflow */}
        <section className="flex flex-col gap-gutter-lg border-b border-dark-outline-variant pb-gutter-xl">
          <h2 className="font-headline text-headline-md text-dark-on-surface">The 8-Step Workflow</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
            {STEPS.map((step) => (
              <article key={step.n} className="bg-dark-surface-container-low border border-dark-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-dark-primary">{step.n}</span>
                <h3 className="font-title text-title-md text-dark-on-surface">{step.name}</h3>
                <p className="font-body text-body-md text-dark-on-surface-variant">{step.desc}</p>
              </article>
            ))}
          </div>
        </section>

        {/* CLI Reference */}
        <section className="flex flex-col gap-gutter-lg border-b border-dark-outline-variant pb-gutter-xl">
          <h2 className="font-headline text-headline-md text-dark-on-surface">CLI Command Reference</h2>
          <div className="flex flex-col gap-gutter-sm">
            {CLI_COMMANDS.map((item) => (
              <div key={item.cmd} className="bg-dark-surface-container-low border border-dark-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-xs">
                <code className="font-label text-label-md text-dark-primary break-all">{item.cmd}</code>
                <p className="font-body text-body-md text-dark-on-surface-variant">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 4 Swappable Parts & Built-in Packs */}
        <section className="flex flex-col gap-gutter-lg">
          <h2 className="font-headline text-headline-md text-dark-on-surface">4 Swappable Parts &amp; Built-in Packs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
            {PARTS.map((part) => (
              <article key={part.name} className="bg-dark-surface-container border border-dark-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-dark-primary">{part.meta}</span>
                <h3 className="font-title text-title-md text-dark-on-surface">{part.name}</h3>
                <p className="font-body text-body-md text-dark-on-surface-variant">{part.desc}</p>
              </article>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md pt-gutter-md">
            {PACKS.map((pack) => (
              <div key={pack.slug} className="bg-dark-surface-container-low border border-dark-outline-variant rounded-sm p-gutter-md flex flex-col gap-gutter-xs">
                <h4 className="font-title text-title-md text-dark-on-surface">{pack.name}</h4>
                <span className="font-label text-label-sm text-dark-primary">{pack.slug}</span>
                <p className="font-body text-body-md text-dark-on-surface-variant">{pack.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <FooterSection />
      <FloatingBackToTop />
    </div>
  );
}
