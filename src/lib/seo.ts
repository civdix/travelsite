import type { Metadata } from "next";
import { absoluteUrl, siteConfig } from "@/config/site";
import type { BreadcrumbItem, FAQItem } from "@/types/travel";

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  keywords?: string[];
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  noIndex?: boolean;
}

export function buildMetadata({
  title,
  description,
  path,
  image,
  imageAlt,
  keywords,
  type = "website",
  publishedTime,
  modifiedTime,
  noIndex = false,
}: PageMetadataOptions): Metadata {
  const canonical = absoluteUrl(path);
  const ogImageUrl = image ? absoluteUrl(image) : absoluteUrl("/opengraph-image");

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical,
    },
    robots: noIndex
      ? { index: false, follow: true }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
    openGraph: {
      type,
      locale: siteConfig.locale,
      url: canonical,
      siteName: siteConfig.name,
      title,
      description,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: imageAlt ?? `${title} — ${siteConfig.name}`,
        },
      ],
      ...(type === "article"
        ? {
            publishedTime: publishedTime ?? siteConfig.lastUpdated,
            modifiedTime: modifiedTime ?? siteConfig.lastUpdated,
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImageUrl],
      ...(siteConfig.twitterHandle ? { creator: siteConfig.twitterHandle } : {}),
    },
  };
}

export function buildWebsiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    name: siteConfig.name,
    alternateName: siteConfig.shortName,
    url: siteConfig.url,
    description: siteConfig.description,
    inLanguage: siteConfig.language,
    publisher: {
      "@id": `${siteConfig.url}/#organization`,
    },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${siteConfig.url}/guides/vrindavan-temple-timings?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    url: siteConfig.url,
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl(siteConfig.logo),
    },
    description: siteConfig.description,
    areaServed: [
      { "@type": "City", name: "Vrindavan" },
      { "@type": "City", name: "Mathura" },
      { "@type": "Place", name: "Govardhan" },
      { "@type": "Place", name: "Barsana" },
      { "@type": "Place", name: "Gokul" },
      { "@type": "Place", name: "Nandgaon" },
    ],
    email: siteConfig.contact.email,
    ...(siteConfig.contact.person
      ? {
          founder: {
            "@type": "Person",
            name: siteConfig.contact.person,
          },
        }
      : {}),
    ...(siteConfig.contact.phone ? { telephone: siteConfig.contact.phone } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: "Raman Reti Road, Near ISKCON Temple",
      addressLocality: "Vrindavan",
      addressRegion: "Uttar Pradesh",
      postalCode: "281121",
      addressCountry: "IN",
    },
    ...(siteConfig.socialLinks.length > 0 ? { sameAs: siteConfig.socialLinks } : {}),
  };
}

export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.href),
    })),
  };
}

export function buildFaqJsonLd(faqs: FAQItem[]) {
  if (!faqs.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildDestinationJsonLd(input: {
  name: string;
  description: string;
  path: string;
  image: string;
  lat: number;
  lng: number;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "TouristDestination",
    name: input.name,
    description: input.description,
    url: absoluteUrl(input.path),
    image: absoluteUrl(input.image),
    geo: {
      "@type": "GeoCoordinates",
      latitude: input.lat,
      longitude: input.lng,
    },
    containedInPlace: {
      "@type": "AdministrativeArea",
      name: "Mathura district, Uttar Pradesh, India",
    },
  };
}

export function buildTempleJsonLd(input: {
  name: string;
  alternateName?: string;
  description: string;
  path: string;
  image: string;
  location: string;
  city: string;
  lat: number;
  lng: number;
  summerHours: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "HinduTemple",
    name: input.name,
    ...(input.alternateName ? { alternateName: input.alternateName } : {}),
    description: input.description,
    url: absoluteUrl(input.path),
    image: absoluteUrl(input.image),
    address: {
      "@type": "PostalAddress",
      streetAddress: input.location,
      addressLocality: input.city,
      addressRegion: "Uttar Pradesh",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: input.lat,
      longitude: input.lng,
    },
    publicAccess: true,
    isAccessibleForFree: true,
    additionalProperty: {
      "@type": "PropertyValue",
      name: "Typical Summer Darshan Hours",
      value: input.summerHours,
    },
  };
}

export function buildArticleJsonLd(input: {
  title: string;
  description: string;
  path: string;
  image: string;
  dateModified: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: input.title,
    description: input.description,
    url: absoluteUrl(input.path),
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": absoluteUrl(input.path),
    },
    image: [absoluteUrl(input.image)],
    datePublished: input.dateModified,
    dateModified: input.dateModified,
    inLanguage: siteConfig.language,
    author: {
      "@type": "Organization",
      name: siteConfig.editorialTeamName,
      url: siteConfig.url,
    },
    publisher: {
      "@id": `${siteConfig.url}/#organization`,
    },
  };
}
