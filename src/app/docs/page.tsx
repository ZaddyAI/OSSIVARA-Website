"use client";

import Icon from "@/components/ui/Icon";
import { Header } from "@/components/layout/Header";
import { FooterSection } from "@/components/sections/FooterSection";
import { FloatingBackToTop } from "@/components/layout/FloatingBackToTop";
import { Reveal } from "@/components/ui/Reveal";
import { PACKS, PARTS, RULES, STEPS, STUDIO_TREE, STUDIO_VERSION } from "@/lib/constants";

const CLI_COMMANDS = [
  { cmd: "python3 studio.py list", desc: "Show all packs and films in the studio." },
  {
    cmd: "python3 studio.py new FILM --skill S --style Y --prompter P[,P2] --format F [--director D]",
    desc: "Create films/FILM/ with film.json and notes.md; --director adds an optional director pack.",
  },
  {
    cmd: "python3 studio.py context FILM",
    desc: "Build films/FILM/CONTEXT.md (STUDIO.md + rules/ + chosen packs + shotlist + credits + notes) for your AI agent.",
  },
  {
    cmd: "python3 studio.py check FILM",
    desc: "Verify packs, pack files, rules limits, voices, shotlist timing and shotlist vs flow_animation.md / prompts.md; list required credits.",
  },
  {
    cmd: "python3 studio.py cast FILM --speakers narrator,hero",
    desc: "Write voices.json with one locked ElevenLabs voice per speaker.",
  },
  {
    cmd: "python3 studio.py voice FILM",
    desc: "Stitch audio/segments/* into audio/voice.mp3 (loudness matched, speaker-change gaps) and tag words.json with speakers.",
  },
  {
    cmd: "python3 studio.py assemble FILM [--music none|auto|file.mp3]",
    desc: "Join clips + voice, burn captions and credits, mix audio, write renders/final.mp4 and caption.srt.",
  },
  {
    cmd: "python3 studio.py newpack skill|style|director|prompter|format NAME",
    desc: "Copy a blank template pack.",
  },
  { cmd: "python3 tools/check_video.py renders/final.mp4", desc: "Quality gate for a finished vertical Short." },
];

