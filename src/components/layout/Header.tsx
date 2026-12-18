"use client";

import { useState } from "react";
import Icon from "@/components/ui/Icon";
import { STUDIO_VERSION } from "@/lib/constants";

function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
    >
      <rect width="32" height="32" rx="8" fill="#0b1520" />
      <circle cx="16" cy="16" r="7" fill="none" stroke="#4cd6fb" strokeWidth="2.5" />
    </svg>
  );
}

const NAV_LINKS = [
  { href: "/#demos", label: "Demos" },
  { href: "/#how-it-works", label: "How It Works" },
  { href: "/#parts", label: "Parts" },
  { href: "/#packs", label: "Packs" },
  { href: "/#faq", label: "FAQ" },
  { href: "/#changelog", label: "Changelog" },
  { href: "/docs", label: "Docs" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <header className="w-full border-b border-dark-outline-variant bg-dark-surface/95 backdrop-blur-sm sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-xl h-16 flex items-center justify-between gap-gutter-md sm:gap-gutter-lg">
          <a href="/#hero" className="group flex items-center gap-gutter-sm shrink-0" aria-label="OSSIVARA home">
            <LogoMark className="md:hidden transition-transform duration-500 group-hover:rotate-90" />
            <span className="hidden md:inline font-headline text-title-md text-dark-on-surface tracking-widest uppercase transition-colors duration-300 group-hover:text-dark-primary">OSSIVARA</span>
            <span className="hidden md:inline-flex items-center px-gutter-sm py-gutter-xs bg-dark-secondary-container text-dark-primary rounded-xs font-label text-label-md transition-colors duration-300 group-hover:bg-dark-primary group-hover:text-dark-on-primary">
              <span>V2 · {STUDIO_VERSION}</span>
            </span>
          </a>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-gutter-lg">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="nav-link font-headline text-label-lg uppercase tracking-wider text-dark-on-surface-variant hover:text-dark-primary transition-colors duration-state-change"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-gutter-sm shrink-0">
            <a
              href="/#how-it-works"
              className="group btn-sheen hidden sm:inline-flex items-center justify-center px-gutter-md py-gutter-xs bg-dark-primary text-dark-on-primary rounded-xs font-headline text-label-lg uppercase tracking-wider transition-all duration-300 ease-out hover:bg-dark-primary-container hover:-translate-y-0.5 hover:shadow-[0_10px_28px_-10px_rgba(76,214,251,0.7)] active:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-primary"
            >
              Get Started
              <Icon
                name="arrow_forward"
                size="small"
                aria-hidden="true"
                className="ml-1 transition-transform duration-300 group-hover:translate-x-0.5"
              />
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xs border border-dark-outline-variant bg-dark-surface-container text-dark-on-surface hover:border-dark-primary hover:text-dark-primary hover:bg-dark-surface-container-high hover:scale-105 active:scale-95 transition-all duration-200"
            >
              <Icon name={mobileMenuOpen ? "close" : "menu"} size="base" />
            </button>
          </div>
        </div>

      </header>

      {mobileMenuOpen && (
        <div
          className="md:hidden fixed inset-0 z-50 w-full h-full bg-dark-surface-container-lowest flex flex-col justify-between animate-backdrop-in"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="h-16 px-gutter-md border-b border-dark-outline-variant flex items-center justify-between shrink-0">
            <a
              href="/#hero"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="OSSIVARA home"
              className="inline-flex items-center group"
            >
              <LogoMark className="transition-transform duration-500 group-hover:rotate-90" />
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex items-center justify-center w-10 h-10 rounded-xs border border-dark-outline-variant bg-dark-surface-container text-dark-on-surface hover:border-dark-primary hover:text-dark-primary hover:scale-105 active:scale-95 transition-all duration-200"
            >
              <Icon name="close" size="base" />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-gutter-md py-gutter-xl flex flex-col gap-gutter-md">
            {NAV_LINKS.map((link, index) => (
              <div
                key={link.href}
                style={{ animationDelay: `${index * 45}ms` }}
                className="animate-fade-up"
              >
                <a
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="group flex items-center gap-gutter-md py-gutter-sm border-b border-dark-outline-variant font-headline text-title-md uppercase tracking-wider text-dark-on-surface hover:text-dark-primary hover:translate-x-1.5 transition-all duration-200"
                >
                  <span className="font-label text-label-md text-dark-primary tabular-nums shrink-0">
                    {String(index + 1).padStart(2, "0")}.
                  </span>
                  <span>{link.label}</span>
                  <Icon
                    name="arrow_forward"
                    size="small"
                    aria-hidden="true"
                    className="ml-auto opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200"
                  />
                </a>
              </div>
            ))}
          </nav>

          <div className="p-gutter-md border-t border-dark-outline-variant shrink-0">
            <a
              href="/#how-it-works"
              onClick={() => setMobileMenuOpen(false)}
              className="btn-sheen w-full inline-flex items-center justify-center px-gutter-md py-gutter-sm bg-dark-primary text-dark-on-primary rounded-xs font-headline text-label-lg uppercase tracking-wider hover:bg-dark-primary-container active:scale-[0.98] transition-all duration-200"
            >
              Get Started
            </a>
          </div>
        </div>
      )}
    </>
  );
}
