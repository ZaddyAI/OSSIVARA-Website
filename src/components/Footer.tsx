import { Logo } from "./Nav";

const SITE_LINKS = [
  { label: "Demo Film", href: "#demo" },
  { label: "Engine", href: "#engine" },
  { label: "Workflow", href: "#workflow" },
  { label: "Skills", href: "#skills" },
  { label: "Pipelines", href: "#pipelines" },
];

const PROJECT_LINKS = [
  { label: "GitHub Repository", href: "https://github.com/ZaddyAI/OSSIVARA" },
  { label: "Demo Showcase", href: "https://github.com/ZaddyAI/OSSIVARA/tree/updates/demo" },
  { label: "Changelog", href: "https://github.com/ZaddyAI/OSSIVARA/blob/updates/CHANGELOG.md" },
  { label: "Engine Docs", href: "https://github.com/ZaddyAI/OSSIVARA/tree/updates/studio/docs" },
];

export default function Footer() {
  return (
    <>
      {/* CTA */}
      <section className="relative overflow-hidden border-t border-line py-28 text-center">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(109,92,255,0.22),transparent_65%)]" />
        <div className="bg-stars absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-4xl px-5">
          <h2 className="font-display uppercase leading-[0.95]">
            <span className="block text-5xl md:text-7xl">Make your</span>
            <span className="block text-5xl text-gold md:text-7xl">First Short.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl leading-relaxed text-mist">
            Drop a script in <span className="font-mono text-white">scripts/</span> and
            say the words — or run the engine yourself:
          </p>
          <div className="mx-auto mt-8 w-fit border border-line bg-black/70 px-6 py-4 font-mono text-sm text-white/90">
            <span className="text-gold">$</span> tools\studio.cmd produce{" "}
            <span className="text-neon">&lt;your-script&gt;</span>
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href="https://github.com/ZaddyAI/OSSIVARA"
              target="_blank"
              rel="noreferrer"
              className="inline-block -skew-x-12 bg-gold px-8 py-4 transition-transform hover:-translate-y-0.5"
            >
              <span className="inline-block skew-x-12 font-mono text-xs font-bold tracking-[0.2em] text-void">
                GET ON GITHUB ↗
              </span>
            </a>
            <a
              href="#demo"
              className="inline-block -skew-x-12 border border-white/25 px-8 py-4 transition-colors hover:border-gold/70 hover:text-gold"
            >
              <span className="inline-block skew-x-12 font-mono text-xs font-bold tracking-[0.2em] text-white">
                REWATCH THE DEMO
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* footer */}
      <footer className="border-t border-line bg-abyss/70">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-4">
          <div className="md:col-span-2">
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-mist">
              An intelligent universe of visual storytelling — AI Shorts, AI
              Dramas and experimental formats, produced by a discoverable,
              skill-native engine.
            </p>
            <p className="mt-6 text-xs leading-relaxed text-mist/80">
              Film-style library by{" "}
              <a
                href="https://github.com/lemomo-ai/lemo-opuscar"
                target="_blank"
                rel="noreferrer"
                className="text-white/80 underline decoration-gold/60 underline-offset-4 hover:text-gold"
              >
                Lemomo — Lemo-Opuscar
              </a>
              . Zelva pipeline by{" "}
              <a
                href="https://www.youtube.com/@ZelvaStudio"
                target="_blank"
                rel="noreferrer"
                className="text-white/80 underline decoration-gold/60 underline-offset-4 hover:text-gold"
              >
                Warden AI
              </a>{" "}
              — style source: Zelva Studio on YouTube.
            </p>
          </div>
          <nav>
            <h3 className="font-mono text-[11px] font-bold tracking-[0.3em] text-gold">SITE</h3>
            <ul className="mt-5 space-y-3">
              {SITE_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-sm text-mist transition-colors hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <nav>
            <h3 className="font-mono text-[11px] font-bold tracking-[0.3em] text-gold">PROJECT</h3>
            <ul className="mt-5 space-y-3">
              {PROJECT_LINKS.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm text-mist transition-colors hover:text-white"
                  >
                    {l.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="border-t border-line/70">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-5 font-mono text-[11px] tracking-widest text-mist/70">
            <span>© 2026 OSSIVARA — BUILT WITH ITS OWN ENGINE</span>
            <span>v0.1.0 · NEXT.JS</span>
          </div>
        </div>
      </footer>
    </>
  );
}
