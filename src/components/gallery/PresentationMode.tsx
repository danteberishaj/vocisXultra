"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import {
  IconArrowLeft,
  IconArrowRight,
  IconClose,
  IconPause,
  IconPlay,
} from "@/components/icons";
import type { LocalizedPhoto } from "@/lib/concert-gallery";
import { Caption, fill, isNear, pad } from "./shared";
import { useSlideTimer } from "./useSlideTimer";

export type PresentationLabels = {
  dialog: string;
  previous: string;
  next: string;
  pause: string;
  resume: string;
  exit: string;
  /** "Photograph {n} of {total}" */
  position: string;
  paused: string;
  keys: string;
  endTitle: string;
  endText: string;
  restart: string;
};

/** How long the controls stay after the last mouse move or key press. */
const CONTROLS_IDLE_MS = 3000;

/**
 * Full-screen projection for the live concert.
 *
 * Black ground, the photograph shown whole, its caption bottom left. The
 * presenter's controls and the counter fade out after a few seconds of
 * stillness — together with the cursor — and return on any mouse movement or
 * key press. The slideshow runs through once and stops on a quiet end
 * screen; it never loops on its own.
 *
 * Keys: ← / → (and PageUp / PageDown, which presentation clickers send),
 * Space to pause or resume, Esc to leave.
 */
