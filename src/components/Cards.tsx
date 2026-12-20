import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock, MapPin } from "lucide-react";
import type { Destination, Temple, TravelGuide } from "@/types/travel";
import { LiveTempleStatus } from "./LiveTempleStatus";

export function DestinationCard({ destination }: { destination: Destination }) {
  return (
    <Link
      href={`/destinations/${destination.slug}`}
      className="group flex flex-col overflow-hidden rounded-3xl border border-sand bg-ivory shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:border-gold/80 hover:shadow-[var(--shadow-card-hover)]"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-cream-deep">
        <Image
          src={destination.image}
          alt={destination.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brown/75 via-brown/15 to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-ivory/92 px-3 py-1 text-[11px] font-semibold text-brown backdrop-blur-sm">
          {destination.regionLabel}
        </span>
        <div className="absolute bottom-4 left-4 right-4 text-ivory">
          <h3 className="font-serif text-2xl font-semibold leading-tight">
            {destination.name}
          </h3>
          <p className="mt-0.5 text-xs text-cream/90">{destination.subtitle}</p>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-sm leading-relaxed text-brown-mid">
          {destination.tagline}
        </p>
        <div className="mt-auto flex items-center justify-between gap-2 border-t border-sand/70 pt-4 text-xs text-brown-muted mt-5">
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5 text-saffron" />
            {destination.idealDuration}
          </span>
          <span className="inline-flex items-center gap-1 font-semibold text-saffron group-hover:translate-x-0.5 transition-transform">
            Explore
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}

export function TempleCard({ temple }: { temple: Temple }) {
  return (
    <Link
      href={`/temples/${temple.slug}`}
      className="group flex flex-col overflow-hidden rounded-3xl border border-sand bg-ivory shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:border-gold/80 hover:shadow-[var(--shadow-card-hover)]"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-cream-deep">
        <Image
          src={temple.image}
          alt={temple.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
          <span className="rounded-full bg-brown/85 px-3 py-1 text-[11px] font-semibold text-ivory backdrop-blur-sm">
            {temple.city}
          </span>
        </div>
        <div className="absolute right-4 top-4">
          <LiveTempleStatus windows={temple.liveWindows} compact />
        </div>
        {temple.panorama360 && (
          <span className="absolute bottom-3 left-4 inline-flex items-center gap-1 rounded-full bg-saffron/92 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-ivory shadow-sm backdrop-blur-sm">
            360° View
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-serif text-xl font-semibold text-brown transition-colors group-hover:text-saffron">
          {temple.name}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-brown-mid">
          {temple.summary}
        </p>

        <div className="mt-4 rounded-xl bg-cream px-3 py-2 text-xs text-brown-mid">
          <span className="inline-flex items-center gap-1.5 font-semibold text-brown">
            <Clock className="h-3.5 w-3.5 text-saffron" />
            Summer:
          </span>{" "}
          {temple.summerHours}
        </div>

        <div className="mt-auto flex items-center justify-between pt-4 text-xs font-semibold text-saffron">
          <span>View Timings &amp; Guide</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
}

export function GuideCard({ guide }: { guide: TravelGuide }) {
  return (
    <Link
      href={`/guides/${guide.slug}`}
      className="group flex flex-col overflow-hidden rounded-3xl border border-sand bg-ivory shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:border-gold/80 hover:shadow-[var(--shadow-card-hover)]"
    >
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-cream-deep">
        <Image
          src={guide.image}
          alt={guide.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-saffron px-3 py-1 text-[11px] font-semibold text-ivory">
          {guide.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <span className="text-[11px] font-medium uppercase tracking-wider text-brown-muted">
          {guide.readTime}
        </span>
        <h3 className="mt-1.5 font-serif text-xl font-semibold leading-snug text-brown transition-colors group-hover:text-saffron">
          {guide.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-brown-mid">
          {guide.excerpt}
        </p>
        <span className="mt-auto inline-flex items-center gap-1 pt-4 text-xs font-semibold text-saffron">
          Read Complete Guide
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
