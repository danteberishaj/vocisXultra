"use client";

import Image from "next/image";
import {
  useCallback,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
} from "react";
import {
  IconArrowLeft,
  IconArrowRight,
  IconClose,
  IconExpand,
  IconPause,
  IconPlay,
} from "@/components/icons";
import type { LocalizedPhoto } from "@/lib/concert-gallery";
import { PresentationMode, type PresentationLabels } from "./PresentationMode";
import { Caption, fill, isNear, pad } from "./shared";
import { useSlideTimer } from "./useSlideTimer";

export type GalleryLabels = {
  carousel: string;
  /** "{n} of {total}" */
  position: string;
  previous: string;
  next: string;
  pause: string;
  play: string;
  dots: string;
  /** "Show photograph {n}" */
  goTo: string;
  enlarge: string;
  close: string;
  presentationHeading: string;
  /** "{count} photographs, about {minutes} minutes…" */
  presentationHint: string;
  start: string;
  /** "Continue from photograph {n}" */
  resume: string;
};

/**
 * The website gallery: one photograph at a time, crossfading, with arrows,
 * dots, swipe, keyboard and a lightbox. It rotates on its own every
 * `secondsPerPhoto`, restarting the clock whenever someone changes the
 * photograph — and offers the full-screen presentation used at the concert.
 */
