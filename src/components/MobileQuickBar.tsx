"use client";

import Link from "next/link";
import { Clock, Map, Phone, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";

export function MobileQuickBar() {
  const whatsappUrl = siteConfig.contact.whatsappUrl();

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-sand bg-ivory/96 px-2 py-2 shadow-[0_-8px_24px_rgba(44,27,18,0.08)] backdrop-blur-md md:hidden">
      <div className="grid grid-cols-4 gap-1">
        <Link
          href="/guides/vrindavan-temple-timings"
          className="flex flex-col items-center gap-1 rounded-xl py-1.5 text-[11px] font-medium text-brown hover:bg-cream"
        >
          <Clock className="h-4 w-4 text-saffron" />
          <span>Timings</span>
        </Link>
        <Link
          href="/guides/vrindavan-itinerary"
          className="flex flex-col items-center gap-1 rounded-xl py-1.5 text-[11px] font-medium text-brown hover:bg-cream"
        >
          <Map className="h-4 w-4 text-saffron" />
          <span>Itineraries</span>
        </Link>
        {siteConfig.contact.phoneHref ? (
          <a
            href={siteConfig.contact.phoneHref}
            className="flex flex-col items-center gap-1 rounded-xl py-1.5 text-[11px] font-medium text-brown hover:bg-cream"
          >
            <Phone className="h-4 w-4 text-saffron" />
            <span>Call</span>
          </a>
        ) : (
          <Link
            href="/destinations"
            className="flex flex-col items-center gap-1 rounded-xl py-1.5 text-[11px] font-medium text-brown hover:bg-cream"
          >
            <Map className="h-4 w-4 text-saffron" />
            <span>Places</span>
          </Link>
        )}
        {whatsappUrl ? (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-1 rounded-xl bg-saffron py-1.5 text-[11px] font-semibold text-ivory"
          >
            <MessageCircle className="h-4 w-4" />
            <span>WhatsApp</span>
          </a>
        ) : (
          <Link
            href="/contact"
            className="flex flex-col items-center gap-1 rounded-xl bg-saffron py-1.5 text-[11px] font-semibold text-ivory"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Contact</span>
          </Link>
        )}
      </div>
    </div>
  );
}