export function PresentationMode({
  photos,
  startIndex,
  durationMs,
  labels,
  onExit,
}: {
  photos: LocalizedPhoto[];
  startIndex: number;
  durationMs: number;
  labels: PresentationLabels;
  /** Called with the last photograph shown and whether the run finished. */
  onExit: (lastIndex: number, finished: boolean) => void;
}) {
  const count = photos.length;
  const [index, setIndex] = useState(startIndex);
  const [playing, setPlaying] = useState(true);
  const [ended, setEnded] = useState(false);
  const [resetKey, setResetKey] = useState(0);
  const [controls, setControls] = useState(true);

  const rootRef = useRef<HTMLDivElement>(null);
  const idleTimer = useRef<number | undefined>(undefined);

  // Latest values for the long-lived listeners below.
  const state = useRef({ index, ended });
  useEffect(() => {
    state.current = { index, ended };
  });

  useSlideTimer({
    index,
    resetKey,
    playing: playing && !ended,
    durationMs,
    onElapsed: () => (index < count - 1 ? setIndex(index + 1) : setEnded(true)),
  });

  const next = useCallback(() => {
    const { index: i, ended: done } = state.current;
    if (done) return;
    if (i < count - 1) setIndex(i + 1);
    else setEnded(true);
  }, [count]);

  const previous = useCallback(() => {
    const { index: i, ended: done } = state.current;
    if (done) {
      // Back from the end screen to the last photograph, with a full interval.
      setEnded(false);
      setResetKey((k) => k + 1);
    } else if (i > 0) {
      setIndex(i - 1);
    }
  }, []);

  const restart = () => {
    setEnded(false);
    setPlaying(true);
    setIndex(0);
    setResetKey((k) => k + 1);
  };

  const exit = useCallback(() => {
    const { index: i, ended: done } = state.current;
    onExit(i, done);
  }, [onExit]);

  /** Show the controls, then hide them again after a quiet spell. */
  const wake = useCallback(() => {
    setControls(true);
    window.clearTimeout(idleTimer.current);
    idleTimer.current = window.setTimeout(() => setControls(false), CONTROLS_IDLE_MS);
  }, []);

  // Keyboard, focus, scroll lock, and the idle timer.
  useEffect(() => {
    rootRef.current?.focus();
    // The controls start visible; begin the countdown to hiding them.
    idleTimer.current = window.setTimeout(() => setControls(false), CONTROLS_IDLE_MS);

    const onKey = (e: KeyboardEvent) => {
      wake();
      switch (e.key) {
        case "ArrowRight":
        case "PageDown":
          e.preventDefault();
          next();
          break;
        case "ArrowLeft":
        case "PageUp":
          e.preventDefault();
          previous();
          break;
        case " ":
        case "k":
          e.preventDefault();
          if (!state.current.ended) setPlaying((p) => !p);
          break;
        case "Escape":
          e.preventDefault();
          exit();
          break;
      }
    };

    const html = document.documentElement;
    const previousOverflow = html.style.overflow;
    html.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(idleTimer.current);
      html.style.overflow = previousOverflow;
    };
  }, [next, previous, exit, wake]);

  // Leaving full screen from the browser (Esc, F11) leaves the presentation.
  useEffect(() => {
    const wasFullscreen = { current: Boolean(document.fullscreenElement) };
    const onChange = () => {
      if (document.fullscreenElement) wasFullscreen.current = true;
      else if (wasFullscreen.current) exit();
    };
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, [exit]);

  // Keep the laptop — and so the projector — from going to sleep mid-concert.
  // Browsers drop the lock when the tab is hidden, so take it again on return.
  useEffect(() => {
    let lock: WakeLockSentinel | null = null;
    let active = true;
    const acquire = async () => {
      try {
        if ("wakeLock" in navigator && document.visibilityState === "visible") {
          const sentinel = await navigator.wakeLock.request("screen");
          if (active) lock = sentinel;
          else sentinel.release().catch(() => {});
        }
      } catch {
        // Not supported or not allowed: the slideshow still runs.
      }
    };
    const onVisible = () => {
      if (document.visibilityState === "visible") acquire();
    };
    acquire();
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      active = false;
      document.removeEventListener("visibilitychange", onVisible);
      lock?.release().catch(() => {});
    };
  }, []);

  const showControls = controls || ended;

  return createPortal(
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label={labels.dialog}
      tabIndex={-1}
      onMouseMove={wake}
      onPointerDown={wake}
      className={`fixed inset-0 z-[200] bg-black outline-none ${showControls ? "" : "cursor-none"}`}
      style={{ "--slide-fade": "1.6s" } as CSSProperties}
    >
      {/* The frame: the largest 3:2 box that fits the screen, centred. Captions
          are placed inside it, so on a 16:9 projector they sit on the
          photograph rather than out in the black side bars. */}
      <div className="absolute inset-0 grid place-items-center">
        <div className="relative aspect-[3/2] w-[min(100vw,150dvh)]">
          {photos.map((photo, i) =>
            isNear(i, index, count) ? (
              <div
                key={photo.src}
                className="slide absolute inset-0"
                data-active={i === index && !ended}
                aria-hidden={i !== index || ended}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="100vw"
                  loading="eager"
                  className="object-contain"
                />
                {photo.title && <Caption photo={photo} size="projector" />}
              </div>
            ) : null,
          )}
        </div>
      </div>

      {/* Screen readers hear the position as it changes. */}
      <p className="sr-only" aria-live="polite">
        {ended ? labels.endTitle : fill(labels.position, { n: index + 1, total: count })}
      </p>

      {ended && (
        <div className="absolute inset-0 grid place-items-center px-6 text-center">
          <div>
            <span aria-hidden className="mx-auto block h-px w-10 bg-gold" />
            <p className="mt-6 font-display text-[clamp(1.5rem,3vmin+0.5rem,2.5rem)] tracking-[-0.02em] text-white">
              {labels.endTitle}
            </p>
            <p className="mt-3 text-white/60">{labels.endText}</p>
            <div className="mt-9 flex justify-center gap-3">
              <button
                type="button"
                onClick={restart}
                className="inline-flex min-h-11 cursor-pointer items-center border border-white/40 px-6 font-sans text-[0.78rem] font-medium tracking-[0.16em] uppercase text-white transition-colors hover:border-white"
              >
                {labels.restart}
              </button>
              <button
                type="button"
                onClick={exit}
                className="inline-flex min-h-11 cursor-pointer items-center px-6 font-sans text-[0.78rem] font-medium tracking-[0.16em] uppercase text-white/70 transition-colors hover:text-white"
              >
                {labels.exit}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Presenter controls — bottom right, away from the captions. */}
      <div
        className={`absolute right-4 bottom-4 flex items-center gap-3 transition-opacity duration-500 sm:right-6 sm:bottom-6 ${
          showControls ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <p className="hidden font-sans text-xs text-white/45 lg:block">{labels.keys}</p>
        {!playing && !ended && (
          <p className="font-sans text-xs tracking-[0.16em] uppercase text-gold">{labels.paused}</p>
        )}
        <p className="font-sans text-sm text-white/70 tabular-nums" aria-hidden>
          {pad(index + 1)} / {pad(count)}
        </p>
        <div className="flex items-center gap-1.5">
          <DarkButton label={labels.previous} onClick={previous}>
            <IconArrowLeft />
          </DarkButton>
          <DarkButton
            label={playing ? labels.pause : labels.resume}
            onClick={() => setPlaying((p) => !p)}
            disabled={ended}
          >
            {playing ? <IconPause /> : <IconPlay />}
          </DarkButton>
          <DarkButton label={labels.next} onClick={next} disabled={ended}>
            <IconArrowRight />
          </DarkButton>
          <DarkButton label={labels.exit} onClick={exit}>
            <IconClose width={18} height={18} />
          </DarkButton>
        </div>
      </div>
    </div>,
    document.body,
  );
}

function DarkButton({
  label,
  onClick,
  disabled,
  children,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className="grid size-11 cursor-pointer place-items-center rounded-full bg-white/10 text-white transition-colors duration-300 hover:bg-white/20 disabled:cursor-default disabled:opacity-40"
    >
      {children}
    </button>
  );
}
