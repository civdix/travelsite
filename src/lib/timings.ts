import type { TimingWindow } from "@/types/travel";

/**
 * Computes whether a temple is currently open based on IST (Asia/Kolkata, UTC+5:30).
 * Safe to call in client components for real-time darshan badges.
 */
export function getTempleLiveStatus(
  windows: TimingWindow[],
  now: Date = new Date()
): { isOpen: boolean; label: string; nextChange: string } {
  // Convert to IST minutes since midnight
  const utcMinutes = now.getUTCHours() * 60 + now.getUTCMinutes();
  const istMinutes = (utcMinutes + 330) % 1440;

  const parse = (hhmm: string) => {
    const [h, m] = hhmm.split(":").map(Number);
    return h * 60 + m;
  };

  const format12h = (mins: number) => {
    const h24 = Math.floor(mins / 60) % 24;
    const m = mins % 60;
    const suffix = h24 >= 12 ? "PM" : "AM";
    const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
    return `${h12}:${String(m).padStart(2, "0")} ${suffix}`;
  };

  const parsed = windows
    .map((w) => ({
      label: w.label,
      start: parse(w.open),
      end: parse(w.close),
    }))
    .sort((a, b) => a.start - b.start);

  for (const w of parsed) {
    if (istMinutes >= w.start && istMinutes < w.end) {
      return {
        isOpen: true,
        label: `Open now (${w.label})`,
        nextChange: `Closes ~${format12h(w.end)} IST`,
      };
    }
  }

  const upcoming = parsed.find((w) => w.start > istMinutes);
  if (upcoming) {
    return {
      isOpen: false,
      label: "Closed now",
      nextChange: `Opens ~${format12h(upcoming.start)} IST`,
    };
  }

  const firstTomorrow = parsed[0];
  return {
    isOpen: false,
    label: "Closed for the night",
    nextChange: firstTomorrow
      ? `Opens ~${format12h(firstTomorrow.start)} IST tomorrow`
      : "Check seasonal schedule",
  };
}

export function formatReadableDate(isoDate: string): string {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(new Date(`${isoDate}T00:00:00+05:30`));
  } catch {
    return isoDate;
  }
}
