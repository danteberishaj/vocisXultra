"use client";

import { useEffect, useRef } from "react";

/**
 * The one timer behind both the gallery and the live presentation.
 *
 * - Every new photograph gets the full interval, however it arrived
 *   (automatic advance, arrow, dot or keyboard).
 * - Pausing stops the clock and remembers what was left; resuming finishes
 *   that remainder rather than starting over, so an hour stays an hour.
 * - Only one timeout ever exists: each change clears the previous one, and
 *   unmounting clears the last.
 *
 * Effect order matters here. On a photograph change React first runs the
 * running timer's cleanup (which banks the elapsed time), then the reset
 * effect (which throws that away and grants a full interval), then starts
 * the new timer — so the reset effect must stay declared first.
 */
export function useSlideTimer({
  index,
  resetKey = 0,
  playing,
  durationMs,
  onElapsed,
}: {
  /** The photograph on screen. A change means a fresh interval. */
  index: number;
  /** Bump to grant a fresh interval without changing photograph. */
  resetKey?: number;
  /** False while paused, or while something (a lightbox) holds the slide. */
  playing: boolean;
  durationMs: number;
  /** Called once the photograph has had its full time. */
  onElapsed: () => void;
}) {
  const remaining = useRef(durationMs);
  const callback = useRef(onElapsed);

  useEffect(() => {
    callback.current = onElapsed;
  });

  // A new photograph always starts with the whole interval.
  useEffect(() => {
    remaining.current = durationMs;
  }, [index, resetKey, durationMs]);

  useEffect(() => {
    if (!playing) return;
    const startedAt = Date.now();
    const id = window.setTimeout(() => callback.current(), remaining.current);
    return () => {
      window.clearTimeout(id);
      // Bank what is left, for a resume after a pause.
      remaining.current = Math.max(0, remaining.current - (Date.now() - startedAt));
    };
  }, [index, resetKey, playing, durationMs]);
}
