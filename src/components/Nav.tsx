const LINKS = [
  { label: "Demo", href: "#demo" },
  { label: "Engine", href: "#engine" },
  { label: "Workflow", href: "#workflow" },
  { label: "Skills", href: "#skills" },
  { label: "Pipelines", href: "#pipelines" },
];

export function Logo() {
  return (
    <a href="#top" className="group flex items-center gap-3">
      <span className="grid h-9 w-9 -skew-x-12 place-items-center bg-gold transition-transform group-hover:rotate-6">
        <svg viewBox="0 0 24 24" className="h-5 w-5 skew-x-12 fill-void">
          <polygon points="12,1.8 15,8.4 22.2,9.2 16.9,14.1 18.4,21.2 12,17.4 5.6,21.2 7.1,14.1 1.8,9.2 9,8.4" />
        </svg>
      </span>
      <span className="font-display text-lg tracking-wide">
        OSSIVARA<span className="text-gold">.</span>
      </span>
    </a>
  );
}

export default function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/70 bg-void/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5">
        <Logo />
        <nav className="hidden items-center gap-8 lg:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-mono text-[11px] font-bold tracking-[0.25em] text-mist transition-colors hover:text-gold"
            >
              {l.label.toUpperCase()}
            </a>
          ))}
        </nav>
        <a
          href="https://github.com/ZaddyAI/OSSIVARA"
          target="_blank"
          rel="noreferrer"
          className="inline-block -skew-x-12 bg-gold px-4 py-2 transition-transform hover:-translate-y-0.5"
        >
          <span className="inline-block skew-x-12 font-mono text-[11px] font-bold tracking-[0.2em] text-void">
            GITHUB ↗
          </span>
        </a>
      </div>
    </header>
  );
}
