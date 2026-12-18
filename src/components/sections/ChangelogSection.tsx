"use client";

import { useEffect, useState } from "react";
import {
  CHANGELOG,
  CHANGELOG_FEATURED,
  CHANGELOG_FILTERS,
  CHANGELOG_ORDER,
  STUDIO_VERSION,
} from "@/lib/constants";
import Icon from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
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
        <Reveal className="flex flex-wrap items-end justify-between gap-gutter-md mb-gutter-lg">
          <h2 className="font-headline text-headline-lg text-dark-on-surface">Changelog · {STUDIO_VERSION}</h2>
          {activeFilter === "all" && (
            <button
              type="button"
              id="toggle-changelog-btn"
              onClick={() => setShowAll(!showAll)}
              aria-expanded={showAll}
              className="group inline-flex items-center gap-gutter-xs font-label text-label-md text-dark-primary transition-all duration-200 hover:gap-gutter-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-primary"
            >
              <span className="relative">
                {showAll ? "Show fewer" : `Show all ${CHANGELOG.length} updates`}
                <span className="absolute left-0 -bottom-0.5 h-px w-full origin-left scale-x-0 bg-dark-primary transition-transform duration-300 group-hover:scale-x-100" />
              </span>
              <Icon
                name="expand_more"
                size="small"
                aria-hidden="true"
                className={`transition-transform duration-300 ${showAll ? "rotate-180" : ""}`}
              />
            </button>
          )}
        </Reveal>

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
              className={`px-gutter-md py-gutter-xs rounded-xs font-headline text-label-lg uppercase tracking-wider transition-all duration-200 ease-out active:scale-95 ${
                activeFilter === filter.key
                  ? "bg-dark-primary text-dark-on-primary shadow-[0_8px_22px_-10px_rgba(76,214,251,0.8)] scale-[1.03]"
                  : "bg-dark-surface-container text-dark-on-surface-variant hover:text-dark-on-surface hover:bg-dark-surface-container-high hover:-translate-y-0.5"
              }`}
            >
              <span>{filter.label}</span>
            </button>
          ))}
        </div>

        <div
          key={`${activeFilter}-${showAll ? "all" : "featured"}`}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch"
        >
          {visibleEntries.map((entry, idx) => (
            <div
              key={entry.id}
              style={{ animationDelay: `${Math.min(idx, 7) * 60}ms` }}
              className="animate-fade-up h-full"
            >
            <article
              data-category={entry.category}
              onClick={() => handleOpenPatch(entry.id)}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleOpenPatch(entry.id);
                }
              }}
              className="patch-card card-spotlight group h-full cursor-pointer bg-dark-surface-container border border-dark-outline-variant hover:border-dark-primary rounded-md p-gutter-md flex flex-col justify-between gap-gutter-md transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0_22px_55px_-26px_rgba(76,214,251,0.6)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-primary"
            >
              <div className="relative z-10 flex flex-col gap-gutter-sm">
                <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                  <span className="inline-flex items-center px-gutter-sm py-gutter-xs bg-dark-secondary-container text-dark-primary rounded-xs font-label text-label-md transition-colors duration-300 group-hover:bg-dark-primary group-hover:text-dark-on-primary">
                    {entry.badge}
                  </span>
                  <span className="font-label text-label-md text-dark-on-surface-variant tabular-nums">
                    {entry.meta}
                  </span>
                </div>
                <h3 className="font-title text-title-lg text-dark-on-surface group-hover:text-dark-primary transition-colors duration-200">{entry.title}</h3>
                <p className="font-body text-body-md text-dark-on-surface-variant">{entry.desc}</p>
              </div>
              <footer className="relative z-10 pt-gutter-sm border-t border-dark-outline-variant">
                <div className="flex items-center">
                  <div className="inline-flex grow-0 group-hover:grow group-focus-visible:grow items-center justify-between gap-gutter-sm rounded-xs bg-dark-secondary-container px-gutter-sm py-gutter-xs font-label text-label-md text-dark-primary group-hover:bg-dark-primary group-hover:text-dark-on-primary group-focus-visible:bg-dark-primary group-focus-visible:text-dark-on-primary transition-all duration-300 ease-out">
                    <span>READ MORE</span>
                    <Icon
                      name="arrow_forward"
                      aria-hidden="true"
                      className="transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-focus-visible:translate-x-0.5"
                    />
                  </div>
                </div>
              </footer>
            </article>
            </div>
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
