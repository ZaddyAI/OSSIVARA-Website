"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export interface PlayerTrack {
  id: string;
  title: string;
  src: string;
  poster: string;
  /** Start offset inside the source file (used for chapters of one film). */
  time?: number;
  durationLabel?: string;
  aspect?: "16:9" | "9:16";
  /** Inline frame shape when it must differ from the source aspect (e.g. animatic kept in a 16:9 frame). */
  frameAspect?: "16:9" | "9:16";
  /** Still used for the ambient stage wash on the demo player. */
  backdrop?: string;
  position?: string;
  downloadName?: string;
}

interface EngineOptions {
  initialActive?: number;
  initialTime?: number;
  initialMuted?: boolean;
  initialPlaying?: boolean;
  /** Auto-advance the label when playback crosses a chapter time. */
  syncChapters?: boolean;
}

export function useVideoEngine(tracks: PlayerTrack[], options: EngineOptions = {}) {
  const {
    initialActive = 0,
    initialTime,
    initialMuted = true,
    initialPlaying = true,
    syncChapters = tracks.every((track) => track.src === tracks[0]?.src),
  } = options;

  const videoRef = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(initialActive);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(initialMuted);
  const [time, setTime] = useState(initialTime ?? 0);
  const [duration, setDuration] = useState(0);

  const shouldPlay = useRef(
    initialPlaying &&
      !(
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ),
  );
  const lastSrc = useRef(tracks[initialActive]?.src);
  const pendingStart = useRef<number | null>(initialTime ?? null);
  const firstRun = useRef(true);
  const skipSeek = useRef(false);

  const track = tracks[active] ?? tracks[0];

  /* Load / seek a track. Chapters share one source, so they only seek;
     different videos reload and pick up the pending start on metadata. */
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !track) return;

    if (skipSeek.current) {
      skipSeek.current = false;
      return;
    }

    const start =
      pendingStart.current ??
      (firstRun.current && initialTime != null ? initialTime : track.time ?? 0);
    firstRun.current = false;

    if (lastSrc.current === track.src && video.readyState >= 1) {
      pendingStart.current = null;
      video.currentTime = start;
      setTime(start);
      if (shouldPlay.current) video.play().catch(() => setPlaying(false));
    } else {
      lastSrc.current = track.src;
      pendingStart.current = start;
    }
  }, [active, track?.src, track?.time, initialTime]);

  useEffect(() => {
    const video = videoRef.current;
    if (video) video.muted = muted;
  }, [muted]);

  const handleLoadedMetadata = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    setDuration(video.duration || 0);

    if (pendingStart.current != null) {
      const start = Math.min(
        Math.max(0, pendingStart.current),
        Math.max(0, (video.duration || 0) - 0.05),
      );
      video.currentTime = start;
      setTime(start);
      pendingStart.current = null;
    }

    if (shouldPlay.current) video.play().catch(() => setPlaying(false));
  }, []);

  const handleTimeUpdate = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    setTime(video.currentTime);
    if (!duration && video.duration) setDuration(video.duration);
    if (!syncChapters) return;

    let index = 0;
    tracks.forEach((item, i) => {
      if (video.currentTime + 0.25 >= (item.time ?? 0)) index = i;
    });

    if (index !== active) {
      shouldPlay.current = !video.paused;
      skipSeek.current = true;
      setActive(index);
    }
  }, [active, duration, syncChapters, tracks]);

  const togglePlay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      shouldPlay.current = true;
      video.play().catch(() => setPlaying(false));
    } else {
      shouldPlay.current = false;
      video.pause();
    }
  }, []);

  const toggleMute = useCallback(() => {
    setMuted((current) => {
      const next = !current;
      const video = videoRef.current;
      if (video) {
        video.muted = next;
        if (!next) {
          shouldPlay.current = true;
          video.play().catch(() => setPlaying(false));
        }
      }
      return next;
    });
  }, []);

  const seekTo = useCallback((value: number) => {
    const video = videoRef.current;
    if (!video) return;
    const next = Math.min(Math.max(0, value), video.duration || value);
    video.currentTime = next;
    setTime(next);
  }, []);

  const select = useCallback(
    (index: number) => {
      const count = tracks.length;
      if (!count) return;
      const next = ((index % count) + count) % count;
      shouldPlay.current = true;
      skipSeek.current = false;
      pendingStart.current = null;
      setActive(next);
    },
    [tracks.length],
  );

  const play = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    shouldPlay.current = true;
    video.play().catch(() => setPlaying(false));
  }, []);

  const pause = useCallback(() => {
    shouldPlay.current = false;
    videoRef.current?.pause();
  }, []);

  /* Restore a snapshot taken from another player instance (fullscreen close):
     same track seeks in place, a different track goes through the load effect
     with the saved time as its pending start. */
  const restore = useCallback(
    (state: { active: number; time: number; muted: boolean; playing: boolean }) => {
      const video = videoRef.current;
      shouldPlay.current = state.playing;
      skipSeek.current = false;
      firstRun.current = false;
      setMuted(state.muted);
      if (video) video.muted = state.muted;

      if (state.active === active) {
        pendingStart.current = null;
        if (video) {
          video.currentTime = state.time;
          setTime(state.time);
          if (state.playing) video.play().catch(() => setPlaying(false));
          else video.pause();
        }
      } else {
        pendingStart.current = state.time;
        setActive(state.active);
      }
    },
    [active],
  );

  return {
    videoRef,
    track,
    active,
    playing,
    muted,
    time,
    duration,
    handleLoadedMetadata,
    handleTimeUpdate,
    onPlay: () => setPlaying(true),
    onPause: () => setPlaying(false),
    togglePlay,
    toggleMute,
    seekTo,
    select,
    play,
    pause,
    restore,
  };
}
