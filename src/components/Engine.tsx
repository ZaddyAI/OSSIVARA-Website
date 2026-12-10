const CHECKS = [
  "Runtime discovery — nothing hard-coded",
  "Preview gate — export locked until approved",
  "Auto-resume — never redo finished stages",
  "Job ledger — every generation recorded",
];

const TERMINAL: { text: string; kind: "cmd" | "ok" | "dim" }[] = [
  { text: "$ tools\\studio.cmd doctor", kind: "cmd" },
  { text: "✓ 13 skills · 4 pipelines · keys set", kind: "ok" },
  { text: "$ tools\\studio.cmd produce TheLittleStar --provider gemini", kind: "cmd" },
  { text: "✓ script  ✓ characters  ✓ storyboard", kind: "ok" },
  { text: "✓ audio   ✓ assembly — package complete", kind: "ok" },
  { text: "$ tools\\studio.cmd preview \"The Little Star\" --approve", kind: "cmd" },
  { text: "✓ approved — export unlocked", kind: "ok" },
  { text: "$ tools\\studio.cmd export \"The Little Star\"", kind: "cmd" },
  { text: "✓ final master rendered", kind: "ok" },
];

const STEPS = [
  { n: "01", title: "Drop a script", body: "Any .md or .txt into scripts/. Title, format and aspect are read from its header." },
  { n: "02", title: "Produce", body: "The engine writes the refined script, character locks, storyboard prompts, audio sheet and assembly plan." },
  { n: "03", title: "Generate media", body: "Veo, Kling, ElevenLabs or your stack of choice — clips and voice land in the project folders." },
  { n: "04", title: "Preview & approve", body: "Watch the rough cut. Fix one shot or one stage with regen. Approve only what you actually saw." },
  { n: "05", title: "Export", body: "Final masters render in the project folder — locked until your preview is approved." },
];

export default function Engine() {
  return (
    <section id="engine" className="relative scroll-mt-24 overflow-hidden py-24 md:py-32">
      <div className="bg-stars absolute inset-0 opacity-50" />
      <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-violet/20 blur-[140px]" />
      <div className="relative mx-auto max-w-7xl px-5">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <div className="font-mono text-[11px] font-bold tracking-[0.35em] text-gold">
              03 — THE ENGINE
            </div>
            <h2 className="mt-4 font-display uppercase leading-[0.95]">
              <span className="block text-5xl md:text-6xl">From script</span>
              <span className="text-outline block text-5xl md:text-6xl">To screen.</span>
            </h2>
            <p className="mt-6 max-w-xl leading-relaxed text-mist">
              One command turns a script into a complete production package —
              then walks it through media generation, preview and a locked
              export. Headless CLI or Python SDK, no agent required.
            </p>
            <ul className="mt-8 space-y-3">
              {CHECKS.map((c) => (
                <li key={c} className="flex items-center gap-3 text-sm text-white/90">
                  <span className="font-mono font-bold text-gold">✓</span>
                  {c}
                </li>
              ))}
            </ul>
          </div>

          {/* terminal */}
          <div className="border border-line bg-black/70 shadow-[0_0_80px_rgba(109,92,255,0.22)]">
            <div className="flex items-center gap-2 border-b border-line px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
              <span className="ml-3 font-mono text-[11px] tracking-widest text-mist">
                ossivara — studio engine
              </span>
            </div>
            <div className="space-y-2.5 overflow-x-auto p-5 font-mono text-[13px] leading-relaxed">
              {TERMINAL.map((l, i) => (
                <div
                  key={i}
                  className={
                    l.kind === "cmd"
                      ? "whitespace-nowrap text-white"
                      : "whitespace-nowrap text-emerald-300/90"
                  }
                >
                  {l.text}
                </div>
              ))}
              <div className="pt-1 text-gold">$ ▌</div>
            </div>
          </div>
        </div>

        {/* workflow */}
        <div id="workflow" className="mt-28 scroll-mt-28">
          <div className="font-mono text-[11px] font-bold tracking-[0.35em] text-gold">
            WORKFLOW
          </div>
          <h3 className="mt-4 font-display text-4xl uppercase md:text-5xl">
            Five steps. <span className="text-gold">Zero chaos.</span>
          </h3>
          <div className="mt-12 grid gap-4 md:grid-cols-3 xl:grid-cols-5">
            {STEPS.map((s, i) => (
              <article key={s.n} className="relative border border-line bg-panel/60 p-6">
                <div className="text-outline-gold font-display text-5xl">{s.n}</div>
                <h4 className="mt-5 font-display text-lg uppercase tracking-wide">{s.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-mist">{s.body}</p>
                {i < STEPS.length - 1 && (
                  <span className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 font-display text-xl text-gold xl:block">
                    →
                  </span>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
