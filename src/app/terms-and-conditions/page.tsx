import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import { formatReadableDate } from "@/lib/timings";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata = buildMetadata({
  title: `Terms and Conditions — ${siteConfig.name}`,
  description: `Review the Terms and Conditions governing your use of ${siteConfig.name} (${siteConfig.domain}).`,
  path: "/terms-and-conditions",
});

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Terms & Conditions", href: "/terms-and-conditions" },
        ]}
      />
      <h1 className="font-serif text-4xl font-semibold text-brown">
        Terms &amp; Conditions
      </h1>
      <p className="mt-2 text-xs text-brown-muted">
        Last updated: {formatReadableDate(siteConfig.lastUpdated)}
      </p>

      <div className="prose-braj mt-8 space-y-6">
        <section>
          <h2 className="font-serif text-2xl font-semibold text-brown">
            1. Acceptance of Terms
          </h2>
          <p className="mt-2">
            By accessing or using {siteConfig.name} ({siteConfig.url}), you
            agree to these terms and conditions. All travel guides, temple
            schedules, and tips are provided for informational purposes.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-semibold text-brown">
            2. Accuracy &amp; Local Changes
          </h2>
          <p className="mt-2">
            While we strive to keep temple hours, seasonal schedules, indicative
            local fares, and festival details accurate, local authorities and
            temple trusts may adjust timings or access rules without prior
            notice—particularly during major festivals, eclipses, or public
            holidays.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-semibold text-brown">
            3. Intellectual Property
          </h2>
          <p className="mt-2">
            Original articles, layouts, structured guides, and design assets on{" "}
            {siteConfig.domain} belong to {siteConfig.name} and may not be
            republished commercially without written permission.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-semibold text-brown">
            4. Limitation of Liability
          </h2>
          <p className="mt-2">
            {siteConfig.name} shall not be liable for travel delays, schedule
            changes, or losses arising from reliance on indicative transport
            fares, third-party services, or shifting temple schedules.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-semibold text-brown">
            5. Contact
          </h2>
          <p className="mt-2">
            Questions regarding these terms may be sent to{" "}
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="font-semibold text-saffron underline"
            >
              {siteConfig.contact.email}
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
