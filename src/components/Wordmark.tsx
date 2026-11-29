import Image from "next/image";

/**
 * The vocisXultra logo, as transparent PNGs in public/images/brand/.
 *
 * - variant "full": the complete lockup with gold rule and "VOCAL ENSEMBLE".
 * - variant "wordmark": vocisXultra alone, for when the subtitle should go.
 *
 * - placement "header": sized to sit inside the 64px nav bar. The full lockup
 *   sits at 48px, where the subtitle is decorative (~5px) rather than legible.
 * - placement "footer": larger, so the subtitle reads.
 *
 * `unoptimized` serves the PNGs as they are: the default lossy re-encoding
 * (quality 75 in Next 16) would soften the thin gold rule and serifs.
 * Width follows from the intrinsic aspect ratio.
 */
const logos = {
  wordmark: {
    src: "/images/brand/vocisxultra-wordmark.png",
    width: 534,
    height: 110,
    headerClass: "h-6",
  },
  full: {
    src: "/images/brand/vocisxultra-logo.png",
    width: 538,
    height: 188,
    // 48px with a 2px nudge down: the lockup is top-heavy (large wordmark,
    // thin subtitle), so true centring reads as sitting too high in the bar.
    headerClass: "h-12 translate-y-0.5",
  },
} as const;

export function Wordmark({
  variant = "full",
  placement = "header",
  eager = false,
  className = "",
}: {
  variant?: keyof typeof logos;
  placement?: "header" | "footer";
  /** Load immediately — for the header, which is visible on first paint. */
  eager?: boolean;
  className?: string;
}) {
  const logo = logos[variant];
  const sizing =
    placement === "header"
      ? `block w-auto ${logo.headerClass}`
      : "inline-block h-24 w-auto align-top";

  return (
    <Image
      src={logo.src}
      alt="vocisXultra"
      width={logo.width}
      height={logo.height}
      unoptimized
      loading={eager ? "eager" : undefined}
      className={`${sizing} ${className}`}
    />
  );
}
