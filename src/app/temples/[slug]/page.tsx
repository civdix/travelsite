import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Clock, MapPin, ShieldAlert, Sparkles, ArrowRight } from "lucide-react";
import { temples, getTempleBySlug } from "@/data/temples";
import { buildMetadata, buildTempleJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EditorialMeta } from "@/components/EditorialMeta";
import { LiveTempleStatus } from "@/components/LiveTempleStatus";
import { FaqAccordion } from "@/components/FaqAccordion";
import { TempleCard } from "@/components/Cards";
import { Panorama360Button } from "@/components/Panorama360Button";
import { Panorama360Section } from "@/components/Panorama360Section";
import { PlanCtaBanner } from "@/components/PlanCtaBanner";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return temples.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const temple = getTempleBySlug(slug);
  if (!temple) return {};

  return buildMetadata({
    title: temple.metaTitle,
    description: temple.metaDescription,
    path: `/temples/${temple.slug}`,
    image: temple.image,
    imageAlt: temple.imageAlt,
    keywords: temple.keywords,
    type: "article",
    modifiedTime: temple.lastUpdated,
  });
}

export default async function TempleDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const temple = getTempleBySlug(slug);
  if (!temple) notFound();

  const nearbyTemples = temple.nearbyTempleSlugs
    .map((s) => getTempleBySlug(s))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  return (
    <>
      <JsonLd
        data={buildTempleJsonLd({
          name: temple.name,
          alternateName: temple.alternateName,
          description: temple.metaDescription,
          path: `/temples/${temple.slug}`,
          image: temple.image,
          location: temple.location,
          city: temple.city,
          lat: temple.coordinates.lat,
          lng: temple.coordinates.lng,
          summerHours: temple.summerHours,
        })}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-brown text-ivory">
        <div className="relative min-h-[380px] sm:min-h-[430px] flex items-end">
          <Image
            src={temple.image}
            alt={temple.imageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brown/94 via-brown/55 to-brown/25" />

          <div className="relative mx-auto w-full max-w-7xl px-4 pb-10 pt-24 sm:px-6 lg:px-8">
            <Breadcrumbs
              tone="dark"
              items={[
                { name: "Home", href: "/" },
                { name: "Temples", href: "/temples" },
                { name: temple.name, href: `/temples/${temple.slug}` },
              ]}
            />
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-full bg-saffron px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-ivory">
                {temple.city}
              </span>
              <LiveTempleStatus windows={temple.liveWindows} />
            </div>
            <h1 className="mt-3 font-serif text-4xl font-semibold text-ivory sm:text-5xl">
              {temple.name}
            </h1>
            {temple.alternateName && (
              <p className="mt-1 text-sm font-medium text-gold-light">
                Also known as {temple.alternateName}
              </p>
            )}
            <p className="mt-3 max-w-2xl text-base text-cream/90">
              {temple.summary}
            </p>
            {temple.panorama360 && (
              <div className="mt-5">
                <Panorama360Button
                  targetId="temple-360-view"
                  variant="dark-hero"
                  label="Explore Courtyard in 360°"
                />
              </div>
            )}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {temple.panorama360 && (
          <div className="mb-10">
            <Panorama360Section
              id="temple-360-view"
              title={temple.name}
              subtitle={`${temple.city} • ${temple.location}`}
              panorama={temple.panorama360}
              previewImage={temple.image}
              previewAlt={temple.imageAlt}
            />
          </div>
        )}
        <div className="grid gap-10 lg:grid-cols-12">
          <article className="lg:col-span-8">
            <EditorialMeta lastUpdated={temple.lastUpdated} />

            {/* Seasonal Timings Table */}
            <section className="mt-8 rounded-3xl border border-sand bg-ivory p-6 shadow-[var(--shadow-card)]">
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-saffron" />
                <h2 className="font-serif text-2xl font-semibold text-brown">
                  Darshan Timings &amp; Seasonal Schedule
                </h2>
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {temple.seasonalSchedules.map((sch) => (
                  <div
                    key={sch.season}
                    className="rounded-2xl border border-sand bg-cream/70 p-4"
                  >
                    <p className="text-xs font-semibold uppercase tracking-wider text-saffron">
                      {sch.season}
                    </p>
                    <p className="mt-2 text-sm text-brown">
                      <strong>Morning:</strong> {sch.morning}
                    </p>
                    <p className="mt-1.5 text-sm text-brown">
                      <strong>Evening:</strong> {sch.evening}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-brown-muted">
                      {sch.aartiNotes}
                    </p>
                  </div>
                ))}
              </div>
              {temple.closedNote && (
                <p className="mt-4 flex items-start gap-2 rounded-xl bg-saffron-soft/75 px-4 py-3 text-xs text-saffron-dark">
                  <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{temple.closedNote}</span>
                </p>
              )}
            </section>

            {/* Overview */}
            <section className="prose-braj mt-8">
              <h2 className="font-serif text-2xl font-semibold text-brown sm:text-3xl mb-3">
                History &amp; Spiritual Significance
              </h2>
              {temple.overview.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </section>

            {/* Detailed Sections */}
            {temple.sections.map((sec) => (
              <section key={sec.id} id={sec.id} className="mt-10 scroll-mt-24">
                <h2 className="font-serif text-2xl font-semibold text-brown sm:text-3xl">
                  {sec.heading}
                </h2>
                <div className="prose-braj mt-3">
                  {sec.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                  {sec.bullets && (
                    <ul>
                      {sec.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  )}
                </div>
                {sec.tip && (
                  <div className="mt-5 rounded-2xl border-l-4 border-saffron bg-saffron-soft/75 px-5 py-4 text-sm text-brown">
                    <strong className="text-saffron-dark">Pilgrim Tip:</strong>{" "}
                    {sec.tip}
                  </div>
                )}
              </section>
            ))}

            {/* Insider Tips */}
            <section className="mt-10 rounded-3xl border border-gold/40 bg-gold-soft/65 p-6">
              <h2 className="flex items-center gap-2 font-serif text-2xl font-semibold text-brown">
                <Sparkles className="h-5 w-5 text-saffron" />
                Practical Insider Tips
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-brown-mid">
                {temple.insiderTips.map((tip) => (
                  <li key={tip} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-saffron" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </section>

            <FaqAccordion items={temple.faqs} />
          </article>

          {/* Sidebar */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 space-y-6">
              <div className="rounded-3xl border border-sand bg-ivory p-6 shadow-[var(--shadow-card)]">
                <h3 className="font-serif text-xl font-semibold text-brown">
                  Visitor Essentials
                </h3>
                <dl className="mt-4 divide-y divide-sand/70 text-sm">
                  <div className="py-2.5">
                    <dt className="text-[11px] font-semibold uppercase tracking-wider text-brown-muted">
                      Location
                    </dt>
                    <dd className="mt-0.5 flex items-start gap-1.5 font-medium text-brown">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-saffron" />
                      {temple.location}
                    </dd>
                  </div>
                  <div className="py-2.5">
                    <dt className="text-[11px] font-semibold uppercase tracking-wider text-brown-muted">
                      Primary Deity
                    </dt>
                    <dd className="mt-0.5 font-medium text-brown">
                      {temple.deity}
                    </dd>
                  </div>
                  <div className="py-2.5">
                    <dt className="text-[11px] font-semibold uppercase tracking-wider text-brown-muted">
                      Tradition / Sampradaya
                    </dt>
                    <dd className="mt-0.5 font-medium text-brown">
                      {temple.sampradaya}
                    </dd>
                  </div>
                  <div className="py-2.5">
                    <dt className="text-[11px] font-semibold uppercase tracking-wider text-brown-muted">
                      Established
                    </dt>
                    <dd className="mt-0.5 font-medium text-brown">
                      {temple.established}
                    </dd>
                  </div>
                  <div className="py-2.5">
                    <dt className="text-[11px] font-semibold uppercase tracking-wider text-brown-muted">
                      Entry Fee
                    </dt>
                    <dd className="mt-0.5 font-medium text-forest">
                      {temple.entryFee}
                    </dd>
                  </div>
                  <div className="py-2.5">
                    <dt className="text-[11px] font-semibold uppercase tracking-wider text-brown-muted">
                      Dress Code
                    </dt>
                    <dd className="mt-0.5 text-brown-mid">
                      {temple.dressCode}
                    </dd>
                  </div>
                  <div className="py-2.5">
                    <dt className="text-[11px] font-semibold uppercase tracking-wider text-brown-muted">
                      Photography
                    </dt>
                    <dd className="mt-0.5 text-brown-mid">
                      {temple.photography}
                    </dd>
                  </div>
                  <div className="py-2.5">
                    <dt className="text-[11px] font-semibold uppercase tracking-wider text-brown-muted">
                      Best Window to Visit
                    </dt>
                    <dd className="mt-0.5 font-medium text-saffron-dark">
                      {temple.bestVisitWindow}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="rounded-3xl border border-sand bg-cream-deep/70 p-6">
                <h3 className="font-serif text-lg font-semibold text-brown">
                  Continue Exploring
                </h3>
                <ul className="mt-3 space-y-2 text-sm">
                  <li>
                    <Link
                      href={`/destinations/${temple.destinationSlug}`}
                      className="inline-flex items-center gap-1.5 font-medium text-brown hover:text-saffron"
                    >
                      <ArrowRight className="h-3.5 w-3.5 text-saffron" />
                      {temple.city} Travel Guide
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/guides/vrindavan-temple-timings"
                      className="inline-flex items-center gap-1.5 font-medium text-brown hover:text-saffron"
                    >
                      <ArrowRight className="h-3.5 w-3.5 text-saffron" />
                      All Temple Timings Table
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/guides/1-day-vrindavan-trip"
                      className="inline-flex items-center gap-1.5 font-medium text-brown hover:text-saffron"
                    >
                      <ArrowRight className="h-3.5 w-3.5 text-saffron" />
                      1-Day Vrindavan Trip Plan
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </aside>
        </div>

        {nearbyTemples.length > 0 && (
          <section className="mt-16 border-t border-sand pt-12">
            <h2 className="font-serif text-2xl font-semibold text-brown sm:text-3xl">
              Nearby Temples to Pair With {temple.name}
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {nearbyTemples.slice(0, 3).map((t) => (
                <TempleCard key={t.slug} temple={t} />
              ))}
            </div>
          </section>
        )}
      </div>

      <PlanCtaBanner />
    </>
  );
}
