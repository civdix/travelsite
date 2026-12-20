"use client";

import { useState } from "react";
import { guides, guideCategories } from "@/data/guides";
import { GuideCard } from "./Cards";

export function GuideDirectoryClient() {
  const [selected, setSelected] = useState<(typeof guideCategories)[number]>("All");

  const filtered =
    selected === "All"
      ? guides
      : guides.filter((g) => g.category === selected);

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2">
        {guideCategories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelected(cat)}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
              selected === cat
                ? "bg-saffron text-ivory shadow-sm"
                : "border border-sand bg-ivory text-brown-mid hover:border-gold hover:text-brown"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((guide) => (
          <GuideCard key={guide.slug} guide={guide} />
        ))}
      </div>
    </div>
  );
}
