"use client";

import type { CSSProperties } from "react";

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const total = Math.floor(seconds);
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
}

export interface VideoBarAction {
  label: string;
  icon: string;
  onClick?: () => void;
  href?: string;
  download?: string;
}

interface VideoBarProps {
  project: string;
  title: string;
  index: number;
  total: number;
  time: number;
  duration: number;
  playing: boolean;
  muted: boolean;
  onPrev: () => void;
  onNext: () => void;
  onTogglePlay: () => void;
  onToggleMute: () => void;
  onSeek: (value: number) => void;
  action: VideoBarAction;
}

export default function VideoBar({
  project,
  title,
  index,
  total,
  time,
  duration,
  playing,
  muted,
  onPrev,
  onNext,
  onTogglePlay,
  onToggleMute,
  onSeek,
  action,
}: VideoBarProps) {
  const progress = duration > 0 ? Math.min(1, time / duration) : 0;

  return (
    <div className="video-controller relative z-10 flex w-full flex-col gap-gutter-sm rounded-[28px] border border-dark-outline-variant bg-[#111114] px-gutter-lg pb-gutter-md pt-gutter-sm">
      <div className="flex flex-wrap items-center gap-gutter-md">
        {/* Playback + track switching */}
        <div className="order-1 flex items-center gap-gutter-xs">
          <button
            type="button"
            onClick={onPrev}
            aria-label="Previous video"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-dark-on-surface-variant transition-colors duration-200 hover:text-dark-primary"
          >
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
              skip_previous
            </span>
          </button>

          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={playing ? "Pause video" : "Play video"}
            className="glow-primary inline-flex h-11 w-11 items-center justify-center rounded-full bg-dark-primary text-dark-on-primary transition-colors duration-200 hover:bg-dark-primary-container"
          >
            <span
              className="material-symbols-outlined text-[22px]"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              {playing ? "pause" : "play_arrow"}
            </span>
          </button>

          <button
            type="button"
            onClick={onNext}
            aria-label="Next video"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-dark-outline-variant text-dark-on-surface transition-all duration-200 hover:border-dark-primary hover:text-dark-primary hover:shadow-[0_0_22px_-6px_rgba(76,214,251,0.6)]"
          >
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
              skip_next
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleMute}
            aria-label={muted ? "Unmute video" : "Mute video"}
            title={muted ? "Sound off" : "Sound on"}
            className="ml-gutter-xs inline-flex h-9 w-9 items-center justify-center rounded-full text-dark-on-surface-variant transition-colors duration-200 hover:bg-dark-surface-container hover:text-dark-primary"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              {muted ? "volume_off" : "volume_up"}
            </span>
          </button>
        </div>

        {/* Project + current title */}
        <div className="order-3 flex w-full min-w-0 flex-wrap items-baseline gap-gutter-sm sm:order-2 sm:w-auto sm:flex-1">
          <span className="font-label text-[10px] uppercase tracking-[0.28em] text-dark-on-surface-variant">
            {project}
          </span>
          <span className="font-label text-[10px] text-dark-on-surface-variant/50" aria-hidden="true">
            /
          </span>
          <span
            aria-live="polite"
            className="min-w-0 truncate font-headline text-title-md uppercase tracking-wider text-dark-on-surface"
          >
            {title}
          </span>
        </div>

        <div className="order-2 ml-auto flex items-center gap-gutter-md sm:order-3 sm:ml-0">
          <span className="font-label text-label-sm tabular-nums text-dark-on-surface-variant">
            <span className="text-dark-primary">{index + 1}</span> / {total}
          </span>

          {action.href ? (
            <a
              href={action.href}
              download={action.download}
              className="inline-flex items-center gap-gutter-xs rounded-full border border-dark-outline-variant px-gutter-md py-2 font-label text-[10px] uppercase tracking-[0.2em] text-dark-on-surface transition-all duration-200 hover:border-dark-primary hover:text-dark-primary"
            >
              <span>{action.label}</span>
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                {action.icon}
              </span>
            </a>
          ) : (
            <button
              type="button"
              onClick={action.onClick}
              className="inline-flex items-center gap-gutter-xs rounded-full border border-dark-outline-variant px-gutter-md py-2 font-label text-[10px] uppercase tracking-[0.2em] text-dark-on-surface transition-all duration-200 hover:border-dark-primary hover:text-dark-primary"
            >
              <span>{action.label}</span>
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                {action.icon}
              </span>
            </button>
          )}
        </div>
      </div>

      {/* Scrubber + time */}
      <div className="flex items-center gap-gutter-sm">
        <span className="w-9 text-right font-label text-[10px] tabular-nums text-dark-on-surface-variant">
          {formatTime(time)}
        </span>
        <input
          type="range"
          min={0}
          max={duration > 0 ? duration : 1}
          step={0.01}
          value={Math.min(time, duration > 0 ? duration : 1)}
          onChange={(event) => onSeek(Number(event.target.value))}
          aria-label="Seek video"
          className="video-scrub min-w-0 flex-1"
          style={{ "--seek": `${progress * 100}%` } as CSSProperties}
        />
        <span className="w-9 font-label text-[10px] tabular-nums text-dark-on-surface-variant">
          {formatTime(duration)}
        </span>
      </div>
    </div>
  );
}
