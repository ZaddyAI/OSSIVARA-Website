"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Icon from "@/components/ui/Icon";

export type MediaType = "image" | "video" | "audio";

export interface MediaItem {
  id: string;
  title: string;
  src: string;
  type?: MediaType;
  poster?: string;
  srtSrc?: string;
  caption?: string;
  meta?: string;
}

interface SrtCue {
  start: number;
  end: number;
  text: string;
}

function parseSrtTime(timeStr: string): number {
  const match = timeStr.trim().match(/(\d+):(\d+):(\d+)[,.](\d+)/);
  if (!match) return 0;
  return (
    Number(match[1]) * 3600 +
    Number(match[2]) * 60 +
    Number(match[3]) +
    Number(match[4]) / 1000
  );
}

function parseSrt(raw: string): SrtCue[] {
  const blocks = raw.replace(/\r\n/g, "\n").trim().split(/\n\s*\n/);
  const cues: SrtCue[] = [];
  for (const block of blocks) {
    const lines = block.split("\n");
    const timeLineIdx = lines.findIndex((l) => l.includes("-->"));
    if (timeLineIdx === -1) continue;
    const [startStr, endStr] = lines[timeLineIdx].split("-->");
    const text = lines
      .slice(timeLineIdx + 1)
      .join(" ")
      .replace(/<[^>]+>/g, "")
      .trim();
    if (text) {
      cues.push({
        start: parseSrtTime(startStr),
        end: parseSrtTime(endStr),
        text,
      });
    }
  }
  return cues;
}

interface MediaViewerProps {
  items: MediaItem[];
  collectionName?: string;
  activeIndex?: number;
  onIndexChange?: (index: number) => void;
}