export function ConcertGallery({
  photos,
  secondsPerPhoto,
  labels,
  presentationLabels,
}: {
  photos: LocalizedPhoto[];
  secondsPerPhoto: number;
  labels: GalleryLabels;
  presentationLabels: PresentationLabels;
}) {
  const count = photos.length;
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [lightbox, setLightbox] = useState(false);
  const [presenting, setPresenting] = useState<{ from: number } | null>(null);
  const [resumeAt, setResumeAt] = useState<number | null>(null);

  const dialogRef = useRef<HTMLDialogElement>(null);
  const startRef = useRef<HTMLButtonElement>(null);
  const swipe = useRef<{ x: number; moved: boolean } | null>(null);

  const go = useCallback((i: number) => setIndex(((i % count) + count) % count), [count]);
  const next = () => go(index + 1);
  const previous = () => go(index - 1);

  useSlideTimer({
    index,
    // The lightbox and the presentation each hold the gallery still.
    playing: playing && !lightbox && presenting === null,
    durationMs: secondsPerPhoto * 1000,
    onElapsed: () => go(index + 1),
  });

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      previous();
    }
  };

  // Swipe on touch screens; a swipe must not also open the lightbox.
  const onPointerDown = (e: PointerEvent) => {
    swipe.current = { x: e.clientX, moved: false };
  };
  const onPointerUp = (e: PointerEvent) => {
    const start = swipe.current;
    if (!start) return;
    const dx = e.clientX - start.x;
    if (Math.abs(dx) > 48) {
      start.moved = true;
      if (dx < 0) next();
      else previous();
    }
  };

  const openLightbox = () => {
    if (swipe.current?.moved) {
      swipe.current = null;
      return;
    }
    setLightbox(true);
    dialogRef.current?.showModal();
  };
  const closeLightbox = () => dialogRef.current?.close();

  const startPresentation = (from: number) => {
    // Full screen must be requested inside the click itself. If the browser
    // declines (or has no full screen), the presentation simply fills the
    // window instead.
    const root = document.documentElement;
    if (root.requestFullscreen && !document.fullscreenElement) {
      root.requestFullscreen().catch(() => {});
    }
    setPresenting({ from });
  };

  const endPresentation = (last: number, finished: boolean) => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    setPresenting(null);
    setIndex(last);
    setResumeAt(finished || last === 0 ? null : last);
    startRef.current?.focus();
  };

  const totalMinutes = Math.round((count * secondsPerPhoto) / 60);
  const current = photos[index];

  return (
    <>
      <section
        aria-roledescription="carousel"
        aria-label={labels.carousel}
        onKeyDown={onKeyDown}
      >
        {/* The stage. 3:2 matches the photographs, so landscape shots fill it
            exactly and the one portrait shot is shown whole against the
            dark ground rather than cropped. */}
        <div
          className="relative aspect-[3/2] w-full touch-pan-y overflow-hidden rounded-2xl bg-ink"
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          aria-live={playing ? "off" : "polite"}
        >
          {photos.map((photo, i) =>
            isNear(i, index, count) ? (
              <div
                key={photo.src}
                className="slide absolute inset-0"
                data-active={i === index}
                aria-hidden={i !== index}
                role="group"
                aria-roledescription="slide"
                aria-label={fill(labels.position, { n: i + 1, total: count })}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 1344px) 76rem, 100vw"
                  loading={i === 0 ? "eager" : undefined}
                  className="object-contain"
                />
                {photo.title && <Caption photo={photo} size="gallery" />}
              </div>
            ) : null,
          )}

          {/* The whole photograph is the way into the lightbox. */}
          <button
            type="button"
            onClick={openLightbox}
            className="absolute inset-0 z-10 cursor-zoom-in focus-visible:outline-offset-[-4px]"
          >
            <span className="sr-only">{labels.enlarge}</span>
          </button>
        </div>

        {/* Controls under the photograph: position on the left, the three
            buttons on the right, the dots beneath. */}
        <div className="mt-5 flex items-center justify-between gap-6">
          <p className="font-sans text-sm text-faint tabular-nums" aria-hidden>
            {pad(index + 1)} <span className="text-hairline">/</span> {pad(count)}
          </p>
          <div className="flex items-center gap-2">
            <ControlButton label={labels.previous} onClick={previous}>
              <IconArrowLeft />
            </ControlButton>
            <ControlButton
              label={playing ? labels.pause : labels.play}
              onClick={() => setPlaying((p) => !p)}
            >
              {playing ? <IconPause /> : <IconPlay />}
            </ControlButton>
            <ControlButton label={labels.next} onClick={next}>
              <IconArrowRight />
            </ControlButton>
          </div>
        </div>

        <div role="group" aria-label={labels.dots} className="mt-4 -ml-1.5 flex flex-wrap">
          {photos.map((photo, i) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => go(i)}
              aria-label={fill(labels.goTo, { n: i + 1 })}
              aria-current={i === index ? "true" : undefined}
              className="group grid size-6 cursor-pointer place-items-center"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-300 ease-out-quart ${
                  i === index ? "w-4 bg-accent" : "w-1.5 bg-hairline group-hover:bg-accent-deep"
                }`}
              />
            </button>
          ))}
        </div>
      </section>

      {/* Presentation — the concert use of the same photographs. */}
      <div className="mt-[clamp(3.5rem,8vh,5rem)] grid gap-6 border-t border-hairline pt-10 lg:grid-cols-12 lg:items-end lg:gap-16">
        <div className="lg:col-span-7">
          <p className="font-sans text-xs tracking-[0.2em] uppercase text-accent">
            {labels.presentationHeading}
          </p>
          <p className="mt-4 max-w-xl text-[1.05rem] leading-[1.7] text-faint">
            {fill(labels.presentationHint, { count, minutes: totalMinutes })}
          </p>
        </div>
        <div className="flex flex-col items-start gap-3 lg:col-span-5 lg:items-end">
          <button
            ref={startRef}
            type="button"
            onClick={() => startPresentation(0)}
            className="inline-flex min-h-12 cursor-pointer items-center gap-3 bg-accent px-7 font-sans text-[0.82rem] font-medium tracking-[0.16em] uppercase text-canvas transition-colors duration-300 hover:bg-harbor"
          >
            <IconExpand />
            {labels.start}
          </button>
          {resumeAt !== null && (
            <button
              type="button"
              onClick={() => startPresentation(resumeAt)}
              className="min-h-11 cursor-pointer font-sans text-sm text-ink underline decoration-accent-deep underline-offset-[6px] transition-colors hover:text-accent"
            >
              {fill(labels.resume, { n: resumeAt + 1 })}
            </button>
          )}
        </div>
      </div>

      {/* Lightbox — the native dialog gives focus trapping and Esc for free. */}
      <dialog
        ref={dialogRef}
        aria-label={current.alt}
        onClose={() => setLightbox(false)}
        onClick={(e) => e.target === e.currentTarget && closeLightbox()}
        onKeyDown={onKeyDown}
        className="m-0 h-dvh max-h-none w-screen max-w-none border-0 bg-transparent p-0 backdrop:bg-black/90"
      >
        {lightbox && (
          <div className="pointer-events-none relative h-full w-full">
            <div className="absolute inset-4 sm:inset-12 lg:inset-16">
              <Image
                key={current.src}
                src={current.src}
                alt={current.alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
            <div className="pointer-events-auto absolute top-4 right-4 flex gap-2 sm:top-6 sm:right-6">
              <LightButton label={labels.previous} onClick={previous}>
                <IconArrowLeft />
              </LightButton>
              <LightButton label={labels.next} onClick={next}>
                <IconArrowRight />
              </LightButton>
              <LightButton label={labels.close} onClick={closeLightbox}>
                <IconClose width={18} height={18} />
              </LightButton>
            </div>
            <p
              className="absolute bottom-4 left-4 font-sans text-sm text-white/70 tabular-nums sm:bottom-6 sm:left-6"
              aria-hidden
            >
              {pad(index + 1)} / {pad(count)}
            </p>
          </div>
        )}
      </dialog>

      {presenting && (
        <PresentationMode
          photos={photos}
          startIndex={presenting.from}
          durationMs={secondsPerPhoto * 1000}
          labels={presentationLabels}
          onExit={endPresentation}
        />
      )}
    </>
  );
}

function ControlButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className="grid size-11 cursor-pointer place-items-center rounded-full border border-hairline text-ink transition-colors duration-300 hover:border-accent hover:text-accent"
    >
      {children}
    </button>
  );
}

function LightButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className="grid size-11 cursor-pointer place-items-center rounded-full bg-white/10 text-white transition-colors duration-300 hover:bg-white/20"
    >
      {children}
    </button>
  );
}
