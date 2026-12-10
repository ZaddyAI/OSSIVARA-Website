const FEATURES = [
  {
    title: "Dynamic Discovery",
    body: "Skills, templates, pipelines, tools and rules are found at runtime. Drop a file in — the engine picks it up. Nothing is hard-coded.",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" />
        <path d="M12 12 L18 6" />
      </>
    ),
  },
  {
    title: "Pluggable AI",
    body: "Claude, OpenAI, OpenRouter free models, Gemini, DeepSeek or a local Ollama. Swap providers in studio.toml — keys stay in .env.",
    icon: (
      <>
        <path d="M9 2v6M15 2v6M6 8h12v3a6 6 0 0 1-12 0V8zM12 17v5" />
      </>
    ),
  },
  {
    title: "Preview Gate",
    body: "A rough cut must be watched and approved before export unlocks — and any regen immediately re-locks it. What you approved is what ships.",
    icon: (
      <>
        <path d="M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6l7-3z" />
        <path d="M9 12l2 2 4-4" />
      </>
    ),
  },
  {
    title: "Auto-Resume",
    body: "Stage 3 died at 2 a.m.? Produce resumes at the first incomplete stage instead of redoing finished work. Script changes invalidate safely.",
    icon: (
      <>
        <path d="M20 12a8 8 0 1 1-2.3-5.6" />
        <path d="M20 3v5h-5" />
      </>
    ),
  },
  {
    title: "Job Ledger",
    body: "Every generation call is recorded — prompt, model, output, status, retries, errors. Failed jobs retry safely; successes are never repeated.",
    icon: (
      <>
        <path d="M8 6h13M8 12h13M8 18h13" />
        <path d="M3.5 6l1 1 2-2M3.5 12l1 1 2-2M3.5 18l1 1 2-2" />
      </>
    ),
  },
  {
    title: "Decision Record",
    body: "Model, skills, tools, assets, rules and approvals live in one hand-editable production-config.json per project. CLI flags override it.",
    icon: (
      <>
        <path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h13" />
        <circle cx="16" cy="6" r="2" />
        <circle cx="10" cy="12" r="2" />
        <circle cx="19" cy="18" r="2" />
      </>
    ),
  },
];

export default function Features() {
  return (
    <section id="features" className="scroll-mt-24 border-y border-line bg-abyss/50 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5">
        <div className="font-mono text-[11px] font-bold tracking-[0.35em] text-gold">
          02 — WHY OSSIVARA
        </div>
        <h2 className="mt-4 max-w-3xl font-display uppercase leading-[0.95]">
          <span className="block text-5xl md:text-6xl">Built like a</span>
          <span className="block text-5xl text-gold md:text-6xl">Universe.</span>
        </h2>
        <p className="mt-6 max-w-2xl leading-relaxed text-mist">
          Not one tool — a whole production universe of skills, engines and
          gates that stay out of your way until you need them.
        </p>

        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <article
              key={f.title}
              className="group relative border border-line bg-panel/60 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-gold/60"
            >
              <div className="flex items-start justify-between">
                <span className="font-mono text-xs font-bold text-gold">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-7 w-7 text-neon transition-colors group-hover:text-gold"
                >
                  {f.icon}
                </svg>
              </div>
              <h3 className="mt-8 font-display text-xl uppercase tracking-wide">{f.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-mist">{f.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
