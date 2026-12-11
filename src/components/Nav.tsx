"use client";

import { useCallback, useEffect, useState } from "react";
import { SECTIONS, SITE_META, DEMO_FILM } from "@/lib/constants";
import Logo from "@/components/Logo";

const HEADER_LINKS = SECTIONS.filter((section) => section.id !== "hero");

function playDemoFilm() {
  const hero = document.getElementById("hero");
  hero?.scrollIntoView({ behavior: "smooth", block: "start" });
  window.setTimeout(() => {
    window.dispatchEvent(new CustomEvent("playHeroFilm"));
  }, 420);
}

export default function Nav({ children }: { children: React.ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("hero");

  /* Scroll spy for the rail + header active states. */
  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const marker = window.scrollY + window.innerHeight * 0.35;
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;

      if (atBottom) {
        setActiveSection(SECTIONS[SECTIONS.length - 1].id);
        return;
      }

      let current: string = SECTIONS[0].id;
      for (const section of SECTIONS) {
        const el = document.getElementById(section.id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= marker) current = section.id;
      }
      setActiveSection(current);
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  /* Lock the page behind the mobile menu; Escape closes it. */
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [mobileMenuOpen]);

  const goTo = useCallback((id: string) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
  }, []);

  return (
    <div className="min-h-screen flex">
      {/* Persistent Left Vertical Rail (desktop only) */}
      <aside className="hidden lg:flex w-16 shrink-0 min-h-screen bg-dark-surface-container-lowest border-r border-dark-outline-variant flex-col items-center justify-between py-gutter-lg sticky top-0 self-start z-30">
        <Logo variant="rail" />

        <nav
          aria-label="Section progress"
          className="flex flex-col items-center gap-gutter-md"
        >
          {SECTIONS.map((section) => {
            const active = activeSection === section.id;
            return (
              <a
                key={section.id}
                href={`#${section.id}`}
                aria-label={section.label}
                aria-current={active ? "true" : undefined}
                onClick={() => goTo(section.id)}
                className="group relative flex h-5 w-5 items-center justify-center"
              >
                <span
                  className={`block rounded-full transition-all duration-300 ease-[cubic-bezier(0.2,0,0,1)] ${
                    active
                      ? "h-2.5 w-2.5 bg-dark-primary shadow-[0_0_0_4px_rgba(76,214,251,0.14),0_0_18px_rgba(76,214,251,0.55)]"
                      : "h-2 w-2 border border-dark-outline bg-transparent group-hover:scale-125 group-hover:border-dark-primary"
                  }`}
                  aria-hidden="true"
                />
                <span className="pointer-events-none absolute left-full ml-3 whitespace-nowrap rounded-xs border border-dark-outline-variant bg-dark-surface-container px-gutter-sm py-1 font-label text-label-sm uppercase tracking-wider text-dark-on-surface opacity-0 shadow-lg transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 -translate-x-1">
                  {section.label}
                </span>
              </a>
            );
          })}
        </nav>

        <div className="flex flex-col items-center gap-gutter-xs">
          <span className="font-label text-label-sm text-dark-on-surface-variant tabular-nums">
            {SITE_META.version}
          </span>
        </div>
      </aside>

      {/* Main Content Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Minimal Header */}
        <header className="w-full border-b border-dark-outline-variant bg-dark-surface/80 backdrop-blur-xl sticky top-0 z-40">
          <div className="max-w-7xl mx-auto px-gutter-xl h-16 flex items-center justify-between gap-gutter-lg">
            <div className="flex items-center gap-gutter-sm">
              <Logo variant="header" />
              <span className="inline-flex items-center px-gutter-sm py-gutter-xs bg-dark-secondary-container text-dark-primary rounded-xs font-label text-label-md">
                <span className="font-label text-label-md">{SITE_META.version}</span>
              </span>
            </div>

            <nav
              aria-label="Primary navigation"
              className="hidden lg:flex items-center gap-gutter-lg"
            >
              {HEADER_LINKS.map((link) => {
                const active = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    aria-current={active ? "true" : undefined}
                    onClick={() => goTo(link.id)}
                    className={`nav-link font-headline text-label-lg uppercase tracking-wider transition-colors duration-state-change hover:text-dark-primary ${
                      active ? "text-dark-on-surface" : "text-dark-on-surface-variant"
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </nav>

            <div className="flex items-center gap-gutter-sm">
              <button
                type="button"
                onClick={playDemoFilm}
                className="glow-primary hidden sm:inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs bg-dark-primary text-dark-on-primary rounded-xs font-headline text-label-lg uppercase tracking-wider hover:bg-dark-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-primary"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  play_arrow
                </span>
                <span>Watch Film</span>
              </button>

              {/* Mobile menu toggle */}
              <button
                type="button"
                className="lg:hidden inline-flex items-center justify-center w-9 h-9 bg-dark-surface-container text-dark-on-surface border border-dark-outline-variant rounded-xs hover:border-dark-primary hover:text-dark-primary transition-colors duration-state-change"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-nav"
              >
                <span
                  className={`material-symbols-outlined transition-transform duration-300 ${
                    mobileMenuOpen ? "rotate-90" : "rotate-0"
                  }`}
                  aria-hidden="true"
                >
                  {mobileMenuOpen ? "close" : "menu"}
                </span>
              </button>
            </div>
          </div>

        </header>

        {/* Mobile menu — rendered outside the blurred header so the backdrop
            covers the page instead of being clipped by the header's
            backdrop-filter containing block. */}
        {mobileMenuOpen && (
          <div className="lg:hidden fixed inset-x-0 top-16 bottom-0 z-50">
            <div
              className="fade-in absolute inset-0 bg-dark-surface-container-lowest/80 backdrop-blur-sm"
              onClick={() => setMobileMenuOpen(false)}
              aria-hidden="true"
            />

            <nav
              id="mobile-nav"
              aria-label="Mobile navigation"
              className="menu-in relative max-h-full overflow-y-auto overscroll-contain border-t border-dark-outline-variant bg-dark-surface-container-lowest/95 backdrop-blur-xl px-gutter-md pb-gutter-lg pt-gutter-sm shadow-[0_24px_60px_-24px_rgba(0,0,0,0.9)]"
            >
              <div className="flex flex-col">
                {HEADER_LINKS.map((link, index) => {
                  const active = activeSection === link.id;
                  return (
                    <a
                      key={link.id}
                      href={`#${link.id}`}
                      aria-current={active ? "true" : undefined}
                      onClick={() => goTo(link.id)}
                      className={`group flex items-center justify-between gap-gutter-md border-b border-dark-outline-variant/70 py-gutter-md transition-colors duration-state-change ${
                        active
                          ? "text-dark-primary"
                          : "text-dark-on-surface hover:text-dark-primary"
                      }`}
                    >
                      <span className="flex items-center gap-gutter-md">
                        <span className="font-label text-label-sm tabular-nums text-dark-primary/70">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="font-headline text-title-lg uppercase tracking-wider">
                          {link.label}
                        </span>
                      </span>
                      <span
                        className={`material-symbols-outlined text-[18px] transition-transform duration-300 ${
                          active
                            ? "translate-x-0 text-dark-primary"
                            : "-translate-x-1 text-dark-on-surface-variant/60 group-hover:translate-x-0 group-hover:text-dark-primary"
                        }`}
                        aria-hidden="true"
                      >
                        {active ? "radio_button_checked" : "arrow_outward"}
                      </span>
                    </a>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  playDemoFilm();
                }}
                className="glow-primary mt-gutter-lg inline-flex w-full items-center justify-center gap-gutter-sm bg-dark-primary px-gutter-lg py-gutter-md rounded-xs font-headline text-label-lg uppercase tracking-wider text-dark-on-primary hover:bg-dark-primary-container"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  play_arrow
                </span>
                <span>Watch Film</span>
              </button>

              <div className="mt-gutter-lg flex items-center justify-between gap-gutter-sm">
                <span className="font-label text-label-sm text-dark-on-surface-variant">
                  {DEMO_FILM.title}
                </span>
                <span className="font-label text-label-sm text-dark-primary tabular-nums">
                  {SITE_META.version}
                </span>
              </div>
            </nav>
          </div>
        )}

        {children}
      </div>
    </div>
  );
}
