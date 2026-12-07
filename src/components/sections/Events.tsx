import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { Marker, Section, SectionTitle } from "@/components/Layout";
import { IconArrowUpRight } from "@/components/icons";
import type { Dictionary } from "@/dictionaries/en";
import type { Locale } from "@/lib/locales";

export function Events({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const ev = dict.events;

  return (
    <Section id="events">
      <Reveal variant="line">
        <SectionTitle className="max-w-[10ch]">{ev.heading}</SectionTitle>
      </Reveal>
      <Reveal delay={140}>
        <p className="mt-6 max-w-[58ch] text-[1.05rem] leading-[1.75] text-faint">{ev.lede}</p>
      </Reveal>

      {/* The empty season, said at full size — the honest centrepiece */}
      <div id="upcoming" className="mt-[clamp(4rem,11vh,8rem)] scroll-mt-24 border-t border-hairline pt-12">
        <Reveal>
          <Marker>{ev.upcoming.heading}</Marker>
        </Reveal>
        {ev.upcoming.concerts.length > 0 ? (
          <div className="mt-7 space-y-[clamp(4rem,10vh,6rem)]">
            {ev.upcoming.concerts.map((concert) => (
              <UpcomingConcert
                key={concert.date}
                concert={concert}
                performersLabel={ev.upcoming.performersLabel}
                // A concert with its own page links to it, in the visitor's language.
                more={
                  concert.page
                    ? { href: `/${locale}${concert.page}`, label: ev.upcoming.discoverMore }
                    : undefined
                }
              />
            ))}
          </div>
        ) : (
        <div className="mt-7 grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal delay={120}>
              <p className="max-w-[18ch] font-display text-[clamp(2rem,5.4vw,4.25rem)] leading-[1.02] tracking-[-0.03em] text-balance text-ink">
                {ev.upcoming.emptyTitle}
              </p>
            </Reveal>
            <Reveal delay={220}>
              <a
                href="#contact"
                className="mt-10 inline-flex min-h-11 items-center gap-2 font-sans text-[0.82rem] font-medium tracking-[0.16em] uppercase text-accent transition-colors hover:text-ink"
              >
                {ev.upcoming.follow}
                <IconArrowUpRight />
              </a>
            </Reveal>
          </div>
          <Reveal variant="fade" delay={160} className="lg:col-span-4 lg:col-start-9">
            <div className="relative aspect-3/4 w-full overflow-hidden rounded-2xl bg-panel">
              <Image
                src="/images/upcoming-faceless.png"
                alt={dict.a11y.upcomingImageAlt}
                fill
                sizes="(min-width: 1024px) 22rem, 90vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
        )}
      </div>

      <div id="past" className="mt-[clamp(3.5rem,9vh,6rem)] scroll-mt-24 border-t border-hairline pt-10">
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-3">
            <Marker>{ev.past.heading}</Marker>
          </Reveal>
          {ev.past.concerts.length === 0 ? (
            <Reveal delay={100} className="lg:col-span-9">
              <p className="max-w-2xl font-display text-[clamp(1.6rem,3vw,2.5rem)] leading-[1.15] tracking-[-0.025em] text-ink text-balance">
                {ev.past.emptyTitle}
              </p>
              <p className="mt-4 max-w-xl text-base leading-[1.75] text-faint">{ev.past.emptyText}</p>
            </Reveal>
          ) : (
            <div className="space-y-[clamp(3rem,7vh,4.5rem)] lg:col-span-9 [&>*+*]:border-t [&>*+*]:border-hairline [&>*+*]:pt-[clamp(3rem,7vh,4.5rem)]">
              {/* A hairline between concerts, centred in the gap. */}
              {ev.past.concerts.map((concert) => (
                <PastConcert
                  key={concert.date}
                  concert={concert}
                  performersLabel={ev.past.performersLabel}
                  programmeLabel={ev.past.programmeLabel}
                  // A concert with its own page (and gallery) links to it.
                  more={
                    concert.page
                      ? { href: `/${locale}${concert.page}`, label: ev.past.discoverMore }
                      : undefined
                  }
                />
              ))}
            </div>
          )}
        </div>
      </div>

    </Section>
  );
}

type Upcoming = Dictionary["events"]["upcoming"]["concerts"][number];

/**
 * One announced concert. Same voice as the past-concert entries — date line,
 * large title, story, credits — but the title is set at the section's
 * headline size, because the next concert is the most important thing here.
 * The poster sits to the right, shown whole: it carries its own lettering.
 */
function UpcomingConcert({
  concert,
  performersLabel,
  more,
}: {
  concert: Upcoming;
  performersLabel: string;
  more?: { href: string; label: string };
}) {
  return (
    <article className="grid gap-10 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-7">
        <Reveal delay={80}>
          <p className="font-sans text-sm text-faint tabular-nums">
            <time dateTime={concert.date}>{concert.dateLabel}</time>
            <span aria-hidden> · </span>
            {concert.venue}
          </p>
          <p className="mt-2 font-sans text-sm text-accent">{concert.admission}</p>
        </Reveal>
        <Reveal delay={120}>
          <h3 className="mt-6 font-display text-[clamp(2rem,5.4vw,4.25rem)] leading-[1.02] tracking-[-0.03em] text-balance text-ink">
            {concert.title}
          </h3>
          <p className="mt-4 font-display text-xl text-faint">{concert.subtitle}</p>
        </Reveal>
        <Reveal delay={200}>
          <div className="mt-8 max-w-xl space-y-4 text-[1.05rem] leading-[1.7] text-faint">
            {concert.text.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p>{concert.partner}</p>
          </div>
        </Reveal>

        <Reveal delay={240}>
          <h4 className="mt-10 max-w-xl border-t border-hairline pt-4 font-display text-lg text-ink">
            {performersLabel}
          </h4>
          <dl className="mt-3 grid max-w-xl gap-x-8 gap-y-2.5 sm:grid-cols-2">
            {concert.performers.map((p) => (
              <div key={p.name}>
                <dt className="text-base text-ink">{p.name}</dt>
                {p.role && <dd className="font-sans text-sm text-faint">{p.role}</dd>}
              </div>
            ))}
          </dl>
          <p className="mt-10 max-w-xl font-display text-lg text-ink text-balance">
            {concert.tagline}
          </p>
          {/* Same quiet underlined link as "Read the full biography" in the
              Ensemble section: a way through to a detail page. */}
          {more && (
            <Link
              href={more.href}
              className="group mt-8 inline-flex min-h-11 items-center gap-2.5 font-sans text-[0.82rem] font-medium tracking-[0.14em] uppercase text-ink underline decoration-accent-deep decoration-1 underline-offset-[7px] transition-colors duration-300 hover:text-accent hover:decoration-accent"
            >
              {more.label}
              <IconArrowUpRight
                aria-hidden
                className="size-3.5 transition-transform duration-300 ease-out-quart group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          )}
        </Reveal>
      </div>

      <Reveal variant="fade" delay={160} className="lg:col-span-4 lg:col-start-9">
        <div className="relative aspect-[1024/1535] w-full max-w-sm overflow-hidden rounded-2xl bg-panel lg:max-w-none">
          <Image
            src={concert.poster}
            alt={concert.posterAlt}
            fill
            sizes="(min-width: 1344px) 22rem, (min-width: 1024px) 28vw, 90vw"
            className="object-cover"
          />
        </div>
      </Reveal>
    </article>
  );
}

type Concert = Dictionary["events"]["past"]["concerts"][number];

/**
 * One concert in the archive: the photograph first, then the story on the
 * left and the credits (who performed, what was sung) in a narrower column
 * on the right. On phones the columns simply stack.
 */
function PastConcert({
  concert,
  performersLabel,
  programmeLabel,
  more,
}: {
  concert: Concert;
  performersLabel: string;
  programmeLabel: string;
  more?: { href: string; label: string };
}) {
  const [imageW, imageH] = concert.imageSize;
  const [posterW, posterH] = concert.posterSize;
  const paragraphs = typeof concert.text === "string" ? [concert.text] : concert.text;

  return (
    <article>
      {/* Poster left, photograph right, at one shared height. The column
          widths are in the same ratio as the two images' shapes (each
          entry's imageSize and posterSize), so both fill their frame
          exactly and nothing is cropped. On phones the photo comes first. */}
      <Reveal variant="fade" delay={100}>
        <div
          className={concert.poster ? "grid gap-4 md:grid-cols-[var(--cols)] md:gap-5" : ""}
          style={{ "--cols": `${posterW / posterH}fr ${imageW / imageH}fr` } as CSSProperties}
        >
          <div
            className="relative w-full overflow-hidden rounded-2xl bg-panel"
            style={{ aspectRatio: `${imageW} / ${imageH}` }}
          >
            <Image
              src={concert.image}
              alt={concert.imageAlt}
              fill
              sizes={
                concert.poster
                  ? "(min-width: 1344px) 35rem, (min-width: 768px) 44vw, 90vw"
                  : "(min-width: 1344px) 52rem, (min-width: 1024px) 66vw, 90vw"
              }
              className="object-cover"
            />
          </div>
          {concert.poster && (
            <div
              className="relative w-full overflow-hidden rounded-2xl bg-panel md:order-first"
              style={{ aspectRatio: `${posterW} / ${posterH}` }}
            >
              <Image
                src={concert.poster}
                alt={concert.posterAlt}
                fill
                sizes="(min-width: 1344px) 17rem, (min-width: 768px) 22vw, 90vw"
                className="object-cover"
              />
            </div>
          )}
        </div>
      </Reveal>

      <div className="mt-8 grid gap-10 md:grid-cols-9 md:gap-12">
        <Reveal delay={140} className="md:col-span-5">
          <p className="font-sans text-sm text-faint tabular-nums">
            <time dateTime={concert.date}>{concert.dateLabel}</time>
            <span aria-hidden> · </span>
            {concert.venue}
          </p>
          <h3 className="mt-3 font-display text-[clamp(1.6rem,3vw,2.5rem)] leading-[1.15] tracking-[-0.025em] text-balance text-ink">
            {concert.title}
          </h3>
          <p className="mt-3 font-display text-lg text-faint">{concert.subtitle}</p>
          <div className="mt-6 max-w-[58ch] space-y-4 text-base leading-[1.75] text-faint">
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <p className="mt-4 max-w-[58ch] text-base leading-[1.75] text-faint">{concert.partner}</p>
          {/* Same quiet underlined link the Upcoming entries use. */}
          {more && (
            <Link
              href={more.href}
              className="group mt-8 inline-flex min-h-11 items-center gap-2.5 font-sans text-[0.82rem] font-medium tracking-[0.14em] uppercase text-ink underline decoration-accent-deep decoration-1 underline-offset-[7px] transition-colors duration-300 hover:text-accent hover:decoration-accent"
            >
              {more.label}
              <IconArrowUpRight
                aria-hidden
                className="size-3.5 transition-transform duration-300 ease-out-quart group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          )}
        </Reveal>

        <Reveal delay={200} className="md:col-span-4">
          <h4 className="border-t border-hairline pt-4 font-display text-lg text-ink">
            {performersLabel}
          </h4>
          <dl className="mt-3 space-y-2.5">
            {concert.performers.map((p) => (
              <div key={p.name}>
                <dt className="text-base text-ink">{p.name}</dt>
                {p.role && <dd className="font-sans text-sm text-faint">{p.role}</dd>}
              </div>
            ))}
          </dl>

          {concert.programme.length > 0 && (
            <>
              <h4 className="mt-8 border-t border-hairline pt-4 font-display text-lg text-ink">
                {programmeLabel}
              </h4>
              <p className="mt-3 text-base leading-[1.75] text-faint">
                {concert.programme.join(" · ")}
              </p>
            </>
          )}
        </Reveal>
      </div>
    </article>
  );
}
