/**
 * CENTRAL SITE CONFIGURATION
 * ============================================================================
 * Change the domain, brand name, contact details, or social links in `.env.local`
 * (or your hosting provider's environment variables) — OR edit the fallback
 * defaults below.
 *
 * Everything across the app reads from `siteConfig`:
 * - Canonical URLs, Open Graph URLs, Twitter Cards
 * - /sitemap.xml and /robots.txt and /manifest.webmanifest
 * - JSON-LD structured data (WebSite, Organization, BreadcrumbList, FAQ, etc.)
 * - Header, Footer, Contact, Legal pages, About page, 404, OG Image
 *
 * IMPORTANT: Never read unprefixed secret env vars in this file because it is
 * imported by both server and client components.
 */

function normalizeUrl(raw: string | undefined, fallback: string): string {
  const value = (raw ?? "").trim() || fallback;
  const withProtocol = /^https?:\/\//i.test(value) ? value : `https://${value}`;
  return withProtocol.replace(/\/+$/, "");
}

function getHostname(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./i, "");
  } catch {
    return "vrindavantravelguide.com";
  }
}

function sanitizePhoneHref(phone: string): string {
  return phone.replace(/[^\d+]/g, "");
}

function sanitizeWhatsApp(number: string): string {
  return number.replace(/\D/g, "");
}

const siteUrl = normalizeUrl(
  process.env.NEXT_PUBLIC_SITE_URL,
  "https://vrindavantravelguide.com"
);

const siteDomain = getHostname(siteUrl);

const siteName =
  (process.env.NEXT_PUBLIC_SITE_NAME ?? "").trim() || "Vrindavan Travel Guide";

const siteShortName =
  (process.env.NEXT_PUBLIC_SITE_SHORT_NAME ?? "").trim() || "Vrindavan Guide";

const siteTagline =
  (process.env.NEXT_PUBLIC_SITE_TAGLINE ?? "").trim() ||
  "Your Complete Vrindavan & Braj Pilgrimage Travel Guide";

const siteDescription =
  (process.env.NEXT_PUBLIC_SITE_DESCRIPTION ?? "").trim() ||
  "Plan your sacred journey to Vrindavan, Mathura, Govardhan, Barsana, and Braj with verified temple timings, practical itineraries, local transport tips, and expert travel guides.";

const contactPerson =
  (process.env.NEXT_PUBLIC_CONTACT_PERSON ?? "").trim() || "Chetan Sharma";

const contactEmail =
  (process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "").trim() ||
  `info@${siteDomain}`;

