import { Mail, Phone, MapPin, Clock, MessageCircle, User } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactForm } from "@/components/ContactForm";

export const metadata = buildMetadata({
  title: `Contact Us — ${siteConfig.name}`,
  description: `Get in touch with ${siteConfig.name} for Vrindavan & Mathura itinerary guidance, temple timing corrections, group pilgrimage tips, or general inquiries.`,
  path: "/contact",
});

export default function ContactPage() {
  const whatsappUrl = siteConfig.contact.whatsappUrl();

  return (
    <>
      <section className="border-b border-sand bg-ivory py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Contact Us", href: "/contact" },
            ]}
          />
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-saffron">
            Radhe Radhe • Reach Our Desk
          </p>
          <h1 className="mt-2 font-serif text-4xl font-semibold text-brown sm:text-5xl">
            Contact {siteConfig.name}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-brown-mid">
            Questions about temple timings, planning a senior-friendly family
            visit, or suggesting an editorial update? Reach out directly below.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-3xl border border-sand bg-ivory p-6 shadow-[var(--shadow-card)]">
              <h2 className="font-serif text-2xl font-semibold text-brown">
                Direct Contact Details
              </h2>
              <div className="mt-5 space-y-4 text-sm text-brown-mid">
                {siteConfig.contact.person && (
                  <div className="flex items-start gap-3">
                    <User className="mt-0.5 h-5 w-5 shrink-0 text-saffron" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-brown-muted">
                        Contact Person
                      </p>
                      <p className="font-semibold text-brown">
                        {siteConfig.contact.person}
                      </p>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-saffron" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-brown-muted">
                      Email
                    </p>
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="font-medium text-brown hover:text-saffron"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </div>
                </div>

                {siteConfig.contact.phone && (
                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-saffron" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-brown-muted">
                        Phone
                      </p>
                      <a
                        href={siteConfig.contact.phoneHref}
                        className="font-medium text-brown hover:text-saffron"
                      >
                        {siteConfig.contact.phone}
                      </a>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-saffron" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-brown-muted">
                      Location
                    </p>
                    <p className="font-medium text-brown">
                      {siteConfig.contact.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-saffron" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-brown-muted">
                      Hours
                    </p>
                    <p className="font-medium text-brown">
                      {siteConfig.contact.hours}
                    </p>
                  </div>
                </div>
              </div>

              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-saffron px-5 py-3 text-sm font-semibold text-ivory transition hover:bg-saffron-dark"
                >
                  <MessageCircle className="h-4 w-4" />
                  Start a WhatsApp Chat
                </a>
              )}
            </div>

            <div className="rounded-3xl border border-gold/40 bg-gold-soft/70 p-6 text-sm leading-relaxed text-brown-mid">
              <h3 className="font-serif text-lg font-semibold text-brown">
                Important Note
              </h3>
              <p className="mt-2">
                {siteConfig.name} is an independent pilgrimage information
                platform. Official darshan at all major temples in Vrindavan and
                Mathura is free—never pay unauthorized individuals for temple
                entry tickets.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
