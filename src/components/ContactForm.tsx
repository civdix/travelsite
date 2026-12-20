"use client";

import { useState, type FormEvent } from "react";
import { MessageCircle, CheckCircle2, AlertCircle, ExternalLink } from "lucide-react";
import { siteConfig } from "@/config/site";

export function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [travelDates, setTravelDates] = useState("");
  const [groupSize, setGroupSize] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [readyUrl, setReadyUrl] = useState("");

  function buildWhatsAppMessage() {
    const lines = [
      `Radhe Radhe ${siteConfig.contact.person}!`,
      `I am contacting you from ${siteConfig.name} (${siteConfig.domain}).`,
      "",
      `Name: ${name.trim()}`,
      phone.trim() ? `Phone: ${phone.trim()}` : "",
      email.trim() ? `Email: ${email.trim()}` : "",
      travelDates.trim() ? `Travel Dates: ${travelDates.trim()}` : "",
      groupSize.trim() ? `Group Size: ${groupSize.trim()}` : "",
      `Message: ${message.trim()}`,
    ].filter((line, idx, arr) => {
      // Collapse empty optional fields cleanly while keeping the single spacer line
      if (line === "") return arr[idx - 1] !== "";
      return true;
    });
    return lines.join("\n");
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setReadyUrl("");

    if (name.trim().length < 2) {
      setError("Please enter your name so we can greet you properly.");
      return;
    }

    if (message.trim().length < 5) {
      setError("Please enter a brief note about your trip or question.");
      return;
    }

    const url = siteConfig.contact.whatsappUrl(buildWhatsAppMessage());
    if (!url) {
      setError("WhatsApp number is not configured yet. Please email us instead.");
      return;
    }

    setReadyUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-sand bg-ivory p-6 shadow-[var(--shadow-card)] sm:p-8"
      noValidate
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-serif text-2xl font-semibold text-brown">
          Send Inquiry on WhatsApp
        </h2>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-forest-soft px-3 py-1 text-[11px] font-semibold text-forest">
          <MessageCircle className="h-3.5 w-3.5" />
          Direct to {siteConfig.contact.person}
        </span>
      </div>
      <p className="mt-1.5 text-sm text-brown-muted">
        Fill in your trip details below — clicking the button opens WhatsApp
        with your message pre-filled to{" "}
        <strong className="text-brown">{siteConfig.contact.phone}</strong>.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-brown-mid"
          >
            Full Name *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full rounded-xl border border-sand bg-cream/60 px-4 py-2.5 text-sm text-brown focus:border-saffron focus:bg-ivory focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="contact-phone"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-brown-mid"
          >
            Your Phone / WhatsApp
          </label>
          <input
            id="contact-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXX XXXXX"
            className="w-full rounded-xl border border-sand bg-cream/60 px-4 py-2.5 text-sm text-brown focus:border-saffron focus:bg-ivory focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="contact-dates"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-brown-mid"
          >
            Tentative Travel Dates
          </label>
          <input
            id="contact-dates"
            type="text"
            value={travelDates}
            onChange={(e) => setTravelDates(e.target.value)}
            placeholder="e.g. 2 days in November"
            className="w-full rounded-xl border border-sand bg-cream/60 px-4 py-2.5 text-sm text-brown focus:border-saffron focus:bg-ivory focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="contact-group"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-brown-mid"
          >
            Number of Travelers
          </label>
          <input
            id="contact-group"
            type="text"
            value={groupSize}
            onChange={(e) => setGroupSize(e.target.value)}
            placeholder="e.g. 4 adults (2 seniors)"
            className="w-full rounded-xl border border-sand bg-cream/60 px-4 py-2.5 text-sm text-brown focus:border-saffron focus:bg-ivory focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-4">
        <label
          htmlFor="contact-email"
          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-brown-mid"
        >
          Email Address (Optional)
        </label>
        <input
          id="contact-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="w-full rounded-xl border border-sand bg-cream/60 px-4 py-2.5 text-sm text-brown focus:border-saffron focus:bg-ivory focus:outline-none"
        />
      </div>

      <div className="mt-4">
        <label
          htmlFor="contact-message"
          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-brown-mid"
        >
          Your Message / Yatra Plan *
        </label>
        <textarea
          id="contact-message"
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us which temples you'd like to visit (Banke Bihari, Prem Mandir, Mathura, Govardhan, Barsana), senior accessibility needs, or any questions..."
          className="w-full rounded-xl border border-sand bg-cream/60 px-4 py-3 text-sm text-brown focus:border-saffron focus:bg-ivory focus:outline-none"
        />
      </div>

      {error && (
        <div className="mt-4 flex items-start gap-2.5 rounded-xl bg-saffron-soft px-4 py-3 text-sm text-saffron-dark">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {readyUrl && (
        <div className="mt-4 flex flex-col gap-2 rounded-xl bg-forest-soft px-4 py-3 text-sm text-forest sm:flex-row sm:items-center sm:justify-between">
          <span className="flex items-start gap-2">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
            <span>
              WhatsApp message ready! If it didn&rsquo;t open automatically,
              click the link.
            </span>
          </span>
          <a
            href={readyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 font-semibold underline"
          >
            Open WhatsApp
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      )}

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button
          type="submit"
          className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-saffron px-6 py-3 text-sm font-semibold text-ivory shadow-sm transition hover:bg-saffron-dark"
        >
          <MessageCircle className="h-4 w-4" />
          Continue to WhatsApp
        </button>
        <span className="text-xs text-brown-muted">
          No account or login needed — opens WhatsApp app or web directly.
        </span>
      </div>
    </form>
  );
}
