"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { PATCH_POSTS, PATCH_FILTERS, type PatchPost } from "@/lib/changelogs";
import { CHANGELOG_SECTION } from "@/lib/constants";
import VideoPlayer from "@/components/video/VideoPlayer";
import Icon from "@/components/Icon";
import type { PlayerTrack } from "@/components/video/useVideoEngine";

const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

function legacyCopy(text: string) {
  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.top = "-9999px";
  area.style.opacity = "0";
  document.body.appendChild(area);
  area.select();
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  }
  document.body.removeChild(area);
  return ok;
}

export default function PatchNotes() {
  const [filter, setFilter] = useState("all");
  const [activePost, setActivePost] = useState<PatchPost | null>(null);
  const [shareUrl, setShareUrl] = useState("");
  const [copied, setCopied] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const copyTimer = useRef<number | null>(null);

  const filtered = useMemo(
    () =>
      filter === "all"
        ? Object.values(PATCH_POSTS)
        : Object.values(PATCH_POSTS).filter((post) => post.category === filter),
    [filter],
  );

  const orderedPosts = Object.values(PATCH_POSTS);
  const postIndex = activePost
    ? orderedPosts.findIndex((post) => post.id === activePost.id)
    : -1;

  const openPost = useCallback((id: string, updateHash = true) => {
    const post = PATCH_POSTS[id];
    if (!post) return;

    const focused = document.activeElement;
    if (
      focused instanceof HTMLElement &&
      !panelRef.current?.contains(focused)
    ) {
      returnFocusRef.current = focused;
    }

    const url = `${window.location.origin}${window.location.pathname}#${id}`;
    setActivePost(post);
    setShareUrl(url);
    setCopied(false);

    if (updateHash) {
      window.history.replaceState(null, "", `#${id}`);
    }
  }, []);

  const closePost = useCallback(() => {
    setActivePost(null);
    setCopied(false);
    window.history.replaceState(
      null,
      "",
      `${window.location.pathname}${window.location.search}`,
    );
    const target = returnFocusRef.current;
    returnFocusRef.current = null;
    if (target?.isConnected) {
      window.setTimeout(() => target.focus({ preventScroll: true }), 0);
    }
  }, []);

  /* Deep links: open the matching patch on first load and on hash changes. */
  useEffect(() => {
    const syncFromHash = () => {
      const id = window.location.hash.replace(/^#/, "");
      if (id && PATCH_POSTS[id]) openPost(id, false);
    };

    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, [openPost]);

  /* Lock page scroll — only the drawer body scrolls. */
  useEffect(() => {
    if (!activePost) return;

    const { body, documentElement } = document;
    const previousOverflow = body.style.overflow;
    const previousPadding = body.style.paddingRight;
    const scrollbarGap = window.innerWidth - documentElement.clientWidth;

    body.style.overflow = "hidden";
    if (scrollbarGap > 0) body.style.paddingRight = `${scrollbarGap}px`;
    closeButtonRef.current?.focus({ preventScroll: true });

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closePost();
        return;
      }
      /* Focus trap: keep Tab cycling inside the drawer panel. */
      if (event.key === "Tab" && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);

    return () => {
      body.style.overflow = previousOverflow;
      body.style.paddingRight = previousPadding;
      document.removeEventListener("keydown", onKey);
    };
  }, [activePost, closePost]);

  useEffect(
    () => () => {
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
    },
    [],
  );

  const copyLink = useCallback(async () => {
    const url =
      shareUrl ||
      (activePost
        ? `${window.location.origin}${window.location.pathname}#${activePost.id}`
        : window.location.href);

    let ok = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(url);
        ok = true;
      }
    } catch {
      ok = false;
    }
    if (!ok) ok = legacyCopy(url);

    if (ok) {
      setCopied(true);
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
      copyTimer.current = window.setTimeout(() => setCopied(false), 1800);
    }
  }, [activePost, shareUrl]);

  return (
    <>
      <section id="patch-notes" className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-xl py-section scroll-mt-16">
        <div className="flex flex-wrap items-end justify-between gap-gutter-md mb-gutter-lg">
          <div className="flex flex-col gap-gutter-xs" data-reveal>
            <span className="font-label text-label-md text-dark-primary">
              {CHANGELOG_SECTION.eyebrow}
            </span>
            <h2 className="font-headline text-headline-lg text-dark-on-surface">
              {CHANGELOG_SECTION.headline}
            </h2>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="w-full mb-gutter-xl" data-reveal style={delay(160)}>
          <div
            role="tablist"
            aria-label="Changelog categories"
            className="flex flex-wrap items-center gap-gutter-sm border-b border-dark-outline-variant pb-gutter-md"
          >
            {PATCH_FILTERS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  data-filter={tab.id}
                  aria-selected={active}
                  tabIndex={active ? 0 : -1}
                  onClick={() => setFilter(tab.id)}
                  className={
                    active
                      ? "patch-tab px-gutter-md py-gutter-xs bg-dark-primary text-dark-on-primary rounded-xs font-headline text-label-lg uppercase tracking-wider transition-colors duration-state-change"
                      : "patch-tab px-gutter-md py-gutter-xs bg-dark-surface-container text-dark-on-surface-variant rounded-xs font-headline text-label-lg uppercase tracking-wider transition-colors duration-state-change hover:text-dark-on-surface hover:bg-dark-surface-container-high"
                  }
                >
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Patch Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
          {filtered.map((post, index) => (
            <article
              key={post.id}
              data-category={post.category}
              data-component-id="card-action"
              data-component-type="card"
              data-component-variant="action"
              role="button"
              tabIndex={0}
              aria-label={`Read ${post.title}`}
              onClick={() => openPost(post.id)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  openPost(post.id);
                }
              }}
              data-reveal
              style={delay(index * 80)}
              className="lift-card patch-card group cursor-pointer bg-dark-surface-container border border-dark-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md h-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-primary"
            >
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span
                    className={
                      post.category === "patch"
                        ? "inline-flex items-center px-gutter-sm py-gutter-xs bg-dark-secondary-container text-dark-primary rounded-xs font-label text-label-md"
                        : "inline-flex items-center px-gutter-sm py-gutter-xs bg-dark-surface-container-high text-dark-on-surface rounded-xs font-label text-label-md"
                    }
                  >
                    {post.tag}
                  </span>
                  <span className="font-label text-label-md text-dark-on-surface-variant tabular-nums">
                    {post.date}
                  </span>
                </div>
                <h3 className="font-title text-title-lg text-dark-on-surface transition-colors duration-state-change group-hover:text-dark-primary">
                  {post.title}
                </h3>
                <p className="font-body text-body-md text-dark-on-surface-variant">
                  {post.description}
                </p>
              </div>
              <footer className="pt-gutter-sm border-t border-dark-outline-variant flex items-center justify-between">
                <span className="font-label text-label-md text-dark-primary">READ MORE</span>
                <Icon name="arrow_forward" className="arrow-slide text-[20px] text-dark-primary" />
              </footer>
            </article>
          ))}
        </div>
      </section>

      {/* right slide-over patch drawer */}
      {activePost && (
        <div
          className="fade-in fixed inset-0 z-50 flex justify-end bg-dark-surface-container-lowest/75 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-title"
          onClick={closePost}
        >
          <div
            ref={panelRef}
            className="drawer-in flex h-[100dvh] w-full max-w-4xl flex-col border-l border-light-outline-variant bg-light-surface text-light-on-surface"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Drawer Top Bar — actions grouped top-right */}
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm border-b border-light-outline-variant px-gutter-lg py-gutter-md">
              <span className="font-label text-label-sm uppercase tracking-wider text-light-on-surface-variant">
                {activePost.tag}
              </span>
              <div className="flex items-center gap-gutter-sm">
                <button
                  type="button"
                  onClick={copyLink}
                  className="inline-flex items-center gap-gutter-xs rounded-xs border border-light-outline-variant px-gutter-md py-gutter-xs font-label text-label-md uppercase text-light-on-surface-variant transition-colors duration-state-change hover:border-light-primary hover:text-light-primary"
                >
                  <span>{copied ? "COPIED" : "COPY LINK"}</span>
                  <Icon name={copied ? "check" : "link"} className="text-[16px]" />
                </button>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closePost}
                  className="inline-flex items-center gap-gutter-xs rounded-xs bg-dark-surface-container-lowest px-gutter-md py-gutter-xs font-headline text-label-md uppercase tracking-wider text-dark-on-surface transition-colors duration-state-change hover:bg-dark-primary hover:text-dark-on-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
                >
                  <Icon name="close" className="text-[16px]" />
                  <span>CLOSE</span>
                </button>
              </div>
            </div>

            {/* Drawer Body — the only scroll container */}
            <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-gutter-lg py-gutter-lg sm:px-gutter-xl">
              <div className="flex flex-col gap-gutter-lg">
                <div className="flex flex-col gap-gutter-xs">
                  <h2
                    id="drawer-title"
                    className="font-display text-headline-lg uppercase tracking-tight text-light-on-surface"
                  >
                    {activePost.title}
                  </h2>
                  <span className="font-label text-label-md uppercase text-light-primary">
                    {activePost.subtitle}
                  </span>
                </div>

                <p className="font-body text-body-lg text-light-on-surface-variant">
                  {activePost.intro}
                </p>

                {activePost.media && activePost.media.length > 0 && (() => {
                  const tracks: PlayerTrack[] = activePost.media.map((item, index) => ({
                    id: `${activePost.id}-${index}`,
                    title: item.label,
                    src: item.src,
                    poster: item.poster,
                    aspect: item.portrait ? "9:16" : "16:9",
                    downloadName: item.label.toLowerCase().includes("animatic")
                      ? "the-little-star-animatic.mp4"
                      : "the-little-star-16x9.mp4",
                  }));

                  return (
                    <VideoPlayer
                      tracks={tracks}
                      project="THE LITTLE STAR"
                      gallery
                      autoPlay={false}
                      downloadName="the-little-star-16x9.mp4"
                    />
                  );
                })()}

                <div className="flex flex-col gap-gutter-lg">
                  {activePost.sections.map((section, sectionIndex) => (
                    <div key={sectionIndex} className="flex flex-col gap-gutter-sm">
                      <h3 className="font-display text-headline-md uppercase text-light-on-surface">
                        {section.heading}
                      </h3>
                      <ul className="flex list-disc flex-col gap-gutter-xs pl-gutter-lg font-body text-body-lg leading-relaxed text-light-on-surface-variant">
                        {section.items.map((item, itemIndex) => (
                          <li key={itemIndex}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <nav
                  aria-label="More patch notes"
                  className="flex items-center justify-between gap-gutter-sm border-t border-light-outline-variant pt-gutter-md"
                >
                  <button
                    type="button"
                    disabled={postIndex <= 0}
                    onClick={() => orderedPosts[postIndex - 1] && openPost(orderedPosts[postIndex - 1].id)}
                    className="inline-flex items-center gap-gutter-xs rounded-xs border border-light-outline-variant px-gutter-md py-gutter-xs font-label text-label-md uppercase text-light-on-surface-variant transition-colors hover:border-light-primary hover:text-light-primary disabled:pointer-events-none disabled:opacity-40"
                  >
                    <Icon name="arrow_forward" className="rotate-180 text-[16px]" />
                    <span>Previous</span>
                  </button>
                  <a
                    href="#patch-notes"
                    onClick={closePost}
                    className="font-label text-label-md uppercase text-light-on-surface-variant transition-colors hover:text-light-primary"
                  >
                    All patch notes
                  </a>
                  <button
                    type="button"
                    disabled={postIndex >= orderedPosts.length - 1}
                    onClick={() => orderedPosts[postIndex + 1] && openPost(orderedPosts[postIndex + 1].id)}
                    className="inline-flex items-center gap-gutter-xs rounded-xs border border-light-outline-variant px-gutter-md py-gutter-xs font-label text-label-md uppercase text-light-on-surface-variant transition-colors hover:border-light-primary hover:text-light-primary disabled:pointer-events-none disabled:opacity-40"
                  >
                    <span>Next</span>
                    <Icon name="arrow_forward" className="text-[16px]" />
                  </button>
                </nav>

                <div className="flex items-center justify-between gap-gutter-md border-t border-light-outline-variant pt-gutter-md">
                  <span className="font-label text-label-sm uppercase tracking-wider text-light-on-surface-variant">
                    OSSIVARA • PATCH NOTES
                  </span>
                  <span className="font-label text-label-sm tabular-nums text-light-primary">
                    {activePost.date}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )
}

<span role="status" aria-live="polite" className="sr-only">
  {copied ? "Link copied to clipboard" : ""}
</span>
    </>
  );
}
