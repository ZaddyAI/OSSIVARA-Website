"use client";

import { useEffect, useState } from "react";
import { SECTIONS } from "../../lib/constants";

export function Rail() {
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const updateActiveSection = () => {
      const viewportMarker = window.innerHeight * 0.35;
      let current = "";

      for (const section of SECTIONS) {
        const el = document.getElementById(section.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= viewportMarker) {
          current = section.id;
        }
      }

      // If near the very bottom of the page, highlight the last section
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        current = SECTIONS[SECTIONS.length - 1]?.id || current;
      }

      setActiveId(current);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  const activeIndex = SECTIONS.findIndex((s) => s.id === activeId);

  return (
    <aside
      className="w-16 shrink-0 min-h-screen bg-dark-surface-container-lowest border-r border-dark-outline-variant hidden sm:flex flex-col items-center justify-between py-gutter-lg sticky top-0 self-start z-30"
      aria-label="Section navigation"
    >
        <a href="#hero" className="flex flex-col items-center gap-gutter-xs group" aria-label="OSSIVARA Home">
          <div className="w-9 h-9 rounded-xs flex items-center justify-center">
            <svg width="20" height="20" viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <circle cx="16" cy="16" r="7" fill="none" stroke="#38d6c8" strokeWidth="2.5" />
            </svg>
          </div>
          <span className="font-label text-label-sm text-dark-on-surface-variant tracking-widest">OSV</span>
        </a>

      <nav aria-label="Section progress" className="flex flex-col items-center gap-gutter-md">
        {SECTIONS.map((section, idx) => {
          const isActive = section.id === activeId;
          const isPassed = activeIndex > idx;
          return (
            <a
              key={section.id}
              href={`#${section.id}`}
              aria-label={section.label}
              title={section.label}
              aria-current={isActive ? "location" : undefined}
              className="p-1.5 group relative flex items-center justify-center"
            >
              <span
                className={`block rounded-full transition-all duration-state-change ${
                  isActive
                    ? "w-3 h-3 bg-dark-primary ring-4 ring-dark-primary/20"
                    : isPassed
                    ? "w-2 h-2 bg-dark-primary/60 group-hover:bg-dark-primary"
                    : "w-2 h-2 border border-dark-outline group-hover:border-dark-primary"
                }`}
              />
            </a>
          );
        })}
      </nav>

      <div
        className={`w-2 h-2 rounded-full transition-colors duration-state-change ${
          activeIndex === SECTIONS.length - 1 ? "bg-dark-primary" : "bg-dark-outline-variant"
        }`}
        aria-hidden="true"
      />
    </aside>
  );
}
