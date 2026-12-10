const SPECS = [
  { k: "Format", v: "Vertical Short · 9:16" },
  { k: "Runtime", v: "64 seconds · 19 shots" },
  { k: "Audio", v: "Full narration + captions" },
  { k: "Rendered", v: "Remotion + neural TTS" },
];

const STILLS = [
  { src: "/stills/01-intro-star.jpg", caption: "Intro — trying to shine" },
  { src: "/stills/02-storm-boat.jpg", caption: "Storm — lost in the dark" },
  { src: "/stills/03-lighthouse.jpg", caption: "The beacon lights" },
  { src: "/stills/04-resolution.jpg", caption: "Resolution — home" },
];

export default function Demo() {
  return (
    <section id="demo" className="relative scroll-mt-24 py-24 md:py-32">
      <div className="bg-grid absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-7xl px-5">
        <div className="font-mono text-[11px] font-bold tracking-[0.35em] text-gold">
          01 — FIRST RESULT
        </div>
        <h2 className="mt-4 font-display uppercase leading-[0.95]">
          <span className="block text-5xl md:text-7xl">The Little Star</span>
          <span className="text-outline-gold block text-5xl md:text-7xl">Couldn't Shine</span>
        </h2>

        <div className="mt-14 grid items-start gap-10 lg:grid-cols-5">
          {/* player */}
          <div className="relative mx-auto w-full max-w-sm lg:col-span-2">
            <div className="absolute -left-2 -top-2 z-10 h-5 w-5 border-l-2 border-t-2 border-gold" />
            <div className="absolute -bottom-2 -right-2 z-10 h-5 w-5 border-b-2 border-r-2 border-gold" />
            <div className="border border-line bg-panel p-2 shadow-[0_0_60px_rgba(109,92,255,0.25)]">
              <video
                controls
                preload="metadata"
                poster="/stills/01-intro-star.jpg"
                src="/demo/the-little-star.mp4"
                className="aspect-[9/16] w-full bg-black object-cover"
              />
            </div>
            <div className="mt-3 text-center font-mono text-[10px] tracking-[0.3em] text-mist">
              ▶ PRESS PLAY — SOUND ON
            </div>
          </div>

          {/* blurb + specs */}
          <div className="lg:col-span-3">
            <p className="text-lg leading-relaxed text-mist">
              A tiny golden star believes he isn't special… because he can't
              shine as brightly as the others. Then a storm swallows the sky,
              a little boat is lost below — and the smallest light in the
              universe decides to give everything it has.
            </p>
            <p className="mt-4 leading-relaxed text-mist">
              Our first end-to-end result: engine-written production package,
              code-animated film, neural narration timed to the cut. Every
              beat below was generated inside this workspace.
            </p>

            <dl className="mt-10">
              {SPECS.map((s) => (
                <div
                  key={s.k}
                  className="flex items-baseline justify-between border-b border-line/70 py-3"
                >
                  <dt className="font-mono text-[11px] font-bold uppercase tracking-[0.25em] text-gold">
                    {s.k}
                  </dt>
                  <dd className="text-sm text-white/90">{s.v}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="https://github.com/ZaddyAI/OSSIVARA/tree/updates/demo"
                target="_blank"
                rel="noreferrer"
                className="inline-block -skew-x-12 bg-gold px-6 py-3.5 transition-transform hover:-translate-y-0.5"
              >
                <span className="inline-block skew-x-12 font-mono text-[11px] font-bold tracking-[0.2em] text-void">
                  FULL DEMO PAGE ↗
                </span>
              </a>
              <a
                href="https://github.com/ZaddyAI/OSSIVARA/tree/updates/projects/shorts/The%20Little%20Star%20That%20Couldnt%20Shine"
                target="_blank"
                rel="noreferrer"
                className="inline-block -skew-x-12 border border-white/25 px-6 py-3.5 transition-colors hover:border-gold/70 hover:text-gold"
              >
                <span className="inline-block skew-x-12 font-mono text-[11px] font-bold tracking-[0.2em] text-white">
                  PRODUCTION PACKAGE ↗
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* stills */}
        <div className="mt-16 grid grid-cols-2 gap-3 md:grid-cols-4">
          {STILLS.map((s) => (
            <figure key={s.src} className="group">
              <div className="overflow-hidden border border-line">
                <img
                  src={s.src}
                  alt={s.caption}
                  className="aspect-[9/16] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <figcaption className="mt-2 font-mono text-[10px] uppercase tracking-[0.25em] text-mist">
                {s.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