function inferMediaType(item: MediaItem): MediaType {
  if (item.type) return item.type;
  const lower = item.src.toLowerCase();
  if (/\.(mp4|webm|ogg|mov)(\?|$)/.test(lower)) return "video";
  if (/\.(mp3|wav|ogg|m4a|aac|flac)(\?|$)/.test(lower)) return "audio";
  return "image";
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "00:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function MediaViewer({
  items,
  collectionName = "OSSIVARA V2",
  activeIndex: controlledIndex,
  onIndexChange,
}: MediaViewerProps) {
  const [internalIndex, setInternalIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);

  // Playback state for video & audio
  const mediaRef = useRef<HTMLVideoElement | HTMLAudioElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [showCaptions, setShowCaptions] = useState(true);
  const [downloadToast, setDownloadToast] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [srtCues, setSrtCues] = useState<SrtCue[]>([]);

  // Touch swipe state
  const touchStartX = useRef<number | null>(null);

  const currentIndex = controlledIndex !== undefined ? controlledIndex : internalIndex;
  const safeIndex = items.length > 0 ? Math.max(0, Math.min(currentIndex, items.length - 1)) : 0;
  const activeItem = items[safeIndex];
  const mediaType = activeItem ? inferMediaType(activeItem) : "image";

  const setIndex = useCallback(
    (next: number) => {
      if (items.length === 0) return;
      const bounded = Math.max(0, Math.min(next, items.length - 1));
      if (onIndexChange) {
        onIndexChange(bounded);
      } else {
        setInternalIndex(bounded);
      }
    },
    [items.length, onIndexChange]
  );

  const handlePrev = useCallback(() => {
    if (safeIndex > 0) setIndex(safeIndex - 1);
  }, [safeIndex, setIndex]);

  const handleNext = useCallback(() => {
    if (safeIndex < items.length - 1) setIndex(safeIndex + 1);
  }, [safeIndex, items.length, setIndex]);

  // Reset playback state when media changes
  useEffect(() => {
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    if (mediaRef.current) {
      mediaRef.current.pause();
      mediaRef.current.currentTime = 0;
    }
  }, [safeIndex, expanded]);

  // Fetch & parse SRT subtitles when srtSrc is provided
  useEffect(() => {
    setSrtCues([]);
    if (!activeItem?.srtSrc) return;
    let cancelled = false;
    fetch(activeItem.srtSrc)
      .then((res) => (res.ok ? res.text() : ""))
      .then((text) => {
        if (!cancelled && text) setSrtCues(parseSrt(text));
      })
      .catch(() => { });
    return () => {
      cancelled = true;
    };
  }, [activeItem?.srtSrc]);

  const activeCue = srtCues.find((c) => currentTime >= c.start && currentTime <= c.end);

  // Keyboard navigation & Escape
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && expanded) {
        setExpanded(false);
      } else if (e.key === "ArrowLeft") {
        handlePrev();
      } else if (e.key === "ArrowRight") {
        handleNext();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [expanded, handlePrev, handleNext]);

  // Lock body scroll in expanded mode
  useEffect(() => {
    if (!expanded) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [expanded]);

  const togglePlay = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    const el = mediaRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => { });
      setIsPlaying(true);
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const el = mediaRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setIsMuted(el.muted);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.stopPropagation();
    const el = mediaRef.current;
    if (!el) return;
    const nextTime = Number(e.target.value);
    el.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  const handleFullscreen = (e: React.MouseEvent) => {
    e.stopPropagation();
    const target = mediaRef.current || frameRef.current;
    if (!target) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => { });
    } else if (target.requestFullscreen) {
      target.requestFullscreen().catch(() => { });
    }
  };

  if (!activeItem) return null;

  const isFirst = safeIndex === 0;
  const isLast = safeIndex === items.length - 1;

  const renderViewer = (isExpandedMode: boolean) => (
    <div
      className={
        isExpandedMode
          ? "w-full h-full flex flex-col gap-gutter-md"
          : "w-full flex flex-col gap-gutter-md"
      }
      data-component-id="media-viewer"
      onClick={(e) => e.stopPropagation()}
    >
      {/* 1. Media Display Area */}
      <div
        ref={frameRef}
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
          const diff = touchStartX.current - endX;
          if (Math.abs(diff) > 45) {
            if (diff > 0) handleNext();
            else handlePrev();
          }
          touchStartX.current = null;
        }}
        className={`relative w-full bg-dark-surface-container-lowest border border-dark-outline-variant rounded-md overflow-hidden flex flex-col justify-between ${isExpandedMode ? "flex-1 min-h-0" : "h-[240px] sm:h-[360px] md:h-[460px]"
          }`}
      >
        {/* Top-right close button (expanded mode) */}
        {isExpandedMode && (
          <button
            type="button"
            onClick={() => setExpanded(false)}
            aria-label="Close expanded viewer"
            className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-dark-surface-container-lowest/85 border border-dark-outline-variant text-dark-on-surface flex items-center justify-center hover:border-dark-primary hover:text-dark-primary transition-colors duration-state-change"
          >
            <Icon name="close" size="small" />
          </button>
        )}

        {/* Media Renderer */}
        <div className="relative flex-1 min-h-0 flex items-center justify-center p-gutter-xs sm:p-gutter-md">
          {mediaType === "image" && (
            <img
              src={activeItem.src}
              alt={activeItem.title}
              className="max-w-full max-h-full object-contain transition-opacity duration-state-change"
            />
          )}

          {mediaType === "video" && (
            <>
              <video
                ref={(el) => {
                  mediaRef.current = el;
                }}
                src={activeItem.src}
                poster={activeItem.poster}
                playsInline
                onClick={togglePlay}
                onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
                onEnded={() => setIsPlaying(false)}
                className="max-w-full max-h-full object-contain cursor-pointer"
              />
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? "Pause video" : "Play video"}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-dark-surface-container-lowest/85 text-dark-on-surface border border-dark-outline-variant flex items-center justify-center hover:border-dark-primary hover:text-dark-primary transition-colors duration-state-change"
              >
                <Icon name={isPlaying ? "pause" : "play_arrow"} size="large" fill />
              </button>
              {showCaptions && activeCue && (
                <div className="pointer-events-none absolute bottom-4 inset-x-4 flex justify-center">
                  <span className="px-gutter-md py-gutter-xs rounded-xs bg-dark-surface-container-lowest/90 border border-dark-outline-variant font-headline text-title-md text-yellow-300 text-center">
                    {activeCue.text}
                  </span>
                </div>
              )}
            </>
          )}

          {mediaType === "audio" && (
            <>
              <audio
                ref={(el) => {
                  mediaRef.current = el;
                }}
                src={activeItem.src}
                onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
                onEnded={() => setIsPlaying(false)}
              />
              <div className="flex flex-col items-center justify-center gap-gutter-md text-center px-gutter-lg">
                <div className="w-20 h-20 rounded-full bg-dark-surface-container border border-dark-outline-variant flex items-center justify-center text-dark-primary">
                  <Icon name="graphic_eq" size="extra" />
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-title text-title-lg text-dark-on-surface">{activeItem.title}</span>
                  {activeItem.meta && (
                    <span className="font-label text-label-md text-dark-primary uppercase">{activeItem.meta}</span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? "Pause audio" : "Play audio"}
                  className="w-14 h-14 rounded-full bg-dark-surface-container-lowest/85 text-dark-on-surface border border-dark-outline-variant flex items-center justify-center hover:border-dark-primary hover:text-dark-primary transition-colors duration-state-change"
                >
                  <Icon name={isPlaying ? "pause" : "play_arrow"} size="large" fill />
                </button>
              </div>
            </>
          )}
        </div>

      </div>

      {/* 2. Bottom Control Bar (Bottom radius rectangle bar) */}
      <div className="bg-dark-surface-container border border-dark-outline-variant rounded-full px-gutter-sm sm:px-gutter-md py-gutter-xs sm:py-gutter-sm flex items-center gap-gutter-xs sm:gap-gutter-sm">
        {/* A. Previous Button */}
        <button
          type="button"
          onClick={handlePrev}
          disabled={isFirst}
          aria-label="Previous media"
          className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-dark-outline-variant flex items-center justify-center text-dark-on-surface hover:bg-dark-surface-container-high hover:border-dark-primary disabled:opacity-40 disabled:pointer-events-none transition-colors duration-state-change shrink-0"
        >
          <Icon name="chevron_left" size="base" />
        </button>

        {/* B. Next Button */}
        <button
          type="button"
          onClick={handleNext}
          disabled={isLast}
          aria-label="Next media"
          className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-dark-outline-variant bg-dark-surface-container-high flex items-center justify-center text-dark-on-surface hover:border-dark-primary hover:text-dark-primary disabled:opacity-40 disabled:pointer-events-none transition-colors duration-state-change shrink-0"
        >
          <Icon name="chevron_right" size="base" />
        </button>

        {/* C. Media Information + Integrated Playback Controls (for video/audio) */}
        <div className="min-w-0 flex-1 flex items-center gap-gutter-xs sm:gap-gutter-sm px-gutter-xs sm:px-gutter-sm">
          {(mediaType === "video" || mediaType === "audio") ? (
            <div className="flex items-center gap-gutter-sm w-full min-w-0" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? "Pause" : "Play"}
                className="w-8 h-8 rounded-full bg-dark-surface-container-high border border-dark-outline-variant flex items-center justify-center text-dark-on-surface hover:border-dark-primary hover:text-dark-primary transition-colors duration-state-change shrink-0"
              >
                <Icon name={isPlaying ? "pause" : "play_arrow"} size="small" />
              </button>
              <input
                type="range"
                min={0}
                max={duration || 100}
                step={0.1}
                value={currentTime}
                onChange={handleSeek}
                aria-label="Playback progress"
                className="flex-1 min-w-[40px] sm:min-w-[60px] h-1.5 accent-dark-primary bg-dark-surface-container-high rounded-full cursor-pointer"
              />
              <span className="font-label text-label-sm text-dark-on-surface-variant tabular-nums shrink-0 hidden sm:inline">
                {formatTime(currentTime)} / {formatTime(duration)}
              </span>
              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? "Unmute" : "Mute"}
                className="text-dark-on-surface hover:text-dark-primary transition-colors duration-state-change shrink-0"
              >
                <Icon name={isMuted ? "volume_off" : "volume_up"} size="small" />
              </button>
              {(activeItem.srtSrc || activeItem.caption) && (
                <button
                  type="button"
                  onClick={() => setShowCaptions((prev) => !prev)}
                  aria-label={showCaptions ? "Turn captions off" : "Turn captions on"}
                  aria-pressed={showCaptions}
                  className={`transition-colors duration-state-change shrink-0 ${showCaptions ? "text-dark-primary" : "text-dark-on-surface-variant hover:text-dark-on-surface"
                    }`}
                >
                  <Icon name="closed_caption" size="small" fill={showCaptions} />
                </button>
              )}
            </div>
          ) : (
            <div className="min-w-0 flex-1 flex items-center gap-gutter-xs">
              <span className="font-label text-label-md text-dark-on-surface-variant uppercase shrink-0 hidden sm:inline">
                {collectionName}
              </span>
              <span className="font-label text-label-md text-dark-outline shrink-0 hidden sm:inline">/</span>
              <span className="font-label text-label-md text-dark-on-surface uppercase truncate">
                {activeItem.title}
              </span>
            </div>
          )}
        </div>

        {/* D. Media Counter */}
        <span className="font-label text-label-sm sm:text-label-md text-dark-on-surface-variant tabular-nums shrink-0 px-gutter-xs sm:px-gutter-sm hidden xs:inline sm:inline">
          {safeIndex + 1} / {items.length}
        </span>

        {/* E. View / Download Button */}
        {isExpandedMode ? (
          <a
            href={activeItem.src}
            download
            onClick={() => {
              setDownloadToast(`Downloading ${activeItem.title}...`);
              setTimeout(() => setDownloadToast(null), 2500);
            }}
            aria-label={`Download ${activeItem.title}`}
            className="h-8 sm:h-10 px-gutter-sm sm:px-gutter-md rounded-full bg-light-surface text-light-on-surface inline-flex items-center gap-gutter-xs font-label text-label-md uppercase hover:bg-dark-primary hover:text-dark-on-primary transition-colors duration-state-change shrink-0"
          >
            <span className="hidden sm:inline">DOWNLOAD</span>
            <Icon name="download" size="base" />
          </a>
        ) : (
          <button
            type="button"
            onClick={() => setExpanded(true)}
            aria-label="Expand viewer"
            className="h-8 sm:h-10 px-gutter-sm sm:px-gutter-md rounded-full border border-dark-outline-variant inline-flex items-center gap-gutter-xs font-label text-label-md text-dark-on-surface uppercase hover:bg-dark-surface-container-high hover:border-dark-primary transition-colors duration-state-change shrink-0"
          >
            <span className="hidden sm:inline">VIEW</span>
            <Icon name="open_in_full" size="base" />
          </button>
        )}
      </div>
    </div>
  );

  return (
    <>
      {renderViewer(false)}

      {expanded && (
        <div
          className="fixed inset-0 z-50 bg-dark-surface-container-lowest/95 backdrop-blur-sm flex items-center justify-center p-gutter-sm"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setExpanded(false)}
        >
          {renderViewer(true)}
        </div>
      )}

      {downloadToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] px-gutter-lg py-gutter-sm rounded-full bg-dark-surface-container border border-dark-primary text-dark-on-surface font-label text-label-md shadow-lg flex items-center gap-gutter-xs"
        >
          <Icon name="download" size="small" className="text-dark-primary" />
          <span>{downloadToast}</span>
        </div>
      )}
    </>
  );
}
