"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import VideoBar from "./VideoBar";
import { useVideoEngine, type PlayerTrack } from "./useVideoEngine";

interface Snapshot {
  active: number;
  time: number;
  muted: boolean;
  playing: boolean;
}

interface VideoPlayerProps {
  tracks: PlayerTrack[];
  project: string;
  className?: string;
  showThumbnails?: boolean;
  /** Changelog gallery layout: fixed preview area, side previews peek from the edges, swipe/drag to switch. */
  gallery?: boolean;
  listenForPlay?: boolean;
  downloadName?: string;
  autoPlay?: boolean;
}

export default function VideoPlayer({
  tracks,
  project,
  className = "",
  showThumbnails = false,
  gallery = false,
  listenForPlay = false,
  downloadName,
  autoPlay = true,
}: VideoPlayerProps) {
  const engine = useVideoEngine(tracks, { initialPlaying: autoPlay });
  const [expanded, setExpanded] = useState(false);
  const [snapshot, setSnapshot] = useState<Snapshot | null>(null);
  const dragStartX = useRef<number | null>(null);
  const dragMoved = useRef(false);

  useEffect(() => {
    if (!listenForPlay) return;
    const handler = () => engine.play();
    window.addEventListener("playHeroFilm", handler);
    return () => window.removeEventListener("playHeroFilm", handler);
  }, [listenForPlay, engine.play]);

  const openCinema = () => {
    setSnapshot({
      active: engine.active,
      time: engine.time,
      muted: engine.muted,
      playing: engine.playing,
    });
    engine.pause();
    setExpanded(true);
  };

  const closeCinema = (final?: Snapshot) => {
    setExpanded(false);
    if (final) engine.restore(final);
  };

  const portrait = (engine.track.frameAspect ?? engine.track.aspect) === "9:16";
  const fitContain = portrait !== (engine.track.aspect === "9:16");

  const video = (
    <div className="relative h-full w-full bg-black">
      <video
        ref={engine.videoRef}
        src={engine.track.src}
        poster={engine.track.poster}
        playsInline
        muted={engine.muted}
        loop
        preload="metadata"
        onClick={engine.togglePlay}
        onPlay={engine.onPlay}
        onPause={engine.onPause}
        onTimeUpdate={engine.handleTimeUpdate}
        onLoadedMetadata={engine.handleLoadedMetadata}
        className={`h-full w-full cursor-pointer ${fitContain ? "object-contain" : "object-cover"}`}
      >
        Your browser does not support the video tag.
      </video>

      <div
        className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-black/25"
        aria-hidden="true"
      />

      {!engine.playing && (
        <button
          type="button"
          onClick={engine.togglePlay}
          aria-label={`Play ${engine.track.title}`}
          className="absolute inset-0 flex items-center justify-center"
        >
          <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition-all duration-300 hover:scale-105 hover:bg-dark-primary hover:text-dark-on-primary">
            <span
              className="material-symbols-outlined text-[32px]"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              play_arrow
            </span>
          </span>
        </button>
      )}
    </div>
  );

  const bar = (
    <VideoBar
      project={project}
      title={engine.track.title}
      index={engine.active}
      total={tracks.length}
      time={engine.time}
      duration={engine.duration}
      playing={engine.playing}
      muted={engine.muted}
      onPrev={() => engine.select(engine.active - 1)}
      onNext={() => engine.select(engine.active + 1)}
      onTogglePlay={engine.togglePlay}
      onToggleMute={engine.toggleMute}
      onSeek={engine.seekTo}
      action={{ label: "View", icon: "open_in_full", onClick: openCinema }}
    />
  );

  const thumbnails = showThumbnails ? (
    <div className="mt-gutter-sm grid grid-cols-2 gap-gutter-sm sm:grid-cols-4">
      {tracks.map((track, index) => {
        const active = index === engine.active;
        return (
          <button
            key={track.id}
            type="button"
            onClick={() => engine.select(index)}
            aria-label={`Play ${track.title}`}
            aria-pressed={active}
            className={`chapter-frame group relative aspect-video overflow-hidden rounded-md border transition-all duration-200 ${
              active
                ? "border-dark-primary shadow-[0_0_0_1px_rgba(76,214,251,0.35)]"
                : "border-dark-outline-variant hover:border-dark-primary"
            }`}
          >
            <img
              src={track.backdrop ?? track.poster}
              alt={track.title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              style={{ objectPosition: track.position }}
              loading="lazy"
            />
            <span className="absolute inset-0 bg-linear-to-t from-dark-surface-container-lowest via-dark-surface-container-lowest/10 to-transparent" />
            <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-1 px-2 py-1.5">
              <span className="truncate font-label text-[10px] uppercase tracking-wider text-dark-on-surface">
                {track.title}
              </span>
              <span className="shrink-0 font-label text-[10px] tabular-nums text-dark-primary">
                {track.durationLabel}
              </span>
            </span>
            {active && (
              <span className="absolute inset-x-0 top-0 h-0.5 bg-dark-primary" aria-hidden="true" />
            )}
          </button>
        );
      })}
    </div>
  ) : null;

  const prevIndex = (engine.active - 1 + tracks.length) % tracks.length;
  const nextIndex = (engine.active + 1) % tracks.length;

  const onGalleryPointerDown = (event: { clientX: number }) => {
    dragStartX.current = event.clientX;
    dragMoved.current = false;
  };

  const onGalleryPointerUp = (event: { clientX: number }) => {
    if (dragStartX.current == null) return;
    const dx = event.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(dx) > 40) {
      dragMoved.current = true;
      if (dx < 0) engine.select(engine.active + 1);
      else engine.select(engine.active - 1);
    }
  };

  return (
    <div className={className}>
      {/* One consistent shell for every player (hero / demo showcase / changelog):
          flat stage bg, centered frame, inset curved bar. */}
      <div className="video-stage relative overflow-hidden rounded-lg border border-dark-outline-variant bg-[#09090b] transition-colors duration-200 hover:border-dark-primary/60">
        <div className="relative">
          {gallery ? (
            <div
              className="relative flex h-[300px] cursor-grab items-center justify-center overflow-hidden touch-pan-y active:cursor-grabbing sm:h-[400px]"
              onPointerDown={onGalleryPointerDown}
              onPointerUp={onGalleryPointerUp}
              onClickCapture={(event) => {
                if (dragMoved.current) {
                  dragMoved.current = false;
                  event.stopPropagation();
                  event.preventDefault();
                }
              }}
            >
              {tracks.length > 1 &&
                [
                  { track: tracks[prevIndex], index: prevIndex, side: "left" as const },
                  { track: tracks[nextIndex], index: nextIndex, side: "right" as const },
                ].map(({ track, index, side }) => (
                  <button
                    key={side}
                    type="button"
                    onClick={() => engine.select(index)}
                    aria-label={`Switch to ${track.title}`}
                    className={`group absolute top-1/2 z-0 -translate-y-1/2 overflow-hidden rounded-md border border-white/10 bg-black opacity-70 transition-all duration-300 hover:border-dark-primary/60 hover:opacity-100 ${
                      side === "left" ? "left-0 -translate-x-[35%]" : "right-0 translate-x-[35%]"
                    } ${
                      track.aspect === "9:16"
                        ? "aspect-[9/16] h-[58%] w-auto"
                        : "aspect-video w-[34%] max-w-[170px]"
                    }`}
                  >
                    <img
                      src={track.poster}
                      alt=""
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <span className="absolute inset-0 bg-black/35" aria-hidden="true" />
                  </button>
                ))}

              <div
                key={`${engine.active}-${engine.track.src}`}
                className={`gallery-in video-frame group/frame relative z-10 shrink-0 overflow-hidden rounded-md border border-white/10 bg-black shadow-[0_40px_120px_-50px_rgba(0,0,0,1)] transition-colors duration-300 hover:border-dark-primary/60 ${
                  portrait
                    ? "aspect-[9/16] h-[calc(100%-2rem)] w-auto"
                    : "aspect-video w-[min(78%,640px)]"
                }`}
              >
                {video}
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center px-gutter-md pb-gutter-md pt-gutter-lg sm:px-gutter-lg sm:pb-gutter-lg">
              <div
                className={`video-frame group/frame relative overflow-hidden rounded-md border border-white/10 bg-black shadow-[0_40px_120px_-50px_rgba(0,0,0,1)] transition-colors duration-300 hover:border-dark-primary/60 ${
                  portrait
                    ? "aspect-[9/16] h-[min(58dvh,520px)] w-auto max-w-full shrink-0"
                    : "aspect-video w-full shrink-0"
                }`}
              >
                {video}
              </div>
            </div>
          )}

          <div className="relative z-10 mx-gutter-md mb-gutter-md sm:mx-gutter-lg sm:mb-gutter-lg">
            {bar}
          </div>
        </div>
      </div>

      {thumbnails}

      {/* Portal: fixed overlays inside reveal/drawer ancestors (will-change,
          animation fill) would be trapped in that ancestor's box. */}
      {expanded &&
        snapshot &&
        createPortal(
          <CinemaOverlay
            tracks={tracks}
            project={project}
            snapshot={snapshot}
            downloadName={downloadName}
            onClose={closeCinema}
          />,
          document.body,
        )}
    </div>
  );
}

