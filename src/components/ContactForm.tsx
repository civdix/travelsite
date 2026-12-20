"use client";

import { useState, type FormEvent } from "react";
import { Send, CheckCircle2, AlertCircle, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [travelDates, setTravelDates] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, travelDates, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(
          data?.error ?? "Unable to send your message. Please try again."
        );
        return;
      }
      setStatus("success");
      setFeedback(
        data?.message ??
          "Radhe Radhe! Your inquiry has been received. Our team will respond shortly."
      );
      setName("");
      setEmail("");
      setPhone("");
      setTravelDates("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback("Network error. Please try again or reach us on WhatsApp.");
    }
  }

  const whatsappUrl = siteConfig.contact.whatsappUrl(
    `Radhe Radhe! My name is ${name || "a pilgrim"}. I would like help planning a Vrindavan & Mathura visit${travelDates ? ` around ${travelDates}` : ""}.`
  );

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-sand bg-ivory p-6 shadow-[var(--shadow-card)] sm:p-8"
      noValidate
    >
      <h2 className="font-serif text-2xl font-semibold text-brown">
        Send a Travel Inquiry
      </h2>
      <p className="mt-1.5 text-sm text-brown-muted">
        Share your dates, group size, or temple questions—our editorial &amp;
        yatra desk replies promptly.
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
            htmlFor="contact-email"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-brown-mid"
          >
            Email Address *
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-xl border border-sand bg-cream/60 px-4 py-2.5 text-sm text-brown focus:border-saffron focus:bg-ivory focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="contact-phone"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-brown-mid"
          >
            Phone / WhatsApp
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
      </div>

      <div className="mt-4">
        <label
          htmlFor="contact-message"
          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-brown-mid"
        >
          How Can We Help? *
        </label>
        <textarea
          id="contact-message"
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us which temples you'd like to visit, senior accessibility needs, or itinerary questions..."
          className="w-full rounded-xl border border-sand bg-cream/60 px-4 py-3 text-sm text-brown focus:border-saffron focus:bg-ivory focus:outline-none"
        />
      </div>

      {status === "success" && (
        <div className="mt-4 flex items-start gap-2.5 rounded-xl bg-forest-soft px-4 py-3 text-sm text-forest">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{feedback}</span>
        </div>
      )}

      {status === "error" && (
        <div className="mt-4 flex items-start gap-2.5 rounded-xl bg-saffron-soft px-4 py-3 text-sm text-saffron-dark">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{feedback}</span>
        </div>
      )}

      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex items-center gap-2 rounded-full bg-saffron px-6 py-3 text-sm font-semibold text-ivory shadow-sm transition hover:bg-saffron-dark disabled:opacity-60"
        >
          <Send className="h-4 w-4" />
          {status === "submitting" ? "Sending..." : "Send Message"}
        </button>

        {whatsappUrl && (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-sand bg-cream px-5 py-3 text-sm font-semibold text-brown transition hover:border-gold hover:text-saffron"
          >
            <MessageCircle className="h-4 w-4 text-saffron" />
            Ask via WhatsApp
          </a>
        )}
      </div>
    </form>
  );
}
