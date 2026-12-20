import Link from "next/link";
import Image from "next/image";
import { MapPin, Calendar, Compass, ArrowRight } from "lucide-react";
import { buildArticleJsonLd, buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EditorialMeta } from "@/components/EditorialMeta";
import { FaqAccordion } from "@/components/FaqAccordion";
import { PlanCtaBanner } from "@/components/PlanCtaBanner";

export const metadata = buildMetadata({
  title: "Braj 84 Kos Yatra Guide: Route, Duration, Stops & Senior Tips",
  description:
    "Complete Braj 84 Kos Yatra travel guide covering the 252 km sacred circuit across Mathura, Vrindavan, Govardhan, Barsana, Nandgaon, Gokul & Kama with 5–7 day car routes.",
  path: "/braj-84-kos-yatra",
  image: "/images/govardhan-kusum-sarovar.jpg",
  imageAlt: "Sacred sandstone reservoir along the traditional Braj 84 Kos Yatra route",
  keywords: [
    "Braj 84 Kos Yatra",
    "Braj Chaurasi Kos Yatra guide",
    "Braj 84 Kos route by car",
    "84 Kos Parikrama duration",
  ],
  type: "article",
});

const stops = [
  { name: "Mathura & Madhuvan", desc: "Traditional starting point with Sankalp at Vishram Ghat and Janmabhoomi.", href: "/destinations/mathura" },
  { name: "Gokul, Mahavan & Raman Reti", desc: "Early childhood hamlets, Chaurasi Khamba, Brahmand Ghat & Dauji Temple.", href: "/destinations/gokul" },
  { name: "Govardhan, Radha Kund & Kusum Sarovar", desc: "Western circuit centered around Giriraj Hill and sacred twin ponds.", href: "/destinations/govardhan" },
  { name: "Kama (Rajasthan Border)", desc: "Scenic forest shrines including Kameshwar Mahadev, Vimal Kund & Bhojan Thali.", href: "/destinations" },
  { name: "Barsana & Nandgaon", desc: "Hilltop sanctuaries of Shri Radha Rani and Nanda Baba.", href: "/destinations/barsana" },
  { name: "Kokilavan, Shergarh & Vrindavan", desc: "Northern Braj groves concluding serenely at Vrindavan's Yamuna ghats.", href: "/destinations/vrindavan" },
];

const faqs = [
  {
    question: "How long is the Braj 84 Kos Yatra in kilometers?",
    answer:
      "The traditional circuit covers 84 kos—approximately 252 kilometers across Uttar Pradesh (Mathura district) and adjoining pockets of Rajasthan and Haryana.",
  },
  {
    question: "How many days does Braj 84 Kos Yatra take by car?",
    answer:
      "By private AC cab or tempo traveller, families comfortably complete the highlights in 5 to 7 days with overnight stays based in Vrindavan or Mathura. On foot, traditional organized yatras take 30 to 40 days.",
  },
  {
    question: "Which season is best for Braj 84 Kos Yatra?",
    answer:
      "October to March offers the finest weather for long road loops and forest walks. Chaitra and Kartik months are considered especially auspicious.",
  },
];

export default function Braj84KosPage() {
  return (
    <>
      <JsonLd
        data={buildArticleJsonLd({
          title: "Braj 84 Kos Yatra Guide",
          description:
            "Complete route guide covering the 252 km sacred Braj 84 Kos pilgrimage circuit.",
          path: "/braj-84-kos-yatra",
          image: "/images/govardhan-kusum-sarovar.jpg",
          dateModified: siteConfig.lastUpdated,
        })}
      />

      <section className="relative overflow-hidden bg-brown text-ivory">
        <div className="relative min-h-[380px] flex items-end">
          <Image
            src="/images/govardhan-kusum-sarovar.jpg"
            alt="Serene emerald lake and sandstone chhatris along the Braj 84 Kos Yatra circuit"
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
                { name: "Braj 84 Kos Yatra", href: "/braj-84-kos-yatra" },
              ]}
            />
            <span className="inline-block rounded-full bg-saffron px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-ivory">
              Sacred 252 km Circuit
            </span>
            <h1 className="mt-3 font-serif text-4xl font-semibold text-ivory sm:text-5xl">
              Braj 84 Kos Yatra Complete Guide
            </h1>
            <p className="mt-3 max-w-2xl text-base text-cream/90">
              Journey through twelve ancient forests, sacred kunds, and timeless
              Krishna villages across Uttar Pradesh, Rajasthan, and Haryana.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <EditorialMeta lastUpdated={siteConfig.lastUpdated} readTime="7 min read" />

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {[
            { icon: Compass, label: "Total Circuit", value: "~252 km (84 Kos)" },
            { icon: Calendar, label: "By Car / Traveller", value: "5 to 7 relaxed days" },
            { icon: MapPin, label: "Regions Covered", value: "UP, Rajasthan & Haryana" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-sand bg-ivory p-5"
            >
              <stat.icon className="h-5 w-5 text-saffron" />
              <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-brown-muted">
                {stat.label}
              </p>
              <p className="mt-1 font-serif text-xl font-semibold text-brown">
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        <section className="prose-braj mt-10">
          <h2 className="font-serif text-2xl font-semibold text-brown sm:text-3xl mb-3">
            Significance of the Chaurasi Kos Parikrama
          </h2>
          <p>
            The Braj 84 Kos (Chaurasi Kos) Yatra traces the entire sacred
            landscape where Lord Krishna spent his youth. Traditionally
            encompassing 12 primary forests (Vanas), 24 secondary groves
            (Upavanas), sacred ponds, and hillside shrines, it represents the
            fullest geographic pilgrimage in Vaishnava tradition.
          </p>
          <p>
            While traditional walking yatras spend a month travelling between
            village dharamshalas, modern families and senior pilgrims commonly
            complete a fulfilling car-assisted circuit over 5 to 7 days—using
            Vrindavan or Mathura as a clean, comfortable overnight base.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-serif text-2xl font-semibold text-brown sm:text-3xl">
            Major Circuit Clusters Along the Route
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {stops.map((stop, idx) => (
              <Link
                key={stop.name}
                href={stop.href}
                className="group rounded-2xl border border-sand bg-ivory p-5 transition hover:border-saffron"
              >
                <span className="text-xs font-semibold uppercase tracking-wider text-saffron">
                  Stage {idx + 1}
                </span>
                <h3 className="mt-1 font-serif text-xl font-semibold text-brown group-hover:text-saffron">
                  {stop.name}
                </h3>
                <p className="mt-1.5 text-sm text-brown-mid">{stop.desc}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-saffron">
                  View Guide
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        <FaqAccordion items={faqs} />
      </div>

      <PlanCtaBanner
        heading="Planning a Braj 84 Kos Family Yatra?"
        description="Contact our desk for practical pacing suggestions, senior-friendly route splits, and best seasonal windows."
      />
    </>
  );
}
