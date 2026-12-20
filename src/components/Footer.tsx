import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, Clock, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Footer() {
  const year = new Date().getFullYear();
  const whatsappUrl = siteConfig.contact.whatsappUrl();

  return (
    <footer className="border-t border-gold/25 bg-brown text-cream">
      <div className="mx-auto max-w-7xl px-4 pb-10 pt-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src={siteConfig.logo}
                alt={siteConfig.name}
                width={92}
                height={42}
                className="h-10 w-auto rounded-lg object-cover ring-1 ring-gold/40"
              />
              <div>
                <p className="font-serif text-xl font-semibold text-ivory">
                  {siteConfig.name}
                </p>
                <p className="text-[11px] uppercase tracking-[0.16em] text-gold-light">
                  {siteConfig.domain}
                </p>
              </div>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/80">
              {siteConfig.description}
            </p>

            <div className="mt-6 space-y-2.5 text-sm text-cream/85">
              {siteConfig.contact.person && (
                <p className="font-medium text-gold-light">
                  Contact: {siteConfig.contact.person}
                </p>
              )}
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" />
                <span>{siteConfig.contact.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-gold-light" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="hover:text-gold-light transition-colors"
                >
                  {siteConfig.contact.email}
                </a>
              </div>
              {siteConfig.contact.phone && (
                <div className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-gold-light" />
                  <a
                    href={siteConfig.contact.phoneHref}
                    className="hover:text-gold-light transition-colors"
                  >
                    {siteConfig.contact.phone}
                  </a>
                </div>
              )}
              <div className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-gold-light" />
                <span>{siteConfig.contact.hours}</span>
              </div>
            </div>

            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-saffron px-5 py-2.5 text-sm font-semibold text-ivory transition hover:bg-saffron-light"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp
              </a>
            )}
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            <div>
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-gold-light">
                Destinations
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-cream/80">
                {siteConfig.footerLinks.destinations.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="transition-colors hover:text-ivory"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-gold-light">
                Temple Guides
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-cream/80">
                {siteConfig.footerLinks.temples.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="transition-colors hover:text-ivory"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-gold-light">
                Trip Planning
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-cream/80">
                {siteConfig.footerLinks.planning.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="transition-colors hover:text-ivory"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-gold-light">
                Information
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-cream/80">
                {siteConfig.footerLinks.company.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="transition-colors hover:text-ivory"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-cream/15 pt-7 text-xs text-cream/65 sm:flex-row sm:items-center">
          <p>
            &copy; {year} {siteConfig.name} ({siteConfig.domain}). All rights
            reserved.
          </p>
          <p>
            Independent pilgrimage &amp; travel information resource for{" "}
            {siteConfig.region}. Always confirm festival-day temple hours locally.
          </p>
        </div>
      </div>
    </footer>
  );
}
