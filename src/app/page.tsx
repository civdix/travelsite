import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Clock,
  Compass,
  MapPin,
  ShieldCheck,
  Sparkles,
  Train,
  CalendarHeart,
  Sun,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import { destinations } from "@/data/destinations";
import { temples } from "@/data/temples";
import { guides } from "@/data/guides";
import { festivals } from "@/data/festivals";
import { DestinationCard, TempleCard, GuideCard } from "@/components/Cards";
import { Panorama360Button } from "@/components/Panorama360Button";
import { Panorama360Section } from "@/components/Panorama360Section";
import { TempleTimingsExplorer } from "@/components/TempleTimingsExplorer";
import { FaqAccordion } from "@/components/FaqAccordion";
import { PlanCtaBanner } from "@/components/PlanCtaBanner";

export const metadata = buildMetadata({
  title: `${siteConfig.name} — Complete Vrindavan, Mathura & Braj Travel Guide`,
  description: siteConfig.description,
  path: "/",
  image: "/images/hero-vrindavan.jpg",
  imageAlt: "Golden sunrise over a carved white marble temple in Vrindavan",
  keywords: [
    "Vrindavan travel guide",
    "Mathura Vrindavan guide",
    "Vrindavan temple timings",
    "Banke Bihari darshan",
    "Prem Mandir timings",
    "Braj pilgrimage guide",
    "Govardhan Parikrama",
    "Barsana Radha Rani temple",
  ],
});

const homepageFaqs = [
  {
    question: "How many days are best for a Vrindavan and Mathura trip?",
    answer:
      "Two full days cover the essential temples in Vrindavan and Mathura comfortably. Plan three days if you also wish to experience Govardhan, Kusum Sarovar, Radha Kund, Barsana, and Nandgaon.",
  },
  {
    question: "What is the best time of year to visit Vrindavan?",
    answer:
      "October through March offers ideal walking weather (10°C–26°C). Kartik (Oct–Nov) brings soulful evening oil lamps, while late February to March hosts the world-famous Braj Holi week.",
  },
  {
    question: "Which railway station is closest to Vrindavan?",
    answer:
      "Mathura Junction (MTJ) is just 12 km from Vrindavan (25–35 minutes by cab or auto) and connects to direct express trains from Delhi, Mumbai, Jaipur, Kolkata, and South India.",
  },
  {
    question: "Why are major Vrindavan temples closed in the afternoon?",
    answer:
      "Traditional Braj shrines observe midday rest (Rajbhog) roughly between 12:00 PM and 4:15–5:30 PM. Plan morning and evening darshan blocks, and visit Nidhivan during late morning since it stays open continuously until sunset.",
  },
];

