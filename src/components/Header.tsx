"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const whatsappUrl = siteConfig.contact.whatsappUrl();

  return (
    <header className="sticky top-0 z-50 border-b border-sand/80 bg-cream/92 backdrop-blur-md">
      <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-2.5 whitespace-nowrap"
          aria-label={`${siteConfig.name} Home`}
        >
          <Image
            src={siteConfig.logo}
            alt={siteConfig.name}
            width={88}
            height={40}
            className="h-9 w-auto shrink-0 rounded-lg object-cover ring-1 ring-sand/80 transition-transform duration-300 group-hover:scale-105 xl:h-10"
            priority
          />
          <div className="leading-tight">
            <span className="block whitespace-nowrap font-serif text-base font-semibold tracking-tight text-brown xl:hidden">
              {siteConfig.shortName}
            </span>
            <span className="hidden whitespace-nowrap font-serif text-lg font-semibold tracking-tight text-brown xl:block">
              {siteConfig.name}
            </span>
            <span className="hidden whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.14em] text-brown-muted xl:block">
              Braj Pilgrimage &amp; Travel
            </span>
          </div>
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden shrink-0 items-center gap-0.5 lg:flex xl:gap-1"
        >
          {siteConfig.nav.map((item) => {
            const href = item.href as string;
            const active =
              pathname === href ||
              (href !== "/" &&
                href !== "/guides" &&
                pathname.startsWith(`${href}/`)) ||
              (href === "/guides" &&
                pathname.startsWith("/guides/") &&
                !pathname.startsWith("/guides/vrindavan-temple-timings") &&
                !pathname.startsWith("/guides/vrindavan-itinerary"));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`shrink-0 whitespace-nowrap rounded-full px-2.5 py-2 text-[13px] font-medium transition-colors xl:px-3 xl:text-sm ${
                  active
                    ? "bg-saffron-soft text-saffron"
                    : "text-brown-mid hover:bg-cream-deep hover:text-brown"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden shrink-0 items-center gap-2 lg:flex">
          {siteConfig.contact.phoneHref && (
            <a
              href={siteConfig.contact.phoneHref}
              aria-label={`Call ${siteConfig.contact.phone}`}
              title={siteConfig.contact.phone}
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-sand bg-ivory px-2.5 py-2 text-xs font-semibold text-brown transition hover:border-gold hover:text-saffron xl:px-3.5"
            >
              <Phone className="h-3.5 w-3.5 shrink-0 text-saffron" />
              <span className="hidden 2xl:inline">{siteConfig.contact.phone}</span>
              <span className="hidden xl:inline 2xl:hidden">Call</span>
            </a>
          )}
          {whatsappUrl ? (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-saffron px-3.5 py-2 text-xs font-semibold text-ivory shadow-sm transition hover:bg-saffron-dark xl:px-4"
            >
              <MessageCircle className="h-3.5 w-3.5 shrink-0" />
              Plan Yatra
            </a>
          ) : (
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-saffron px-3.5 py-2 text-xs font-semibold text-ivory shadow-sm transition hover:bg-saffron-dark xl:px-4"
            >
              Plan Yatra
            </Link>
          )}
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-sand bg-ivory text-brown lg:hidden"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-sand bg-ivory px-4 pb-6 pt-3 shadow-xl lg:hidden">
          <nav aria-label="Mobile Navigation" className="grid gap-1">
            {siteConfig.nav.map((item) => {
              const href = item.href as string;
              const active =
                pathname === href ||
                (href !== "/" &&
                  href !== "/guides" &&
                  pathname.startsWith(`${href}/`)) ||
                (href === "/guides" &&
                  pathname.startsWith("/guides/") &&
                  !pathname.startsWith("/guides/vrindavan-temple-timings") &&
                  !pathname.startsWith("/guides/vrindavan-itinerary"));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-xl px-4 py-3 text-sm font-medium transition ${
                    active
                      ? "bg-saffron-soft text-saffron"
                      : "text-brown hover:bg-cream"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/braj-84-kos-yatra"
              onClick={() => setOpen(false)}
              className="rounded-xl px-4 py-3 text-sm font-medium text-brown hover:bg-cream"
            >
              Braj 84 Kos Yatra
            </Link>
            <Link
              href="/about"
              onClick={() => setOpen(false)}
              className="rounded-xl px-4 py-3 text-sm font-medium text-brown hover:bg-cream"
            >
              About Us
            </Link>
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="rounded-xl px-4 py-3 text-sm font-medium text-brown hover:bg-cream"
            >
              Contact &amp; Inquiry
            </Link>
          </nav>
          <div className="mt-4 flex gap-2 border-t border-sand pt-4">
            {siteConfig.contact.phoneHref && (
              <a
                href={siteConfig.contact.phoneHref}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-sand bg-cream px-4 py-2.5 text-sm font-semibold text-brown"
              >
                <Phone className="h-4 w-4 text-saffron" />
                Call
              </a>
            )}
            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-saffron px-4 py-2.5 text-sm font-semibold text-ivory"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
