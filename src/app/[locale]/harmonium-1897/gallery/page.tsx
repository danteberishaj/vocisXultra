import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale, locales } from "@/lib/locales";
import { getDictionary } from "@/lib/dictionaries";
import { SECONDS_PER_PHOTO, localizeGallery } from "@/lib/concert-gallery";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { Reveal } from "@/components/Reveal";
import { Marker, Section } from "@/components/Layout";
import { IconArrowLeft } from "@/components/icons";
import { ConcertGallery } from "@/components/gallery/ConcertGallery";

export const dynamicParams = false;

const CONCERT = "/harmonium-1897";
const SLUG = `${CONCERT}/gallery`;

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/harmonium-1897/gallery">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  const { title, description } = dict.gallery.meta;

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
    openGraph: { title, description, type: "website", locale },
  };
}

export default async function GalleryPage({
  params,
}: PageProps<"/[locale]/harmonium-1897/gallery">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  const g = dict.gallery;
  const p = dict.presentation;
  const concertTitle =
    dict.events.upcoming.concerts.find((c) => c.page === CONCERT)?.title ?? "";
  // Only this language's captions travel to the browser.
  const photos = localizeGallery(locale);

  return (
    <>
      <a href="#main" className="skip-link">
        {dict.a11y.skip}
      </a>
      <SiteNav locale={locale} dict={dict} anchorBase={`/${locale}`} localeSuffix={SLUG} />

      <main id="main">
        <Section className="pt-32 sm:pt-36 lg:pt-40">
          <Reveal variant="fade">
            <Link
              href={`/${locale}${CONCERT}`}
              className="group inline-flex min-h-11 items-center gap-2.5 font-sans text-[0.78rem] font-medium tracking-[0.16em] uppercase text-faint transition-colors duration-300 hover:text-accent"
            >
              <IconArrowLeft
                aria-hidden
                className="size-3.5 transition-transform duration-300 ease-out-quart group-hover:-translate-x-1"
              />
              {g.back}
            </Link>
          </Reveal>

          <div className="mt-10 grid gap-x-16 gap-y-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Reveal>
                <Marker>{concertTitle}</Marker>
              </Reveal>
              <Reveal variant="line" delay={80}>
                <h1 className="mt-5 font-display text-[clamp(2.2rem,6vw,4.25rem)] leading-[1.02] tracking-[-0.03em] text-ink">
                  {g.heading}
                </h1>
              </Reveal>
            </div>
            <Reveal delay={180} className="lg:col-span-5">
              <p className="max-w-xl text-[1.05rem] leading-[1.7] text-faint">
                {g.intro.replace("{count}", String(photos.length))}
              </p>
            </Reveal>
          </div>

          <div className="mt-[clamp(3rem,7vh,4.5rem)]">
            <ConcertGallery
              photos={photos}
              secondsPerPhoto={SECONDS_PER_PHOTO}
              labels={{
                carousel: g.carousel,
                position: g.position,
                previous: g.previous,
                next: g.next,
                pause: g.pause,
                play: g.play,
                dots: g.dots,
                goTo: g.goTo,
                enlarge: g.enlarge,
                close: g.close,
                presentationHeading: g.presentationHeading,
                presentationHint: g.presentationHint,
                start: g.start,
                resume: g.resume,
              }}
              presentationLabels={{
                dialog: p.dialog,
                previous: p.previous,
                next: p.next,
                pause: p.pause,
                resume: p.resume,
                exit: p.exit,
                position: p.position,
                paused: p.paused,
                keys: p.keys,
                endTitle: p.endTitle,
                endText: p.endText,
                restart: p.restart,
              }}
            />
          </div>
        </Section>
      </main>

      <SiteFooter dict={dict} />
    </>
  );
}
