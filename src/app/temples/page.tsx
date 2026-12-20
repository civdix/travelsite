import { buildMetadata } from "@/lib/seo";
import { temples } from "@/data/temples";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { TempleCard } from "@/components/Cards";
import { TempleTimingsExplorer } from "@/components/TempleTimingsExplorer";
import { PlanCtaBanner } from "@/components/PlanCtaBanner";

export const metadata = buildMetadata({
  title: "Vrindavan & Mathura Temple Guides: Timings, History & Tips",
  description:
    "In-depth guides to 10 major temples across Vrindavan and Mathura including Banke Bihari, Prem Mandir, ISKCON, Radha Raman, Nidhivan, Rangnath, Janmabhoomi & Dwarkadhish.",
  path: "/temples",
  image: "/images/banke-bihari-temple.jpg",
  imageAlt: "Heritage temple architecture in Vrindavan decorated with marigold garlands",
});

export default function TemplesPage() {
  return (
    <>
      <section className="border-b border-sand bg-ivory py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Temples", href: "/temples" },
            ]}
          />
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-saffron">
            Complete Darshan Directory
          </p>
          <h1 className="mt-2 font-serif text-4xl font-semibold text-brown sm:text-5xl">
            Vrindavan &amp; Mathura Temple Guides
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-brown-mid">
            Every guide includes summer and winter darshan windows, live IST
            open/closed status, dress codes, photography rules, and practical
            insider tips gathered on the ground.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        <TempleTimingsExplorer />
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h2 className="font-serif text-2xl font-semibold text-brown sm:text-3xl">
          All 10 Featured Temple Guides
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {temples.map((temple) => (
            <TempleCard key={temple.slug} temple={temple} />
          ))}
        </div>
      </section>

      <PlanCtaBanner />
    </>
  );
}
