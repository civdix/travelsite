export interface FAQItem {
  question: string;
  answer: string;
}

export interface BreadcrumbItem {
  name: string;
  href: string;
}

export interface QuickFact {
  label: string;
  value: string;
}

export interface SectionBlock {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  tip?: string;
}

export interface Panorama360Config {
  /** Path to a 2:1 equirectangular panorama inside /public/images/360/ */
  src: string;
  /** Short descriptive label displayed inside the 360° viewer header */
  label: string;
  /** Optional starting horizontal rotation offset in degrees (0 = center of image) */
  initialYaw?: number;
  /** Optional starting vertical tilt in degrees (+ looks up slightly) */
  initialPitch?: number;
}

export interface Destination {
  slug: string;
  name: string;
  subtitle: string;
  tagline: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  image: string;
  imageAlt: string;
  distanceFromVrindavan: string;
  distanceFromMathura: string;
  idealDuration: string;
  bestTime: string;
  regionLabel: string;
  coordinates: { lat: number; lng: number };
  highlights: string[];
  quickFacts: QuickFact[];
  overview: string[];
  sections: SectionBlock[];
  nearbySlugs: string[];
  templeSlugs: string[];
  faqs: FAQItem[];
  lastUpdated: string;
  panorama360?: Panorama360Config;
}

export interface TimingWindow {
  label: string;
  open: string; // 24h "HH:MM"
  close: string; // 24h "HH:MM"
}

export interface SeasonalSchedule {
  season: "Summer (Holi to Diwali)" | "Winter (Diwali to Holi)";
  morning: string;
  evening: string;
  aartiNotes: string;
}

export interface Temple {
  slug: string;
  name: string;
  alternateName?: string;
  city: "Vrindavan" | "Mathura";
  destinationSlug: string;
  deity: string;
  sampradaya: string;
  established: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  image: string;
  imageAlt: string;
  summary: string;
  location: string;
  coordinates: { lat: number; lng: number };
  summerHours: string;
  winterHours: string;
  /** Default representative daily open windows in IST (24h format) for live status indicator */
  liveWindows: TimingWindow[];
  closedNote?: string;
  bestVisitWindow: string;
  entryFee: string;
  dressCode: string;
  photography: string;
  quickFacts: QuickFact[];
  seasonalSchedules: SeasonalSchedule[];
  overview: string[];
  sections: SectionBlock[];
  insiderTips: string[];
  nearbyTempleSlugs: string[];
  faqs: FAQItem[];
  lastUpdated: string;
  panorama360?: Panorama360Config;
}

export type GuideCategory =
  | "Getting There"
  | "Complete Guides"
  | "Itineraries"
  | "Practical Planning"
  | "Timing & Stays";

export interface ItineraryDay {
  dayLabel: string;
  theme: string;
  stops: {
    time: string;
    title: string;
    details: string;
    href?: string;
  }[];
}

export interface TravelGuide {
  slug: string;
  title: string;
  shortTitle: string;
  category: GuideCategory;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  image: string;
  imageAlt: string;
  excerpt: string;
  readTime: string;
  lastUpdated: string;
  keyTakeaways: string[];
  comparisonTable?: {
    caption: string;
    headers: string[];
    rows: string[][];
  };
  itineraryDays?: ItineraryDay[];
  sections: SectionBlock[];
  relatedGuideSlugs: string[];
  relatedTempleSlugs: string[];
  faqs: FAQItem[];
  showTimingsTable?: boolean;
}

export interface FestivalItem {
  slug: string;
  name: string;
  monthWindow: string;
  season: "Spring" | "Monsoon" | "Autumn" | "Winter";
  location: string;
  destinationSlug: string;
  summary: string;
  highlights: string[];
  planningTip: string;
  image: string;
  imageAlt: string;
}
