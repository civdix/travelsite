import type { Temple } from "@/types/travel";

export const temples: Temple[] = [
  {
    slug: "banke-bihari-temple",
    name: "Banke Bihari Temple",
    alternateName: "Shri Banke Bihari Ji Mandir",
    city: "Vrindavan",
    destinationSlug: "vrindavan",
    deity: "Shri Banke Bihari (Tribhanga Krishna)",
    sampradaya: "Haridasi (Nimbarka tradition)",
    established: "1864 (current structure; deity manifested 16th century)",
    metaTitle: "Banke Bihari Temple Timings, Darshan Guide & Insider Tips",
    metaDescription:
      "Verified summer and winter timings for Banke Bihari Temple Vrindavan, curtain darshan ritual explained, Shayan & Shringar hours, crowd tips, and Akshaya Tritiya guide.",
    keywords: [
      "Banke Bihari Temple timings",
      "Banke Bihari darshan guide",
      "Banke Bihari summer winter hours",
      "Vrindavan Banke Bihari temple",
    ],
    image: "/images/banke-bihari-temple.jpg",
    imageAlt: "Traditional Rajasthani sandstone temple courtyard in Vrindavan with marigold garlands and brass bells",
    summary:
      "Vrindavan's most beloved shrine, famed for its intimate curtain-parting darshan, lively morning crowds, and timeless devotion to Swami Haridas's playful Lord.",
    location: "Banke Bihari Colony, Near Loi Bazaar, Old Vrindavan",
    coordinates: { lat: 27.5801, lng: 77.6908 },
    summerHours: "7:45 AM – 12:00 PM & 5:30 PM – 9:30 PM",
    winterHours: "8:45 AM – 1:00 PM & 4:30 PM – 8:30 PM",
    liveWindows: [
      { label: "Morning Darshan", open: "07:45", close: "12:00" },
      { label: "Evening Darshan", open: "17:30", close: "21:30" },
    ],
    closedNote: "Midday closure (Rajbhog rest). Verify seasonal switch around Holi & Diwali.",
    bestVisitWindow: "Weekdays within 30 minutes of morning opening or final hour of evening",
    entryFee: "Free (beware unauthorized touts claiming paid fast-track)",
    dressCode: "Modest traditional or smart-casual attire covering shoulders and knees",
    photography: "Strictly prohibited inside the sanctum courtyard",
    quickFacts: [
      { label: "Summer Timings", value: "7:45 AM – 12:00 PM | 5:30 PM – 9:30 PM" },
      { label: "Winter Timings", value: "8:45 AM – 1:00 PM | 4:30 PM – 8:30 PM" },
      { label: "Mangala Aarti", value: "Only once a year (on Janmashtami morning)" },
      { label: "Charan Darshan", value: "Only once a year (on Akshaya Tritiya)" },
      { label: "Shoe Storage", value: "Free & shop-assisted counters outside approach lane" },
      { label: "Entry Fee", value: "Free for all devotees" },
    ],
    seasonalSchedules: [
      {
        season: "Summer (Holi to Diwali)",
        morning: "7:45 AM – 12:00 PM (Shringar Aarti ~8:00 AM, Rajbhog ~11:55 AM)",
        evening: "5:30 PM – 9:30 PM (Shayan Aarti ~9:25 PM)",
        aartiNotes: "No bells are rung inside the inner sanctum during seva.",
      },
      {
        season: "Winter (Diwali to Holi)",
        morning: "8:45 AM – 1:00 PM (Shringar Aarti ~9:00 AM, Rajbhog ~12:55 PM)",
        evening: "4:30 PM – 8:30 PM (Shayan Aarti ~8:25 PM)",
        aartiNotes: "Exact opening dates shift slightly according to the lunar calendar.",
      },
    ],
    overview: [
      "No pilgrimage to Vrindavan feels complete without standing before Shri Banke Bihari Ji—the enchanting black-stone deity of Krishna in his graceful 'three-bent' (tribhanga) posture. Discovered by the mystic poet-musician Swami Haridas inside Nidhivan during the sixteenth century, the temple treats the Lord not as a distant king but as a beloved, tender child.",
      "That unique theology shapes every detail of the temple experience: there is no daily Mangala Aarti because the child should not be woken too early; temple bells are hushed so he is not startled; and priests draw a satin curtain (jhanki) every few minutes so his intense, loving gaze never overwhelms a devotee.",
    ],
    sections: [
      {
        id: "crowd-strategy",
        heading: "How to Have a Peaceful Darshan at Banke Bihari",
        paragraphs: [
          "Weekends, Ekadashis, and festival holidays bring dense flowing crowds into the historic alleyways approaching the temple. Arriving on a Tuesday through Thursday morning, or during the quiet final 45 minutes before closing, dramatically improves comfort.",
          "Leave large backpacks at your hotel and carry only essentials in a zippered crossbody pouch. Monkeys lining the outer alleys are famously clever at snatching eyeglasses, mobile phones, and open packets of prasad.",
        ],
        tip: "Walk 100 meters further down the lane to pair Banke Bihari seamlessly with Radha Vallabh Temple and Nidhivan.",
      },
      {
        id: "unique-traditions",
        heading: "Unique Rituals You Won't See Elsewhere",
        paragraphs: [
          "Throughout the year, only two extraordinary days alter the temple's iconic dressing: Akshaya Tritiya reveals the Lord's lotus feet (Charan Darshan), and Krishna Janmashtami features the year's sole Mangala Aarti. During Phalguna Ekadashi, flower petals replace colored powder during the joyful Phoolon Wali Holi.",
        ],
      },
    ],
    insiderTips: [
      "Remove eyeglasses or clip them securely while walking through the Banke Bihari market lane.",
      "Use the designated entry and exit routes managed by police barricades; never push sideways near the central steps.",
      "Official temple entry is always free—decline anyone offering paid 'VIP shortcut tickets' in the alley.",
      "Senior citizens and families with infants should avoid peak Saturday–Sunday midday Rajbhog hours.",
    ],
    nearbyTempleSlugs: ["radha-vallabh-temple", "nidhivan", "radha-raman-temple", "prem-mandir"],
    faqs: [
      {
        question: "Why does the curtain close repeatedly during Banke Bihari darshan?",
        answer:
          "Priests close and reopen the curtain every few minutes (jhanki darshan) because local devotion holds that gazing continuously into Banke Bihari Ji's eyes can fill a devotee with overwhelming longing, causing the Lord to leave with them.",
      },
      {
        question: "Is Banke Bihari Temple open in the afternoon?",
        answer:
          "No. In summer it closes between 12:00 PM and 5:30 PM, and in winter between 1:00 PM and 4:30 PM.",
      },
      {
        question: "Can senior citizens visit Banke Bihari Temple comfortably?",
        answer:
          "Yes, on weekdays right at opening or late evening when queues move swiftly. Cars cannot enter the inner lanes, so e-rickshaws drop visitors near the main barricade entrance.",
      },
    ],
    lastUpdated: "2026-12-20",
  },
  {
    slug: "prem-mandir",
    name: "Prem Mandir",
    alternateName: "Temple of Divine Love",
    city: "Vrindavan",
    destinationSlug: "vrindavan",
    deity: "Shri Radha Krishna (ground floor) & Shri Sita Ram (upper floor)",
    sampradaya: "Jagadguru Kripalu Parishat",
    established: "2012",
    metaTitle: "Prem Mandir Vrindavan Timings, Light Show & Complete Visitor Guide",
    metaDescription:
      "Check Prem Mandir Vrindavan timings, evening illumination and musical fountain show hours, parking, wheelchair access, photography tips, and nearby sights.",
    keywords: [
      "Prem Mandir timings",
      "Prem Mandir light show time",
      "Prem Mandir Vrindavan",
      "Prem Mandir fountain show",
    ],
    image: "/images/prem-mandir.jpg",
    imageAlt: "Carved white marble Prem Mandir in Vrindavan illuminated gold at twilight with reflecting fountain",
    summary:
      "A breathtaking monument in carved white Italian marble, glowing golden by twilight with synchronized musical fountains and sculpted episodes of Radha-Krishna's life.",
    location: "Bhaktivedanta Swami Marg, Chattikara Road, Vrindavan",
    coordinates: { lat: 27.5715, lng: 77.6716 },
    summerHours: "5:30 AM – 12:00 PM & 4:30 PM – 8:30 PM",
    winterHours: "5:30 AM – 12:00 PM & 4:30 PM – 8:30 PM",
    liveWindows: [
      { label: "Morning Darshan", open: "05:30", close: "12:00" },
      { label: "Evening Darshan", open: "16:30", close: "20:30" },
    ],
    closedNote: "Musical fountain show runs in the evening (typically ~7:00 PM / 7:30 PM depending on sunset).",
    bestVisitWindow: "5:45 PM – 8:00 PM to see daylight marble turn into illuminated twilight splendor",
    entryFee: "Free (free guarded shoe deposit counter inside entrance)",
    dressCode: "Modest clothing recommended",
    photography: "Permitted in outer gardens and illuminated complex; check rules inside main sanctum",
    quickFacts: [
      { label: "Architecture", value: "Pure carved Italian white marble (Rajasthani artisans)" },
      { label: "Morning Hours", value: "5:30 AM – 12:00 PM" },
      { label: "Evening Hours", value: "4:30 PM – 8:30 PM" },
      { label: "Light & Fountain Show", value: "Evening after dusk (~7:00 PM – 8:00 PM)" },
      { label: "Accessibility", value: "Wide ramps & smooth marble walkways (senior-friendly)" },
      { label: "Parking", value: "Large organized public parking across the road" },
    ],
    seasonalSchedules: [
      {
        season: "Summer (Holi to Diwali)",
        morning: "5:30 AM – 12:00 PM (Aarti ~5:30 AM & Bhog ~11:30 AM)",
        evening: "4:30 PM – 8:30 PM (Lighting begins ~6:45 PM; fountain ~7:30 PM)",
        aartiNotes: "Warm marble steps—free shoe counter keeps footwear safe.",
      },
      {
        season: "Winter (Diwali to Holi)",
        morning: "5:30 AM – 12:00 PM",
        evening: "4:30 PM – 8:30 PM (Lighting begins ~5:45 PM; fountain ~7:00 PM)",
        aartiNotes: "Arrive before sunset to capture blue-hour reflections.",
      },
    ],
    overview: [
      "Spanning over 55 acres along Chattikara Road, Prem Mandir is Vrindavan's most iconic architectural landmark. Completed in 2012 after more than a decade of hand-carving by nearly a thousand artisans, its gleaming Italian marble facade features delicate jaali screens, lifelike dioramas of Govardhan Leela and Ras Leela, and soaring golden kalash finials.",
      "While mornings offer serene white-marble clarity and calm prayer inside both halls, twilight transforms Prem Mandir into a luminous spectacle as softly shifting amber, pearl, and sapphire lights reflect across the central fountain courtyard.",
    ],
    sections: [
      {
        id: "best-evening-flow",
        heading: "Best Way to Time Your Visit",
        paragraphs: [
          "Walk over from ISKCON Vrindavan (just 10 minutes on foot or 3 minutes by e-rickshaw) around 5:30 PM. Enjoy the gardens before full nightfall, witness the evening aarti inside the ground-floor Radha-Krishna hall, visit the serene upper-floor Sita-Ram sanctum, and step outside for the musical fountain display.",
        ],
      },
    ],
    insiderTips: [
      "Arrive 30 minutes before sunset to see Prem Mandir in both daylight white marble and twilight illumination.",
      "Use the free official footwear deposit counter rather than leaving shoes unguarded.",
      "Large bags and tripod stands are restricted by gate security—carry light.",
      "Traffic right outside the gate peaks between 7:30 PM and 8:45 PM; walk 200 m before booking a return e-rickshaw.",
    ],
    nearbyTempleSlugs: ["iskcon-vrindavan", "banke-bihari-temple", "rangnath-temple"],
    faqs: [
      {
        question: "What time does Prem Mandir light show start?",
        answer:
          "Illuminations switch on around dusk (about 5:45 PM in winter and 6:45 PM in summer), and the musical fountain typically runs for 30–45 minutes around 7:00 PM to 7:30 PM.",
      },
      {
        question: "Is Prem Mandir wheelchair and senior-citizen friendly?",
        answer:
          "Yes. Its smooth paved gardens, gentle ramps, wide entrances, and organized seating make it Vrindavan's most accessible major temple.",
      },
    ],
    lastUpdated: "2026-12-20",
    panorama360: {
      src: "/images/360/premmandir.jpg",
      label: "Prem Mandir Courtyard — Illuminated 360° View",
      initialYaw: 0,
      initialPitch: 3,
    },
  },
  {
    slug: "iskcon-vrindavan",
    name: "ISKCON Vrindavan",
    alternateName: "Sri Krishna-Balaram Mandir",
    city: "Vrindavan",
    destinationSlug: "vrindavan",
    deity: "Sri Gaura-Nitai, Sri Krishna-Balaram & Sri Radha-Shyamasundar",
    sampradaya: "Gaudiya Vaishnava (ISKCON)",
    established: "1975",
    metaTitle: "ISKCON Vrindavan Timings, Aarti Schedule & Visitor Guide",
    metaDescription:
      "Plan your visit to ISKCON Krishna-Balaram Mandir Vrindavan: Mangala Aarti to Shayan Aarti timings, 24-hour kirtan, Govinda's restaurant, guesthouse info, and tips.",
    keywords: [
      "ISKCON Vrindavan timings",
      "Krishna Balaram Mandir Vrindavan",
      "ISKCON Mangala Aarti time",
      "Govindas Vrindavan",
    ],
    image: "/images/iskcon-vrindavan.jpg",
    imageAlt: "Serene white marble temple courtyard inspired by ISKCON Vrindavan in warm saffron morning light",
    summary:
      "A radiant white-marble sanctuary in Raman Reti famous for its uninterrupted 24-hour Hare Krishna kirtan, pristine courtyard, and welcoming international community.",
    location: "Bhaktivedanta Swami Marg, Raman Reti, Vrindavan",
    coordinates: { lat: 27.5718, lng: 77.6768 },
    summerHours: "4:30 AM – 12:45 PM & 4:15 PM – 8:30 PM",
    winterHours: "4:30 AM – 12:45 PM & 4:00 PM – 8:00 PM",
    liveWindows: [
      { label: "Morning Darshan", open: "04:30", close: "12:45" },
      { label: "Evening Darshan", open: "16:15", close: "20:30" },
    ],
    bestVisitWindow: "4:30 AM Mangala Aarti or 6:30 PM Sandhya Aarti for uplifting kirtan",
    entryFee: "Free",
    dressCode: "Modest clothing covering shoulders and knees",
    photography: "Outer courtyard permitted; respectful silence and limited flash near altars",
    quickFacts: [
      { label: "Mangala Aarti", value: "4:30 AM (daily)" },
      { label: "Morning Darshan", value: "4:30 AM – 12:45 PM" },
      { label: "Evening Darshan", value: "4:15 PM – 8:30 PM (8:00 PM winter)" },
      { label: "24-Hour Kirtan", value: "Continuous chanting in the main hall" },
      { label: "Dining", value: "Govinda's pure vegetarian sattvic restaurant" },
      { label: "Distance to Prem Mandir", value: "~750 meters (10 min walk)" },
    ],
    seasonalSchedules: [
      {
        season: "Summer (Holi to Diwali)",
        morning: "4:30 AM Mangala Aarti | 7:15 AM Shringar | 8:30 AM Guru Puja | 12:30 PM Rajbhog",
        evening: "4:15 PM Utthapan | 6:30 PM Sandhya Aarti | 8:00 PM Shayan Aarti",
        aartiNotes: "Altar curtains close briefly between bhog offerings.",
      },
      {
        season: "Winter (Diwali to Holi)",
        morning: "4:30 AM Mangala Aarti | 7:15 AM Shringar | 8:30 AM Guru Puja | 12:30 PM Rajbhog",
        evening: "4:00 PM Utthapan | 6:00 PM Sandhya Aarti | 7:45 PM Shayan Aarti",
        aartiNotes: "Carry a warm shawl for pre-dawn Mangala Aarti in December–January.",
      },
    ],
    overview: [
      "Founded by His Divine Grace A.C. Bhaktivedanta Swami Prabhupada in 1975, the Sri Krishna-Balaram Mandir in Raman Reti anchors Vrindavan's modern pilgrimage district. Centered around a sunlit marble courtyard shaded by a stately tamala tree, the temple houses three exquisitely dressed altars dedicated to Gaura-Nitai, Krishna-Balaram, and Radha-Shyamasundar.",
      "What moves first-time visitors most is the atmosphere: a continuous 24-hour Hare Krishna mahamantra kirtan echoes effortlessly from dawn through night, creating a serene refuge between busy Old Vrindavan excursions.",
    ],
    sections: [
      {
        id: "campus-highlights",
        heading: "What to Experience Inside the Complex",
        paragraphs: [
          "Beyond the main altar hall, spend quiet moments at Srila Prabhupada's beautifully sculpted white-marble Samadhi Mandir facing the courtyard, browse devotional books and organic crafts at the bookstore, and enjoy a wholesome sattvic meal at Govinda's Restaurant or MVT next door.",
        ],
      },
    ],
    insiderTips: [
      "Stay near Raman Reti if you want to walk effortlessly to Mangala Aarti at 4:30 AM.",
      "Check out the peaceful Samadhi Mandir museum beside the entrance gate.",
      "Combine ISKCON directly with a late-afternoon walk to Prem Mandir (under 10 minutes away).",
      "Keep loose footwear inside the complimentary manned shoe room right outside the marble courtyard.",
    ],
    nearbyTempleSlugs: ["prem-mandir", "banke-bihari-temple", "radha-raman-temple"],
    faqs: [
      {
        question: "What time is Mangala Aarti at ISKCON Vrindavan?",
        answer:
          "Mangala Aarti begins promptly at 4:30 AM every morning throughout the year, followed by Tulasi Aarti and quiet japa meditation.",
      },
      {
        question: "How far is Prem Mandir from ISKCON Vrindavan?",
        answer:
          "Prem Mandir is approximately 750 meters (a 10-minute straight walk or 3-minute e-rickshaw ride) along Bhaktivedanta Swami Marg.",
      },
    ],
    lastUpdated: "2026-12-20",
  },
  {
    slug: "radha-raman-temple",
    name: "Radha Raman Temple",
    alternateName: "Shri Radha Raman Lal Ju Mandir",
    city: "Vrindavan",
    destinationSlug: "vrindavan",
    deity: "Self-manifested Shri Radha Raman (Shaligram)",
    sampradaya: "Gaudiya Vaishnava (Gopal Bhatta Goswami)",
    established: "1542 CE",
    metaTitle: "Radha Raman Temple Vrindavan: Timings, History & Guide",
    metaDescription:
      "Complete guide to Shri Radha Raman Temple in Vrindavan: 1542 history, eternal kitchen fire, summer/winter darshan timings, etiquette, and nearby heritage temples.",
    keywords: [
      "Radha Raman Temple timings",
      "Radha Raman Mandir Vrindavan",
      "Gopal Bhatta Goswami temple",
    ],
    image: "/images/banke-bihari-temple.jpg",
    imageAlt: "Carved sandstone arches and devotional courtyard of a historic heritage temple in Old Vrindavan",
    summary:
      "One of Vrindavan's most spiritually refined 16th-century shrines, where a sacred cooking fire has burned uninterrupted for nearly five centuries.",
    location: "Gopinath Bazaar, Old Vrindavan",
    coordinates: { lat: 27.5844, lng: 77.6978 },
    summerHours: "8:00 AM – 12:30 PM & 6:00 PM – 8:00 PM",
    winterHours: "8:30 AM – 12:30 PM & 5:30 PM – 8:00 PM",
    liveWindows: [
      { label: "Morning Darshan", open: "08:00", close: "12:30" },
      { label: "Evening Darshan", open: "17:30", close: "20:00" },
    ],
    bestVisitWindow: "8:30 AM morning darshan or peaceful 6:15 PM evening lamp aarti",
    entryFee: "Free",
    dressCode: "Modest traditional attire appreciated",
    photography: "Strictly restricted inside the inner shrine",
    quickFacts: [
      { label: "Established", value: "1542 CE by Gopal Bhatta Goswami" },
      { label: "Unique Heritage", value: "Unbroken sacred kitchen fire since 1542" },
      { label: "Summer Hours", value: "8:00 AM – 12:30 PM | 6:00 PM – 8:00 PM" },
      { label: "Winter Hours", value: "8:30 AM – 12:30 PM | 5:30 PM – 8:00 PM" },
      { label: "Deity", value: "Self-manifested Shaligram form" },
      { label: "Nearby Ghat", value: "Keshi Ghat (600 m walk)" },
    ],
    seasonalSchedules: [
      {
        season: "Summer (Holi to Diwali)",
        morning: "8:00 AM – 12:30 PM (Mangala earlier inside seva)",
        evening: "6:00 PM – 8:00 PM (Evening lamps & Shayan)",
        aartiNotes: "Known for deeply serene, unhurried chanting compared to larger shrines.",
      },
      {
        season: "Winter (Diwali to Holi)",
        morning: "8:30 AM – 12:30 PM",
        evening: "5:30 PM – 8:00 PM",
        aartiNotes: "Exquisite traditional handloom wool shawls adorn the deity in winter.",
      },
    ],
    overview: [
      "Revered as one of the Seven Ancient Temples of Vrindavan, Shri Radha Raman Mandir stands as a quiet jewel of devotion. According to tradition, in 1542 CE the self-manifested deity appeared directly from a sacred Damodara Shaligram stone worshipped by Gopal Bhatta Goswami—making Radha Raman one of the very few ancient Vrindavan deities never relocated even during historical upheavals.",
      "Every meal offered inside the temple is still prepared solely over a wood fire that devotees maintain has burned continuously without interruption for over 480 years, without a single grain of refined sugar, chili, or matchstick ever entering the kitchen.",
    ],
    sections: [
      {
        id: "why-special",
        heading: "Why Connoisseurs of Vrindavan Love Radha Raman",
        paragraphs: [
          "The temple retains an extraordinary sense of aristocratic grace and stillness. Notice the delicate silver work, flower garlands, classical dhrupad music during seasonal festivals, and the warm hospitality of the hereditary goswami families who preserve the temple's centuries-old customs.",
        ],
      },
    ],
    insiderTips: [
      "Arrive 15 minutes before evening Sandhya Aarti for deeply peaceful kirtan.",
      "Notice the absence of a separate Radha deity—tradition holds She resides directly beside Krishna in the name 'Radha Raman' and via a symbolic golden crown.",
      "Walk 8 minutes from Radha Raman to reach Keshi Ghat for sunset Yamuna aarti.",
    ],
    nearbyTempleSlugs: ["nidhivan", "rangnath-temple", "radha-vallabh-temple", "banke-bihari-temple"],
    faqs: [
      {
        question: "What makes Radha Raman Temple unique in Vrindavan?",
        answer:
          "Its deity is self-manifested from a Shaligram stone, has remained in Vrindavan since 1542 CE, and its sacred temple kitchen fire has reportedly burned continuously without interruption for nearly 500 years.",
      },
      {
        question: "How far is Radha Raman Temple from Keshi Ghat?",
        answer:
          "Keshi Ghat is only a 7- to 10-minute walk (about 600 meters) through Old Vrindavan's atmospheric heritage lanes.",
      },
    ],
    lastUpdated: "2026-12-20",
  },
  {
    slug: "radha-vallabh-temple",
    name: "Radha Vallabh Temple",
    alternateName: "Shri Radha Vallabh Lal Ji Mandir",
    city: "Vrindavan",
    destinationSlug: "vrindavan",
    deity: "Shri Radha Vallabh Lal & symbolic Gaddi of Shri Radha",
    sampradaya: "Radha Vallabh Sampradaya (Sri Hit Harivansh)",
    established: "1585 CE (current shrine rebuilt 1626)",
    metaTitle: "Radha Vallabh Temple Vrindavan: Timings, History & Darshan Tips",
    metaDescription:
      "Guide to Shri Radha Vallabh Temple near Banke Bihari in Vrindavan: timings, Hit Harivansh lineage, unique crown seva tradition, Khichdi Utsav, and nearby sights.",
    keywords: [
      "Radha Vallabh Temple timings",
      "Radha Vallabh Mandir Vrindavan",
      "Hit Harivansh temple",
    ],
    image: "/images/keshi-ghat-vrindavan.jpg",
    imageAlt: "Historic sandstone temple architecture in Old Vrindavan reflecting soft amber twilight glow",
    summary:
      "A cornerstone of pure Radha-bhava devotion near Banke Bihari, celebrated for its evocative classical music, winter Khichdi Utsav, and red-sandstone heritage.",
    location: "Gotiya Bazaar, Near Banke Bihari, Old Vrindavan",
    coordinates: { lat: 27.5818, lng: 77.6914 },
    summerHours: "5:00 AM – 12:00 PM & 6:00 PM – 9:00 PM",
    winterHours: "5:30 AM – 12:30 PM & 5:30 PM – 8:30 PM",
    liveWindows: [
      { label: "Morning Darshan", open: "05:00", close: "12:00" },
      { label: "Evening Darshan", open: "17:30", close: "21:00" },
    ],
    bestVisitWindow: "Morning 8:30–10:30 AM or soulful evening bhajans",
    entryFee: "Free",
    dressCode: "Modest traditional attire recommended",
    photography: "Limited inside sanctum; ask priests respectfully",
    quickFacts: [
      { label: "Lineage", value: "Radha Vallabh Sampradaya (Sri Hit Harivansh)" },
      { label: "Unique Tradition", value: "Golden crown placed beside Krishna symbolizing Radha" },
      { label: "Summer Hours", value: "5:00 AM – 12:00 PM | 6:00 PM – 9:00 PM" },
      { label: "Winter Hours", value: "5:30 AM – 12:30 PM | 5:30 PM – 8:30 PM" },
      { label: "Famous Festival", value: "Month-long winter Khichdi Utsav" },
      { label: "Walk to Banke Bihari", value: "3–4 minutes on foot" },
    ],
    seasonalSchedules: [
      {
        season: "Summer (Holi to Diwali)",
        morning: "5:00 AM – 12:00 PM",
        evening: "6:00 PM – 9:00 PM",
        aartiNotes: "Samaj-gayan (traditional hymn singing) enriches festival evenings.",
      },
      {
        season: "Winter (Diwali to Holi)",
        morning: "5:30 AM – 12:30 PM",
        evening: "5:30 PM – 8:30 PM",
        aartiNotes: "Known for richly spiced morning Khichdi offerings during Paush month.",
      },
    ],
    overview: [
      "Steps away from the bustling lanes of Banke Bihari stands the luminous heritage complex of Shri Radha Vallabh Mandir. Established in the lineage of the saint-poet Sri Hit Harivansh Mahaprabhu, the temple embodies a tender, poetic devotion where Shri Radha holds supreme reverence. Instead of a second carved image on the altar, a golden cushion and crown rest beside Krishna as the living symbol of Radha's presence.",
      "The original 16th-century red-sandstone ruin still stands impressively nearby, reminding visitors of the golden era of Mughal-Rajput temple craft in Braj.",
    ],
    sections: [
      {
        id: "khichdi-utsav",
        heading: "Don't Miss the Traditional Samaj Gayan & Khichdi Utsav",
        paragraphs: [
          "During the chilly winter month of Paush (December–January), devotees gather at dawn for the famous Khichdi Utsav, when the Lord is dressed in imaginative seasonal costumes accompanied by ancient Braj Bhasha poetry sung aloud in the courtyard.",
        ],
      },
    ],
    insiderTips: [
      "Pair Radha Vallabh with Banke Bihari and the original old sandstone temple ruins behind the complex.",
      "Sit quietly along the courtyard colonnade for 15 minutes if traditional samaj singing is underway.",
    ],
    nearbyTempleSlugs: ["banke-bihari-temple", "nidhivan", "radha-raman-temple"],
    faqs: [
      {
        question: "How far is Radha Vallabh Temple from Banke Bihari?",
        answer:
          "Radha Vallabh Temple is just a 3- to 5-minute walk from Banke Bihari Temple in Old Vrindavan.",
      },
      {
        question: "What is the significance of the crown beside Krishna?",
        answer:
          "The golden crown and gaddi (throne) beside Shri Krishna symbolize the ever-present divine grace of Shri Radha, the supreme focus of the Radha Vallabh lineage.",
      },
    ],
    lastUpdated: "2026-12-20",
  },
  {
    slug: "nidhivan",
    name: "Nidhivan",
    alternateName: "Nidhivan Raj Sacred Grove",
    city: "Vrindavan",
    destinationSlug: "vrindavan",
    deity: "Swami Haridas Samadhi, Rang Mahal & Banke Bihari appearance site",
    sampradaya: "Haridasi Tradition",
    established: "Ancient sacred grove (16th-century revival)",
    metaTitle: "Nidhivan Vrindavan Timings, Mystery & Essential Visitor Rules",
    metaDescription:
      "Read everything about Nidhivan in Vrindavan: strict opening and sunset closing hours, Rang Mahal, Swami Haridas Samadhi, Banshi Chor Radha Rani, and monkey safety tips.",
    keywords: [
      "Nidhivan timings",
      "Nidhivan Vrindavan mystery",
      "Nidhivan closing time",
      "Rang Mahal Nidhivan",
    ],
    image: "/images/nidhivan-grove.jpg",
    imageAlt: "Mystical ancient sacred grove of intertwined tulsi trees along a quiet sunlit stone path in Vrindavan",
    summary:
      "A hushed, enigmatic grove of twisted tulsi trees where Banke Bihari Ji manifested—strictly closed before nightfall each evening.",
    location: "Near Gopinath Bazaar, Old Vrindavan",
    coordinates: { lat: 27.5831, lng: 77.6948 },
    summerHours: "5:00 AM – 7:00 PM (no entry near dusk)",
    winterHours: "6:00 AM – 6:00 PM (strictly vacated before sunset)",
    liveWindows: [
      { label: "Grove Open", open: "05:30", close: "18:30" },
    ],
    closedNote: "Strictly locked every evening after Sandhya Aarti; overnight stay is forbidden.",
    bestVisitWindow: "7:00 AM – 9:30 AM for peaceful shade and cool stone paths",
    entryFee: "Free",
    dressCode: "Modest clothing; footwear left outside the entrance",
    photography: "Strictly prohibited inside Rang Mahal and restricted across the grove",
    quickFacts: [
      { label: "Summer Hours", value: "5:00 AM – 7:00 PM" },
      { label: "Winter Hours", value: "6:00 AM – 6:00 PM" },
      { label: "Key Shrines", value: "Rang Mahal, Haridas Samadhi, Visakha Kund" },
      { label: "Closing Rule", value: "Completely vacated before dusk daily" },
      { label: "Important Note", value: "Keep glasses & phones tucked securely away" },
      { label: "Walk from Banke Bihari", value: "8–10 minutes on foot" },
    ],
    seasonalSchedules: [
      {
        season: "Summer (Holi to Diwali)",
        morning: "Open continuously 5:00 AM – 7:00 PM (unlike midday-closing temples)",
        evening: "Doors begin clearing around 6:30 PM; locked by 7:00 PM",
        aartiNotes: "Carry socks if visiting on hot May/June afternoons.",
      },
      {
        season: "Winter (Diwali to Holi)",
        morning: "Open continuously 6:00 AM – 6:00 PM",
        evening: "Clearing begins ~5:15 PM; locked promptly at sunset",
        aartiNotes: "Misty mornings feel exceptionally serene beneath the low tulsi canopy.",
      },
    ],
    overview: [
      "Unlike stone temples with towering domes, Nidhivan is a living forest sanctuary of low, gracefully intertwined tulsi shrubs grown in pairs. Revered as the manifestation site of Shri Banke Bihari Ji and the eternal meditation grove of Swami Haridas, Nidhivan carries an unmistakable hush.",
      "Every evening before sunset, priests prepare a modest bed, fresh neem twigs, tulsi water, and sweets inside the small Rang Mahal pavilion—and then promptly lock the entire grove. Local faith holds that no human remains inside after dusk, out of deep reverence for the nocturnal Raas Leela.",
    ],
    sections: [
      {
        id: "inside-nidhivan",
        heading: "Key Sacred Spots Inside Nidhivan",
        paragraphs: [
          "Follow the paved circular walkway quietly past the Samadhi of Swami Haridas, the Banke Bihari appearance spot, Banshi Chor Radha Rani Temple, Lalita Kund, and finally Rang Mahal. Because Nidhivan remains open through midday, it is one of the smartest places to visit while nearby temples break for afternoon rest.",
        ],
      },
    ],
    insiderTips: [
      "Store sunglasses, spectacles, and loose bags tightly—Nidhivan's monkeys are particularly bold.",
      "Arrive at least 45 minutes before sunset closing time so you are never rushed.",
      "Maintain gentle silence out of respect for meditating devotees along the grove paths.",
    ],
    nearbyTempleSlugs: ["radha-raman-temple", "banke-bihari-temple", "rangnath-temple"],
    faqs: [
      {
        question: "Does Nidhivan stay open in the afternoon?",
        answer:
          "Yes. Unlike Banke Bihari and other major temples that close midday, Nidhivan remains open continuously from morning until sunset closing time.",
      },
      {
        question: "What time does Nidhivan close?",
        answer:
          "Nidhivan closes around 6:00 PM in winter and 7:00 PM in summer, with visitors asked to vacate shortly before sunset.",
      },
    ],
    lastUpdated: "2026-12-20",
  },
  {
    slug: "rangnath-temple",
    name: "Rangnath Temple",
    alternateName: "Shri Rangji Mandir",
    city: "Vrindavan",
    destinationSlug: "vrindavan",
    deity: "Lord Ranganatha (Vishnu reclining on Sheshnag)",
    sampradaya: "Sri Vaishnava (South Indian tradition)",
    established: "1851 CE",
    metaTitle: "Rangnath (Rangji) Temple Vrindavan: Timings, History & Guide",
    metaDescription:
      "Explore Vrindavan's largest temple complex, Shri Rangnath (Rangji) Temple: Dravidian gopuram architecture, golden pillar, timings, Brahmotsav Rath Yatra, and visitor tips.",
    keywords: [
      "Rangnath Temple Vrindavan",
      "Rangji Mandir timings",
      "South Indian temple Vrindavan",
    ],
    image: "/images/rangnath-temple.jpg",
    imageAlt: "Colorful Dravidian carved gopuram rising above sandstone temple walls in Vrindavan",
    summary:
      "Vrindavan's largest temple complex—a stunning fusion of South Indian Dravidian gopurams and North Indian Rajput sandstone courtyards.",
    location: "Rangji Bazaar, Vrindavan",
    coordinates: { lat: 27.5806, lng: 77.7019 },
    summerHours: "5:30 AM – 10:30 AM & 4:00 PM – 9:00 PM",
    winterHours: "6:00 AM – 11:00 AM & 3:30 PM – 8:30 PM",
    liveWindows: [
      { label: "Morning Darshan", open: "05:30", close: "10:30" },
      { label: "Evening Darshan", open: "16:00", close: "21:00" },
    ],
    bestVisitWindow: "8:00 AM morning stroll or 4:45 PM golden light on the gopuram",
    entryFee: "Free (inner sanctum reserved for Hindus; vast outer complex open to all)",
    dressCode: "Modest clothing; leather belts/items discouraged near inner sanctum",
    photography: "Outer courtyard gopurams photogenic; restricted in inner sanctum",
    quickFacts: [
      { label: "Established", value: "1851 CE by the Seth family of Mathura" },
      { label: "Architectural Style", value: "Dravidian gopuram + Rajput–Mughal arches" },
      { label: "Golden Pillar", value: "50-foot gold-plated Dwajastambham" },
      { label: "Major Festival", value: "10-day Brahmotsav & wooden Rath Yatra (March)" },
      { label: "Campus Size", value: "Largest temple compound in Vrindavan" },
      { label: "Walk to Keshi Ghat", value: "~10–12 minutes" },
    ],
    seasonalSchedules: [
      {
        season: "Summer (Holi to Diwali)",
        morning: "5:30 AM – 10:30 AM",
        evening: "4:00 PM – 9:00 PM",
        aartiNotes: "Huge shaded stone corridors keep summer walks surprisingly cool.",
      },
      {
        season: "Winter (Diwali to Holi)",
        morning: "6:00 AM – 11:00 AM",
        evening: "3:30 PM – 8:30 PM",
        aartiNotes: "Vaikuntha Ekadashi opens the rare northern Vaikuntha Dwar gate.",
      },
    ],
    overview: [
      "Walking through the towering gateway of Shri Rangnath (Rangji) Mandir feels like stepping seamlessly from Braj into Tamil Nadu. Built in 1851, Vrindavan's largest temple complex blends vivid multi-tiered Dravidian gopuram towers, serene temple tanks, and a gleaming 50-foot gold-plated Dwajastambham pillar with classic North Indian sandstone colonnades.",
      "Dedicated to Lord Ranganatha—Vishnu reclining peacefully on Sheshnag—the temple follows authentic Sri Vaishnava liturgy with remarkable order, cleanliness, and calm spaciousness.",
    ],
    sections: [
      {
        id: "festivals-architecture",
        heading: "Highlights Inside the Complex",
        paragraphs: [
          "Pause to admire the stepped Pushkarini tank, the massive wooden festival chariot parked near the east wing (brought out each March during the grand 10-day Brahmotsav Rath Yatra), and the ornate glass pavilion shimmering with mirror work.",
        ],
      },
    ],
    insiderTips: [
      "Plan a visit in late afternoon when golden light illuminates the towering carved gopuram.",
      "Notice the spacious quiet courtyards—ideal for unwinding after busy Old Vrindavan lanes.",
    ],
    nearbyTempleSlugs: ["radha-raman-temple", "nidhivan", "prem-mandir"],
    faqs: [
      {
        question: "Why does Rangnath Temple look like a South Indian temple?",
        answer:
          "Built in 1851 under the guidance of Sri Vaishnava priests from South India, it honors Lord Ranganatha in classic Dravidian temple architecture paired with local Braj craftsmanship.",
      },
      {
        question: "When is the famous chariot festival (Brahmotsav) held at Rangji Mandir?",
        answer:
          "The 10-day Brahmotsav takes place annually in Chaitra (typically March–April), drawing huge crowds to witness the towering wooden chariot procession.",
      },
    ],
    lastUpdated: "2026-12-20",
  },
  {
    slug: "shri-krishna-janmabhoomi",
    name: "Shri Krishna Janmabhoomi",
    alternateName: "Keshavdev Temple & Garbha Griha",
    city: "Mathura",
    destinationSlug: "mathura",
    deity: "Lord Shri Krishna (Janmasthan)",
    sampradaya: "Pan-Hindu pilgrimage sanctuary",
    established: "Ancient site; modern complex completed 1958–1982",
    metaTitle: "Shri Krishna Janmabhoomi Mathura: Timings, Locker Rules & Guide",
    metaDescription:
      "Essential visitor guide to Shri Krishna Janmabhoomi Mathura: timings, strict electronics/locker rules, Garbha Griha, Bhagwat Bhavan, parking, and security tips.",
    keywords: [
      "Shri Krishna Janmabhoomi timings",
      "Krishna Janmasthan Mathura",
      "Janmabhoomi locker rules",
    ],
    image: "/images/mathura-vishram-ghat.jpg",
    imageAlt: "Historic golden temple skyline and sandstone architecture in sacred Mathura",
    summary:
      "The revered birthplace complex of Lord Krishna in the heart of Mathura, encompassing the Garbha Griha prison shrine, Keshavdev Temple, and Bhagwat Bhavan.",
    location: "Janmabhoomi Marg, Deeg Gate, Mathura",
    coordinates: { lat: 27.5048, lng: 77.67 },
    summerHours: "5:00 AM – 12:00 PM & 4:00 PM – 9:30 PM",
    winterHours: "5:30 AM – 12:00 PM & 3:00 PM – 8:30 PM",
    liveWindows: [
      { label: "Morning Darshan", open: "05:00", close: "12:00" },
      { label: "Evening Darshan", open: "16:00", close: "21:30" },
    ],
    bestVisitWindow: "7:00 AM – 9:00 AM for brisk security lines and calm sanctum darshan",
    entryFee: "Free (free official cloakroom lockers outside entrance)",
    dressCode: "Modest clothing covering shoulders and knees",
    photography: "Strictly prohibited — zero phones, cameras, smartwatches, or electronics allowed",
    quickFacts: [
      { label: "Summer Hours", value: "5:00 AM – 12:00 PM | 4:00 PM – 9:30 PM" },
      { label: "Winter Hours", value: "5:30 AM – 12:00 PM | 3:00 PM – 8:30 PM" },
      { label: "Key Shrines", value: "Garbha Griha, Keshavdev & Bhagwat Bhavan" },
      { label: "Electronics Rule", value: "Strictly prohibited inside (use official lockers)" },
      { label: "From Mathura Junction", value: "4.5 km (~15 min auto)" },
      { label: "Entry Fee", value: "Free" },
    ],
    seasonalSchedules: [
      {
        season: "Summer (Holi to Diwali)",
        morning: "5:00 AM – 12:00 PM (Mangala ~5:30 AM)",
        evening: "4:00 PM – 9:30 PM",
        aartiNotes: "Carry minimal belongings to pass through security swiftly.",
      },
      {
        season: "Winter (Diwali to Holi)",
        morning: "5:30 AM – 12:00 PM",
        evening: "3:00 PM – 8:30 PM",
        aartiNotes: "Special festive illumination throughout Janmashtami and Diwali weeks.",
      },
    ],
    overview: [
      "Revered across the world as the birthplace of Lord Krishna, Shri Krishna Janmabhoomi is Mathura's spiritual epicenter. The vast sandstone campus houses three primary shrines: the vaulted Garbha Griha marking the traditional prison cell of Devaki and Vasudeva, the historic Keshavdev Temple, and the soaring marble Bhagwat Bhavan adorned with the entire Bhagavad Gita etched onto temple walls.",
    ],
    sections: [
      {
        id: "security-rules",
        heading: "Important Security & Locker Guidelines",
        paragraphs: [
          "Security at Shri Krishna Janmabhoomi is thorough and strictly enforced. Leave mobile phones, smartwatches, car keys with remotes, cameras, lighters, leather belts, pens, and cosmetics safely at your hotel or deposit them in the official guarded cloakroom lockers just outside Gate 1 and Gate 2 before entering the queue.",
        ],
      },
    ],
    insiderTips: [
      "Leave smartwatches, phones, and electronic car keys inside your parked car or hotel safe to save 20 minutes at the locker queue.",
      "Do not hand belongings to unauthorized street hawkers claiming 'VIP locker' service—use official trust-run counters.",
      "Pair Janmabhoomi with Dwarkadhish Temple and Vishram Ghat (3 km away).",
    ],
    nearbyTempleSlugs: ["dwarkadhish-temple", "gita-mandir", "prem-mandir"],
    faqs: [
      {
        question: "Are mobile phones allowed inside Shri Krishna Janmabhoomi?",
        answer:
          "No. Mobile phones, cameras, smartwatches, remote car keys, and electronic items are strictly prohibited inside the entire complex. Official deposit lockers are provided near the entrance gates.",
      },
      {
        question: "How far is Shri Krishna Janmabhoomi from Mathura Junction?",
        answer:
          "It is approximately 4.5 km from Mathura Junction, taking around 15 minutes by auto-rickshaw or cab.",
      },
    ],
    lastUpdated: "2026-12-20",
  },
  {
    slug: "dwarkadhish-temple",
    name: "Dwarkadhish Temple",
    alternateName: "Shri Dwarkadhish Mandir Mathura",
    city: "Mathura",
    destinationSlug: "mathura",
    deity: "Lord Dwarkadhish (Krishna as King of Dwarka) & Radha",
    sampradaya: "Pushti Marg (Vallabha Sampradaya)",
    established: "1814 CE",
    metaTitle: "Dwarkadhish Temple Mathura: Timings, Aarti & Heritage Guide",
    metaDescription:
      "Visit Mathura's famed Dwarkadhish Temple near Vishram Ghat: summer and winter darshan schedule, Rajasthani carvings, Holi & Janmashtami celebrations, and tips.",
    keywords: [
      "Dwarkadhish Temple Mathura timings",
      "Dwarkadhish Mandir Mathura",
      "Vishram Ghat nearby temple",
    ],
    image: "/images/mathura-vishram-ghat.jpg",
    imageAlt: "Heritage ochre temple facade and bustling riverside architecture near Vishram Ghat in Mathura",
    summary:
      "A vividly painted 1814 heritage shrine in old Mathura known for exquisite Rajasthani stonework, joyous Pushti Marg aartis, and proximity to Vishram Ghat.",
    location: "Vishram Ghat Road, Old Mathura",
    coordinates: { lat: 27.5063, lng: 77.6844 },
    summerHours: "6:30 AM – 10:30 AM & 4:00 PM – 7:00 PM",
    winterHours: "6:30 AM – 11:00 AM & 3:30 PM – 6:30 PM",
    liveWindows: [
      { label: "Morning Darshan", open: "06:30", close: "10:30" },
      { label: "Evening Darshan", open: "16:00", close: "19:00" },
    ],
    bestVisitWindow: "Morning 7:30–9:30 AM or afternoon 4:30 PM right before Vishram Ghat aarti",
    entryFee: "Free",
    dressCode: "Modest clothing; leave bags at outer counters",
    photography: "Strictly prohibited inside the courtyard sanctum",
    quickFacts: [
      { label: "Built", value: "1814 CE by Seth Gokul Das Parikh" },
      { label: "Tradition", value: "Pushti Marg (eight daily jhanki glimpses)" },
      { label: "Summer Hours", value: "6:30 AM – 10:30 AM | 4:00 PM – 7:00 PM" },
      { label: "Winter Hours", value: "6:30 AM – 11:00 AM | 3:30 PM – 6:30 PM" },
      { label: "Walk to Vishram Ghat", value: "5 minutes (350 meters)" },
      { label: "Architecture", value: "Carved Rajasthani sandstone & painted ceilings" },
    ],
    seasonalSchedules: [
      {
        season: "Summer (Holi to Diwali)",
        morning: "6:30 AM – 10:30 AM (Mangala, Shringar, Gwal, Rajbhog jhankis)",
        evening: "4:00 PM – 7:00 PM (Utthapan, Bhog, Sandhya, Shayan)",
        aartiNotes: "Closes earlier in evening than Vrindavan temples—plan carefully.",
      },
      {
        season: "Winter (Diwali to Holi)",
        morning: "6:30 AM – 11:00 AM",
        evening: "3:30 PM – 6:30 PM",
        aartiNotes: "Revered for vibrant Holi Bhang & Gulal festivities and Hindola swings.",
      },
    ],
    overview: [
      "Only a five-minute walk from Vishram Ghat through Mathura's fragrant spice and sweet markets rises the bustling, vividly decorated Dwarkadhish Temple. Built in 1814 by Seth Gokul Das Parikh, treasurer of Gwalior State, this architectural gem showcases intricately carved Rajasthani balconies, painted ceiling murals, and dramatic courtyard pillars framing the black-marble idol of Lord Krishna as the regal King of Dwarka.",
    ],
    sections: [
      {
        id: "timing-tip",
        heading: "Watch the Earlier Closing Time",
        paragraphs: [
          "Unlike Prem Mandir or Banke Bihari which stay open past 8:30 PM, Dwarkadhish Temple closes relatively early—around 7:00 PM in summer and 6:30 PM in winter. Visit by 5:00 PM so you can walk straight down to Vishram Ghat for sunset Yamuna aarti right afterward.",
        ],
      },
    ],
    insiderTips: [
      "Note the early morning closing (~10:30 AM) and early evening closing (~6:30–7:00 PM).",
      "Pick up authentic brown Mathura peda from heritage sweet shops along the lane to Vishram Ghat.",
    ],
    nearbyTempleSlugs: ["shri-krishna-janmabhoomi", "gita-mandir", "prem-mandir"],
    faqs: [
      {
        question: "What time does Dwarkadhish Temple Mathura close in the evening?",
        answer:
          "Dwarkadhish Temple closes earlier than many Braj temples—typically 7:00 PM in summer and 6:30 PM in winter.",
      },
      {
        question: "How far is Vishram Ghat from Dwarkadhish Temple?",
        answer:
          "Vishram Ghat is just 350 meters away, an easy 5-minute stroll through the historic riverside market.",
      },
    ],
    lastUpdated: "2026-12-20",
  },
  {
    slug: "gita-mandir",
    name: "Gita Mandir",
    alternateName: "Birla Mandir Mathura",
    city: "Mathura",
    destinationSlug: "mathura",
    deity: "Lord Shri Krishna, Goddess Lakshmi & Lord Narayan",
    sampradaya: "Pan-Hindu devotional shrine",
    established: "1946 CE (Birla Trust)",
    metaTitle: "Gita Mandir (Birla Mandir) Mathura: Timings, History & Route",
    metaDescription:
      "Visit Gita Mandir (Birla Mandir) on Mathura–Vrindavan Road: engraved Bhagavad Gita inscriptions, red sandstone architecture, chariot sculpture, and darshan timings.",
    keywords: [
      "Gita Mandir Mathura timings",
      "Birla Mandir Mathura",
      "Gita Stambh Mathura",
    ],
    image: "/images/iskcon-vrindavan.jpg",
    imageAlt: "Peaceful carved marble and sandstone temple sanctuary set inside landscaped gardens",
    summary:
      "An expansive red-sandstone landmark on the Mathura–Vrindavan road where all eighteen chapters of the Bhagavad Gita are inscribed on courtyard walls and pillars.",
    location: "Mathura–Vrindavan Road, NH-19 corridor, Mathura",
    coordinates: { lat: 27.5305, lng: 77.6749 },
    summerHours: "5:00 AM – 12:00 PM & 4:00 PM – 9:00 PM",
    winterHours: "5:30 AM – 12:00 PM & 3:30 PM – 8:30 PM",
    liveWindows: [
      { label: "Morning Darshan", open: "05:00", close: "12:00" },
      { label: "Evening Darshan", open: "16:00", close: "21:00" },
    ],
    bestVisitWindow: "Easy roadside stop en route between Mathura and Vrindavan",
    entryFee: "Free",
    dressCode: "Modest clothing",
    photography: "Outer garden and inscribed Gita Stambh generally allowed",
    quickFacts: [
      { label: "Location", value: "Halfway along the Mathura–Vrindavan highway" },
      { label: "Unique Feature", value: "Full 18 chapters of Bhagavad Gita inscribed" },
      { label: "Iconic Sculpture", value: "Life-size stone chariot of Krishna & Arjuna" },
      { label: "Parking", value: "Spacious roadside parking for cars & buses" },
      { label: "Ideal Stop Duration", value: "30 to 45 minutes" },
      { label: "Built By", value: "Birla family (1946 CE)" },
    ],
    seasonalSchedules: [
      {
        season: "Summer (Holi to Diwali)",
        morning: "5:00 AM – 12:00 PM",
        evening: "4:00 PM – 9:00 PM",
        aartiNotes: "Airy gardens provide a relaxing leg-stretch between Mathura and Vrindavan.",
      },
      {
        season: "Winter (Diwali to Holi)",
        morning: "5:30 AM – 12:00 PM",
        evening: "3:30 PM – 8:30 PM",
        aartiNotes: "Quiet mid-morning light brings out the carved pink sandstone relief.",
      },
    ],
    overview: [
      "Sitting gracefully right beside the Mathura–Vrindavan road, Gita Mandir (popularly known as Birla Mandir) makes the most convenient en-route pilgrimage stop between the two sacred towns. Constructed in warm red sandstone by the Birla family, the shrine preserves all eighteen chapters of the Bhagavad Gita engraved across its marble pillars, courtyard walls, and soaring Gita Stambh tower.",
    ],
    sections: [
      {
        id: "highlight",
        heading: "What Not to Miss",
        paragraphs: [
          "Look inside the manicured garden court for the commanding white-marble sculpture of Krishna driving Arjuna's chariot on the field of Kurukshetra, alongside the richly frescoed main shrine housing Lakshmi-Narayan and Sita-Ram.",
        ],
      },
    ],
    insiderTips: [
      "Stop here effortlessly while transferring by cab between Mathura Junction and Vrindavan.",
      "Great stop for senior travelers thanks to wide level grounds and doorstep parking.",
    ],
    nearbyTempleSlugs: ["shri-krishna-janmabhoomi", "dwarkadhish-temple", "prem-mandir"],
    faqs: [
      {
        question: "Where is Gita Mandir located?",
        answer:
          "Gita Mandir sits directly along the Mathura–Vrindavan road, roughly 5 km north of Mathura Junction and 8 km south of central Vrindavan.",
      },
      {
        question: "How much time should I spend at Gita Mandir?",
        answer:
          "About 30 to 45 minutes is plenty to view the main shrine, the chariot sculpture, and the inscribed Gita Stambh pillar.",
      },
    ],
    lastUpdated: "2026-12-20",
  },
];

export function getTempleBySlug(slug: string): Temple | undefined {
  return temples.find((t) => t.slug === slug);
}
