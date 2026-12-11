"use client";

import type { CSSProperties } from "react";
import Icon from "@/components/Icon";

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
    <div className="video-controller relative z-10 flex w-full flex-col gap-gutter-sm rounded-[28px] border border-dark-outline-variant bg-[#111114] px-gutter-md pb-gutter-md pt-gutter-sm sm:px-gutter-lg">
      <div className="flex flex-wrap items-center gap-gutter-sm sm:gap-gutter-md">
        {/* Playback + track switching */}
        <div className="order-1 flex items-center gap-gutter-xs">
          <button
            type="button"
            onClick={onPrev}
            aria-label="Previous video"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-dark-on-surface-variant transition-colors duration-200 hover:text-dark-primary"
          >
            <Icon name="skip_previous" className="text-[22px]" />
          </button>

          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={playing ? "Pause video" : "Play video"}
            className="glow-primary inline-flex h-11 w-11 items-center justify-center rounded-full bg-dark-primary text-dark-on-primary transition-colors duration-200 hover:bg-dark-primary-container"
          >
            <Icon name={playing ? "pause" : "play_arrow"} className="text-[22px]" />
          </button>

          <button
            type="button"
            onClick={onNext}
            aria-label="Next video"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-dark-outline-variant text-dark-on-surface transition-all duration-200 hover:border-dark-primary hover:text-dark-primary hover:shadow-[0_0_22px_-6px_rgba(76,214,251,0.6)]"
          >
            <Icon name="skip_next" className="text-[22px]" />
          </button>

          <button
            type="button"
            onClick={onToggleMute}
            aria-label={muted ? "Unmute video" : "Mute video"}
            title={muted ? "Sound off" : "Sound on"}
            className="ml-gutter-xs inline-flex h-9 w-9 items-center justify-center rounded-full text-dark-on-surface-variant transition-colors duration-200 hover:bg-dark-surface-container hover:text-dark-primary"
          >
            <Icon name={muted ? "volume_off" : "volume_up"} className="text-[20px]" />
          </button>
        </div>

        {/* Project + current title */}
        <div className="order-3 hidden w-full min-w-0 items-baseline gap-gutter-sm overflow-hidden whitespace-nowrap sm:order-2 sm:flex sm:w-auto sm:flex-1">
          <span className="hidden shrink-0 font-label text-[10px] uppercase tracking-[0.28em] text-dark-on-surface-variant xl:inline">
            {project}
          </span>
          <span className="hidden font-label text-[10px] text-dark-on-surface-variant/50 xl:inline" aria-hidden="true">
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
          <span className="hidden font-label text-label-sm tabular-nums text-dark-on-surface-variant min-[420px]:inline">
            <span className="text-dark-primary">{index + 1}</span> / {total}
          </span>

          {action.href ? (
            <a
              href={action.href}
              download={action.download}
              className="inline-flex items-center gap-gutter-xs rounded-full border border-dark-outline-variant px-gutter-md py-2 font-label text-[10px] uppercase tracking-[0.2em] text-dark-on-surface transition-all duration-200 hover:border-dark-primary hover:text-dark-primary"
            >
              <span>{action.label}</span>
              <Icon name={action.icon} className="text-[16px]" />
            </a>
          ) : (
            <button
              type="button"
              onClick={action.onClick}
              className="inline-flex items-center gap-gutter-xs rounded-full border border-dark-outline-variant px-gutter-md py-2 font-label text-[10px] uppercase tracking-[0.2em] text-dark-on-surface transition-all duration-200 hover:border-dark-primary hover:text-dark-primary"
            >
              <span>{action.label}</span>
              <Icon name={action.icon} className="text-[16px]" />
            </button>
          )}
        </div>
      </div>

      {/* Scrubber + time */}
      <div className="flex items-center gap-gutter-sm">
        <span className="hidden w-9 text-right font-label text-[10px] tabular-nums text-dark-on-surface-variant min-[420px]:block">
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
        <span className="hidden w-9 font-label text-[10px] tabular-nums text-dark-on-surface-variant min-[420px]:block">
          {formatTime(duration)}
        </span>
      </div>
    </div>
  );
}
