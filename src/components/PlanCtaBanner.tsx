import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";

interface PlanCtaBannerProps {
  heading?: string;
  description?: string;
}

export function PlanCtaBanner({
  heading = "Plan a Peaceful, Well-Timed Braj Yatra",
  description = "Need help sequencing Banke Bihari, Prem Mandir, Mathura Janmabhoomi, Govardhan, and Barsana around real temple timings? Reach out to our local desk.",
}: PlanCtaBannerProps) {
  const whatsappUrl = siteConfig.contact.whatsappUrl();

  return (
    <section className="mx-auto my-16 max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-[2rem] bg-brown px-6 py-12 text-ivory shadow-2xl sm:px-12 sm:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-saffron/35 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-12 h-64 w-64 rounded-full bg-gold/25 blur-3xl"
        />
        <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full border border-gold/40 bg-gold/15 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-light">
              Radhe Radhe • Personal Trip Support
            </span>
            <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight text-ivory sm:text-4xl">
              {heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-cream/85">
              {description}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-saffron px-6 py-3.5 text-sm font-semibold text-ivory shadow-lg transition hover:bg-saffron-light"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp
              </a>
            )}
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-cream/30 bg-ivory/10 px-6 py-3.5 text-sm font-semibold text-ivory backdrop-blur-sm transition hover:bg-ivory/20"
            >
              Send Inquiry
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
