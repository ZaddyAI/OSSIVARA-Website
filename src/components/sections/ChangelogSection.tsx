"use client";

import { useEffect, useState } from "react";
import {
  CHANGELOG,
  CHANGELOG_FEATURED,
  CHANGELOG_FILTERS,
  CHANGELOG_ORDER,
} from "@/lib/constants";
import Icon from "@/components/ui/Icon";
import { PatchDrawer } from "@/components/layout/PatchDrawer";

export function ChangelogSection() {
  const [showAll, setShowAll] = useState(false);
  const [activeFilter, setActiveFilter] = useState("all");
  const [openPatchId, setOpenPatchId] = useState<string | null>(null);

  useEffect(() => {
    const syncFromUrl = () => {
      const params = new URLSearchParams(window.location.search);
      const updateParam = params.get("update");
      if (updateParam && CHANGELOG_ORDER.includes(updateParam)) {
        setOpenPatchId(updateParam);
      }
    };
    syncFromUrl();
    window.addEventListener("popstate", syncFromUrl);
    return () => window.removeEventListener("popstate", syncFromUrl);
  }, []);

  const filteredEntries =
    activeFilter === "all"
      ? CHANGELOG
      : CHANGELOG.filter((entry) => entry.category === activeFilter);

  const visibleEntries =
    showAll || activeFilter !== "all"
      ? filteredEntries
      : filteredEntries.slice(0, CHANGELOG_FEATURED);

  const handleOpenPatch = (id: string) => {
    window.history.pushState({}, "", `/?update=${id}#changelog`);
    setOpenPatchId(id);
  };

  const handleCloseDrawer = () => {
    window.history.pushState({}, "", "/#changelog");
    setOpenPatchId(null);
  };

  return (
    <>
      <section id="changelog" className="max-w-7xl mx-auto px-gutter-xl py-section border-b border-dark-outline-variant">
        <div className="flex flex-wrap items-end justify-between gap-gutter-md mb-gutter-lg">
          <h2 className="font-headline text-headline-lg text-dark-on-surface">Changelog · v0.1.0</h2>
          {activeFilter === "all" && (
            <button
              type="button"
              id="toggle-changelog-btn"
              onClick={() => setShowAll(!showAll)}
              aria-expanded={showAll}
              className="font-label text-label-md text-dark-primary hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-primary"
            >
              {showAll ? "Show fewer" : `Show all ${CHANGELOG.length} updates`}
            </button>
          )}
        </div>

        <div
          role="tablist"
          aria-label="Changelog categories"
          className="flex flex-wrap items-center gap-gutter-sm border-b border-dark-outline-variant pb-gutter-md mb-gutter-xl"
        >
          {CHANGELOG_FILTERS.map((filter) => (
            <button
              key={filter.key}
              type="button"
              role="tab"
              data-filter={filter.key}
              aria-selected={activeFilter === filter.key}
              tabIndex={activeFilter === filter.key ? 0 : -1}
              onClick={() => setActiveFilter(filter.key)}
              className={`px-gutter-md py-gutter-xs rounded-xs font-headline text-label-lg uppercase tracking-wider transition-colors duration-state-change ${
                activeFilter === filter.key
                  ? "bg-dark-primary text-dark-on-primary"
                  : "bg-dark-surface-container text-dark-on-surface-variant hover:text-dark-on-surface hover:bg-dark-surface-container-high"
              }`}
            >
              <span>{filter.label}</span>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
          {visibleEntries.map((entry) => (
            <article
              key={entry.id}
              data-category={entry.category}
              onClick={() => handleOpenPatch(entry.id)}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleOpenPatch(entry.id);
                }
              }}
              className="patch-card cursor-pointer bg-dark-surface-container border border-dark-outline-variant hover:border-dark-primary rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md h-full transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-primary"
            >
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="inline-flex items-center px-gutter-sm py-gutter-xs bg-dark-secondary-container text-dark-primary rounded-xs font-label text-label-md">
                    {entry.badge}
                  </span>
                  <span className="font-label text-label-md text-dark-on-surface-variant tabular-nums">
                    {entry.meta}
                  </span>
                </div>
                <h3 className="font-title text-title-lg text-dark-on-surface">{entry.title}</h3>
                <p className="font-body text-body-md text-dark-on-surface-variant">{entry.desc}</p>
              </div>
              <footer className="pt-gutter-sm border-t border-dark-outline-variant flex items-center justify-between">
                <span className="font-label text-label-md text-dark-primary">READ MORE</span>
                <Icon name="arrow_forward" aria-hidden="true" />
              </footer>
            </article>
          ))}
        </div>
      </section>

      <PatchDrawer
        postId={openPatchId ?? undefined}
        closeDrawer={handleCloseDrawer}
        onSelectPatch={handleOpenPatch}
      />
    </>
  );
}
