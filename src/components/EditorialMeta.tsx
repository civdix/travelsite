import { ShieldCheck, CalendarDays } from "lucide-react";
import { siteConfig } from "@/config/site";
import { formatReadableDate } from "@/lib/timings";

interface EditorialMetaProps {
  lastUpdated: string;
  readTime?: string;
}

export function EditorialMeta({ lastUpdated, readTime }: EditorialMetaProps) {
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 rounded-2xl border border-sand bg-cream/80 px-4 py-3 text-xs text-brown-mid">
      <span className="inline-flex items-center gap-1.5 font-semibold text-brown">
        <ShieldCheck className="h-4 w-4 text-forest" />
        Reviewed by {siteConfig.editorialTeamName}
      </span>
      <span className="inline-flex items-center gap-1.5">
        <CalendarDays className="h-3.5 w-3.5 text-saffron" />
        Updated {formatReadableDate(lastUpdated)}
      </span>
      {readTime && <span className="font-medium text-brown-muted">{readTime}</span>}
    </div>
  );
}
