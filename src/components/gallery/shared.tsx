import type { LocalizedPhoto } from "@/lib/concert-gallery";

/* Shared by the website gallery and the live presentation. */

/** Fill "{n}"-style placeholders in a translated string. */
export function fill(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ""));
}

/** 8 → "08", for the "08 / 36" counter. */
export const pad = (n: number) => String(n).padStart(2, "0");

/** Slides mounted at any moment: the one on screen and its two neighbours,
    so the next photograph is already loaded before it is needed. */
export function isNear(i: number, index: number, count: number) {
  return i === index || i === (index + 1) % count || i === (index - 1 + count) % count;
}

/**
 * The caption over a photograph: bottom left, white on a soft dark fade,
 * a short gold rule above. Shared with the presentation, larger there.
 */
export function Caption({
  photo,
  size,
}: {
  photo: LocalizedPhoto;
  size: "gallery" | "projector";
}) {
  const projector = size === "projector";
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0">
      <div
        className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 via-black/30 to-transparent ${
          projector ? "h-[42%]" : "h-[55%] sm:h-[45%]"
        }`}
      />
      <div
        className={
          projector
            ? "relative px-[5%] pb-[4.5%]"
            : "relative px-5 pb-5 sm:px-8 sm:pb-7 lg:px-10 lg:pb-9"
        }
      >
        <span aria-hidden className={`block h-px bg-gold ${projector ? "mb-[1.2vmin] w-[4vmin]" : "mb-3 w-8"}`} />
        <p
          className={`font-display leading-[1.15] tracking-[-0.015em] text-white ${
            projector ? "text-[clamp(1.25rem,2.6vmin+0.5rem,2.75rem)]" : "text-lg sm:text-2xl"
          }`}
        >
          {photo.title}
        </p>
        {photo.text && (
          <p
            className={`mt-1.5 max-w-[48ch] text-white/80 ${
              projector ? "text-[clamp(0.95rem,1.5vmin+0.4rem,1.6rem)]" : "hidden text-base sm:block"
            }`}
          >
            {photo.text}
          </p>
        )}
      </div>
    </div>
  );
}

