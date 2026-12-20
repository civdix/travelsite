import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CheckCircle2, ArrowRight, ListOrdered } from "lucide-react";
import { guides, getGuideBySlug } from "@/data/guides";
import { getTempleBySlug } from "@/data/temples";
import { buildArticleJsonLd, buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EditorialMeta } from "@/components/EditorialMeta";
import { TempleTimingsExplorer } from "@/components/TempleTimingsExplorer";
import { FaqAccordion } from "@/components/FaqAccordion";
import { GuideCard, TempleCard } from "@/components/Cards";
import { PlanCtaBanner } from "@/components/PlanCtaBanner";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return {};

  return buildMetadata({
    title: guide.metaTitle,
    description: guide.metaDescription,
    path: `/guides/${guide.slug}`,
    image: guide.image,
    imageAlt: guide.imageAlt,
    keywords: guide.keywords,
    type: "article",
    modifiedTime: guide.lastUpdated,
  });
}

export default async function GuideDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

  const relatedGuides = guide.relatedGuideSlugs
    .map((s) => getGuideBySlug(s))
    .filter((g): g is NonNullable<typeof g> => Boolean(g));

  const relatedTemples = guide.relatedTempleSlugs
    .map((s) => getTempleBySlug(s))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  return (
    <>
      <JsonLd
        data={buildArticleJsonLd({
          title: guide.title,
          description: guide.metaDescription,
          path: `/guides/${guide.slug}`,
          image: guide.image,
          dateModified: guide.lastUpdated,
        })}
      />

      {/* Editorial Header */}
      <section className="border-b border-sand bg-ivory py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Travel Guides", href: "/guides" },
              { name: guide.shortTitle, href: `/guides/${guide.slug}` },
            ]}
          />
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <span className="inline-block rounded-full bg-saffron-soft px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-saffron">
                {guide.category}
              </span>
              <h1 className="mt-3 font-serif text-3xl font-semibold leading-tight text-brown sm:text-5xl">
                {guide.title}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-brown-mid">
                {guide.excerpt}
              </p>
              <div className="mt-5">
                <EditorialMeta
                  lastUpdated={guide.lastUpdated}
                  readTime={guide.readTime}
                />
              </div>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-sand shadow-[var(--shadow-card)] lg:col-span-5">
              <Image
                src={guide.image}
                alt={guide.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {guide.showTimingsTable && (
          <div className="mb-12">
            <TempleTimingsExplorer />
          </div>
        )}

        <div className="grid gap-10 lg:grid-cols-12">
          <article className="lg:col-span-8">
            {/* Key Takeaways */}
            <div className="rounded-3xl border border-gold/40 bg-gold-soft/65 p-6">
              <h2 className="font-serif text-2xl font-semibold text-brown">
                Key Takeaways
              </h2>
              <ul className="mt-4 space-y-2.5">
                {guide.keyTakeaways.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-brown-mid"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Comparison Table */}
            {guide.comparisonTable && (
              <section className="mt-10 overflow-hidden rounded-3xl border border-sand bg-ivory shadow-[var(--shadow-card)]">
                <div className="border-b border-sand bg-cream/70 px-6 py-4">
                  <h2 className="font-serif text-xl font-semibold text-brown">
                    {guide.comparisonTable.caption}
                  </h2>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-sand bg-cream/40 text-[11px] font-semibold uppercase tracking-wider text-brown-muted">
                        {guide.comparisonTable.headers.map((h) => (
                          <th key={h} className="px-5 py-3">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-sand/60">
                      {guide.comparisonTable.rows.map((row, idx) => (
                        <tr key={idx} className="hover:bg-cream/40">
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-5 py-3.5 ${
                                cIdx === 0
                                  ? "font-semibold text-brown"
                                  : "text-brown-mid"
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {/* Day-by-Day Itinerary */}
            {guide.itineraryDays && (
              <section className="mt-10 space-y-8">
                {guide.itineraryDays.map((day) => (
                  <div
                    key={day.dayLabel}
                    className="rounded-3xl border border-sand bg-ivory p-6 shadow-[var(--shadow-card)] sm:p-8"
                  >
                    <span className="inline-block rounded-full bg-saffron px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-ivory">
                      {day.dayLabel}
                    </span>
                    <h2 className="mt-2 font-serif text-2xl font-semibold text-brown">
                      {day.theme}
                    </h2>
                    <ol className="mt-6 space-y-5 border-l-2 border-gold/50 pl-6">
                      {day.stops.map((stop) => (
                        <li key={stop.time + stop.title} className="relative">
                          <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-ivory bg-saffron" />
                          <span className="text-xs font-semibold uppercase tracking-wider text-saffron">
                            {stop.time}
                          </span>
                          <h3 className="mt-0.5 font-serif text-xl font-semibold text-brown">
                            {stop.href ? (
                              <Link
                                href={stop.href}
                                className="hover:text-saffron transition-colors"
                              >
                                {stop.title}
                              </Link>
                            ) : (
                              stop.title
                            )}
                          </h3>
                          <p className="mt-1 text-sm leading-relaxed text-brown-mid">
                            {stop.details}
                          </p>
                        </li>
                      ))}
                    </ol>
                  </div>
                ))}
              </section>
            )}

            {/* Editorial Sections */}
            {guide.sections.map((sec) => (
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
                    <strong className="text-saffron-dark">Pro Tip:</strong>{" "}
                    {sec.tip}
                  </div>
                )}
              </section>
            ))}

            <FaqAccordion items={guide.faqs} />
          </article>

          {/* Sidebar */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 space-y-6">
              {guide.sections.length > 0 && (
                <div className="rounded-3xl border border-sand bg-ivory p-6">
                  <h3 className="flex items-center gap-2 font-serif text-lg font-semibold text-brown">
                    <ListOrdered className="h-4 w-4 text-saffron" />
                    On This Page
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm">
                    {guide.sections.map((s) => (
                      <li key={s.id}>
                        <a
                          href={`#${s.id}`}
                          className="inline-flex items-center gap-1.5 text-brown-mid hover:text-saffron transition-colors"
                        >
                          <ArrowRight className="h-3 w-3 text-gold" />
                          {s.heading}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="rounded-3xl border border-sand bg-cream-deep/75 p-6">
                <h3 className="font-serif text-lg font-semibold text-brown">
                  Essential Quick Links
                </h3>
                <ul className="mt-3 space-y-2 text-sm">
                  <li>
                    <Link
                      href="/guides/vrindavan-temple-timings"
                      className="font-medium text-brown hover:text-saffron"
                    >
                      Live Temple Timings →
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/destinations"
                      className="font-medium text-brown hover:text-saffron"
                    >
                      Explore 9 Braj Destinations →
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/festivals"
                      className="font-medium text-brown hover:text-saffron"
                    >
                      Annual Festival Calendar →
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/braj-84-kos-yatra"
                      className="font-medium text-brown hover:text-saffron"
                    >
                      Braj 84 Kos Yatra →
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
              Featured Temples in This Guide
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relatedTemples.slice(0, 3).map((t) => (
                <TempleCard key={t.slug} temple={t} />
              ))}
            </div>
          </section>
        )}

        {/* Related Guides */}
        {relatedGuides.length > 0 && (
          <section className="mt-14">
            <h2 className="font-serif text-2xl font-semibold text-brown sm:text-3xl">
              Continue Reading
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relatedGuides.slice(0, 3).map((g) => (
                <GuideCard key={g.slug} guide={g} />
              ))}
            </div>
          </section>
        )}
      </div>

      <PlanCtaBanner />
    </>
  );
}
