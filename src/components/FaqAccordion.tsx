"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FAQItem } from "@/types/travel";
import { buildFaqJsonLd } from "@/lib/seo";
import { JsonLd } from "./JsonLd";

interface FaqAccordionProps {
  items: FAQItem[];
  heading?: string;
  emitSchema?: boolean;
}

export function FaqAccordion({
  items,
  heading = "Frequently Asked Questions",
  emitSchema = true,
}: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  if (!items.length) return null;

  return (
    <section aria-labelledby="faq-heading" className="my-12">
      {emitSchema && <JsonLd data={buildFaqJsonLd(items)} />}
      <h2
        id="faq-heading"
        className="font-serif text-2xl font-semibold text-brown sm:text-3xl"
      >
        {heading}
      </h2>
      <div className="mt-6 space-y-3">
        {items.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={faq.question}
              className="overflow-hidden rounded-2xl border border-sand bg-ivory transition-colors hover:border-gold/70"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              >
                <span className="font-sans text-[15px] font-semibold text-brown">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-saffron transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {isOpen && (
                <div className="border-t border-sand/60 px-5 pb-5 pt-3 text-sm leading-relaxed text-brown-mid">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