const contactPhone = (process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "").trim();
const whatsappNumber = sanitizeWhatsApp(
  (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").trim()
);

const officeAddress =
  (process.env.NEXT_PUBLIC_OFFICE_ADDRESS ?? "").trim() ||
  "Raman Reti Road, Near ISKCON Temple, Vrindavan, Mathura, Uttar Pradesh 281121, India";

const social = {
  instagram: (process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM ?? "").trim(),
  facebook: (process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK ?? "").trim(),
  youtube: (process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE ?? "").trim(),
  x: (process.env.NEXT_PUBLIC_SOCIAL_X ?? "").trim(),
};

export const siteConfig = {
  url: siteUrl,
  domain: siteDomain,
  name: siteName,
  shortName: siteShortName,
  tagline: siteTagline,
  description: siteDescription,
  logo: (process.env.NEXT_PUBLIC_SITE_LOGO ?? "").trim() || "/images/logo.png",
  twitterHandle: (process.env.NEXT_PUBLIC_TWITTER_HANDLE ?? "").trim(),
  locale: "en_IN",
  language: "en-IN",
  region: "Braj Bhoomi, Uttar Pradesh, India",
  lastUpdated: "2026-12-20",
  foundedYear: 2024,
  editorialTeamName: `${siteName} Editorial Desk`,
  contact: {
    person: contactPerson,
    email: contactEmail,
    phone: contactPhone,
    phoneHref: contactPhone ? `tel:${sanitizePhoneHref(contactPhone)}` : "",
    whatsappNumber,
    whatsappUrl: (message?: string) => {
      if (!whatsappNumber) return "";
      const text = encodeURIComponent(
        message ??
          `Radhe Radhe! I found ${siteName} and would like help planning my Vrindavan & Mathura yatra.`
      );
      return `https://wa.me/${whatsappNumber}?text=${text}`;
    },
    address: officeAddress,
    hours: "Daily, 6:00 AM – 9:30 PM IST",
  },
  social,
  socialLinks: Object.values(social).filter(Boolean),
  verification: {
    google: (process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? "").trim(),
    bing: (process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ?? "").trim(),
  },
  colors: {
    saffron: "#B84A14",
    saffronLight: "#D96B27",
    cream: "#FAF5EC",
    creamDeep: "#F1E7D6",
    brown: "#2C1B12",
    brownMuted: "#5C4030",
    gold: "#C6923A",
  },
  nav: [
    { label: "Destinations", href: "/destinations" },
    { label: "Temples", href: "/temples" },
    { label: "Temple Timings", href: "/guides/vrindavan-temple-timings" },
    { label: "Itineraries", href: "/guides/vrindavan-itinerary" },
    { label: "Travel Guides", href: "/guides" },
    { label: "Festivals", href: "/festivals" },
  ],
  footerLinks: {
    destinations: [
      { label: "Vrindavan", href: "/destinations/vrindavan" },
      { label: "Mathura", href: "/destinations/mathura" },
      { label: "Govardhan", href: "/destinations/govardhan" },
      { label: "Barsana", href: "/destinations/barsana" },
      { label: "Nandgaon", href: "/destinations/nandgaon" },
      { label: "Gokul", href: "/destinations/gokul" },
      { label: "Radha Kund", href: "/destinations/radha-kund" },
      { label: "Kusum Sarovar", href: "/destinations/kusum-sarovar" },
      { label: "Raman Reti", href: "/destinations/raman-reti" },
    ],
    temples: [
      { label: "Banke Bihari Temple", href: "/temples/banke-bihari-temple" },
      { label: "Prem Mandir", href: "/temples/prem-mandir" },
      { label: "ISKCON Vrindavan", href: "/temples/iskcon-vrindavan" },
      { label: "Radha Raman Temple", href: "/temples/radha-raman-temple" },
      { label: "Radha Vallabh Temple", href: "/temples/radha-vallabh-temple" },
      { label: "Nidhivan", href: "/temples/nidhivan" },
      { label: "Rangnath Temple", href: "/temples/rangnath-temple" },
      { label: "Shri Krishna Janmabhoomi", href: "/temples/shri-krishna-janmabhoomi" },
      { label: "Dwarkadhish Temple", href: "/temples/dwarkadhish-temple" },
      { label: "Gita Mandir", href: "/temples/gita-mandir" },
    ],
    planning: [
      { label: "Vrindavan Travel Guide", href: "/guides/vrindavan-travel-guide" },
      { label: "How to Reach Vrindavan", href: "/guides/how-to-reach-vrindavan" },
      { label: "Best Time to Visit", href: "/guides/best-time-to-visit-vrindavan" },
      { label: "1-Day Vrindavan Trip", href: "/guides/1-day-vrindavan-trip" },
      { label: "2-Day Vrindavan Trip", href: "/guides/2-day-vrindavan-trip" },
      { label: "3-Day Vrindavan Trip", href: "/guides/3-day-vrindavan-trip" },
      { label: "Temple Timings", href: "/guides/vrindavan-temple-timings" },
      { label: "Braj 84 Kos Yatra", href: "/braj-84-kos-yatra" },
      { label: "Braj Festival Calendar", href: "/festivals" },
    ],
    company: [
      { label: "About Us", href: "/about" },
      { label: "Contact Us", href: "/contact" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms-and-conditions" },
      { label: "Disclaimer", href: "/disclaimer" },
      { label: "HTML Sitemap", href: "/sitemap" },
      { label: "XML Sitemap", href: "/sitemap.xml" },
    ],
  },
} as const;

export function absoluteUrl(path = "/"): string {
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  if (cleanPath === "/") return siteConfig.url;
  return `${siteConfig.url}${cleanPath.replace(/\/+$/, "")}`;
}

export type SiteConfig = typeof siteConfig;
