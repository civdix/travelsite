import type { Destination } from "@/types/travel";

export const destinations: Destination[] = [
  {
    slug: "vrindavan",
    name: "Vrindavan",
    subtitle: "The Sacred Forest Town of Radha & Krishna",
    tagline:
      "Over five thousand living temples, sunlit Yamuna ghats, and centuries-old devotional alleys steeped in kirtan.",
    metaTitle: "Vrindavan Travel Guide 2026: Top Temples, Timings & Tips",
    metaDescription:
      "Complete Vrindavan travel guide covering Banke Bihari, Prem Mandir, ISKCON, Nidhivan, summer and winter darshan timings, best seasons, local transport, and pilgrim tips.",
    keywords: [
      "Vrindavan travel guide",
      "places to visit in Vrindavan",
      "Vrindavan temples",
      "Vrindavan tourism",
      "Braj pilgrimage",
    ],
    image: "/images/hero-vrindavan.jpg",
    imageAlt: "Golden sunrise over a carved white marble temple and Yamuna ghats in Vrindavan",
    distanceFromVrindavan: "0 km (Base town)",
    distanceFromMathura: "12 km (25–35 min)",
    idealDuration: "2 to 3 days",
    bestTime: "October to March",
    regionLabel: "Core Braj Circuit",
    coordinates: { lat: 27.5806, lng: 77.7006 },
    highlights: [
      "Banke Bihari Temple & narrow heritage bazaars",
      "Prem Mandir evening illumination & musical fountain",
      "ISKCON Krishna-Balaram Mandir 24-hour kirtan",
      "Evening Yamuna aarti at Keshi Ghat",
      "Sacred groves of Nidhivan and Seva Kunj",
    ],
    quickFacts: [
      { label: "District & State", value: "Mathura, Uttar Pradesh" },
      { label: "Nearest Railhead", value: "Mathura Junction (MTJ) – 12 km" },
      { label: "Nearest Airport", value: "Agra (70 km) / Delhi IGI (160 km)" },
      { label: "Ideal Stay", value: "2–3 nights for unhurried darshan" },
      { label: "Best Walking Window", value: "5:30 AM – 10:30 AM & 4:30 PM – 9:00 PM" },
      { label: "Local Language", value: "Braj Bhasha, Hindi, basic English" },
    ],
    overview: [
      "Resting along a sweeping bend of the Yamuna River in western Uttar Pradesh, Vrindavan is the emotional heart of the Braj region. Unlike monumental museum cities, Vrindavan feels vibrantly alive: conch shells echo before dawn, brass bells ring down narrow sandstone lanes, and the greeting 'Radhe Radhe' replaces ordinary hellos across every shopfront and courtyard.",
      "Historians and devotees alike trace the town's spiritual revival to sixteenth-century saints including Sri Chaitanya Mahaprabhu, the Six Goswamis, Swami Haridas, and Sri Hit Harivansh. Together they uncovered sacred groves and built sandstone shrines that still follow strict daily seva schedules from Mangala Aarti before sunrise until Shayan Aarti after dusk.",
      "For first-time visitors, the secret to experiencing Vrindavan peacefully is pacing. Most temples close between midday and late afternoon, which naturally divides each day into a serene morning darshan window, a restful afternoon break, and an atmospheric evening trail ending at Prem Mandir or Keshi Ghat.",
    ],
    sections: [
      {
        id: "why-visit",
        heading: "What Makes Vrindavan Unforgettable",
        paragraphs: [
          "Vrindavan balances two remarkable worlds. On one side stand the monumental marble complexes of Prem Mandir and ISKCON Vrindavan, welcoming families, international pilgrims, and senior travelers with wide walkways and landscaped courtyards. Half a kilometer away lie the historic red-sandstone shrines of Radha Raman, Radha Vallabh, and Rangnath, where ancestral goswami families have maintained uninterrupted worship for generations.",
          "Walking the 10-kilometer Vrindavan Parikrama path at dawn—especially along the riverfront stretch between Keshi Ghat and Kaliya Ghat—reveals a quieter, contemplative town filled with banyan trees, heritage havelis, and chanting pilgrims.",
        ],
        bullets: [
          "Split your visit between ancient goswami temples in Old Vrindavan and modern marble complexes near Raman Reti.",
          "Schedule Banke Bihari Temple on weekdays or right at opening time to avoid peak weekend bottlenecks.",
          "End at least one evening at Keshi Ghat for the floating diya aarti along the Yamuna.",
        ],
      },
      {
        id: "where-to-stay-base",
        heading: "Choosing Your Base Neighborhood in Vrindavan",
        paragraphs: [
          "Your hotel or ashram location strongly affects how easily you move around town. Raman Reti and Bhaktivedanta Swami Marg offer spacious guest houses, clean vegetarian cafes, reliable auto availability, and easy walking access to ISKCON and Prem Mandir.",
          "Old Vrindavan around Loi Bazaar and Banke Bihari puts you within steps of heritage temples and traditional sweet shops, though taxis cannot enter the inner lanes and evenings are lively.",
        ],
        tip: "If traveling with elderly family members, stay near Raman Reti or Chattikara Road where cars can drop passengers directly at hotel gates.",
      },
      {
        id: "food-and-prasad",
        heading: "Pure Vegetarian Food & Temple Prasad",
        paragraphs: [
          "All of Vrindavan follows a strict sattvic vegetarian tradition—no meat, eggs, or alcohol are served inside the municipal town limits, and many traditional kitchens also avoid onion and garlic.",
          "Be sure to sample Mathura peda, saffron kulhad lassi near Loi Bazaar, crisp morning kachori-sabzi, and the wholesome midday thalis served at Govinda's (ISKCON) and well-regarded ashram bhojanalyas.",
        ],
      },
    ],
    nearbySlugs: ["mathura", "govardhan", "radha-kund", "barsana", "raman-reti"],
    templeSlugs: [
      "banke-bihari-temple",
      "prem-mandir",
      "iskcon-vrindavan",
      "radha-raman-temple",
      "radha-vallabh-temple",
      "nidhivan",
      "rangnath-temple",
    ],
    faqs: [
      {
        question: "How many days are enough to visit Vrindavan comfortably?",
        answer:
          "Two full days allow you to cover all major Vrindavan temples without rushing. If you also want to visit Mathura, Govardhan, Barsana, and Gokul, plan 3 to 4 days.",
      },
      {
        question: "Are mobile phones and cameras allowed inside Vrindavan temples?",
        answer:
          "Most outer courtyards allow phones, while photography is strictly prohibited inside sanctums such as Banke Bihari, Radha Raman, and Nidhivan. Always check signage before entering.",
      },
      {
        question: "Is Vrindavan safe for solo travelers and families?",
        answer:
          "Yes, Vrindavan is widely considered welcoming and safe for families, senior citizens, and solo pilgrims. Stick to well-lit main lanes after 9:00 PM and watch personal items like glasses and phones around monkeys near Banke Bihari and Nidhivan.",
      },
    ],
    lastUpdated: "2026-12-20",
  },
  {
    slug: "mathura",
    name: "Mathura",
    subtitle: "The Sacred Birthplace of Lord Krishna",
    tagline:
      "One of India's seven ancient Sapta Puri cities, anchored by Shri Krishna Janmabhoomi and twenty-five historic Yamuna ghats.",
    metaTitle: "Mathura Travel Guide 2026: Janmabhoomi, Ghats & How to Visit",
    metaDescription:
      "Explore Mathura with our complete pilgrim guide to Shri Krishna Janmabhoomi, Dwarkadhish Temple, Vishram Ghat, Gita Mandir, local food, transport, and day-trip tips.",
    keywords: [
      "Mathura travel guide",
      "places to visit in Mathura",
      "Shri Krishna Janmabhoomi",
      "Vishram Ghat aarti",
      "Mathura tourism",
    ],
    image: "/images/mathura-vishram-ghat.jpg",
    imageAlt: "Historic Vishram Ghat on the Yamuna river in Mathura glowing in golden sunrise light",
    distanceFromVrindavan: "12 km (25–35 min)",
    distanceFromMathura: "0 km (Rail hub)",
    idealDuration: "1 full day",
    bestTime: "October to March",
    regionLabel: "Core Braj Circuit",
    coordinates: { lat: 27.4924, lng: 77.6737 },
    highlights: [
      "Shri Krishna Janmabhoomi Temple & Keshavdev complex",
      "Dwarkadhish Temple's vibrant morning aarti",
      "Sunrise boat ride & evening aarti at Vishram Ghat",
      "Birla-built Gita Mandir with inscribed Bhagavad Gita walls",
      "Mathura Museum's world-renowned Kushana sculptures",
    ],
    quickFacts: [
      { label: "Status", value: "One of the 7 Sapta Puri sacred cities" },
      { label: "Major Junction", value: "Mathura Junction (MTJ) – Delhi–Mumbai main line" },
      { label: "From Delhi", value: "145 km via Yamuna Expressway (~2.5–3 hrs)" },
      { label: "From Agra", value: "58 km via NH-19 (~1 hr 15 min)" },
      { label: "Signature Sweet", value: "Authentic brown Mathura Peda" },
      { label: "Recommended Pace", value: "1 full day paired with Gokul or Vrindavan" },
    ],
    overview: [
      "Standing at the crossroads of ancient North Indian trade routes, Mathura is far older than most visitors realize. Known as one of the seven sacred cities (Sapta Puri) of Hindu tradition, it is revered as the birthplace of Lord Krishna and once flourished as a major center of Buddhist, Jain, and Hindu stone sculpture under the Kushana Empire.",
      "For pilgrims arriving by train from Delhi, Mumbai, Jaipur, or Kolkata, Mathura Junction is the natural gateway to all of Braj. The city's historic core unfolds along a crescent of 25 stone ghats overlooking the Yamuna River, with Vishram Ghat at its ceremonial center.",
      "Because Mathura's major sights are compact, travelers can comfortably experience Shri Krishna Janmabhoomi, Dwarkadhish Temple, Vishram Ghat, and Gita Mandir in a single well-sequenced day before continuing to Vrindavan or Gokul.",
    ],
    sections: [
      {
        id: "ghats-and-heritage",
        heading: "Experiencing Mathura's Living Riverfront",
        paragraphs: [
          "Vishram Ghat is where tradition holds Lord Krishna rested after defeating Kamsa. Arriving just before sunrise rewards you with calm reflective water, wooden rowboats gliding past sandstone archways, and far quieter surroundings than the evening rush.",
          "Return at sunset for the synchronized Yamuna aarti, when rows of oil lamps illuminate the stepped terrace and priests offer evening chants across the river.",
        ],
        bullets: [
          "Combine Dwarkadhish Temple with a 5-minute walk to Vishram Ghat through the lively heritage bazaar.",
          "Visit the Government Museum Mathura (closed Mondays) to see ancient red-sandstone sculptures spanning 2,000+ years.",
          "Leave electronics, belts, and smartwatches in safe free lockers before entering Shri Krishna Janmabhoomi.",
        ],
      },
      {
        id: "planning-time",
        heading: "Smart Routing Between Mathura and Vrindavan",
        paragraphs: [
          "Most travelers visit Mathura on their arrival or departure day because Mathura Junction connects directly to express trains across India. From the station, reliable autos and app-based cabs reach Shri Krishna Janmabhoomi in 15 minutes and Vrindavan in 30–35 minutes.",
        ],
        tip: "Pre-agree auto fares or book a fixed-rate electric auto from outside Mathura Junction's prepaid booth to avoid overcharging during peak festival days.",
      },
    ],
    nearbySlugs: ["vrindavan", "gokul", "govardhan", "raman-reti"],
    templeSlugs: [
      "shri-krishna-janmabhoomi",
      "dwarkadhish-temple",
      "gita-mandir",
      "prem-mandir",
    ],
    faqs: [
      {
        question: "How far is Mathura Junction from Vrindavan?",
        answer:
          "Mathura Junction is approximately 12 km from Vrindavan, taking 25 to 35 minutes by taxi, auto-rickshaw, or e-rickshaw depending on traffic.",
      },
      {
        question: "Can I leave luggage at Mathura Junction while visiting temples?",
        answer:
          "Yes, Mathura Junction offers a cloakroom facility for passengers with valid train tickets, and several verified luggage facilities operate near the main exit.",
      },
      {
        question: "What is the best time to visit Shri Krishna Janmabhoomi?",
        answer:
          "Early morning (7:00 AM–9:30 AM) or late afternoon (4:30 PM–6:30 PM) offers smoother security lines and cooler marble courtyards.",
      },
    ],
    lastUpdated: "2026-12-20",
  },
  {
    slug: "govardhan",
    name: "Govardhan",
    subtitle: "The Sacred Hill of the 21 km Parikrama",
    tagline:
      "A timeless pilgrimage town wrapped around the venerated Giriraj Hill, famed for devotional parikrama walks and historic sandstone tanks.",
    metaTitle: "Govardhan Travel Guide: Parikrama Route, Temples & Tips",
    metaDescription:
      "Plan your Govardhan Hill pilgrimage with complete 21 km parikrama route details, Daan Ghati Temple timings, Radha Kund & Kusum Sarovar stops, and transport advice.",
    keywords: [
      "Govardhan Parikrama guide",
      "Govardhan travel guide",
      "Daan Ghati temple",
      "Giriraj Ji parikrama distance",
      "Govardhan from Vrindavan",
    ],
    image: "/images/govardhan-kusum-sarovar.jpg",
    imageAlt: "Sacred sandstone pavilions and stepped ghats near Govardhan mirrored in emerald water",
    distanceFromVrindavan: "26 km (45–55 min)",
    distanceFromMathura: "23 km (40–50 min)",
    idealDuration: "Half day to 1 full day",
    bestTime: "October to March",
    regionLabel: "Western Braj Circuit",
    coordinates: { lat: 27.4954, lng: 77.4648 },
    highlights: [
      "21 km Govardhan Parikrama (walking or e-rickshaw circuit)",
      "Daan Ghati & Mukharvind Shila darshan",
      "Mansi Ganga sacred lake & evening lamps",
      "Kusum Sarovar heritage chhatris",
      "Radha Kund & Shyam Kund twin sacred ponds",
    ],
    quickFacts: [
      { label: "Full Parikrama Length", value: "~21 km (14 km Badi + 7 km Chhoti)" },
      { label: "Walking Time", value: "5–7 hours at steady pilgrim pace" },
      { label: "E-Rickshaw Option", value: "2.5–3.5 hours for seniors & families" },
      { label: "Key Shrines", value: "Daan Ghati, Haridev, Mukharvind, Jatipura" },
      { label: "Sacred Offerings", value: "Milk abhishek & Giriraj Ji parikrama" },
      { label: "Distance from Vrindavan", value: "26 km via Radhakund Road" },
    ],
    overview: [
      "Rising gently above the plains of western Braj, Govardhan Hill—affectionately addressed as Giriraj Ji—is worshipped not merely as a landmark but as a living manifestation of Krishna himself. According to the Bhagavata Purana, young Krishna lifted the hill on his little finger for seven days to shelter the residents of Braj from torrential storms.",
      "Every day, thousands of devotees perform the 21-kilometer Govardhan Parikrama, traditionally clockwise, passing ancient ponds, shaded rest pavilions, milk-offering shrines, and the architectural jewel of Kusum Sarovar.",
      "Whether you walk barefoot in contemplative silence before dawn or hire a clean battery-operated e-rickshaw with elderly relatives, Govardhan leaves a deeply grounding impression unlike anywhere else in India.",
    ],
    sections: [
      {
        id: "parikrama-options",
        heading: "Understanding the Badi & Chhoti Parikrama",
        paragraphs: [
          "The full circuit is divided into two sections centered around Daan Ghati Temple. The Badi (outer) Parikrama spans roughly 14 km and covers Mansi Ganga, Kusum Sarovar, Radha Kund, and Govind Kund. The Chhoti (inner) Parikrama covers roughly 7 km around Jatipura, Punchari ka Lautha, and Mukharvind.",
        ],
        bullets: [
          "Start by 5:00 AM between March and October to finish the walk before midday heat.",
          "Carry a reusable water bottle, light cotton shawl, socks (optional for hot stone), and small change for prasad.",
          "On Guru Purnima, Ekadashi, and Govardhan Puja, expect massive crowds and restricted vehicle entry.",
        ],
      },
      {
        id: "key-stops",
        heading: "Must-Stop Sanctuaries Along the Route",
        paragraphs: [
          "Stop at Kusum Sarovar for quiet photography and architectural reflection, offer respects at the twin lakes of Radha Kund and Shyam Kund, and pause at Mukharvind in Jatipura—the traditional spot for milk offerings to Giriraj Ji.",
        ],
        tip: "If taking an e-rickshaw parikrama, agree clearly on the full 21 km circuit, number of stops, and total fare before departing Daan Ghati.",
      },
    ],
    nearbySlugs: ["kusum-sarovar", "radha-kund", "barsana", "mathura", "vrindavan"],
    templeSlugs: ["banke-bihari-temple", "prem-mandir", "radha-raman-temple"],
    faqs: [
      {
        question: "How long does the full Govardhan Parikrama take on foot?",
        answer:
          "The full 21 km parikrama typically takes 5 to 7 hours on foot depending on walking speed and time spent at Radha Kund, Kusum Sarovar, and Jatipura.",
      },
      {
        question: "Is there an e-rickshaw option for senior citizens?",
        answer:
          "Yes, shared and private e-rickshaws operate along the paved outer parikrama road, making the circuit accessible for seniors, families with toddlers, and travelers short on time.",
      },
      {
        question: "Can I combine Govardhan, Radha Kund, and Kusum Sarovar in one trip?",
        answer:
          "Yes. Both Radha Kund and Kusum Sarovar lie directly on the Govardhan Parikrama route and are naturally visited together in a single half-day excursion from Vrindavan or Mathura.",
      },
    ],
    lastUpdated: "2026-12-20",
  },
  {
    slug: "barsana",
    name: "Barsana",
    subtitle: "The Hilltop Home of Shri Radha Rani",
    tagline:
      "Pink sandstone domes rising above Bhanugarh Hill, famous for sweeping sunset vistas and the world-renowned Lathmar Holi.",
    metaTitle: "Barsana Travel Guide: Radha Rani Temple, Timings & Holi Tips",
    metaDescription:
      "Visit Barsana with our complete guide to Shriji Radha Rani Temple, ropeway & steps, timings, Lathmar Holi dates and tips, and how to pair Barsana with Nandgaon.",
    keywords: [
      "Barsana travel guide",
      "Radha Rani temple Barsana timings",
      "Barsana ropeway",
      "Lathmar Holi Barsana",
      "Vrindavan to Barsana distance",
    ],
    image: "/images/barsana-temple.jpg",
    imageAlt: "Radha Rani Temple perched atop Bhanugarh hill in Barsana under glowing sunset skies",
    distanceFromVrindavan: "43 km (1 hr 15 min)",
    distanceFromMathura: "48 km (1 hr 20 min)",
    idealDuration: "Half day (paired with Nandgaon)",
    bestTime: "October to March (plus Holi)",
    regionLabel: "Northern Braj Circuit",
    coordinates: { lat: 27.6487, lng: 77.3767 },
    highlights: [
      "Shriji (Radha Rani / Ladli Ji) Temple atop Bhanugarh Hill",
      "Panoramic views of Braj plains from the palace terrace",
      "Ropeway facility for effortless hill access",
      "Rangeeli Mahal & Kirti Mandir's intricate marble craft",
      "World-famous Lathmar Holi celebrations in Phalguna",
    ],
    quickFacts: [
      { label: "Distance from Vrindavan", value: "43 km (70–85 min by road)" },
      { label: "Hill Access", value: "~250 stone steps OR passenger ropeway" },
      { label: "Sister Town", value: "Nandgaon (8 km away)" },
      { label: "Signature Festival", value: "Lathmar Holi & Radhashtami" },
      { label: "Typical Morning Hours", value: "5:00 AM – 2:00 PM (seasonal)" },
      { label: "Typical Evening Hours", value: "5:00 PM – 9:00 PM (seasonal)" },
    ],
    overview: [
      "Crowned by the rose-tinted spires of Shri Radha Rani Temple (affectionately known as Ladli Ji Mahal), Barsana is celebrated across Braj as the maternal home of Shri Radha. Perched high on Bhanugarh Hill, the fortress-like sanctuary overlooks terracotta village rooftops, mustard fields in winter, and rocky ridges glowing amber at dusk.",
      "Travelers now enjoy both the traditional climb up roughly 250 broad stone steps and a modern ropeway connecting the town base to the upper ridge—making the hilltop darshan comfortably accessible for elders and young children.",
      "Down in the valley, Kirti Mandir offers a peaceful, intricately carved sanctuary dedicated to Radha's childhood, and Rangeeli Mahal anchors the village's joyful spiritual heritage.",
    ],
    sections: [
      {
        id: "barsana-nandgaon-loop",
        heading: "Pairing Barsana & Nandgaon as a Half-Day Excursion",
        paragraphs: [
          "Barsana sits just 8 km from Nandgaon, the childhood hilltop home of Krishna's foster father Nanda Baba. Combining both towns into a single morning or afternoon trip from Vrindavan creates one of the most scenic drives in Uttar Pradesh.",
          "Plan to stop at Kirti Mandir in the valley first, ascend to Shriji Temple in the cooler hours, and conclude at Nandgaon's Nand Bhavan Temple overlooking Pan Sarovar.",
        ],
        tip: "Hold eyeglasses and loose hats securely near the upper terrace steps—Barsana's curious monkeys are quick around snacks and bright accessories.",
      },
      {
        id: "lathmar-holi",
        heading: "Visiting During Lathmar Holi",
        paragraphs: [
          "Held roughly a week before the main Holi bonfire in Rangili Gali, Barsana's Lathmar Holi draws photographers and pilgrims from around the globe. Book accommodation in Mathura or Vrindavan at least two months ahead, wear old full-sleeve cotton clothing, and arrive by early morning before approach roads close to cars.",
        ],
      },
    ],
    nearbySlugs: ["nandgaon", "govardhan", "kusum-sarovar", "vrindavan"],
    templeSlugs: ["prem-mandir", "banke-bihari-temple"],
    faqs: [
      {
        question: "Is there a ropeway at Radha Rani Temple Barsana?",
        answer:
          "Yes, a passenger ropeway operates between the base station and the hilltop temple area, offering a comfortable alternative to climbing the stone steps.",
      },
      {
        question: "How far is Barsana from Vrindavan?",
        answer:
          "Barsana is approximately 43 km northwest of Vrindavan. A private taxi or cab typically takes 1 hour 15 minutes to 1 hour 30 minutes.",
      },
      {
        question: "Can Barsana and Govardhan be visited on the same day?",
        answer:
          "Yes. A full-day private cab loop from Vrindavan can cover Barsana, Nandgaon, Kusum Sarovar, Radha Kund, and Govardhan comfortably between 7:30 AM and 6:30 PM.",
      },
    ],
    lastUpdated: "2026-12-20",
  },
  {
    slug: "nandgaon",
    name: "Nandgaon",
    subtitle: "The Hilltop Sanctuary of Nanda Baba",
    tagline:
      "Quiet pastoral lanes, Pan Sarovar's peaceful steps, and the commanding Nand Bhavan Temple crowning Nandishwar Hill.",
    metaTitle: "Nandgaon Travel Guide: Nand Bhavan Temple, Timings & Route",
    metaDescription:
      "Discover Nandgaon, childhood home of Lord Krishna's father Nanda Baba. Read about Nand Bhavan Temple timings, Pan Sarovar, Ter Kadamba, and combining with Barsana.",
    keywords: [
      "Nandgaon travel guide",
      "Nand Bhavan temple Nandgaon",
      "Pan Sarovar Nandgaon",
      "Barsana to Nandgaon distance",
    ],
    image: "/images/barsana-temple.jpg",
    imageAlt: "Hilltop Braj temple rising above tranquil village hills in warm golden light",
    distanceFromVrindavan: "50 km (1 hr 25 min)",
    distanceFromMathura: "55 km (1 hr 35 min)",
    idealDuration: "2 to 3 hours",
    bestTime: "October to March",
    regionLabel: "Northern Braj Circuit",
    coordinates: { lat: 27.7116, lng: 77.3812 },
    highlights: [
      "Nand Bhavan Temple perched atop Nandishwar Hill",
      "Ter Kadamba ancient grove en route from Barsana",
      "Pan Sarovar lakeside steps & peaceful reflection",
      "Authentic slow-paced village atmosphere",
    ],
    quickFacts: [
      { label: "Distance from Barsana", value: "8 km (15–20 min)" },
      { label: "Distance from Vrindavan", value: "50 km (~1.5 hrs)" },
      { label: "Primary Shrine", value: "Nand Bhavan (Nand Rai Ji Mandir)" },
      { label: "Steps to Summit", value: "~120 gentle wide steps" },
      { label: "Key Festival", value: "Nandgaon Lathmar Holi (day after Barsana)" },
      { label: "Ideal Pairing", value: "Barsana & Kokilavan" },
    ],
    overview: [
      "Only eight kilometers north of Barsana lies Nandgaon, where Lord Krishna's foster father Nanda Baba established his hilltop home overlooking green pastures. Compared to Vrindavan's brisk pace, Nandgaon moves slowly—bells echo across open stone courtyards, cows rest beside village ponds, and views stretch endlessly across the northern Braj countryside.",
      "The centerpiece is Nand Bhavan Temple crowning Nandishwar Hill, housing deities of Krishna, Balaram, Nanda Baba, and Mother Yashoda. Below the hill rests Pan Sarovar, one of Braj's most atmospheric water tanks, alongside the quiet grove of Ter Kadamba where Krishna is remembered as calling home his herd at twilight.",
    ],
    sections: [
      {
        id: "what-to-see",
        heading: "Highlights in and Around Nandgaon",
        paragraphs: [
          "Pause first at Pan Sarovar to take in the broad stone ghats before climbing Nandishwar Hill. Inside Nand Bhavan, note the traditional sandstone colonnades and peaceful courtyard atmosphere—especially enchanting on crisp winter mornings.",
        ],
        bullets: [
          "Stop at Ter Kadamba on the quiet lane linking Barsana and Nandgaon.",
          "Carry water and light snacks, as dining options in Nandgaon are simpler than in Vrindavan.",
          "The day after Barsana's Lathmar Holi, Nandgaon hosts its own reciprocal festival celebration.",
        ],
      },
    ],
    nearbySlugs: ["barsana", "vrindavan", "govardhan"],
    templeSlugs: ["banke-bihari-temple", "radha-raman-temple"],
    faqs: [
      {
        question: "How far is Nandgaon from Barsana?",
        answer:
          "Nandgaon is just 8 km northeast of Barsana, about a 15- to 20-minute drive through rural Braj fields.",
      },
      {
        question: "Is Nandgaon worth visiting alongside Barsana?",
        answer:
          "Absolutely. Because it sits so close to Barsana and receives far fewer crowds, Nandgaon offers one of the most serene, authentic village temple experiences in the entire region.",
      },
    ],
    lastUpdated: "2026-12-20",
  },
  {
    slug: "gokul",
    name: "Gokul",
    subtitle: "The Riverbank Cradle of Krishna's Infancy",
    tagline:
      "Intimate lanes across the Yamuna from Mathura celebrating the tender childhood leelas of Baby Krishna.",
    metaTitle: "Gokul Travel Guide: Nanda Bhavan, Brahmand Ghat & Tips",
    metaDescription:
      "Plan a serene half-day visit to Gokul near Mathura. Discover Chaurasi Khamba, Brahmand Ghat, Thakurani Ghat, Raman Reti pairing, and practical transport tips.",
    keywords: [
      "Gokul travel guide",
      "places to visit in Gokul",
      "Brahmand Ghat Gokul",
      "Chaurasi Khamba Gokul",
      "Mathura to Gokul distance",
    ],
    image: "/images/gokul-raman-reti.jpg",
    imageAlt: "Peaceful golden riverbanks and sacred hermitage grove near Gokul and Raman Reti",
    distanceFromVrindavan: "24 km (45 min)",
    distanceFromMathura: "11 km (25 min)",
    idealDuration: "2 to 3 hours (paired with Raman Reti)",
    bestTime: "October to March",
    regionLabel: "Eastern Yamuna Circuit",
    coordinates: { lat: 27.4368, lng: 77.7219 },
    highlights: [
      "Chaurasi Khamba (84-pillar) ancient Nanda Bhavan",
      "Brahmand Ghat along the serene Yamuna bend",
      "Thakurani Ghat & historic Pushhti Marg temples",
      "Easy pairing with nearby Raman Reti & Dauji",
    ],
    quickFacts: [
      { label: "Distance from Mathura", value: "11 km southeast across the Yamuna" },
      { label: "Distance from Vrindavan", value: "24 km (~45 min)" },
      { label: "Spiritual Focus", value: "Krishna's infancy (Balya Leela)" },
      { label: "Key Heritage Site", value: "Chaurasi Khamba Temple" },
      { label: "Nearby Sanctuary", value: "Raman Reti (3 km away)" },
      { label: "Ideal Time", value: "Morning hours for quiet ghats" },
    ],
    overview: [
      "Across the eastern bank of the Yamuna from Mathura lies Gokul—the humble pastoral hamlet where Vasudeva carried newborn Krishna through the midnight monsoon storm to be raised safely by Nanda Baba and Mother Yashoda.",
      "Gokul's intimate brick lanes feel delightfully unhurried compared to larger pilgrimage hubs. Inside Nanda Bhavan (Chaurasi Khamba), eighty-four richly carved pillars frame stories of baby Krishna's playful miracles. Nearby Brahmand Ghat marks the riverbank spot where Mother Yashoda is said to have glimpsed the entire universe inside her child's mouth.",
    ],
    sections: [
      {
        id: "gokul-itinerary",
        heading: "Best Way to Explore Gokul",
        paragraphs: [
          "Pair Gokul seamlessly with Raman Reti (just 3 km away) on a tranquil morning excursion from Mathura or Vrindavan. Start at Brahmand Ghat before mid-morning heat, visit Chaurasi Khamba and Gokulnath Temple, and unwind amid the sandy hermitage groves of Raman Reti.",
        ],
        tip: "Gokul's inner lanes are narrow—park your car near the main road and explore comfortably by e-rickshaw or on foot.",
      },
    ],
    nearbySlugs: ["raman-reti", "mathura", "vrindavan"],
    templeSlugs: ["shri-krishna-janmabhoomi", "dwarkadhish-temple"],
    faqs: [
      {
        question: "What is the distance between Mathura and Gokul?",
        answer:
          "Gokul is approximately 11 km southeast of Mathura city across the Yamuna bridge, usually a 25-minute drive.",
      },
      {
        question: "What is Chaurasi Khamba in Gokul?",
        answer:
          "Chaurasi Khamba refers to the 84-pillared historic Nanda Bhavan structure in old Gokul, traditionally revered as the home where baby Krishna spent his early infancy.",
      },
    ],
    lastUpdated: "2026-12-20",
  },
  {
    slug: "radha-kund",
    name: "Radha Kund",
    subtitle: "The Most Revered Sacred Ponds of Braj",
    tagline:
      "Twin emerald-hued kunda tanks framed by whitewashed shrines and quiet chanting terraces along the Govardhan circuit.",
    metaTitle: "Radha Kund & Shyam Kund Guide: Significance, Timings & Tips",
    metaDescription:
      "Visit Radha Kund and Shyam Kund near Govardhan with essential pilgrimage guidance, spiritual significance, Kartik snan traditions, etiquette, and distance from Vrindavan.",
    keywords: [
      "Radha Kund guide",
      "Shyam Kund Govardhan",
      "Radha Kund from Vrindavan",
      "Ahoi Ashtami Radha Kund",
    ],
    image: "/images/govardhan-kusum-sarovar.jpg",
    imageAlt: "Quiet reflective sacred water tank framed by heritage sandstone steps in Braj",
    distanceFromVrindavan: "25 km (45 min)",
    distanceFromMathura: "26 km (50 min)",
    idealDuration: "1.5 to 2 hours",
    bestTime: "October to March",
    regionLabel: "Western Braj Circuit",
    coordinates: { lat: 27.5236, lng: 77.4959 },
    highlights: [
      "Twin adjoining lakes of Radha Kund & Shyam Kund",
      "Contemplative morning kirtan & circumambulation walk",
      "Historic samadhi shrines of the Goswamis",
      "Deep spiritual significance during Kartik Masa",
    ],
    quickFacts: [
      { label: "Location", value: "Northern tip of Govardhan Parikrama" },
      { label: "Distance from Vrindavan", value: "25 km (~45 min)" },
      { label: "Circuit Walk", value: "~1.5 km calm walk around both tanks" },
      { label: "Peak Festival", value: "Bahulastami (Ahoi Ashtami) in Kartik" },
      { label: "Atmosphere", value: "Quiet, reflective, deeply devotional" },
      { label: "Nearby Stop", value: "Kusum Sarovar (2 km south)" },
    ],
    overview: [
      "Regarded across Gaudiya Vaishnava literature as the crown jewel of all holy bathing places, Radha Kund and its adjoining twin tank Shyam Kund sit peacefully at the northern arc of Govardhan Hill. Surrounded by modest white shrines, ancient trees, and reciting pilgrims, the twin kunds radiate remarkable stillness—especially in the first hour after sunrise.",
      "Devotees traditionally walk respectfully clockwise around the water edges, offering prayers by sprinkling a few drops of sacred water on the crown of the head (achaman) rather than noisy splashing, maintaining the contemplative dignity of the shrine.",
    ],
    sections: [
      {
        id: "etiquette-and-visit",
        heading: "Respectful Etiquette & Best Time to Visit",
        paragraphs: [
          "Dress modestly covering shoulders and knees, keep voices gentle along the inner walkways, and avoid soap, plastics, or commercial offerings near the steps. Visiting early in the morning allows you to pair Radha Kund with Kusum Sarovar before midday warmth.",
        ],
      },
    ],
    nearbySlugs: ["kusum-sarovar", "govardhan", "vrindavan", "barsana"],
    templeSlugs: ["radha-raman-temple", "iskcon-vrindavan"],
    faqs: [
      {
        question: "How far is Radha Kund from Vrindavan?",
        answer:
          "Radha Kund is roughly 25 km southwest of Vrindavan, taking around 40 to 50 minutes by taxi along Radhakund Road.",
      },
      {
        question: "Can we visit Radha Kund without walking the full Govardhan Parikrama?",
        answer:
          "Yes, cars and taxis drop travelers close to the town entrance, leaving only a short 5-minute walk to the twin sacred ponds.",
      },
    ],
    lastUpdated: "2026-12-20",
  },
  {
    slug: "kusum-sarovar",
    name: "Kusum Sarovar",
    subtitle: "Braj's Most Photogenic Sandstone Monument",
    tagline:
      "Symmetrical Rajput-style chhatris and grand stepped ghats mirrored impeccably in still emerald water near Govardhan.",
    metaTitle: "Kusum Sarovar Govardhan: History, Architecture & Best Photo Time",
    metaDescription:
      "Explore Kusum Sarovar near Govardhan Hill — history of the Jat sandstone chhatris, sunrise reflection photography tips, evening light show, and travel directions.",
    keywords: [
      "Kusum Sarovar Govardhan",
      "Kusum Sarovar timings",
      "Kusum Sarovar architecture",
      "places near Govardhan",
    ],
    image: "/images/govardhan-kusum-sarovar.jpg",
    imageAlt: "Kusum Sarovar sandstone chhatris reflected perfectly in calm emerald water at dawn",
    distanceFromVrindavan: "24 km (40 min)",
    distanceFromMathura: "23 km (40 min)",
    idealDuration: "1 hour",
    bestTime: "Sunrise or Golden Hour (Oct–Mar)",
    regionLabel: "Western Braj Circuit",
    coordinates: { lat: 27.5159, lng: 77.4867 },
    highlights: [
      "Grand 18th-century sandstone chhatri memorials",
      "Mirror-like emerald reflections at sunrise",
      "450-foot square stepped tank framed by kadamba trees",
      "Peaceful evening aarti & heritage lighting",
    ],
    quickFacts: [
      { label: "Location", value: "Between Radha Kund and Govardhan town" },
      { label: "Tank Span", value: "~450 ft long sandstone reservoir" },
      { label: "Architectural Era", value: "18th century (Bharatpur rulers)" },
      { label: "Entry Fee", value: "Free public access" },
      { label: "Best Light", value: "6:00–7:30 AM & 4:45–6:00 PM" },
      { label: "Parking", value: "Available directly outside the main gate" },
    ],
    overview: [
      "Arguably the most visually striking heritage monument in all of Braj, Kusum Sarovar combines sacred legend with breathtaking symmetry. Named after the blossoming flower groves where Radha and her companions once gathered blossoms for Krishna, the grand 450-foot sandstone tank is crowned along its elevated western terrace by a graceful row of domed chhatri pavilions built in the 18th century by the rulers of Bharatpur.",
      "Inside the vaulted ceilings, delicate faded frescoes depict Krishna's life and courtly scenes. At dawn, when the wind sleeps, the entire ochre monument doubles flawlessly across the emerald water below.",
    ],
    sections: [
      {
        id: "photography-and-visit",
        heading: "Visiting & Photography Tips",
        paragraphs: [
          "Arrive at sunrise for calm reflections and soft golden light along the eastern steps, or pause late afternoon on your return from Barsana and Govardhan when the carved sandstone glows deep amber.",
        ],
        tip: "Kusum Sarovar is easily reached by road directly off the Radha Kund–Govardhan highway, making it ideal even for travelers not walking the full parikrama.",
      },
    ],
    nearbySlugs: ["govardhan", "radha-kund", "barsana", "vrindavan"],
    templeSlugs: ["prem-mandir", "iskcon-vrindavan"],
    faqs: [
      {
        question: "Is there an entry fee to visit Kusum Sarovar?",
        answer:
          "No, Kusum Sarovar is open to pilgrims and travelers free of charge throughout the day.",
      },
      {
        question: "What is the best time of day to photograph Kusum Sarovar?",
        answer:
          "Early morning around sunrise and late golden hour just before sunset offer the sharpest mirror reflections and warmest sandstone tones.",
      },
    ],
    lastUpdated: "2026-12-20",
  },
  {
    slug: "raman-reti",
    name: "Raman Reti",
    subtitle: "The Golden Sands of Contemplation",
    tagline:
      "A peaceful sandy sanctuary near Gokul filled with deer enclosures, rustic shrines, peacocks, and meditative forest paths.",
    metaTitle: "Raman Reti Gokul Guide: Timings, History & What to Expect",
    metaDescription:
      "Visit Raman Reti near Gokul and Mathura — serene sacred sands, Karshni Ashram, peacock groves, ideal visiting hours, and pairing tips with Gokul.",
    keywords: [
      "Raman Reti Gokul",
      "Raman Reti timings",
      "Raman Reti Mathura distance",
      "Karshni Ashram Raman Reti",
    ],
    image: "/images/gokul-raman-reti.jpg",
    imageAlt: "Golden sacred sands, hermitage cottages, and morning mist at Raman Reti near Gokul",
    distanceFromVrindavan: "26 km (50 min)",
    distanceFromMathura: "13 km (30 min)",
    idealDuration: "1 to 2 hours",
    bestTime: "October to March",
    regionLabel: "Eastern Yamuna Circuit",
    coordinates: { lat: 27.4209, lng: 77.7235 },
    highlights: [
      "Soft golden sands revered as Krishna's playground",
      "Serene Karshni Ashram & quiet shaded courtyards",
      "Spotted deer park & roaming peacocks",
      "Gentle, uncrowded retreat ideal for families",
    ],
    quickFacts: [
      { label: "Location", value: "3 km south of Gokul, across the Yamuna" },
      { label: "Distance from Mathura", value: "13 km (~30 min)" },
      { label: "Typical Hours", value: "5:00 AM – 12:00 PM & 4:00 PM – 8:00 PM" },
      { label: "Entry Fee", value: "Free" },
      { label: "Atmosphere", value: "Tranquil, shady, child-friendly" },
      { label: "Ideal Pairing", value: "Gokul & Brahmand Ghat" },
    ],
    overview: [
      "Quietly tucked along the sandy river bend south of Gokul, Raman Reti ('delightful sands') is cherished as the tranquil meadow where young Krishna played barefoot with his childhood friends. Unlike bustling city temples, here the rhythm is set by rustling leaves, birdsong, and the soft crunch of fine Yamuna sand beneath your feet.",
      "Anchored by the meticulously kept Karshni Ashram, shaded deer enclosures, thatched hermitage huts, and evening bhajan circles, Raman Reti is one of the most restorative stops anywhere on the Mathura–Vrindavan circuit—especially for families with young children and travelers seeking quiet reflection.",
    ],
    sections: [
      {
        id: "visiting-tips",
        heading: "Making the Most of Raman Reti",
        paragraphs: [
          "Walk barefoot across the cool shaded sands in early morning, spend a calm half hour inside the ashram temple, and stroll past the deer grove before heading to nearby Gokul and Brahmand Ghat.",
        ],
        tip: "Sand warms noticeably after 10:30 AM in spring and summer—morning visits between 6:30 AM and 9:30 AM are far more comfortable.",
      },
    ],
    nearbySlugs: ["gokul", "mathura", "vrindavan"],
    templeSlugs: ["shri-krishna-janmabhoomi", "dwarkadhish-temple"],
    faqs: [
      {
        question: "How do I reach Raman Reti from Mathura Junction?",
        answer:
          "Raman Reti is about 13 km from Mathura Junction across the Yamuna bridge. Private cabs and autos reach the ashram gate in around 30 minutes.",
      },
      {
        question: "Is Raman Reti suitable for children and senior citizens?",
        answer:
          "Yes. Its level shaded pathways, calm atmosphere, roaming peacocks, and deer sanctuary make it one of the most senior- and family-friendly sites near Mathura.",
      },
    ],
    lastUpdated: "2026-12-20",
  },
];

export function getDestinationBySlug(slug: string): Destination | undefined {
  return destinations.find((d) => d.slug === slug);
}
