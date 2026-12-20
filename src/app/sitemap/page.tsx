import Link from "next/link";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import { destinations } from "@/data/destinations";
import { temples } from "@/data/temples";
import { guides } from "@/data/guides";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata = buildMetadata({
  title: `Sitemap — ${siteConfig.name}`,
  description: `Complete HTML sitemap of all destinations, temple guides, travel guides, itineraries, festivals, and information pages on ${siteConfig.name}.`,
  path: "/sitemap",
});

export default function HtmlSitemapPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Sitemap", href: "/sitemap" },
        ]}
      />
      <h1 className="font-serif text-4xl font-semibold text-brown">
        Website Sitemap
      </h1>
      <p className="mt-2 text-sm text-brown-mid">
        Quick index of every page published on {siteConfig.name} (
        {siteConfig.domain}). Search engines can also access our{" "}
        <a href="/sitemap.xml" className="font-semibold text-saffron underline">
          XML Sitemap
        </a>
        .
      </p>

      <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
        <section className="rounded-2xl border border-sand bg-ivory p-6">
          <h2 className="font-serif text-xl font-semibold text-brown">
            Main Pages
          </h2>
          <ul className="mt-4 space-y-2 text-sm text-brown-mid">
            {[
              { label: "Homepage", href: "/" },
              { label: "Braj Festival Calendar", href: "/festivals" },
              { label: "Braj 84 Kos Yatra", href: "/braj-84-kos-yatra" },
              { label: "About Us", href: "/about" },
              { label: "Contact Us", href: "/contact" },
              { label: "Privacy Policy", href: "/privacy-policy" },
              { label: "Terms & Conditions", href: "/terms-and-conditions" },
              { label: "Disclaimer", href: "/disclaimer" },
            ].map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-saffron">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-sand bg-ivory p-6">
          <h2 className="font-serif text-xl font-semibold text-brown">
            Destinations ({destinations.length})
          </h2>
          <ul className="mt-4 space-y-2 text-sm text-brown-mid">
            <li>
              <Link href="/destinations" className="font-semibold text-saffron">
                All Destinations Index
              </Link>
            </li>
            {destinations.map((d) => (
              <li key={d.slug}>
                <Link
                  href={`/destinations/${d.slug}`}
                  className="hover:text-saffron"
                >
                  {d.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-sand bg-ivory p-6">
          <h2 className="font-serif text-xl font-semibold text-brown">
            Temple Guides ({temples.length})
          </h2>
          <ul className="mt-4 space-y-2 text-sm text-brown-mid">
            <li>
              <Link href="/temples" className="font-semibold text-saffron">
                All Temples Index
              </Link>
            </li>
            {temples.map((t) => (
              <li key={t.slug}>
                <Link href={`/temples/${t.slug}`} className="hover:text-saffron">
                  {t.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-sand bg-ivory p-6">
          <h2 className="font-serif text-xl font-semibold text-brown">
            Travel Guides ({guides.length})
          </h2>
          <ul className="mt-4 space-y-2 text-sm text-brown-mid">
            <li>
              <Link href="/guides" className="font-semibold text-saffron">
                All Travel Guides Index
              </Link>
            </li>
            {guides.map((g) => (
              <li key={g.slug}>
                <Link href={`/guides/${g.slug}`} className="hover:text-saffron">
                  {g.shortTitle}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
