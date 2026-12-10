const STATS = [
  { value: "13", label: "Trainable skills" },
  { value: "4", label: "Production pipelines" },
  { value: "6+", label: "AI providers" },
  { value: "64s", label: "First film — done" },
];

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen flex-col justify-center overflow-hidden pt-16">
      {/* background film + grades */}
      <div className="absolute inset-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="/stills/01-intro-star.jpg"
          src="/demo/the-little-star.mp4"
          className="h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-void/80 via-void/40 to-void" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(6,7,20,0.55)_75%)]" />
        <div className="bg-stars absolute inset-0 opacity-70" />
        <div className="absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-violet/25 blur-[120px]" />
        <div className="absolute -right-24 bottom-1/4 h-80 w-80 rounded-full bg-gold/15 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-24 text-center">
        <div className="mb-8 inline-block -skew-x-12 border border-gold/40 bg-gold/10 px-5 py-2">
          <span className="inline-block skew-x-12 font-mono text-[11px] font-bold tracking-[0.35em] text-gold">
            SCRIPT-TO-VIDEO ENGINE
          </span>
        </div>

        <h1 className="font-display uppercase leading-[0.92]">
          <span className="block text-[11vw] text-white md:text-[6.5rem]">An Intelligent</span>
          <span className="block bg-gradient-to-r from-gold via-amber-300 to-neon bg-clip-text text-[11vw] text-transparent md:text-[6.5rem]">
            Universe
          </span>
          <span className="text-outline block text-[11vw] md:text-[6.5rem]">Of Visual Storytelling</span>
        </h1>

        <p className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-mist md:text-lg">
          OSSIVARA is a production universe for AI Shorts and Dramas — a
          runtime-discovered engine with trainable skills, pluggable
          providers and a preview-gated render path.
          <span className="text-white"> Drop a script. Get a film.</span>
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a href="#demo" className="inline-block -skew-x-12 bg-gold px-8 py-4 transition-transform hover:-translate-y-0.5">
            <span className="inline-block skew-x-12 font-mono text-xs font-bold tracking-[0.2em] text-void">
              ▶ WATCH THE FIRST FILM
            </span>
          </a>
          <a
            href="#engine"
            className="inline-block -skew-x-12 border border-white/25 bg-white/5 px-8 py-4 backdrop-blur transition-all hover:border-gold/70 hover:text-gold"
          >
            <span className="inline-block skew-x-12 font-mono text-xs font-bold tracking-[0.2em] text-white">
              EXPLORE THE ENGINE
            </span>
          </a>
        </div>

        <div className="mx-auto mt-20 grid max-w-4xl grid-cols-2 gap-8 border-t border-line/80 pt-10 md:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label}>
              <div className="font-display text-4xl text-gold md:text-5xl">{s.value}</div>
              <div className="mt-2 font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-mist">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const MARQUEE_ITEMS = [
  "AI Shorts",
  "AI Dramas",
  "Script-to-Video Engine",
  "13 Trainable Skills",
  "Preview-Gated Exports",
  "Auto-Resume",
  "Generation-Job Ledger",
  "Nothing Hard-Coded",
];

export function Marquee() {
  const row = (key: string) => (
    <div key={key} className="flex shrink-0 items-center">
      {MARQUEE_ITEMS.map((item) => (
        <span key={`${key}-${item}`} className="flex items-center">
          <span className="px-6 font-display text-sm uppercase tracking-widest text-mist">
            {item}
          </span>
          <span className="text-gold">✦</span>
        </span>
      ))}
    </div>
  );
  return (
    <div className="overflow-hidden border-y border-line bg-abyss/90 py-4">
      <div className="flex w-max animate-marquee">
        {row("a")}
        {row("b")}
      </div>
    </div>
  );
}
