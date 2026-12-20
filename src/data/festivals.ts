import type { FestivalItem } from "@/types/travel";

export const festivals: FestivalItem[] = [
  {
    slug: "lathmar-holi-barsana",
    name: "Lathmar Holi & Braj Holi Week",
    monthWindow: "February – March (Phalguna)",
    season: "Spring",
    location: "Barsana, Nandgaon, Banke Bihari & Dauji",
    destinationSlug: "barsana",
    summary:
      "A vibrant eight-day sequence of playful traditions—from flower-petal Phoolon Wali Holi in Vrindavan to the iconic Lathmar Holi in Barsana and Nandgaon.",
    highlights: [
      "Barsana Lathmar Holi (Shukla Navami)",
      "Nandgaon reciprocal Lathmar Holi (Shukla Dashami)",
      "Phoolon Wali Holi at Banke Bihari (Ekadashi)",
      "Huranga color splash at Dauji Temple (day after Dhulandi)",
    ],
    planningTip:
      "Reserve hotels 60–90 days ahead, carry waterproof pouches for phones, and arrive in Barsana before 7:30 AM before approach lanes close.",
    image: "/images/holi-braj.jpg",
    imageAlt: "Vibrant saffron and crimson gulal clouds drifting through sunlit temple arches during Braj Holi",
  },
  {
    slug: "akshaya-tritiya",
    name: "Akshaya Tritiya (Charan Darshan)",
    monthWindow: "April – May (Vaishakha)",
    season: "Spring",
    location: "Banke Bihari Temple, Vrindavan",
    destinationSlug: "vrindavan",
    summary:
      "The sole day of the entire year when Banke Bihari Ji's lotus feet are revealed to devotees, accompanied by fragrant sandalwood paste (Chandan Yatra).",
    highlights: [
      "Rare morning Charan Darshan at Banke Bihari",
      "Cooling sandalwood paste decoration in old temples",
      "Early-morning arrival essential due to massive queues",
    ],
    planningTip:
      "Avoid midday heat by completing darshan right at opening and hydrating regularly with buttermilk or lemon water.",
    image: "/images/banke-bihari-temple.jpg",
    imageAlt: "Ornate sandstone courtyard decorated with marigold garlands for morning darshan in Vrindavan",
  },
  {
    slug: "jhulan-yatra",
    name: "Jhulan Yatra (Swing Festival)",
    monthWindow: "July – August (Shravana)",
    season: "Monsoon",
    location: "Across Vrindavan & Mathura temples",
    destinationSlug: "vrindavan",
    summary:
      "For thirteen lush monsoon evenings, silver, gold, and flower-decked swings hold the deities beneath fragrant jasmine and rain-washed courtyards.",
    highlights: [
      "Elaborate floral & silver swings at Radha Raman & Banke Bihari",
      "Traditional monsoon malhar bhajans in evening courtyards",
      "Cooler green landscapes across Govardhan and Barsana",
    ],
    planningTip:
      "Pack a compact umbrella and non-slip sandals; evening darshan between 6:30 PM and 8:30 PM feels truly magical.",
    image: "/images/nidhivan-grove.jpg",
    imageAlt: "Lush sacred groves bathed in soft monsoon mist and filtered morning light in Vrindavan",
  },
  {
    slug: "krishna-janmashtami",
    name: "Shri Krishna Janmashtami",
    monthWindow: "August – September (Bhadrapada)",
    season: "Monsoon",
    location: "Mathura Janmabhoomi & all Vrindavan temples",
    destinationSlug: "mathura",
    summary:
      "Braj's grandest night of celebration, marking Krishna's midnight birth with illuminated streets, classical raas-leela, and special morning Mangala Aarti at Banke Bihari.",
    highlights: [
      "Midnight abhishek & celebrations at Shri Krishna Janmabhoomi",
      "Once-a-year Mangala Aarti at Banke Bihari (early hours)",
      "Day-long celebrations in Radha Raman, ISKCON & Prem Mandir",
    ],
    planningTip:
      "Traffic restrictions are extensive around Mathura city center; park on outer rings and walk comfortably with comfortable footwear.",
    image: "/images/prem-mandir.jpg",
    imageAlt: "Illuminated white marble temple glowing gold against a deep twilight sky in Vrindavan",
  },
  {
    slug: "radhashtami",
    name: "Radhashtami",
    monthWindow: "September (Bhadrapada Shukla Ashtami)",
    season: "Autumn",
    location: "Barsana & Radha-focused temples in Vrindavan",
    destinationSlug: "barsana",
    summary:
      "Celebrated fifteen days after Janmashtami, Radhashtami honors the appearance of Shri Radha with joyous hillside festivities atop Barsana's Bhanugarh Hill.",
    highlights: [
      "Grand abhishek & processions at Shriji Temple, Barsana",
      "Vibrant kirtan across Radha Vallabh, Radha Raman & ISKCON",
      "Late monsoon green views across the Braj hills",
    ],
    planningTip:
      "Visit Barsana the afternoon prior if you wish to witness dawn abhishek before hillside queues swell.",
    image: "/images/barsana-temple.jpg",
    imageAlt: "Radha Rani Temple perched atop Bhanugarh hill glowing warm pink at sunset",
  },
  {
    slug: "kartik-masa-govardhan-puja",
    name: "Kartik Masa, Diwali & Govardhan Puja",
    monthWindow: "October – November (Kartik)",
    season: "Autumn",
    location: "Govardhan, Radha Kund, Vrindavan & Keshi Ghat",
    destinationSlug: "govardhan",
    summary:
      "Considered the holiest month in Braj, Kartik fills every courtyard with clay oil lamps, dawn parikramas, Damodar Ashtakam chants, and towering Annakut feasts.",
    highlights: [
      "Daily evening lamp offerings (deepdan) across temples & ghats",
      "Annakut & Govardhan Puja right after Diwali",
      "Ahoi Ashtami midnight bath tradition at Radha Kund",
      "Crisp, pleasant autumn weather ideal for walking",
    ],
    planningTip:
      "Book early for Kartik weekends—October and November combine the finest weather of the year with deeply moving evening atmospheres.",
    image: "/images/keshi-ghat-vrindavan.jpg",
    imageAlt: "Floating brass diyas glowing golden on the calm Yamuna river during evening aarti at Keshi Ghat",
  },
];
