"use client";

import { useEffect, useState } from "react";
import Icon from "@/components/ui/Icon";
import { MediaViewer } from "@/components/ui/MediaViewer";
import { CHANGELOG, CHANGELOG_ORDER } from "@/lib/constants";

interface PatchDrawerProps {
  postId?: string;
  closeDrawer: () => void;
  onSelectPatch: (id: string) => void;
}

export function PatchDrawer({ postId, closeDrawer, onSelectPatch }: PatchDrawerProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!postId) return;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDrawer();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [postId, closeDrawer]);

  const post = postId ? CHANGELOG.find((entry) => entry.id === postId) : null;

  if (!post || !postId) {
    return null;
  }

  const idx = CHANGELOG_ORDER.indexOf(postId);
  const prevDisabled = idx <= 0;
  const nextDisabled = idx < 0 || idx >= CHANGELOG_ORDER.length - 1;

  const navigatePatch = (nextId: string) => {
    setCopied(false);
    onSelectPatch(nextId);
  };

  const handleCopyLink = () => {
    const url = `${window.location.origin}/?update=${postId}#changelog`;
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      id="patch-drawer-backdrop"
      className="fixed inset-0 z-50 bg-dark-surface-container-lowest/75 backdrop-blur-sm flex justify-end animate-backdrop-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-title"
      onClick={closeDrawer}
    >
      <div
        className="w-full lg:w-1/2 h-full bg-light-surface text-light-on-surface flex flex-col border-l border-light-outline-variant shadow-[-24px_0_70px_-30px_rgba(0,0,0,0.55)] animate-drawer-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Top Bar: Copy Link + Close on the top-right */}
        <div className="flex items-center justify-between px-gutter-xl py-gutter-md border-b border-light-outline-variant shrink-0">
          <span id="drawer-tag" className="font-label text-label-md text-light-primary uppercase">
            {post.badge}
          </span>
          <div className="flex items-center gap-gutter-md">
            <button
              type="button"
              onClick={handleCopyLink}
              aria-label="Copy patch link"
              className="group inline-flex items-center gap-gutter-xs font-label text-label-md text-light-on-surface-variant hover:text-light-primary uppercase transition-colors duration-200"
            >
              <span>{copied ? "COPIED" : "COPY LINK"}</span>
              <Icon
                name={copied ? "check" : "link"}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:scale-110 group-active:scale-95"
              />
            </button>
            <button
              type="button"
              onClick={closeDrawer}
              aria-label="Close changelog drawer"
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs bg-dark-surface-container-lowest text-dark-on-surface rounded-xs font-headline text-label-md uppercase tracking-wider transition-all duration-200 hover:bg-dark-primary hover:text-dark-on-primary hover:scale-105 active:scale-95"
            >
              <Icon name="close" aria-hidden="true" />
              <span>CLOSE</span>
            </button>
          </div>
        </div>

        {/* Drawer Body */}
        <div key={postId} className="p-gutter-xl flex-1 overflow-y-auto flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs border-b border-light-outline-variant pb-gutter-lg animate-fade-up">
            <span id="drawer-meta" className="font-label text-label-md text-light-primary uppercase">
              {post.meta}
            </span>
            <h2 id="drawer-title" className="font-display text-headline-lg text-light-on-surface tracking-tight">
              {post.title}
            </h2>
          </div>
          <p id="drawer-summary" className="font-body text-body-lg text-light-on-surface animate-fade-up [animation-delay:80ms]">
            {post.summary}
          </p>

          {post.media && post.media.length > 0 && (
            <div className="animate-fade-up [animation-delay:140ms]">
              <MediaViewer items={post.media} collectionName="OSSIVARA V2" />
            </div>
          )}

          <div id="drawer-sections" className="flex flex-col gap-gutter-lg pt-gutter-sm">
            {post.sections.map((section, si) => (
              <div
                key={si}
                style={{ animationDelay: `${180 + si * 70}ms` }}
                className="animate-fade-up"
              >
                <h3 className="font-headline text-title-md text-light-on-surface uppercase mb-gutter-xs">
                  {section.heading}
                </h3>
                <ul className="list-disc pl-5 space-y-gutter-xs font-body text-body-md text-light-on-surface-variant marker:text-light-primary">
                  {section.items.map((item, ii) => (
                    <li key={ii} className="transition-colors duration-200 hover:text-light-on-surface">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Drawer Footer: Prev / Next Entry Links */}
        <div className="px-gutter-xl py-gutter-md border-t border-light-outline-variant flex items-center justify-between gap-gutter-md shrink-0">
          <button
            type="button"
            id="drawer-prev-btn"
            onClick={() => !prevDisabled && navigatePatch(CHANGELOG_ORDER[idx - 1])}
            disabled={prevDisabled}
            className="group font-label text-label-md text-light-primary transition-all duration-200 hover:-translate-x-1 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-x-0"
          >
            ← Previous update
          </button>
          <button
            type="button"
            id="drawer-next-btn"
            onClick={() => !nextDisabled && navigatePatch(CHANGELOG_ORDER[idx + 1])}
            disabled={nextDisabled}
            className="group font-label text-label-md text-light-primary transition-all duration-200 hover:translate-x-1 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-x-0"
          >
            Next update →
          </button>
        </div>
      </div>
    </div>
  );
}
