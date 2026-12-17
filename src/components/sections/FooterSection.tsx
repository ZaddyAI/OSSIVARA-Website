"use client";

import { GITHUB } from "@/lib/constants";

export function FooterSection() {
  return (
    <footer className="bg-dark-surface-container-lowest border-t border-dark-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-xl py-gutter-xl grid grid-cols-1 md:grid-cols-12 gap-gutter-xl">
        <div className="md:col-span-5 flex flex-col gap-gutter-xs">
          <span className="font-headline text-title-md text-dark-on-surface tracking-widest uppercase">
            OSSIVARA V2
          </span>
          <p className="font-body text-body-md text-dark-on-surface-variant max-w-sm">
            A universal studio for AI-made short videos. Four swappable packs, an 8-step agent
            workflow, and FFmpeg assembly under MIT.
          </p>
          <span className="font-label text-label-sm text-dark-on-surface-variant pt-gutter-sm">
            © 2026 OSSIVARA · MIT License
          </span>
        </div>

        <div className="md:col-span-3 flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-dark-primary">EXPLORE</span>
          <a href="#demos" className="font-body text-body-md text-dark-on-surface-variant hover:text-dark-primary">
            Demos
          </a>
          <a href="#how-it-works" className="font-body text-body-md text-dark-on-surface-variant hover:text-dark-primary">
            How to Generate
          </a>
          <a href="#parts" className="font-body text-body-md text-dark-on-surface-variant hover:text-dark-primary">
            4 Swappable Parts
          </a>
          <a href="#packs" className="font-body text-body-md text-dark-on-surface-variant hover:text-dark-primary">
            Studio Packs
          </a>
          <a href="#faq" className="font-body text-body-md text-dark-on-surface-variant hover:text-dark-primary">
            FAQ
          </a>
        </div>

        <div className="md:col-span-4 flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-dark-primary">RESOURCES</span>
          <a href="#how-it-works" className="font-body text-body-md text-dark-on-surface-variant hover:text-dark-primary">
            CLI &amp; Studio Structure
          </a>
          <a href="#changelog" className="font-body text-body-md text-dark-on-surface-variant hover:text-dark-primary">
            Changelog (v0.1.0)
          </a>
        </div>
      </div>
    </footer>
  );
}
