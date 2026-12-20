import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { destinations } from "@/data/destinations";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { DestinationCard } from "@/components/Cards";
import { PlanCtaBanner } from "@/components/PlanCtaBanner";

export const metadata = buildMetadata({
  title: "Braj Destinations Guide: Vrindavan, Mathura, Govardhan & Barsana",
  description:
    "Explore all 9 sacred destinations of Braj Bhoomi — Vrindavan, Mathura, Govardhan, Barsana, Nandgaon, Gokul, Radha Kund, Kusum Sarovar, and Raman Reti.",
  path: "/destinations",
  image: "/images/govardhan-kusum-sarovar.jpg",
  imageAlt: "Sacred sandstone monuments and water tanks across Braj Bhoomi",
});

export default function DestinationsPage() {
  return (
    <>
      <section className="border-b border-sand bg-ivory py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Destinations", href: "/destinations" },
            ]}
          />
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-saffron">
            Sacred Towns of Braj Bhoomi
          </p>
          <h1 className="mt-2 font-serif text-4xl font-semibold text-brown sm:text-5xl">
            Destinations Around Vrindavan &amp; Mathura
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-brown-mid">
            Plan your complete pilgrimage across nine deeply revered towns,
            hilltop sanctuaries, sacred reservoirs, and riverside hermitages
            curated by {siteConfig.name}.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {destinations.map((destination) => (
            <DestinationCard
              key={destination.slug}
              destination={destination}
            />
          ))}
        </div>
      </section>

      <PlanCtaBanner />
    </>
  );
}
