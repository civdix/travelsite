import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { MapPin, Clock, Sun, ArrowRight } from "lucide-react";
import { destinations, getDestinationBySlug } from "@/data/destinations";
import { getTempleBySlug } from "@/data/temples";
import { buildDestinationJsonLd, buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EditorialMeta } from "@/components/EditorialMeta";
import { FaqAccordion } from "@/components/FaqAccordion";
import { DestinationCard, TempleCard } from "@/components/Cards";
import { Panorama360Button } from "@/components/Panorama360Button";
import { Panorama360Section } from "@/components/Panorama360Section";
import { PlanCtaBanner } from "@/components/PlanCtaBanner";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return destinations.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug);
  if (!destination) return {};

  return buildMetadata({
    title: destination.metaTitle,
    description: destination.metaDescription,
    path: `/destinations/${destination.slug}`,
    image: destination.image,
    imageAlt: destination.imageAlt,
    keywords: destination.keywords,
    type: "article",
    modifiedTime: destination.lastUpdated,
  });
}

export default async function DestinationDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug);
  if (!destination) notFound();

  const relatedTemples = destination.templeSlugs
    .map((s) => getTempleBySlug(s))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  const nearbyDestinations = destination.nearbySlugs
    .map((s) => getDestinationBySlug(s))
    .filter((d): d is NonNullable<typeof d> => Boolean(d));

  return (
    <>
      <JsonLd
        data={buildDestinationJsonLd({
          name: destination.name,
          description: destination.metaDescription,
          path: `/destinations/${destination.slug}`,
          image: destination.image,
          lat: destination.coordinates.lat,
          lng: destination.coordinates.lng,
        })}
      />

      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-brown text-ivory">
        <div className="relative min-h-[380px] sm:min-h-[440px] flex items-end">
          <Image
            src={destination.image}
            alt={destination.imageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brown/92 via-brown/50 to-brown/25" />

          <div className="relative mx-auto w-full max-w-7xl px-4 pb-10 pt-24 sm:px-6 lg:px-8">
            <Breadcrumbs
              tone="dark"
              items={[
                { name: "Home", href: "/" },
                { name: "Destinations", href: "/destinations" },
                {
                  name: destination.name,
                  href: `/destinations/${destination.slug}`,
                },
              ]}
            />
            <span className="inline-block rounded-full bg-saffron px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-ivory">
              {destination.regionLabel}
            </span>
            <h1 className="mt-3 font-serif text-4xl font-semibold text-ivory sm:text-5xl">
              {destination.name}
            </h1>
            <p className="mt-2 max-w-2xl text-base text-cream/90 sm:text-lg">
              {destination.subtitle} — {destination.tagline}
            </p>
            <div className="mt-5 flex flex-wrap gap-5 text-xs font-medium text-cream/90">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-gold-light" />
                From Vrindavan: {destination.distanceFromVrindavan}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-gold-light" />
                Ideal Stay: {destination.idealDuration}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sun className="h-4 w-4 text-gold-light" />
                Best Time: {destination.bestTime}
              </span>
            </div>
            {destination.panorama360 && (
              <div className="mt-5">
                <Panorama360Button
                  targetId="destination-360-view"
                  variant="dark-hero"
                  label="Explore in 360°"
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {destination.panorama360 && (
          <div className="mb-10">
            <Panorama360Section
              id="destination-360-view"
              title={destination.name}
              subtitle={destination.subtitle}
              panorama={destination.panorama360}
              previewImage={destination.image}
              previewAlt={destination.imageAlt}
            />
          </div>
        )}
        <div className="grid gap-10 lg:grid-cols-12">
          <article className="lg:col-span-8">
            <EditorialMeta lastUpdated={destination.lastUpdated} />

            <div className="prose-braj mt-8">
              {destination.overview.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            {/* Highlights */}
            <div className="mt-8 rounded-3xl border border-sand bg-ivory p-6">
              <h2 className="font-serif text-2xl font-semibold text-brown">
                Top Highlights in {destination.name}
              </h2>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {destination.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-start gap-2.5 text-sm text-brown-mid"
                  >
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-saffron" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Editorial Sections */}
            {destination.sections.map((sec) => (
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
                  <div className="mt-5 rounded-2xl border-l-4 border-saffron bg-saffron-soft/75 px-5 py-4 text-sm leading-relaxed text-brown">
                    <strong className="text-saffron-dark">Local Tip:</strong>{" "}
                    {sec.tip}
                  </div>
                )}
              </section>
            ))}

            <FaqAccordion items={destination.faqs} />
          </article>

          {/* Sticky Sidebar */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 space-y-6">
              <div className="rounded-3xl border border-sand bg-ivory p-6 shadow-[var(--shadow-card)]">
                <h3 className="font-serif text-xl font-semibold text-brown">
                  At a Glance
                </h3>
                <dl className="mt-4 divide-y divide-sand/70 text-sm">
                  {destination.quickFacts.map((fact) => (
                    <div
                      key={fact.label}
                      className="flex flex-col gap-0.5 py-2.5"
                    >
                      <dt className="text-[11px] font-semibold uppercase tracking-wider text-brown-muted">
                        {fact.label}
                      </dt>
                      <dd className="font-medium text-brown">{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="rounded-3xl border border-sand bg-gold-soft/70 p-6">
                <h3 className="font-serif text-xl font-semibold text-brown">
                  Helpful Planning Links
                </h3>
                <ul className="mt-3 space-y-2 text-sm">
                  <li>
                    <Link
                      href="/guides/vrindavan-temple-timings"
                      className="inline-flex items-center gap-1.5 font-medium text-brown hover:text-saffron"
                    >
                      <ArrowRight className="h-3.5 w-3.5 text-saffron" />
                      Summer &amp; Winter Temple Timings
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/guides/3-day-vrindavan-trip"
                      className="inline-flex items-center gap-1.5 font-medium text-brown hover:text-saffron"
                    >
                      <ArrowRight className="h-3.5 w-3.5 text-saffron" />
                      3-Day Complete Braj Itinerary
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/guides/vrindavan-local-transportation"
                      className="inline-flex items-center gap-1.5 font-medium text-brown hover:text-saffron"
                    >
                      <ArrowRight className="h-3.5 w-3.5 text-saffron" />
                      Local E-Rickshaws &amp; Cab Guide
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </aside>
        </div>

        {/* Related Temples */}
        {relatedTemples.length > 0 && (
          <section className="mt-16 border-t border-sand pt-12">
            <h2 className="font-serif text-2xl font-semibold text-brown sm:text-3xl">
              Temples to Explore
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relatedTemples.slice(0, 3).map((temple) => (
                <TempleCard key={temple.slug} temple={temple} />
              ))}
            </div>
          </section>
        )}

        {/* Nearby Destinations */}
        {nearbyDestinations.length > 0 && (
          <section className="mt-14">
            <h2 className="font-serif text-2xl font-semibold text-brown sm:text-3xl">
              Nearby Sacred Destinations
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {nearbyDestinations.slice(0, 3).map((d) => (
                <DestinationCard key={d.slug} destination={d} />
              ))}
            </div>
          </section>
        )}
      </div>

      <PlanCtaBanner />
    </>
  );
}
