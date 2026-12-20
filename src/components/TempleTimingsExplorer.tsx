"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, Sun, Snowflake, ArrowRight } from "lucide-react";
import { temples } from "@/data/temples";
import { LiveTempleStatus } from "./LiveTempleStatus";

export function TempleTimingsExplorer() {
  const [query, setQuery] = useState("");
  const [city, setCity] = useState<"All" | "Vrindavan" | "Mathura">("All");
  const [season, setSeason] = useState<"summer" | "winter">("summer");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return temples.filter((temple) => {
      const cityMatch = city === "All" || temple.city === city;
      const textMatch =
        !q ||
        temple.name.toLowerCase().includes(q) ||
        temple.location.toLowerCase().includes(q) ||
        temple.deity.toLowerCase().includes(q);
      return cityMatch && textMatch;
    });
  }, [query, city]);

  return (
    <section
      aria-label="Interactive Temple Timings Directory"
      className="rounded-3xl border border-sand bg-ivory p-5 shadow-[var(--shadow-card)] sm:p-8"
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-brown sm:text-3xl">
            Live Darshan Timings Finder
          </h2>
          <p className="mt-1 text-sm text-brown-muted">
            Indicative live IST status plus seasonal Summer (Holi–Diwali) and
            Winter (Diwali–Holi) schedules.
          </p>
        </div>

        <div className="inline-flex rounded-full border border-sand bg-cream p-1 self-start">
          <button
            type="button"
            onClick={() => setSeason("summer")}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
              season === "summer"
                ? "bg-saffron text-ivory shadow-sm"
                : "text-brown-mid hover:text-brown"
            }`}
          >
            <Sun className="h-3.5 w-3.5" />
            Summer Hours
          </button>
          <button
            type="button"
            onClick={() => setSeason("winter")}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
              season === "winter"
                ? "bg-brown text-ivory shadow-sm"
                : "text-brown-mid hover:text-brown"
            }`}
          >
            <Snowflake className="h-3.5 w-3.5" />
            Winter Hours
          </button>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brown-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search temple name, deity, or area (e.g. Banke Bihari)..."
            aria-label="Search temple timings"
            className="w-full rounded-xl border border-sand bg-cream/60 py-2.5 pl-10 pr-4 text-sm text-brown placeholder:text-brown-muted/70 focus:border-saffron focus:bg-ivory focus:outline-none"
          />
        </div>
        <div className="flex gap-1.5">
          {(["All", "Vrindavan", "Mathura"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setCity(tab)}
              className={`rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
                city === tab
                  ? "bg-brown text-ivory"
                  : "border border-sand bg-cream text-brown-mid hover:border-gold"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[680px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-sand text-[11px] font-semibold uppercase tracking-[0.14em] text-brown-muted">
              <th className="pb-3 pr-4">Temple</th>
              <th className="pb-3 pr-4">City</th>
              <th className="pb-3 pr-4">
                {season === "summer" ? "Summer Schedule" : "Winter Schedule"}
              </th>
              <th className="pb-3 pr-4">Live IST</th>
              <th className="pb-3 text-right">Guide</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-sand/60">
            {filtered.map((temple) => (
              <tr
                key={temple.slug}
                className="group transition-colors hover:bg-cream/55"
              >
                <td className="py-4 pr-4">
                  <Link
                    href={`/temples/${temple.slug}`}
                    className="font-semibold text-brown group-hover:text-saffron transition-colors"
                  >
                    {temple.name}
                  </Link>
                  <p className="mt-0.5 text-xs text-brown-muted">
                    {temple.location}
                  </p>
                </td>
                <td className="py-4 pr-4">
                  <span className="rounded-full bg-cream-deep px-2.5 py-1 text-xs font-medium text-brown-mid">
                    {temple.city}
                  </span>
                </td>
                <td className="py-4 pr-4 font-medium text-brown">
                  {season === "summer"
                    ? temple.summerHours
                    : temple.winterHours}
                </td>
                <td className="py-4 pr-4">
                  <LiveTempleStatus windows={temple.liveWindows} compact />
                </td>
                <td className="py-4 text-right">
                  <Link
                    href={`/temples/${temple.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-saffron hover:text-saffron-dark"
                  >
                    Details
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filtered.length === 0 && (
        <p className="py-8 text-center text-sm text-brown-muted">
          No temples matched &ldquo;{query}&rdquo;. Try clearing your filter.
        </p>
      )}
    </section>
  );
}
