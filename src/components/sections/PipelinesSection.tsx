"use client";

import { useState } from "react";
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
      <div className="flex flex-wrap items-end justify-between gap-gutter-md mb-gutter-xl">
        <h2 className="font-headline text-headline-lg text-dark-on-surface">4 Swappable Parts</h2>
        <p className="font-body text-body-md text-dark-on-surface-variant max-w-md">
          Mix and match four independent packs per film. Nothing is locked to one look or one kind
          of story.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch mb-gutter-xl">
        {PARTS.map((part) => (
          <article key={part.name} className="bg-dark-surface-container border border-dark-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-sm h-full">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-dark-primary">{part.meta}</span>
              <h3 className="font-title text-title-lg text-dark-on-surface">{part.name}</h3>
            </div>
            <p className="font-body text-body-md text-dark-on-surface-variant">{part.desc}</p>
          </article>
        ))}
      </div>

      <div id="packs" className="pt-gutter-xl border-t border-dark-outline-variant scroll-mt-20">
        <div className="flex flex-wrap items-center justify-between gap-gutter-md mb-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <h3 className="font-headline text-headline-md text-dark-on-surface">Studio Packs</h3>
            <p className="font-body text-body-md text-dark-on-surface-variant">
              {PACKS.length} built-in packs across <code className="text-dark-primary">skills/</code>,{" "}
              <code className="text-dark-primary">styles/</code>,{" "}
              <code className="text-dark-primary">prompters/</code>, and{" "}
              <code className="text-dark-primary">formats/</code>. Add your own anytime with{" "}
              <code className="text-dark-primary">studio.py newpack</code>.
            </p>
          </div>
          {packFilter === "all" && (
            <button
              type="button"
              onClick={() => setShowAll(!showAll)}
              aria-expanded={showAll}
              className="px-gutter-md py-gutter-xs bg-dark-surface-container border border-dark-outline-variant hover:border-dark-primary rounded-xs font-headline text-label-lg uppercase tracking-wider text-dark-primary transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-primary"
            >
              {showAll ? "Show fewer" : `View all ${PACKS.length} packs`}
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-gutter-sm mb-gutter-lg" role="tablist" aria-label="Filter studio packs">
          {[
            { key: "all", label: "All" },
            { key: "skills", label: "Skills" },
            { key: "styles", label: "Styles" },
            { key: "prompters", label: "Prompters" },
            { key: "formats", label: "Formats" },
          ].map((tab) => (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={packFilter === tab.key}
              onClick={() => setPackFilter(tab.key)}
              className={`px-gutter-md py-gutter-xs rounded-xs font-headline text-label-md uppercase tracking-wider transition-colors duration-state-change ${
                packFilter === tab.key
                  ? "bg-dark-primary text-dark-on-primary"
                  : "bg-dark-surface-container text-dark-on-surface-variant hover:text-dark-on-surface hover:bg-dark-surface-container-high"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md items-stretch">
          {visiblePacks.map((pack) => (
            <div key={pack.slug} className="bg-dark-surface-container-low border border-dark-outline-variant rounded-sm p-gutter-md flex flex-col gap-gutter-xs">
              <h4 className="font-title text-title-md text-dark-on-surface">{pack.name}</h4>
              <span className="font-label text-label-sm text-dark-primary">{pack.slug}</span>
              <p className="font-body text-body-md text-dark-on-surface-variant">{pack.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
