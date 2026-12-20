"use client";

import { Compass } from "lucide-react";

interface Panorama360ButtonProps {
  /** ID of the inline Panorama360Section on the same page to open & scroll to */
  targetId: string;
  variant?: "hero" | "dark-hero" | "pill" | "card";
  label?: string;
  className?: string;
}

export function Panorama360Button({
  targetId,
  variant = "dark-hero",
  label = "Open 360° View",
  className = "",
}: Panorama360ButtonProps) {
  const variantClasses =
    variant === "hero"
      ? "inline-flex items-center gap-2 rounded-full border border-gold-light/60 bg-gold/20 px-5 py-3.5 text-sm font-semibold text-ivory backdrop-blur-sm transition hover:bg-saffron hover:border-saffron"
      : variant === "dark-hero"
        ? "inline-flex items-center gap-2 rounded-full border border-gold-light/55 bg-brown/65 px-5 py-2.5 text-xs font-semibold text-ivory shadow-lg backdrop-blur-sm transition hover:bg-saffron hover:border-saffron"
        : variant === "card"
          ? "inline-flex items-center gap-2 rounded-full bg-saffron px-5 py-2.5 text-sm font-semibold text-ivory shadow-sm transition hover:bg-saffron-dark"
          : "inline-flex items-center gap-1.5 rounded-full border border-sand bg-ivory px-3.5 py-2 text-xs font-semibold text-brown transition hover:border-saffron hover:text-saffron";

  const handleClick = () => {
    window.dispatchEvent(
      new CustomEvent("open-panorama-360", { detail: { id: targetId } })
    );
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`${variantClasses} cursor-pointer ${className}`}
    >
      <Compass className="h-4 w-4 shrink-0 text-gold-light" aria-hidden="true" />
      <span>{label}</span>
      <span className="rounded-full bg-ivory/18 px-1.5 py-0.5 text-[10px] font-bold uppercase leading-none tracking-wider">
        360°
      </span>
    </button>
  );
}
