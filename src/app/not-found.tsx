import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";
import { siteConfig } from "@/config/site";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 py-20 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-saffron-soft text-saffron">
        <Compass className="h-8 w-8" />
      </span>
      <p className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-saffron">
        404 • Page Not Found
      </p>
      <h1 className="mt-2 font-serif text-4xl font-semibold text-brown">
        Looks Like You Took a Quiet Turn in Braj
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-brown-mid">
        The page you requested isn&rsquo;t available on {siteConfig.name}. Let
        us guide you back to our most helpful temple guides and itineraries.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-saffron px-6 py-3 text-sm font-semibold text-ivory transition hover:bg-saffron-dark"
        >
          Back to Home
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          href="/guides/vrindavan-temple-timings"
          className="inline-flex items-center gap-2 rounded-full border border-sand bg-ivory px-6 py-3 text-sm font-semibold text-brown transition hover:border-gold"
        >
          Check Temple Timings
        </Link>
      </div>
    </div>
  );
}
