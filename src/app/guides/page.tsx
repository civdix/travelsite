import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { GuideDirectoryClient } from "@/components/GuideDirectoryClient";
import { PlanCtaBanner } from "@/components/PlanCtaBanner";

export const metadata = buildMetadata({
  title: "Vrindavan & Mathura Travel Guides, Itineraries & Planning Tips",
  description:
    "Browse 14 practical travel guides covering how to reach Vrindavan and Mathura, best time to visit, 1–3 day itineraries, temple timings, local transport, and stays.",
  path: "/guides",
  image: "/images/keshi-ghat-vrindavan.jpg",
  imageAlt: "Evening lamps along Keshi Ghat in Vrindavan",
});

export default function GuidesPage() {
  return (
    <>
      <section className="border-b border-sand bg-ivory py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Travel Guides", href: "/guides" },
            ]}
          />
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-saffron">
            Practical Trip Planning Library
          </p>
          <h1 className="mt-2 font-serif text-4xl font-semibold text-brown sm:text-5xl">
            Vrindavan &amp; Mathura Travel Guides
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-brown-mid">
            Clear, honest, ground-tested resources covering routes, seasons,
            day-by-day itineraries, neighborhood stays, transport fares, and
            pilgrimage etiquette.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <GuideDirectoryClient />
      </section>

      <PlanCtaBanner />
    </>
  );
}
