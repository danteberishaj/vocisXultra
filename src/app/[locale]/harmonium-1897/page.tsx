import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale, locales } from "@/lib/locales";
import { getDictionary, type Dictionary } from "@/lib/dictionaries";
import { galleryPhotos, localizeGallery } from "@/lib/concert-gallery";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { Reveal } from "@/components/Reveal";
import { Marker, Rule, Section, Statement } from "@/components/Layout";
import { IconArrowLeft, IconArrowRight } from "@/components/icons";

export const dynamicParams = false;

/** Shared by the nav's locale switcher, the alternates and the concert lookup. */
const SLUG = "/harmonium-1897";

/** The concert this page presents, from the same entry the homepage shows
    (now in the Past archive, since the concert has taken place). */
function findConcert(dict: Dictionary) {
  const concert = dict.events.past.concerts.find((c) => c.page === SLUG);
  if (!concert) return undefined;
  const text = typeof concert.text === "string" ? [concert.text] : concert.text;
  return { ...concert, text };
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/harmonium-1897">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  const concert = findConcert(dict);
  if (!concert) notFound();

  const title = `${concert.title} — ${concert.subtitle} | vocisXultra`;
  const description = concert.text[0];

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}${SLUG}`,
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, `/${l}${SLUG}`])),
        "x-default": `/en${SLUG}`,
      },
    },
    openGraph: {
      title,
      description,
      type: "website",
      locale,
      images: [{ url: concert.poster }],
    },
  };
}

export default async function ConcertPage({ params }: PageProps<"/[locale]/harmonium-1897">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  const concert = findConcert(dict);
  if (!concert) notFound();

  const c = dict.concertPage;
  const [lead, ...rest] = concert.text;
  // The gallery's opening photograph introduces it here.
  const preview = localizeGallery(locale)[0];
  const galleryHref = `/${locale}${SLUG}/gallery`;

  const backLink = (
    <Link
      href={`/${locale}#past`}
      className="group inline-flex min-h-11 items-center gap-2.5 font-sans text-[0.78rem] font-medium tracking-[0.16em] uppercase text-faint transition-colors duration-300 hover:text-accent"
    >
      <IconArrowLeft
        aria-hidden
        className="size-3.5 transition-transform duration-300 ease-out-quart group-hover:-translate-x-1"
      />
      {c.back}
    </Link>
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MusicEvent",
    name: concert.title,
    description: lead,
    startDate: concert.date,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    isAccessibleForFree: true,
    location: {
      "@type": "Place",
      name: concert.venue,
      address: { "@type": "PostalAddress", addressLocality: "Prizren", addressCountry: "XK" },
    },
    image: `https://vocisxultra.org${concert.poster}`,
    url: `https://vocisxultra.org/${locale}${SLUG}`,
    organizer: {
      "@type": "NGO",
      name: "Fondacioni vocisXultra",
      url: `https://vocisxultra.org/${locale}`,
    },
  };

  return (
    <>
      <a href="#main" className="skip-link">
        {dict.a11y.skip}
      </a>
      <SiteNav locale={locale} dict={dict} anchorBase={`/${locale}`} localeSuffix={SLUG} />

      <main id="main">
        <article>
          <Section className="pt-32 sm:pt-36 lg:pt-40">
            <Reveal variant="fade">{backLink}</Reveal>

            {/* Masthead — the title carries it; the poster answers on the right,
                shown whole because it carries its own lettering. */}
            <div className="mt-10 grid gap-x-16 gap-y-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <Reveal>
                  <Marker>{c.marker}</Marker>
                </Reveal>
                <Reveal variant="line" delay={80}>
                  <h1 className="mt-5 font-display text-[clamp(2.6rem,8vw,5.5rem)] leading-[0.98] tracking-[-0.035em] text-ink">
                    {concert.title}
                  </h1>
                </Reveal>
                <Reveal delay={200}>
                  <p className="mt-6 text-lg text-faint italic sm:text-xl">{concert.subtitle}</p>
                </Reveal>

                <Reveal delay={260}>
                  {/* The date column gets more room so "5 December 2026 · 19:00"
                      stays on one line. */}
                  <dl className="mt-12 grid max-w-2xl gap-x-10 gap-y-6 border-t border-hairline pt-6 sm:grid-cols-[1.6fr_1fr_1fr]">
                    <div>
                      <dt className="font-sans text-xs tracking-[0.2em] uppercase text-faint">
                        {c.dateLabel}
                      </dt>
                      <dd className="mt-2 text-base text-ink tabular-nums">
                        <time dateTime={concert.date}>{concert.dateLabel}</time>
                      </dd>
                    </div>
                    <div>
                      <dt className="font-sans text-xs tracking-[0.2em] uppercase text-faint">
                        {c.venueLabel}
                      </dt>
                      <dd className="mt-2 text-base text-ink">{concert.venue}</dd>
                    </div>
                    <div>
                      <dt className="font-sans text-xs tracking-[0.2em] uppercase text-faint">
                        {c.admissionLabel}
                      </dt>
                      <dd className="mt-2 text-base text-accent">{concert.admission}</dd>
                    </div>
                  </dl>
                </Reveal>
              </div>

              <Reveal variant="fade" delay={160} className="lg:col-span-4 lg:col-start-9">
                <div className="relative aspect-[1024/1535] w-full max-w-sm overflow-hidden rounded-2xl bg-panel lg:max-w-none">
                  <Image
                    src={concert.poster}
                    alt={concert.posterAlt}
                    fill
                    preload
                    sizes="(min-width: 1344px) 22rem, (min-width: 1024px) 28vw, (min-width: 640px) 24rem, 90vw"
                    className="object-cover"
                  />
                </div>
              </Reveal>
            </div>

            <Reveal variant="fade" delay={120}>
              <Rule className="mt-[clamp(3.5rem,8vh,5.5rem)]" />
            </Reveal>

            {/* The opening paragraph set large; the rest at reading size. */}
            <Reveal delay={100}>
              <div className="mt-[clamp(3rem,7vh,4.5rem)] max-w-4xl">
                <Statement>{lead}</Statement>
              </div>
            </Reveal>

            <div className="mt-[clamp(3rem,8vh,5rem)] grid gap-y-14 lg:grid-cols-12 lg:gap-x-16">
              <Reveal className="lg:col-span-6 lg:col-start-2">
                <div className="prose-voice text-faint">
                  {rest.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  <p>{concert.partner}</p>
                </div>
              </Reveal>

              <Reveal delay={120} className="lg:col-span-4 lg:col-start-9">
                <h2 className="border-t border-hairline pt-4 font-display text-lg text-ink">
                  {dict.events.past.performersLabel}
                </h2>
                <dl className="mt-4 space-y-3">
                  {concert.performers.map((p) => (
                    <div key={p.name}>
                      <dt className="text-base text-ink">{p.name}</dt>
                      {p.role && <dd className="font-sans text-sm text-faint">{p.role}</dd>}
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>

            <Reveal>
              <p className="mt-[clamp(4rem,10vh,6.5rem)] max-w-3xl font-display text-[clamp(1.4rem,3vw,2.2rem)] leading-[1.2] tracking-[-0.02em] text-balance text-ink">
                {concert.tagline}
              </p>
            </Reveal>

            {/* The way into the gallery: its first photograph, and a button. */}
            <div className="mt-[clamp(4.5rem,11vh,7.5rem)] grid items-end gap-x-16 gap-y-10 border-t border-hairline pt-12 lg:grid-cols-12">
              <Reveal variant="fade" className="lg:col-span-7">
                <Link
                  href={galleryHref}
                  tabIndex={-1}
                  aria-hidden
                  className="group relative block aspect-[3/2] overflow-hidden rounded-2xl bg-panel"
                >
                  <Image
                    src={preview.src}
                    alt=""
                    fill
                    sizes="(min-width: 1344px) 44rem, (min-width: 1024px) 55vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out-quart group-hover:scale-[1.02]"
                  />
                </Link>
              </Reveal>
              <Reveal delay={120} className="lg:col-span-5 lg:pb-2">
                <Marker>{c.galleryMarker}</Marker>
                <h2 className="mt-4 font-display text-[clamp(1.6rem,3.2vw,2.4rem)] leading-[1.1] tracking-[-0.025em] text-ink">
                  {c.galleryTitle}
                </h2>
                <p className="mt-4 max-w-md text-[1.05rem] leading-[1.7] text-faint">
                  {c.galleryText.replace("{count}", String(galleryPhotos.length))}
                </p>
                <Link
                  href={galleryHref}
                  className="group mt-8 inline-flex min-h-11 items-center gap-3 border border-accent-deep px-7 font-sans text-[0.82rem] font-medium tracking-[0.16em] uppercase text-ink transition-colors duration-300 hover:border-accent hover:text-accent"
                >
                  {c.galleryCta}
                  <IconArrowRight
                    aria-hidden
                    className="size-3.5 transition-transform duration-300 ease-out-quart group-hover:translate-x-1"
                  />
                </Link>
              </Reveal>
            </div>

            <Reveal variant="fade" delay={100}>
              <Rule className="mt-[clamp(4rem,10vh,6.5rem)]" />
              <div className="mt-10">{backLink}</div>
            </Reveal>
          </Section>
        </article>
      </main>

      <SiteFooter dict={dict} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
