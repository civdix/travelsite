import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import { formatReadableDate } from "@/lib/timings";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata = buildMetadata({
  title: `Disclaimer — ${siteConfig.name}`,
  description: `Important editorial disclaimer for ${siteConfig.name} regarding temple timings, festival dates, indicative fares, and official shrine affiliations.`,
  path: "/disclaimer",
});

export default function DisclaimerPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Disclaimer", href: "/disclaimer" },
        ]}
      />
      <h1 className="font-serif text-4xl font-semibold text-brown">
        Disclaimer
      </h1>
      <p className="mt-2 text-xs text-brown-muted">
        Last updated: {formatReadableDate(siteConfig.lastUpdated)}
      </p>

      <div className="prose-braj mt-8 space-y-6">
        <section>
          <h2 className="font-serif text-2xl font-semibold text-brown">
            Independent Travel Resource
          </h2>
          <p className="mt-2">
            {siteConfig.name} ({siteConfig.url}) is an independent pilgrimage
            and tourism guide. We are not the official management committee or
            trust website of Banke Bihari Temple, Prem Mandir, ISKCON Vrindavan,
            Shri Krishna Janmabhoomi, or any other shrine featured on this site.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-semibold text-brown">
            Indicative Temple Timings &amp; Fares
          </h2>
          <p className="mt-2">
            All opening/closing hours, live IST status badges, and local
            transport fare ranges are provided strictly for planning guidance.
            Actual temple timings change around lunar festivals (Holi,
            Janmashtami, Radhashtami, Ekadashi, Kartik, and eclipses) and by
            temple trust announcements. Always verify exact darshan times
            locally on the day of your visit.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-semibold text-brown">
            No Official Paid Darshan Tickets
          </h2>
          <p className="mt-2">
            General entry and darshan at the temples covered on this website are
            free. Please rely solely on official trust announcements and beware
            of unauthorized intermediaries.
          </p>
        </section>
      </div>
    </div>
  );
}
