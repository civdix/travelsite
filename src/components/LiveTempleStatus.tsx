"use client";

import { useSyncExternalStore } from "react";
import type { TimingWindow } from "@/types/travel";
import { getTempleLiveStatus } from "@/lib/timings";

interface LiveTempleStatusProps {
  windows: TimingWindow[];
  compact?: boolean;
}

const subscribeMinute = (onStoreChange: () => void) => {
  const id = window.setInterval(onStoreChange, 60_000);
  return () => window.clearInterval(id);
};

// Returns the current minute epoch on the client, or null during SSR to avoid hydration mismatches.
const getClientMinute = () => Math.floor(Date.now() / 60_000);
const getServerMinute = () => null;

export function LiveTempleStatus({
  windows,
  compact = false,
}: LiveTempleStatusProps) {
  const currentMinute = useSyncExternalStore(
    subscribeMinute,
    getClientMinute,
    getServerMinute
  );

  if (currentMinute === null) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-cream-deep px-2.5 py-1 text-[11px] font-medium text-brown-muted">
        <span className="h-2 w-2 rounded-full bg-gold" />
        IST Schedule
      </span>
    );
  }

  const status = getTempleLiveStatus(windows, new Date(currentMinute * 60_000));

  if (compact) {
    return (
      <span
        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
          status.isOpen
            ? "bg-forest-soft text-forest"
            : "bg-saffron-soft text-saffron-dark"
        }`}
        title={status.nextChange}
      >
        <span
          className={`h-2 w-2 rounded-full ${
            status.isOpen ? "bg-forest animate-pulse" : "bg-saffron"
          }`}
        />
        {status.isOpen ? "Open Now" : "Closed Now"}
      </span>
    );
  }

  return (
    <div
      className={`inline-flex flex-wrap items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold ${
        status.isOpen
          ? "border-forest/20 bg-forest-soft text-forest"
          : "border-saffron/20 bg-saffron-soft text-saffron-dark"
      }`}
    >
      <span
        className={`h-2 w-2 rounded-full ${
          status.isOpen ? "bg-forest animate-pulse" : "bg-saffron"
        }`}
      />
      <span>{status.label}</span>
      <span className="font-normal opacity-80">• {status.nextChange}</span>
    </div>
  );
}
