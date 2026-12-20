import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import { formatReadableDate } from "@/lib/timings";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata = buildMetadata({
  title: `Privacy Policy — ${siteConfig.name}`,
  description: `Read the Privacy Policy for ${siteConfig.name} (${siteConfig.domain}) explaining how contact inquiries and website analytics are handled responsibly.`,
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Privacy Policy", href: "/privacy-policy" },
        ]}
      />
      <h1 className="font-serif text-4xl font-semibold text-brown">
        Privacy Policy
      </h1>
      <p className="mt-2 text-xs text-brown-muted">
        Last updated: {formatReadableDate(siteConfig.lastUpdated)}
      </p>

      <div className="prose-braj mt-8 space-y-6">
        <section>
          <h2 className="font-serif text-2xl font-semibold text-brown">
            1. Overview
          </h2>
          <p className="mt-2">
            At {siteConfig.name} ({siteConfig.url}), your privacy matters. This
            policy explains what limited information may be collected when you
            browse our travel guides or contact us through our inquiry form.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-semibold text-brown">
            2. Information You Provide
          </h2>
          <p className="mt-2">
            If you submit our contact form, we receive the details you choose to
            share (such as your name, email address, optional phone number,
            tentative travel dates, and inquiry message). We use this
            information solely to respond to your question and never sell or
            rent your personal data to third parties.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-semibold text-brown">
            3. Cookies &amp; Technical Logs
          </h2>
          <p className="mt-2">
            Standard server hosting infrastructure may record non-identifying
            technical logs (browser type, referring page, and approximate
            timestamp) to maintain site reliability, prevent abuse, and improve
            page speed.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-semibold text-brown">
            4. External Links
          </h2>
          <p className="mt-2">
            Our pages may link to external services such as WhatsApp, maps, or
            official transport websites. We are not responsible for the privacy
            practices of third-party websites.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-semibold text-brown">
            5. Contact Us
          </h2>
          <p className="mt-2">
            For privacy-related questions or requests to delete submitted
            inquiry messages, email us at{" "}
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
