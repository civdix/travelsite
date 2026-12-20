import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { BreadcrumbItem } from "@/types/travel";
import { buildBreadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "./JsonLd";

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  tone?: "light" | "dark";
}

export function Breadcrumbs({ items, tone = "light" }: BreadcrumbsProps) {
  const isDark = tone === "dark";
  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd(items)} />
      <nav aria-label="Breadcrumb" className="mb-4">
        <ol
          className={`flex flex-wrap items-center gap-1.5 text-xs font-medium ${
            isDark ? "text-cream/80" : "text-brown-muted"
          }`}
        >
          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            return (
              <li key={item.href} className="flex items-center gap-1.5">
                {idx > 0 && (
                  <ChevronRight
                    className={`h-3.5 w-3.5 ${
                      isDark ? "text-gold-light/70" : "text-gold"
                    }`}
                    aria-hidden="true"
                  />
                )}
                {isLast ? (
                  <span
                    className={
                      isDark
                        ? "font-semibold text-ivory"
                        : "font-semibold text-brown"
                    }
                    aria-current="page"
                  >
                    {item.name}
                  </span>
                ) : (
                  <Link
                    href={item.href}
                    className={`transition-colors ${
                      isDark ? "hover:text-ivory" : "hover:text-saffron"
                    }`}
                  >
                    {item.name}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