function CinemaOverlay({
  tracks,
  project,
  snapshot,
  downloadName,
  onClose,
}: {
  tracks: PlayerTrack[];
  project: string;
  snapshot: Snapshot;
  downloadName?: string;
  onClose: (final: Snapshot) => void;
}) {
  const engine = useVideoEngine(tracks, {
    initialActive: snapshot.active,
    initialTime: snapshot.time,
    initialMuted: snapshot.muted,
    initialPlaying: snapshot.playing,
  });

  const handleClose = () =>
    onClose({
      active: engine.active,
      time: engine.time,
      muted: engine.muted,
      playing: engine.playing,
    });
  const closeRef = useRef(handleClose);
  closeRef.current = handleClose;

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeRef.current();
    };
    document.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const portrait = engine.track.aspect === "9:16";

  return (
    <div
      className="fade-in fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-[#050507]/95 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={`${engine.track.title} — fullscreen preview`}
      onClick={handleClose}
    >
      <button
        type="button"
        onClick={handleClose}
        aria-label="Close preview"
        className="fixed right-gutter-md top-gutter-md z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-dark-outline-variant bg-dark-surface-container-lowest text-dark-on-surface transition-colors hover:border-dark-primary hover:text-dark-primary"
      >
        <span className="material-symbols-outlined" aria-hidden="true">
          close
        </span>
      </button>

      <div className="flex w-full flex-1 flex-col items-center justify-center gap-gutter-md px-gutter-md pb-gutter-md pt-gutter-md sm:px-gutter-xl sm:pt-gutter-xl">
      <div
        className={`relative overflow-hidden rounded-md border border-dark-outline-variant bg-black shadow-[0_50px_140px_-40px_rgba(0,0,0,1)] ${
          portrait
            ? "aspect-[9/16] h-[min(52dvh,560px)] shrink-0 sm:h-[min(60dvh,620px)]"
            : "aspect-video w-full max-w-4xl"
        }`}
        onClick={(event) => event.stopPropagation()}
      >
        <video
          ref={engine.videoRef}
          src={engine.track.src}
          poster={engine.track.poster}
          playsInline
          muted={engine.muted}
          loop
          autoPlay={snapshot.playing}
          preload="metadata"
          onClick={engine.togglePlay}
          onPlay={engine.onPlay}
          onPause={engine.onPause}
          onTimeUpdate={engine.handleTimeUpdate}
          onLoadedMetadata={engine.handleLoadedMetadata}
          className="h-full w-full cursor-pointer object-cover"
        >
          Your browser does not support the video tag.
        </video>

        {!engine.playing && (
          <button
            type="button"
            onClick={engine.togglePlay}
            aria-label={`Play ${engine.track.title}`}
            className="absolute inset-0 flex items-center justify-center"
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition-all duration-300 hover:scale-105 hover:bg-dark-primary hover:text-dark-on-primary">
              <span
                className="material-symbols-outlined text-[32px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                play_arrow
              </span>
            </span>
          </button>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-gutter-sm font-label text-[10px] uppercase tracking-[0.2em] text-dark-on-surface-variant">
        <span className="text-dark-primary">{project}</span>
        <span aria-hidden="true">/</span>
        <span className="text-dark-on-surface">{engine.track.title}</span>
        <span className="tabular-nums">
          {engine.active + 1} / {tracks.length}
        </span>
      </div>
      </div>

      {/* Full-width curved bottom bar — spans the padded preview width, no max-width cap */}
      <div
        className="w-full shrink-0 px-gutter-md pb-gutter-md sm:px-gutter-xl sm:pb-gutter-xl"
        onClick={(event) => event.stopPropagation()}
      >
        <VideoBar
          project={project}
          title={engine.track.title}
          index={engine.active}
          total={tracks.length}
          time={engine.time}
          duration={engine.duration}
          playing={engine.playing}
          muted={engine.muted}
          onPrev={() => engine.select(engine.active - 1)}
          onNext={() => engine.select(engine.active + 1)}
          onTogglePlay={engine.togglePlay}
          onToggleMute={engine.toggleMute}
          onSeek={engine.seekTo}
          action={{
            label: "Download",
            icon: "download",
            href: engine.track.src,
            download: engine.track.downloadName ?? downloadName ?? "",
          }}
        />
      </div>
    </div>
  );
}