const featuredTemples = temples.slice(0, 6);
const premMandir = temples.find((t) => t.slug === "prem-mandir");
const featuredDestinations = destinations.slice(0, 6);
const featuredItineraries = [
  guides.find((g) => g.slug === "1-day-vrindavan-trip"),
  guides.find((g) => g.slug === "2-day-vrindavan-trip"),
  guides.find((g) => g.slug === "3-day-vrindavan-trip"),
].filter((g): g is NonNullable<typeof g> => Boolean(g));

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-brown text-ivory">
        <div className="relative min-h-[580px] sm:min-h-[640px] lg:min-h-[700px] flex items-center">
          <Image
            src="/images/hero-vrindavan.jpg"
            alt="Golden-hour sunrise over Vrindavan marble temple and misty Yamuna ghats"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brown/92 via-brown/70 to-brown/28" />
          <div className="absolute inset-0 bg-gradient-to-t from-brown/85 via-transparent to-brown/35" />

          <div className="relative mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="max-w-2xl animate-fade-up">
              <span className="inline-flex items-center gap-2 rounded-full border border-gold-light/40 bg-brown/55 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-gold-light backdrop-blur-sm">
                <Sparkles className="h-3.5 w-3.5" />
                Radhe Radhe • Complete Braj Resource
              </span>

              <h1 className="mt-5 font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-ivory sm:text-5xl lg:text-6xl">
                Walk the Sacred Heart of{" "}
                <span className="text-gold-light">Vrindavan</span> &amp; Mathura
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-cream/90 sm:text-lg">
                Verified summer and winter temple timings, unhurried 1–3 day
                itineraries, and practical local insight across all nine sacred
                towns of Braj Bhoomi.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/guides/vrindavan-temple-timings"
                  className="inline-flex items-center gap-2 rounded-full bg-saffron px-6 py-3.5 text-sm font-semibold text-ivory shadow-lg transition hover:bg-saffron-light"
                >
                  <Clock className="h-4 w-4" />
                  Check Temple Timings
                </Link>
                <Link
                  href="/guides/vrindavan-itinerary"
                  className="inline-flex items-center gap-2 rounded-full border border-cream/35 bg-ivory/10 px-6 py-3.5 text-sm font-semibold text-ivory backdrop-blur-sm transition hover:bg-ivory/20"
                >
                  View 1–3 Day Itineraries
                  <ArrowRight className="h-4 w-4" />
                </Link>
                {premMandir?.panorama360 && (
                  <Panorama360Button
                    targetId="prem-mandir-360"
                    variant="hero"
                    label="Prem Mandir 360°"
                  />
                )}
              </div>

              <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-cream/85">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-gold-light" />
                  9 Sacred Destinations
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Compass className="h-3.5 w-3.5 text-gold-light" />
                  10 In-Depth Temple Guides
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-gold-light" />
                  Updated for 2026
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Action Strip Overlapping Bottom */}
        <div className="relative z-10 mx-auto -mt-8 max-w-7xl px-4 sm:px-6 lg:px-8 pb-8">
          <div className="grid gap-3 rounded-3xl border border-sand bg-ivory p-4 text-brown shadow-[var(--shadow-card)] sm:grid-cols-2 lg:grid-cols-4 sm:p-5">
            {[
              {
                icon: Clock,
                label: "Temple Timings",
                sub: "Live IST + Summer/Winter",
                href: "/guides/vrindavan-temple-timings",
              },
              {
                icon: Train,
                label: "How to Reach",
                sub: "Trains, Expressway & Flights",
                href: "/guides/how-to-reach-vrindavan",
              },
              {
                icon: Sun,
                label: "Best Time to Visit",
                sub: "Weather & Crowd Calendar",
                href: "/guides/best-time-to-visit-vrindavan",
              },
              {
                icon: CalendarHeart,
                label: "Braj Festivals",
                sub: "Holi, Janmashtami & Kartik",
                href: "/festivals",
              },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex items-center gap-3.5 rounded-2xl p-2.5 transition hover:bg-cream"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-saffron-soft text-saffron transition group-hover:bg-saffron group-hover:text-ivory">
                  <item.icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-brown group-hover:text-saffron">
                    {item.label}
                  </p>
                  <p className="text-xs text-brown-muted">{item.sub}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* INLINE 360° PANORAMA SHOWCASE */}
      {premMandir?.panorama360 && (
        <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
          <Panorama360Section
            id="prem-mandir-360"
            title={premMandir.name}
            subtitle={`${premMandir.city} • ${premMandir.location}`}
            panorama={premMandir.panorama360}
            previewImage={premMandir.image}
            previewAlt={premMandir.imageAlt}
          />
        </section>
      )}

      {/* LIVE TIMINGS FINDER */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <TempleTimingsExplorer />
      </section>

      {/* FEATURED TEMPLES */}
      <section className="bg-cream-deep/55 py-16 bg-sacred-pattern">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-saffron">
                Essential Darshan Guides
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-brown sm:text-4xl">
                Iconic Temples of Vrindavan &amp; Mathura
              </h2>
            </div>
            <Link
              href="/temples"
              className="inline-flex items-center gap-1.5 rounded-full border border-sand bg-ivory px-4 py-2 text-xs font-semibold text-brown transition hover:border-saffron hover:text-saffron"
            >
              View All 10 Temples
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredTemples.map((temple) => (
              <TempleCard key={temple.slug} temple={temple} />
            ))}
          </div>
        </div>
      </section>

      {/* SACRED DESTINATIONS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-saffron">
              Explore Beyond Town Limits
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-brown sm:text-4xl">
              Sacred Destinations Across Braj
            </h2>
            <p className="mt-2 max-w-xl text-sm text-brown-mid">
              From Vrindavan&rsquo;s sunlit Yamuna ghats to Barsana&rsquo;s
              pink sandstone hilltop and mirror-calm Kusum Sarovar.
            </p>
          </div>
          <Link
            href="/destinations"
            className="inline-flex items-center gap-1.5 rounded-full border border-sand bg-ivory px-4 py-2 text-xs font-semibold text-brown transition hover:border-saffron hover:text-saffron"
          >
            All 9 Destinations
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredDestinations.map((destination) => (
            <DestinationCard
              key={destination.slug}
              destination={destination}
            />
          ))}
        </div>
      </section>

      {/* ITINERARIES */}
      <section className="border-y border-sand bg-ivory py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-saffron">
                Realistic Hour-by-Hour Plans
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-brown sm:text-4xl">
                Curated Vrindavan &amp; Braj Itineraries
              </h2>
              <p className="mt-2 max-w-xl text-sm text-brown-mid">
                Every route is paced strictly around midday temple closures,
                senior comfort, and golden-hour aarti times.
              </p>
            </div>
            <Link
              href="/guides"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-saffron hover:text-saffron-dark"
            >
              Browse All 14 Guides
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {featuredItineraries.map((guide) => (
              <GuideCard key={guide.slug} guide={guide} />
            ))}
          </div>
        </div>
      </section>

      {/* FESTIVAL PREVIEW + BRAJ 84 KOS HIGHLIGHT */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="relative overflow-hidden rounded-3xl bg-brown text-ivory lg:col-span-7 min-h-[380px] flex items-end shadow-xl">
            <Image
              src="/images/holi-braj.jpg"
              alt="Traditional Braj Holi celebration with saffron and crimson gulal clouds"
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brown/92 via-brown/45 to-transparent" />
            <div className="relative p-7 sm:p-10">
              <span className="rounded-full bg-saffron px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-ivory">
                Seasonal Calendar
              </span>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-ivory sm:text-4xl">
                Braj Festivals: Holi, Janmashtami &amp; Kartik
              </h2>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-cream/90">
                {festivals.length} major annual celebrations mapped with exact
                locations, crowd expectations, and early-booking strategies.
              </p>
              <Link
                href="/festivals"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-ivory px-5 py-2.5 text-sm font-semibold text-brown transition hover:bg-gold-light"
              >
                Explore Festival Calendar
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-sand bg-gold-soft/70 p-7 sm:p-10 lg:col-span-5">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-saffron">
                Sacred Heritage Circuit
              </span>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-brown">
                Braj 84 Kos Yatra
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-brown-mid">
                Covering roughly 252 km across Mathura, Vrindavan, Govardhan,
                Barsana, Nandgaon, Gokul, and Rajasthan&rsquo;s Kama forests,
                the Braj 84 Kos Yatra is India&rsquo;s most revered Krishna
                pilgrimage circuit.
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-brown-mid">
                <li className="flex items-center gap-2.5">
                  <span className="h-2 w-2 rounded-full bg-saffron" />
                  12 sacred forests (Vanas) &amp; 24 Upavanas
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="h-2 w-2 rounded-full bg-saffron" />
                  Flexible 7-day car circuit or traditional month walk
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="h-2 w-2 rounded-full bg-saffron" />
                  Honest route planning for families &amp; elders
                </li>
              </ul>
            </div>

            <Link
              href="/braj-84-kos-yatra"
              className="mt-7 inline-flex w-fit items-center gap-2 rounded-full bg-brown px-5 py-3 text-sm font-semibold text-ivory transition hover:bg-saffron"
            >
              Read Complete Yatra Guide
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* WHY TRUST US */}
      <section className="bg-cream-deep/60 py-14 border-y border-sand/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-saffron">
              Built for Modern Pilgrims
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-brown sm:text-4xl">
              Practical Clarity Without the Clutter
            </h2>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Two-Season Accuracy",
                desc: "Every temple guide clearly separates Summer (Holi–Diwali) and Winter (Diwali–Holi) schedules.",
              },
              {
                title: "Scam-Free Guidance",
                desc: "Straightforward advice on official free darshan, trusted lockers, and fair e-rickshaw rates.",
              },
              {
                title: "Senior & Family Ready",
                desc: "Honest notes on lane car bans, ropeways, wheelchair ramps, and midday resting breaks.",
              },
              {
                title: "Local Route Logic",
                desc: "Clustered stops across Old Vrindavan and Raman Reti so you spend time in temples—not traffic.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-sand bg-ivory p-5"
              >
                <div className="mb-3 h-1 w-10 rounded-full bg-saffron" />
                <h3 className="font-serif text-xl font-semibold text-brown">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brown-mid">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <div className="mx-auto max-w-4xl px-4 pt-8 sm:px-6 lg:px-8">
        <FaqAccordion items={homepageFaqs} />
      </div>

      {/* CTA BANNER */}
      <PlanCtaBanner />
    </>
  );
}