export default function DocsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-dark-surface text-dark-on-surface font-body antialiased">
      <Header />

      <main className="flex-1 max-w-7xl w-full mx-auto px-gutter-md sm:px-gutter-xl py-section flex flex-col gap-section">
        {/* Intro */}
        <section className="border-b border-dark-outline-variant pb-gutter-xl">
          <Reveal className="flex flex-col gap-gutter-md">
            <span className="font-label text-label-md text-dark-primary uppercase">
              OSSIVARA V2 · DOCUMENTATION · {STUDIO_VERSION}
            </span>
            <h1 className="font-display text-display-md tracking-tight text-dark-on-surface">
              Studio <span className="text-gradient-primary">Documentation</span>
            </h1>
            <p className="font-body text-body-lg text-dark-on-surface-variant max-w-prose">
              A universal studio for AI-made short videos. Choose four swappable parts (story skill, visual
              style, prompt writer, delivery format) plus an optional director, and an AI agent runs the job
              from topic to final FFmpeg assembly. Every pack conflict is settled by{" "}
              <code className="text-dark-primary">rules/</code> and checked by{" "}
              <code className="text-dark-primary">studio.py check</code>.
            </p>
            <div className="flex flex-wrap gap-gutter-md pt-gutter-sm">
              <a
                href="/#how-it-works"
                className="group btn-sheen inline-flex items-center gap-gutter-xs justify-center px-gutter-lg py-gutter-sm bg-dark-surface-container border border-dark-outline-variant text-dark-on-surface rounded-xs font-headline text-label-lg uppercase tracking-wider transition-all duration-300 ease-out hover:border-dark-primary hover:text-dark-primary hover:-translate-y-0.5 hover:shadow-[0_12px_32px_-16px_rgba(76,214,251,0.6)] active:translate-y-0"
              >
                <Icon
                  name="arrow_back"
                  size="small"
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:-translate-x-1"
                />
                Back to Overview
              </a>
            </div>
          </Reveal>
        </section>

        {/* Requirements & Structure */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl border-b border-dark-outline-variant pb-gutter-xl">
          <Reveal className="flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-md text-dark-on-surface">Requirements</h2>
            <ul className="list-disc pl-5 space-y-gutter-sm font-body text-body-md text-dark-on-surface-variant marker:text-dark-primary">
              {[
                "Python 3.9+",
                "FFmpeg and FFprobe (with libass for subtitles)",
                "An AI agent that can read files (Claude Code, Codex, or chat with CONTEXT.md)",
                "Your own tools for voiceover (e.g. ElevenLabs MCP for multi-voice casts), image generation, and video generation",
                "Optional: ElevenLabs MCP (uvx elevenlabs-mcp) with your API key for per-speaker character voices",
                "Optional: pip install faster-whisper for exact word timing",
              ].map((item) => (
                <li key={item} className="transition-colors duration-200 hover:text-dark-on-surface">
                  {item}
                </li>
              ))}
            </ul>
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
        </section>

        {/* 8-Step Workflow */}
        <section className="flex flex-col gap-gutter-lg border-b border-dark-outline-variant pb-gutter-xl">
          <Reveal>
            <h2 className="font-headline text-headline-md text-dark-on-surface">The 8-Step Workflow</h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
            {STEPS.map((step, idx) => (
              <Reveal key={step.n} delay={idx * 60} className="h-full">
                <article className="card-spotlight group bg-dark-surface-container-low border border-dark-outline-variant hover:border-dark-primary rounded-md p-gutter-md flex flex-col gap-gutter-xs h-full transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_16px_40px_-24px_rgba(76,214,251,0.55)]">
                  <span className="relative z-10 font-label text-label-md text-dark-primary transition-transform duration-300 group-hover:scale-110 origin-left">
                    {step.n}
                  </span>
                  <h3 className="relative z-10 font-title text-title-md text-dark-on-surface transition-colors duration-200 group-hover:text-dark-primary">
                    {step.name}
                  </h3>
                  <p className="relative z-10 font-body text-body-md text-dark-on-surface-variant">{step.desc}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* CLI Reference */}
        <section className="flex flex-col gap-gutter-lg border-b border-dark-outline-variant pb-gutter-xl">
          <Reveal>
            <h2 className="font-headline text-headline-md text-dark-on-surface">CLI Command Reference</h2>
          </Reveal>
          <div className="flex flex-col gap-gutter-sm">
            {CLI_COMMANDS.map((item, idx) => (
              <Reveal key={item.cmd} delay={Math.min(idx, 6) * 45}>
                <div className="group bg-dark-surface-container-low border border-dark-outline-variant hover:border-dark-primary/70 hover:bg-dark-surface-container rounded-md p-gutter-md flex flex-col gap-gutter-xs transition-all duration-300 ease-out hover:translate-x-1 hover:shadow-[0_14px_36px_-24px_rgba(76,214,251,0.5)]">
                  <code className="font-label text-label-md text-dark-primary break-all transition-colors duration-200">
                    {item.cmd}
                  </code>
                  <p className="font-body text-body-md text-dark-on-surface-variant">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Rules Authority */}
        <section className="flex flex-col gap-gutter-lg border-b border-dark-outline-variant pb-gutter-xl">
          <Reveal className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-md text-dark-on-surface">Rules Authority</h2>
            <p className="font-body text-body-md text-dark-on-surface-variant max-w-prose">
              <code className="text-dark-primary">rules/</code> sits above every pack and is copied into{" "}
              <code className="text-dark-primary">CONTEXT.md</code>. Precedence: rules → format → style → skill
              → director → prompter. The tighter numeric limit wins, and machine-readable parts in{" "}
              <code className="text-dark-primary">rules.json</code> are enforced by{" "}
              <code className="text-dark-primary">studio.py check</code>.
            </p>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md">
            {RULES.map((rule, idx) => (
              <Reveal key={rule.file} delay={Math.min(idx, 6) * 55} className="h-full">
                <div className="card-spotlight group bg-dark-surface-container-low border border-dark-outline-variant hover:border-dark-primary rounded-sm p-gutter-md flex flex-col gap-gutter-xs h-full transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_16px_40px_-24px_rgba(76,214,251,0.55)]">
                  <code className="relative z-10 font-label text-label-md text-dark-primary break-all">
                    {rule.file}
                  </code>
                  <p className="relative z-10 font-body text-body-md text-dark-on-surface-variant">{rule.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Swappable Parts & Built-in Packs */}
        <section className="flex flex-col gap-gutter-lg">
          <Reveal>
            <h2 className="font-headline text-headline-md text-dark-on-surface">
              4 Swappable Parts + Optional Director &amp; Built-in Packs
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-gutter-md">
            {PARTS.map((part, idx) => (
              <Reveal key={part.name} delay={idx * 60} className="h-full">
                <article className="card-spotlight group bg-dark-surface-container border border-dark-outline-variant hover:border-dark-primary rounded-md p-gutter-md flex flex-col gap-gutter-xs h-full transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_16px_40px_-24px_rgba(76,214,251,0.55)]">
                  <span className="relative z-10 font-label text-label-sm text-dark-primary">{part.meta}</span>
                  <h3 className="relative z-10 font-title text-title-md text-dark-on-surface transition-colors duration-200 group-hover:text-dark-primary">
                    {part.name}
                  </h3>
                  <p className="relative z-10 font-body text-body-md text-dark-on-surface-variant">{part.desc}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md pt-gutter-md">
            {PACKS.map((pack, idx) => (
              <Reveal key={pack.slug} delay={Math.min(idx, 6) * 45} className="h-full">
                <div className="group bg-dark-surface-container-low border border-dark-outline-variant hover:border-dark-primary/70 hover:bg-dark-surface-container rounded-sm p-gutter-md flex flex-col gap-gutter-xs h-full transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_16px_40px_-24px_rgba(76,214,251,0.5)]">
                  <h4 className="font-title text-title-md text-dark-on-surface transition-colors duration-200 group-hover:text-dark-primary">
                    {pack.name}
                  </h4>
                  <span className="font-label text-label-sm text-dark-primary break-all">{pack.slug}</span>
                  <p className="font-body text-body-md text-dark-on-surface-variant">{pack.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      </main>

      <FooterSection />
      <FloatingBackToTop />
    </div>
  );
}
