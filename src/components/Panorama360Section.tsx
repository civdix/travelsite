"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { Compass } from "lucide-react";
import type { Panorama360Config } from "@/types/travel";

const Panorama360Viewer = dynamic(
  () => import("./Panorama360Viewer").then((mod) => mod.Panorama360Viewer),
  { ssr: false }
);

interface Panorama360SectionProps {
  id: string;
  title: string;
  subtitle?: string;
  panorama: Panorama360Config;
  previewImage: string;
  previewAlt: string;
  defaultOpen?: boolean;
}

export function Panorama360Section({
  id,
  title,
  subtitle,
  panorama,
  previewImage,
  previewAlt,
  defaultOpen = false,
}: Panorama360SectionProps) {
  const [open, setOpen] = useState(defaultOpen);

  // Allow hero buttons to expand & smoothly scroll to this inline viewer without locking page scroll
  useEffect(() => {
    const handler = (e: Event) => {
      const custom = e as CustomEvent<{ id?: string }>;
      if (custom.detail?.id === id) {
        setOpen(true);
        window.setTimeout(() => {
          document.getElementById(id)?.scrollIntoView({
            behavior: "smooth",
            block: "center",
          });
        }, 60);
      }
    };
    window.addEventListener("open-panorama-360", handler);
    return () => window.removeEventListener("open-panorama-360", handler);
  }, [id]);

  return (
    <section
      id={id}
      aria-label={`${title} 360 degree panorama viewer`}
      className="scroll-mt-24"
    >
      {open ? (
        <Panorama360Viewer
          title={title}
          subtitle={subtitle}
          panorama={panorama}
          onClose={() => setOpen(false)}
        />
      ) : (
        <div className="group relative overflow-hidden rounded-3xl border border-sand bg-brown text-ivory shadow-[var(--shadow-card)]">
          <div className="relative h-[220px] w-full sm:h-[260px]">
            <Image
              src={previewImage}
              alt={previewAlt}
              fill
              sizes="(max-width: 1200px) 100vw, 1200px"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-brown/90 via-brown/65 to-brown/35" />
            <div className="relative flex h-full flex-col items-start justify-center p-6 sm:p-10">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-light/45 bg-brown/60 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-gold-light backdrop-blur-sm">
                <Compass className="h-3.5 w-3.5" />
                Interactive 360° Courtyard View
              </span>
              <h2 className="mt-3 font-serif text-2xl font-semibold text-ivory sm:text-3xl">
                {title} in 360°
              </h2>
              <p className="mt-1 max-w-xl text-sm text-cream/85">
                {panorama.label} — drag directly on the picture to look around,
                and keep scrolling the page freely anytime.
              </p>
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full bg-saffron px-5 py-2.5 text-sm font-semibold text-ivory shadow-lg transition hover:bg-saffron-light"
              >
                <Compass className="h-4 w-4" />
                Open 360° View
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
