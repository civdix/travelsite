import Link from "next/link";
import { ShieldCheck, Compass, HeartHandshake, BookOpen } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PlanCtaBanner } from "@/components/PlanCtaBanner";

export const metadata = buildMetadata({
  title: `About Us — ${siteConfig.name}`,
  description: `Learn about ${siteConfig.name}, our editorial mission to provide verified Vrindavan and Mathura temple timings, respectful pilgrim advice, and clutter-free travel guides.`,
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-sand bg-ivory py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "About Us", href: "/about" },
            ]}
          />
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-saffron">
            Our Mission
          </p>
          <h1 className="mt-2 font-serif text-4xl font-semibold text-brown sm:text-5xl">
            About {siteConfig.name}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-brown-mid">
            {siteConfig.tagline}. We built {siteConfig.name} (
            {siteConfig.domain}) to replace outdated, ad-heavy temple blogs with
            a calm, accurate, editorial-quality travel resource worthy of Braj
            Bhoomi.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="prose-braj">
          <p>
            Every year, millions of pilgrims, families, senior travelers, and
            curious visitors arrive in Vrindavan and Mathura searching for
            simple answers: What time does Banke Bihari open in winter? How do I
            avoid midday closures? Can cars reach Old Vrindavan lanes? Where
            should elders stay near Prem Mandir?
          </p>
          <p>
            {siteConfig.name} answers those questions clearly and honestly—free
            of misleading &ldquo;VIP ticket&rdquo; promises or cluttered
            directories. Every destination guide, temple schedule, and itinerary
            is written around real seasonal worship calendars and practical on-ground
            logistics.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {[
            {
              icon: ShieldCheck,
              title: "Accurate Seasonal Schedules",
              desc: "Clear separation between Summer (Holi–Diwali) and Winter (Diwali–Holi) darshan timings, reviewed regularly.",
            },
            {
              icon: Compass,
              title: "Thoughtful Route Planning",
              desc: "Itineraries grouped geographically between Old Vrindavan, Raman Reti, Mathura, and outer Braj.",
            },
            {
              icon: HeartHandshake,
              title: "Respectful & Scam-Free",
              desc: "We emphasize official free temple access, modest etiquette, monkey safety, and fair local transport.",
            },
            {
              icon: BookOpen,
              title: "Cultural & Spiritual Context",
              desc: "Brief, accurate background on each shrine's lineage, festivals, and architectural heritage.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-sand bg-ivory p-6"
            >
              <item.icon className="h-5 w-5 text-saffron" />
              <h2 className="mt-3 font-serif text-xl font-semibold text-brown">
                {item.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-brown-mid">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-3xl border border-sand bg-cream-deep/70 p-6 text-sm text-brown-mid">
          <h2 className="font-serif text-2xl font-semibold text-brown">
            Editorial Note &amp; Feedback
          </h2>
          <p className="mt-2 leading-relaxed">
            Because temple timings occasionally shift on Ekadashis, eclipses,
            and major lunar festivals, please always double-check locally on the
            morning of your visit. Spot an update? Let our editorial desk know
            via our{" "}
            <Link href="/contact" className="font-semibold text-saffron underline">
              Contact page
            </Link>
            .
          </p>
        </div>
      </div>

      <PlanCtaBanner />
    </>
  );
}
