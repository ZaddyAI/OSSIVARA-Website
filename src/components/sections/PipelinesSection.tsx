"use client";

import { useState } from "react";
import Icon from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { PARTS, PACKS, PACKS_FEATURED } from "@/lib/constants";

export function PipelinesSection() {
  const [showAll, setShowAll] = useState(false);
  const [packFilter, setPackFilter] = useState<string>("all");

  const filteredPacks =
    packFilter === "all"
      ? PACKS
      : PACKS.filter((p) => p.slug.startsWith(`${packFilter}/`));

  const visiblePacks = showAll || packFilter !== "all"
    ? filteredPacks
    : filteredPacks.slice(0, PACKS_FEATURED);

  return (
    <section id="parts" className="max-w-7xl mx-auto px-gutter-xl py-section border-b border-dark-outline-variant">
      <Reveal className="flex flex-wrap items-end justify-between gap-gutter-md mb-gutter-xl">
        <h2 className="font-headline text-headline-lg text-dark-on-surface">4 Swappable Parts + Optional Director</h2>
        <p className="font-body text-body-md text-dark-on-surface-variant max-w-md">
          Mix and match four independent packs per film plus an optional fifth director pack.
          Nothing is locked to one look or one kind of story.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-gutter-md items-stretch mb-gutter-xl">
        {PARTS.map((part, idx) => (
          <Reveal key={part.name} delay={idx * 70} className="h-full">
            <article className="card-spotlight group bg-dark-surface-container border border-dark-outline-variant hover:border-dark-primary rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-sm h-full transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0_18px_45px_-24px_rgba(76,214,251,0.55)]">
              <div className="relative z-10 flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-dark-primary">{part.meta}</span>
                <h3 className="font-title text-title-lg text-dark-on-surface transition-colors duration-200 group-hover:text-dark-primary">
                  {part.name}
                </h3>
              </div>
              <p className="relative z-10 font-body text-body-md text-dark-on-surface-variant">{part.desc}</p>
            </article>
          </Reveal>
        ))}
      </div>

      <div id="packs" className="pt-gutter-xl border-t border-dark-outline-variant scroll-mt-20">
        <Reveal className="flex flex-wrap items-center justify-between gap-gutter-md mb-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <h3 className="font-headline text-headline-md text-dark-on-surface">Studio Packs</h3>
            <p className="font-body text-body-md text-dark-on-surface-variant">
              {PACKS.length} built-in packs across <code className="text-dark-primary">skills/</code>,{" "}
              <code className="text-dark-primary">styles/</code>,{" "}
              <code className="text-dark-primary">directors/</code>,{" "}
              <code className="text-dark-primary">prompters/</code>, and{" "}
              <code className="text-dark-primary">formats/</code> — all governed by{" "}
              <code className="text-dark-primary">rules/</code>. Add your own anytime with{" "}
              <code className="text-dark-primary">studio.py newpack</code>.
            </p>
          </div>
          {packFilter === "all" && (
            <button
              type="button"
              onClick={() => setShowAll(!showAll)}
              aria-expanded={showAll}
              className="btn-sheen group inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs bg-dark-surface-container border border-dark-outline-variant hover:border-dark-primary hover:text-dark-primary rounded-xs font-headline text-label-lg uppercase tracking-wider text-dark-primary transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[0_10px_28px_-12px_rgba(76,214,251,0.6)] active:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-primary"
            >
              <span>{showAll ? "Show fewer" : `View all ${PACKS.length} packs`}</span>
              <Icon
                name="expand_more"
                size="small"
                aria-hidden="true"
                className={`transition-transform duration-300 ${showAll ? "rotate-180" : ""}`}
              />
            </button>
          )}
        </Reveal>

        <div className="flex flex-wrap items-center gap-gutter-sm mb-gutter-lg" role="tablist" aria-label="Filter studio packs">
          {[
            { key: "all", label: "All" },
            { key: "skills", label: "Skills" },
            { key: "styles", label: "Styles" },
            { key: "directors", label: "Directors" },
            { key: "prompters", label: "Prompters" },
            { key: "formats", label: "Formats" },
          ].map((tab) => (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={packFilter === tab.key}
              onClick={() => setPackFilter(tab.key)}
              className={`px-gutter-md py-gutter-xs rounded-xs font-headline text-label-md uppercase tracking-wider transition-all duration-200 ease-out active:scale-95 ${
                packFilter === tab.key
                  ? "bg-dark-primary text-dark-on-primary shadow-[0_8px_22px_-10px_rgba(76,214,251,0.8)] scale-[1.03]"
                  : "bg-dark-surface-container text-dark-on-surface-variant hover:text-dark-on-surface hover:bg-dark-surface-container-high hover:-translate-y-0.5"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md items-stretch">
          {visiblePacks.map((pack, idx) => (
            <div
              key={pack.slug}
              style={{ animationDelay: `${Math.min(idx, 8) * 45}ms` }}
              className="animate-fade-up h-full"
            >
            <article
              className="group h-full bg-dark-surface-container-low border border-dark-outline-variant hover:border-dark-primary/70 hover:bg-dark-surface-container rounded-sm p-gutter-md flex flex-col gap-gutter-xs transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_16px_40px_-24px_rgba(76,214,251,0.5)]"
            >
              <div className="flex items-start justify-between gap-gutter-sm">
                <h4 className="font-title text-title-md text-dark-on-surface transition-colors duration-200 group-hover:text-dark-primary">
                  {pack.name}
                </h4>
                <Icon
                  name="north_east"
                  size="small"
                  aria-hidden="true"
                  className="text-dark-on-surface-variant opacity-0 -translate-x-1 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:text-dark-primary"
                />
              </div>
              <span className="font-label text-label-sm text-dark-primary break-all">{pack.slug}</span>
              <p className="font-body text-body-md text-dark-on-surface-variant">{pack.desc}</p>
            </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
