import Link from "next/link";
import Image from "next/image";
import { CalendarDays, MapPin, ArrowRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { festivals } from "@/data/festivals";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PlanCtaBanner } from "@/components/PlanCtaBanner";

export const metadata = buildMetadata({
  title: "Braj Festival Calendar: Holi, Janmashtami, Radhashtami & Kartik",
  description:
    "Plan your Vrindavan and Mathura visit around major Braj festivals: Lathmar Holi in Barsana, Phoolon Wali Holi, Akshaya Tritiya, Jhulan Yatra, Janmashtami & Kartik.",
  path: "/festivals",
  image: "/images/holi-braj.jpg",
  imageAlt: "Traditional Braj Holi celebration inside a sandstone temple courtyard",
});

export default function FestivalsPage() {
  return (
    <>
      <section className="border-b border-sand bg-ivory py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Braj Festival Calendar", href: "/festivals" },
            ]}
          />
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-saffron">
            Year-Round Celebration Guide
          </p>
          <h1 className="mt-2 font-serif text-4xl font-semibold text-brown sm:text-5xl">
            Major Festivals of Vrindavan, Mathura &amp; Braj
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-brown-mid">
            In Braj, every season carries its own rhythm of devotion—from spring
            gulal clouds in Barsana to monsoon swings and Kartik evening oil
            lamps. Note that exact Hindu lunar dates shift slightly each year.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="space-y-8">
          {festivals.map((festival) => (
            <article
              key={festival.slug}
              className="grid overflow-hidden rounded-3xl border border-sand bg-ivory shadow-[var(--shadow-card)] lg:grid-cols-12"
            >
              <div className="relative min-h-[240px] lg:col-span-5">
                <Image
                  src={festival.image}
                  alt={festival.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <span className="absolute left-4 top-4 rounded-full bg-brown/85 px-3 py-1 text-[11px] font-semibold text-ivory backdrop-blur-sm">
                  {festival.season}
                </span>
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-saffron">
                    <span className="inline-flex items-center gap-1.5">
                      <CalendarDays className="h-3.5 w-3.5" />
                      {festival.monthWindow}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-brown-muted">
                      <MapPin className="h-3.5 w-3.5 text-gold" />
                      {festival.location}
                    </span>
                  </div>

                  <h2 className="mt-2 font-serif text-2xl font-semibold text-brown sm:text-3xl">
                    {festival.name}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-brown-mid">
                    {festival.summary}
                  </p>

                  <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                    {festival.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2 text-xs text-brown-mid"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-saffron" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-sand/70 pt-4">
                  <p className="max-w-lg text-xs text-brown-muted">
                    <strong className="text-brown">Planning Tip:</strong>{" "}
                    {festival.planningTip}
                  </p>
                  <Link
                    href={`/destinations/${festival.destinationSlug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-saffron hover:text-saffron-dark shrink-0"
                  >
                    Destination Guide
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <PlanCtaBanner />
    </>
  );
}
