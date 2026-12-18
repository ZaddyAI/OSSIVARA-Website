"use client";

import { useEffect, useState } from "react";
import { MediaViewer, MediaItem } from "@/components/ui/MediaViewer";
import { Reveal } from "@/components/ui/Reveal";
import { REELS } from "@/lib/constants";
import Icon from "@/components/ui/Icon";

export function DemosSection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const mediaItems: MediaItem[] = REELS.map((reel) => ({
    id: reel.id,
    title: reel.title,
    src: reel.videoSrc || reel.img,
    type: reel.videoSrc ? "video" : "image",
    poster: reel.videoSrc ? reel.img : undefined,
    srtSrc: reel.srtSrc,
    caption: `${reel.desc}${reel.details ? ` (${reel.details})` : ""}`,
    meta: reel.meta,
  }));

  useEffect(() => {
    if (selectedIndex === null) return;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedIndex]);

  return (
    <section id="demos" className="max-w-7xl mx-auto px-gutter-xl py-section border-b border-dark-outline-variant">
      <Reveal className="flex flex-wrap items-end justify-between gap-gutter-md mb-gutter-xl">
        <h2 className="font-headline text-headline-lg text-dark-on-surface">Demo Films &amp; Visual Styles</h2>
        <p className="font-body text-body-md text-dark-on-surface-variant max-w-md">
          Built with OSSIVARA V2 packs using your own voiceover, image, and video generators, then
          assembled and verified with <code className="text-dark-primary">assemble.py</code> and{" "}
          <code className="text-dark-primary">check_video.py</code>.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
        {REELS.map((reel, idx) => (
          <Reveal key={reel.id} delay={idx * 80} className="h-full">
            <button
              type="button"
              id={`reel-${reel.id}`}
              onClick={() => setSelectedIndex(idx)}
              className="text-left group bg-dark-surface-container-low border border-dark-outline-variant hover:border-dark-primary rounded-md overflow-hidden flex flex-col h-full transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0_20px_55px_-22px_rgba(76,214,251,0.5)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-primary"
            >
              <div className="relative aspect-video w-full overflow-hidden bg-dark-surface-container-highest">
                <img
                  src={reel.img}
                  loading="lazy"
                  alt={`${reel.title} demo still`}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-dark-surface-container-lowest/65 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                />
                {reel.videoSrc && (
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs bg-dark-surface-container-lowest/90 border border-dark-outline-variant rounded-xs font-label text-label-sm text-dark-primary transition-all duration-300 group-hover:bg-dark-primary group-hover:text-dark-on-primary group-hover:border-dark-primary group-hover:scale-105">
                    <Icon name="play_arrow" size="small" />
                    <span>PLAY CLIP</span>
                  </span>
                )}
              </div>
              <header className="p-gutter-lg flex flex-col gap-gutter-xs w-full">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <h3 className="font-title text-title-lg text-dark-on-surface group-hover:text-dark-primary transition-colors duration-state-change">
                    {reel.title}
                  </h3>
                  <span className="font-label text-label-md text-dark-primary tabular-nums shrink-0">{reel.meta}</span>
                </div>
                <p className="font-body text-body-md text-dark-on-surface-variant">{reel.desc}</p>
              </header>
            </button>
          </Reveal>
        ))}
      </div>

      {selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-dark-surface-container-lowest/90 backdrop-blur-sm flex items-center justify-center p-gutter-md sm:p-gutter-xl animate-backdrop-in"
          role="dialog"
          aria-modal="true"
          aria-label={REELS[selectedIndex]?.title || "Demo viewer"}
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="w-full max-w-5xl flex flex-col gap-gutter-md animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-end shrink-0">
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close demo viewer"
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-dark-surface-container border border-dark-outline-variant text-dark-on-surface hover:border-dark-primary hover:text-dark-primary font-label text-label-md uppercase transition-colors duration-state-change"
              >
                <Icon name="close" size="small" />
                <span>Close</span>
              </button>
            </div>
            <MediaViewer
              items={mediaItems}
              collectionName="OSSIVARA V2"
              activeIndex={selectedIndex}
              onIndexChange={setSelectedIndex}
            />
          </div>
        </div>
      )}
    </section>
  );
}
