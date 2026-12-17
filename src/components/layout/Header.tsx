"use client";

import { useState } from "react";
import Icon from "@/components/ui/Icon";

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
          <a href="/#hero" className="flex items-center gap-gutter-sm shrink-0">
            <span className="font-headline text-title-md text-dark-on-surface tracking-widest uppercase">OSSIVARA</span>
            <span className="inline-flex items-center px-gutter-sm py-gutter-xs bg-dark-secondary-container text-dark-primary rounded-xs font-label text-label-md">
              <span>V2 · v0.1.0</span>
            </span>
          </a>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-gutter-lg">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-headline text-label-lg uppercase tracking-wider text-dark-on-surface-variant hover:text-dark-primary transition-colors duration-state-change"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-gutter-sm shrink-0">
            <a
              href="/#how-it-works"
              className="hidden sm:inline-flex items-center justify-center px-gutter-md py-gutter-xs bg-dark-primary text-dark-on-primary rounded-xs font-headline text-label-lg uppercase tracking-wider transition-colors duration-state-change hover:bg-dark-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-primary"
            >
              Get Started
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xs border border-dark-outline-variant bg-dark-surface-container text-dark-on-surface hover:border-dark-primary hover:text-dark-primary transition-colors duration-state-change"
            >
              <Icon name={mobileMenuOpen ? "close" : "menu"} size="base" />
            </button>
          </div>
        </div>

      </header>

      {mobileMenuOpen && (
        <div
          className="md:hidden fixed inset-0 z-50 w-full h-full bg-dark-surface-container-lowest flex flex-col justify-between"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="h-16 px-gutter-md border-b border-dark-outline-variant flex items-center justify-between shrink-0">
            <span className="font-headline text-title-md text-dark-on-surface tracking-widest uppercase">
              OSSIVARA
            </span>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex items-center justify-center w-10 h-10 rounded-xs border border-dark-outline-variant bg-dark-surface-container text-dark-on-surface hover:border-dark-primary hover:text-dark-primary transition-colors duration-state-change"
            >
              <Icon name="close" size="base" />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-gutter-md py-gutter-xl flex flex-col gap-gutter-md">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-gutter-sm border-b border-dark-outline-variant font-headline text-title-md uppercase tracking-wider text-dark-on-surface hover:text-dark-primary transition-colors duration-state-change"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="p-gutter-md border-t border-dark-outline-variant shrink-0">
            <a
              href="/#how-it-works"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full inline-flex items-center justify-center px-gutter-md py-gutter-sm bg-dark-primary text-dark-on-primary rounded-xs font-headline text-label-lg uppercase tracking-wider hover:bg-dark-primary-container transition-colors duration-state-change"
            >
              Get Started
            </a>
          </div>
        </div>
      )}
    </>
  );
}
