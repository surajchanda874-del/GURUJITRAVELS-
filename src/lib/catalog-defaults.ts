import { CompanyContent, Destination, GalleryImage, HeroContent, TourPackage } from "./types";

export const SITE_BRAND = {
  name: "GURUJI TRAVELS",
  tagline: "YOUR JOURNEY, OUR RESPONSIBILITY.",
  focus: "DARJEELING | SIKKIM | NEPAL | BHUTAN",
  phoneDisplay: "+91 9382914589",
  phoneHref: "tel:+919382914589",
  secondaryPhoneDisplay: "+91 9932055203",
  secondaryPhoneHref: "tel:+919932055203",
  phonesCombinedDisplay: "+91 9382914589 / +91 9932055203",
  whatsappNumber: "919382914589",
  email: "rajchanda537@gmail.com",
  emailHref: "mailto:rajchanda537@gmail.com",
  address: "NJP Station Road, Siliguri, West Bengal, India",
  mapsQueryUrl:
    "https://www.google.com/maps/search/?api=1&query=NJP+Station+Road+Siliguri+West+Bengal+India",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=NJP+Station+Road,+Siliguri,+West+Bengal,+India&output=embed",
} as const;

export const DEFAULT_HERO_CONTENT: HeroContent = {
  eyebrow: "DARJEELING  |  SIKKIM  |  NEPAL  |  BHUTAN",
  headline: "GURUJI TRAVELS",
  tagline: "YOUR JOURNEY, OUR RESPONSIBILITY.",
  subheadline:
    "Thoughtfully planned Himalayan journeys from NJP Station Road, Siliguri. Private road transfers, flexible itineraries, and transparent custom quotes tailored to your travel dates.",
};

export const DEFAULT_COMPANY_CONTENT: CompanyContent = {
  brandName: SITE_BRAND.name,
  tagline: SITE_BRAND.tagline,
  focus: SITE_BRAND.focus,
  phone: SITE_BRAND.phoneDisplay,
  secondaryPhone: SITE_BRAND.secondaryPhoneDisplay,
  whatsapp: SITE_BRAND.whatsappNumber,
  email: SITE_BRAND.email,
  address: SITE_BRAND.address,
  officeHours: "Contact us on Phone or WhatsApp for current desk timings",
  intro:
    "Located on NJP Station Road in Siliguri — the natural gateway to the Eastern Himalayas — Guruji Travels plans comfortable, personalized tours across Darjeeling, Sikkim, Nepal, and Bhutan.",
  mission:
    "To make every Himalayan journey clear, comfortable, and well-coordinated by providing honest guidance, dependable transfers, and itineraries built around each traveller's pace and budget.",
};

export const DEFAULT_DESTINATIONS: Destination[] = [
  {
    id: "dest-darjeeling",
    slug: "darjeeling",
    name: "Darjeeling",
    region_label: "West Bengal, Eastern Himalayas",
    short_description:
      "Emerald tea estates, the iconic UNESCO Toy Train, misty ridge viewpoints, and sweeping Kanchenjunga sunrises.",
    overview:
      "Perched in the foothills of the Eastern Himalayas in West Bengal, Darjeeling is renowned for its aromatic tea gardens, colonial-era charm, lively Chowrasta Mall, and panoramic views of Mount Kanchenjunga. Easily reached from NJP Railway Station and Bagdogra Airport via scenic mountain roads, it is a classic getaway for families, couples, and first-time hill travellers.",
    hero_image_url: "/images/darjeeling-main.jpg",
    best_time_to_visit:
      "March to May and October to December offer the clearest mountain views and pleasant weather. Winter mornings are crisp and cold; monsoon (June to September) brings lush mist and frequent rain.",
    recommended_duration: "2 Nights / 3 Days to 4 Nights / 5 Days",
    travel_info:
      "Nearest railhead: New Jalpaiguri (NJP) — approx. 70 km (2.5 to 3.5 hours by road depending on traffic and route). Nearest airport: Bagdogra (IXB). Common scenic routes include Rohini Road, Kurseong (Hill Cart Road), and Mirik.",
    attractions: [
      "Tiger Hill Sunrise Point",
      "Batasia Loop & War Memorial",
      "Darjeeling Himalayan Railway (Toy Train)",
      "Padmaja Naidu Himalayan Zoological Park",
      "Himalayan Mountaineering Institute",
      "Peace Pagoda & Japanese Temple",
      "Happy Valley Tea Estate",
      "Mall Road (Chowrasta)",
      "Rock Garden & Ganga Maya Park",
      "Mirik Lake (optional excursion)",
    ],
    highlights: [
      "Kanchenjunga sunrise views from Tiger Hill",
      "Tea garden walks & hillside viewpoints",
      "Private NJP / Bagdogra road transfers",
      "Optional Mirik Lake & Pashupati border trip",
    ],
    gallery_urls: [
      "/images/darjeeling-main.jpg",
      "/images/darjeeling-train.jpg",
      "/images/hero-himalayas.jpg",
    ],
    sort_order: 1,
    is_featured: true,
    is_active: true,
  },
  {
    id: "dest-sikkim",
    slug: "sikkim",
    name: "Sikkim",
    region_label: "Northeast India, Eastern Himalayas",
    short_description:
      "Glacial high-altitude lakes, serene Tibetan monasteries, alpine valleys in North Sikkim, and dramatic mountain passes.",
    overview:
      "Tucked beside Mount Kanchenjunga, Sikkim combines vibrant Buddhist heritage with pristine alpine landscapes. From Gangtok's lively MG Marg and monasteries to the glacial waters of Tsomgo Lake, the dramatic flower-lined meadows of North Sikkim, and the tranquil ridge town of Pelling, every circuit offers distinct scenery and memorable mountain drives.",
    hero_image_url: "/images/sikkim-main.jpg",
    best_time_to_visit:
      "March to May (spring rhododendrons and clear skies) and October to December (crisp views of Kanchenjunga). High-altitude North Sikkim and Nathula Pass can experience snow closures during peak winter.",
    recommended_duration: "3 Nights / 4 Days to 6 Nights / 7 Days (customizable)",
    travel_info:
      "Nearest railhead: New Jalpaiguri (NJP) — approx. 120 km to Gangtok (4 to 5 hours by road). Protected Area Permits (PAP) are required for Tsomgo Lake, Nathula Pass, Lachung, and Lachen — carry valid government photo ID and passport-size photographs. Foreign nationals have separate permit rules.",
    attractions: [
      "MG Marg, Gangtok",
      "Tsomgo (Changu) Lake",
      "Baba Harbhajan Singh Mandir",
      "Nathula Pass (subject to permit & availability)",
      "Rumtek Monastery",
      "Enchey Monastery & Namgyal Institute of Tibetology",
      "Yumthang Valley & Lachung",
      "Lachen & Gurudongmar Lake",
      "Pemayangtse Monastery, Pelling",
      "Khecheopalri Lake & Skywalk, Pelling",
    ],
    highlights: [
      "Protected Area Permit documentation guidance",
      "Private hill-experienced drivers from NJP / Bagdogra",
      "Flexible East, West & North Sikkim circuits",
      "Tailored pacing for families, couples & groups",
    ],
    gallery_urls: [
      "/images/sikkim-main.jpg",
      "/images/sikkim-north.jpg",
      "/images/hero-himalayas.jpg",
    ],
    sort_order: 2,
    is_featured: true,
    is_active: true,
  },
  {
    id: "dest-nepal",
    slug: "nepal",
    name: "Nepal",
    region_label: "Kathmandu Valley & Annapurna Region",
    short_description:
      "Timeless heritage stupas, lakeside Himalayan views in Pokhara, vibrant markets, and majestic mountain panoramas.",
    overview:
      "Nepal welcomes travellers with living temple architecture, warm mountain hospitality, and towering Himalayan vistas. Whether exploring the UNESCO heritage squares and stupas of Kathmandu Valley, unwinding by Phewa Lake beneath the Annapurna massif in Pokhara, or crafting a cross-border journey from Siliguri / Bagdogra, Guruji Travels helps coordinate smooth, comfortable itineraries.",
    hero_image_url: "/images/nepal-main.jpg",
    best_time_to_visit:
      "October to December (clear autumn mountain views) and March to May (warm days and blooming hills). Winter is cool and clear in valleys; summer brings monsoon showers.",
    recommended_duration: "3 Nights / 4 Days to 6 Nights / 7 Days (customizable)",
    travel_info:
      "Indian nationals can travel via Kathmandu (Tribhuvan International Airport) or land border crossings (e.g., Kakarbhitta near Siliguri / Panitanki) with valid government-issued identity documents such as Voter ID or Passport (verify latest entry regulations before departure). Bagdogra / NJP road transfers to the border can be arranged.",
    attractions: [
      "Pashupatinath Temple, Kathmandu",
      "Boudhanath Stupa",
      "Swayambhunath (Monkey Temple)",
      "Kathmandu Durbar Square & Patan",
      "Phewa Lake Boating, Pokhara",
      "Sarangkot Sunrise Viewpoint",
      "Davis Falls & Gupteshwor Mahadev Cave",
      "World Peace Pagoda, Pokhara",
      "Nagarkot Sunrise Ridge (optional)",
    ],
    highlights: [
      "UNESCO heritage sightseeing in Kathmandu Valley",
      "Relaxed lakeside stays in Pokhara",
      "Siliguri / Panitanki border transfer coordination",
      "Custom plans for families, pilgrims & groups",
    ],
    gallery_urls: [
      "/images/nepal-main.jpg",
      "/images/nepal-kathmandu.jpg",
      "/images/hero-himalayas.jpg",
    ],
    sort_order: 3,
    is_featured: true,
    is_active: true,
  },
  {
    id: "dest-bhutan",
    slug: "bhutan",
    name: "Bhutan",
    region_label: "Thimphu, Paro & Punakha",
    short_description:
      "Cliffside monasteries, fortress dzongs, pine-filled valleys, high mountain passes, and serene Himalayan culture.",
    overview:
      "Known as the Land of the Thunder Dragon, Bhutan blends dramatic forested valleys, vibrant Buddhist heritage, traditional wooden architecture, and tranquil mountain passes. Easily connected overland from Siliguri / NJP / Bagdogra via the Jaigaon–Phuentsholing border, Bhutan offers unforgettable journeys through Thimphu, Punakha, Paro, and Phobjikha.",
    hero_image_url: "/images/sikkim-north.jpg",
    best_time_to_visit:
      "March to May (spring blossoms and clear skies) and September to November (crisp mountain air and vibrant cultural festivals). Winter offers clear views with cold nights; June to August brings monsoon rain.",
    recommended_duration: "4 Nights / 5 Days to 6 Nights / 7 Days (customizable)",
    travel_info:
      "Land entry from Siliguri / NJP / Bagdogra via Jaigaon–Phuentsholing border (approx. 4–5 hours by road to Jaigaon), or fly to Paro International Airport. Indian nationals require valid Passport or Voter ID, entry permits, and applicable Sustainable Development Fee (SDF) as per current Bhutan government regulations — verify latest rules before departure.",
    attractions: [
      "Paro Taktsang (Tiger's Nest Monastery)",
      "Punakha Dzong & Suspension Bridge",
      "Dochula Pass (108 Chortens)",
      "Buddha Dordenma Statue, Thimphu",
      "Tashichho Dzong & Memorial Chorten",
      "Rinpung Dzong & National Museum, Paro",
      "Chele La Pass (optional excursion)",
      "Chimi Lhakhang (Fertility Temple)",
      "Phobjikha Valley & Gangtey Monastery",
    ],
    highlights: [
      "Jaigaon / Phuentsholing pickup & transfer coordination",
      "Guidance on Bhutan entry permits & required ID documents",
      "Scenic drives across Dochula Pass & valley rivers",
      "Private vehicle & custom pacing for families & groups",
    ],
    gallery_urls: [
      "/images/sikkim-north.jpg",
      "/images/hero-himalayas.jpg",
      "/images/sikkim-main.jpg",
    ],
    sort_order: 4,
    is_featured: true,
    is_active: true,
  },
];

export const DEFAULT_PACKAGES: TourPackage[] = [
  {
    id: "pkg-darjeeling-2n3d",
    slug: "darjeeling-2n-3d",
    destination_slug: "darjeeling",
    name: "Darjeeling Escape — 2 Nights / 3 Days",
    duration: "2 Nights / 3 Days",
    nights: 2,
    days: 3,
    price: null,
    currency: "INR",
    price_label: "Price on Request",
    summary:
      "A crisp weekend retreat covering NJP/Bagdogra transfer, Tiger Hill sunrise, iconic Darjeeling sights, and Mall Road.",
    highlights: [
      "Private pickup & drop from NJP / Bagdogra",
      "Tiger Hill sunrise & Batasia Loop",
      "Darjeeling local sightseeing circuit",
      "Evening leisure at Chowrasta Mall",
    ],
    itinerary: [
      {
        day: 1,
        title: "NJP / Bagdogra to Darjeeling",
        description:
          "Meet our driver at NJP Station or Bagdogra Airport and drive uphill to Darjeeling through winding tea-estate roads. Check in at your hotel and enjoy an evening stroll along Mall Road (Chowrasta). Overnight in Darjeeling.",
      },
      {
        day: 2,
        title: "Tiger Hill Sunrise & Local Sightseeing",
        description:
          "Early morning drive to Tiger Hill for sunrise over Kanchenjunga (weather permitting). Visit Ghoom Monastery and Batasia Loop on the return. After breakfast, cover Himalayan Mountaineering Institute, Zoological Park (closed Thursdays), Tenzing Rock, Peace Pagoda, and a tea estate viewpoint. Overnight in Darjeeling.",
      },
      {
        day: 3,
        title: "Departure to NJP / Bagdogra",
        description:
          "After breakfast, check out and drive back down to NJP Railway Station or Bagdogra Airport for your onward journey.",
      },
    ],
    inclusions: [
      "Private vehicle transfers (NJP/Bagdogra round trip)",
      "Hotel accommodation as selected during enquiry",
      "Meal plan as agreed in final quotation",
      "Local sightseeing as per itinerary",
      "Driver allowance, toll & parking charges",
    ],
    exclusions: [
      "Airfare / train tickets",
      "Entry tickets, camera fees & Toy Train joyride tickets",
      "Meals not specified & personal expenses",
      "Optional excursions & travel insurance",
      "Anything not explicitly listed in inclusions",
    ],
    gallery_urls: ["/images/darjeeling-main.jpg", "/images/darjeeling-train.jpg", "/images/hero-himalayas.jpg"],
    cover_image_url: "/images/darjeeling-main.jpg",
    is_featured: true,
    is_active: true,
    sort_order: 1,
  },
  {
    id: "pkg-darjeeling-3n4d",
    slug: "darjeeling-3n-4d",
    destination_slug: "darjeeling",
    name: "Classic Darjeeling — 3 Nights / 4 Days",
    duration: "3 Nights / 4 Days",
    nights: 3,
    days: 4,
    price: null,
    currency: "INR",
    price_label: "Price on Request",
    summary:
      "A balanced Darjeeling tour pairing classic hill sightseeing with a relaxed Mirik Lake excursion and tea garden time.",
    highlights: [
      "Tiger Hill sunrise & Batasia Loop",
      "Full-day Darjeeling sightseeing",
      "Day trip to Mirik Lake & pine forests",
      "Comfortable private hill vehicle",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Darjeeling",
        description:
          "Transfer from NJP Railway Station or Bagdogra Airport to Darjeeling. Check in, unwind, and spend the evening browsing local cafes and shops around Chowrasta.",
      },
      {
        day: 2,
        title: "Tiger Hill & Darjeeling Heritage Tour",
        description:
          "Early morning Tiger Hill sunrise visit followed by Ghoom Monastery and Batasia Loop. Later visit Padmaja Naidu Zoo, HMI, Japanese Temple, Peace Pagoda, Tenzing Rock, and a local tea estate.",
      },
      {
        day: 3,
        title: "Mirik Lake Excursion",
        description:
          "Scenic full-day excursion to Mirik Lake and Gopaldhara tea viewpoints. Enjoy peaceful lakeside walks and optional boating (at direct cost) before returning to Darjeeling.",
      },
      {
        day: 4,
        title: "Check-out & Drop to NJP / Bagdogra",
        description:
          "Enjoy breakfast with mountain air, check out, and transfer smoothly back to NJP or Bagdogra.",
      },
    ],
    inclusions: [
      "Private vehicle transfers & sightseeing",
      "3 nights hotel stay (tier selected during quote)",
      "Meal plan as confirmed in final booking",
      "Driver allowance, tolls & parking",
    ],
    exclusions: [
      "Train / flight fares",
      "Monument entry tickets, boating & Toy Train tickets",
      "Personal expenses, tips & laundry",
      "Meals not specified in the quote",
    ],
    gallery_urls: ["/images/darjeeling-train.jpg", "/images/darjeeling-main.jpg", "/images/hero-himalayas.jpg"],
    cover_image_url: "/images/darjeeling-train.jpg",
    is_featured: true,
    is_active: true,
    sort_order: 2,
  },
  {
    id: "pkg-darjeeling-4n5d",
    slug: "darjeeling-4n-5d",
    destination_slug: "darjeeling",
    name: "Leisure Darjeeling — 4 Nights / 5 Days",
    duration: "4 Nights / 5 Days",
    nights: 4,
    days: 5,
    price: null,
    currency: "INR",
    price_label: "Price on Request",
    summary:
      "An unhurried Himalayan holiday with extra time for Rock Garden, tea tasting, Mirik, and optional offbeat stops.",
    highlights: [
      "Relaxed pace suited for families & couples",
      "Tiger Hill, Batasia Loop & Peace Pagoda",
      "Mirik Lake & Gopaldhara viewpoints",
      "Rock Garden & leisure café day",
    ],
    itinerary: [
      {
        day: 1,
        title: "NJP / Bagdogra to Darjeeling",
        description:
          "Private transfer from NJP / Bagdogra to Darjeeling. Check in and spend a calm evening around Mall Road.",
      },
      {
        day: 2,
        title: "Tiger Hill Sunrise & Classic Sights",
        description:
          "Catch sunrise at Tiger Hill, visit Ghoom Monastery and Batasia Loop, then cover HMI, Zoo, Peace Pagoda, and tea gardens.",
      },
      {
        day: 3,
        title: "Rock Garden & Local Leisure",
        description:
          "Explore Rock Garden and Ganga Maya Park, followed by free afternoon time for Darjeeling tea shopping or an optional Toy Train joyride.",
      },
      {
        day: 4,
        title: "Mirik Lake Day Trip",
        description:
          "Scenic drive through pine-lined hills to Mirik Lake, tea viewpoints, and optional Pashupati market visit on the Nepal border (as permitted).",
      },
      {
        day: 5,
        title: "Departure Transfer",
        description:
          "After breakfast, depart for NJP Station or Bagdogra Airport with memorable views along the descent.",
      },
    ],
    inclusions: [
      "Private vehicle for all listed transfers & sightseeing",
      "4 nights accommodation as confirmed",
      "Meal plan per finalized quotation",
      "Driver charges, tolls & parking",
    ],
    exclusions: [
      "Rail / air fares",
      "Activity, Toy Train & entry fees",
      "Personal expenses & optional excursions",
      "Anything not explicitly included",
    ],
    gallery_urls: ["/images/hero-himalayas.jpg", "/images/darjeeling-main.jpg", "/images/darjeeling-train.jpg"],
    cover_image_url: "/images/hero-himalayas.jpg",
    is_featured: false,
    is_active: true,
    sort_order: 3,
  },
  {
    id: "pkg-sikkim-gangtok",
    slug: "sikkim-gangtok-tour",
    destination_slug: "sikkim",
    name: "Gangtok City & Culture Tour",
    duration: "2 Nights / 3 Days",
    nights: 2,
    days: 3,
    price: null,
    currency: "INR",
    price_label: "Price on Request",
    summary:
      "Discover Gangtok's peaceful Tibetan monasteries, panoramic ropeway views, and lively MG Marg promenade.",
    highlights: [
      "NJP / Bagdogra to Gangtok transfers",
      "Rumtek & Enchey monasteries",
      "Namgyal Institute of Tibetology & Do Drul Chorten",
      "Evening leisure on MG Marg",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Gangtok",
        description:
          "Pickup from NJP / Bagdogra and scenic drive along the Teesta River to Gangtok. Check in and relax at MG Marg in the evening.",
      },
      {
        day: 2,
        title: "Gangtok Local Sightseeing",
        description:
          "Full-day local circuit covering Rumtek Monastery, Namgyal Institute of Tibetology, Do Drul Chorten, Enchey Monastery, Ganesh Tok, Hanuman Tok, Tashi Viewpoint, and Bakthang Waterfall.",
      },
      {
        day: 3,
        title: "Departure to NJP / Bagdogra",
        description:
          "Breakfast at hotel and smooth return transfer to NJP Station or Bagdogra Airport.",
      },
    ],
    inclusions: [
      "Private transfers & Gangtok sightseeing vehicle",
      "Hotel accommodation as finalized",
      "Meal plan as specified in final quote",
      "Driver allowance & parking",
    ],
    exclusions: [
      "Ropeway tickets & entry fees",
      "Train / air tickets",
      "Personal expenses & meals not mentioned",
      "Optional day excursions",
    ],
    gallery_urls: ["/images/sikkim-main.jpg", "/images/sikkim-north.jpg"],
    cover_image_url: "/images/sikkim-main.jpg",
    is_featured: false,
    is_active: true,
    sort_order: 4,
  },
  {
    id: "pkg-sikkim-tsomgo",
    slug: "sikkim-gangtok-tsomgo",
    destination_slug: "sikkim",
    name: "Gangtok + Tsomgo Lake Tour",
    duration: "3 Nights / 4 Days",
    nights: 3,
    days: 4,
    price: null,
    currency: "INR",
    price_label: "Price on Request",
    summary:
      "Combine Gangtok's vibrant culture with an unforgettable high-altitude excursion to glacial Tsomgo Lake and Baba Mandir.",
    highlights: [
      "Tsomgo (Changu) Lake & Baba Mandir excursion",
      "Optional Nathula Pass (permit & day restrictions apply)",
      "Gangtok monasteries & viewpoints",
      "Permit documentation guidance",
    ],
    itinerary: [
      {
        day: 1,
        title: "NJP / Bagdogra to Gangtok",
        description:
          "Scenic drive along the Teesta valley to Gangtok. Hotel check-in and evening stroll on MG Marg.",
      },
      {
        day: 2,
        title: "Tsomgo Lake & Baba Mandir Excursion",
        description:
          "After breakfast, ascend to glacial Tsomgo Lake (12,310 ft) and Baba Harbhajan Singh Mandir. Optional Nathula Pass visit can be arranged subject to permits, opening days, and weather.",
      },
      {
        day: 3,
        title: "Gangtok Local Sightseeing",
        description:
          "Visit Rumtek Monastery, Do Drul Chorten, Tibetology Institute, Enchey Monastery, Tashi Viewpoint, and local handicraft centre.",
      },
      {
        day: 4,
        title: "Return to NJP / Bagdogra",
        description:
          "Check out after breakfast and travel down to NJP Railway Station or Bagdogra Airport.",
      },
    ],
    inclusions: [
      "Private vehicle transfers & sightseeing",
      "Permit coordination support for Tsomgo Lake",
      "3 nights hotel stay (category chosen on enquiry)",
      "Driver allowance, tolls & parking",
    ],
    exclusions: [
      "Nathula Pass permit & extra vehicle cost (if opted)",
      "Yak rides, cable car & entry tickets",
      "Rail / air fares & personal expenses",
      "Costs due to weather / roadblocks",
    ],
    gallery_urls: ["/images/sikkim-main.jpg", "/images/sikkim-north.jpg"],
    cover_image_url: "/images/sikkim-main.jpg",
    is_featured: true,
    is_active: true,
    sort_order: 5,
  },
  {
    id: "pkg-sikkim-north",
    slug: "sikkim-north-tour",
    destination_slug: "sikkim",
    name: "North Sikkim Tour (Lachung & Yumthang)",
    duration: "4 Nights / 5 Days",
    nights: 4,
    days: 5,
    price: null,
    currency: "INR",
    price_label: "Price on Request",
    summary:
      "Venture into Sikkim's alpine heartlands — misty pine valleys, cascading waterfalls, Lachung village, and Yumthang Valley.",
    highlights: [
      "Lachung & Yumthang Valley alpine circuit",
      "Scenic waterfalls along North Sikkim highway",
      "Optional Lachen & Gurudongmar Lake extension",
      "Protected Area Permit assistance",
    ],
    itinerary: [
      {
        day: 1,
        title: "NJP / Bagdogra to Gangtok",
        description:
          "Transfer to Gangtok, submit required ID documents for North Sikkim permits, and relax on MG Marg.",
      },
      {
        day: 2,
        title: "Gangtok to Lachung",
        description:
          "Drive north past Seven Sisters Waterfall, Naga Waterfall, and sweeping mountain gorges to reach the quiet village of Lachung. Overnight in Lachung.",
      },
      {
        day: 3,
        title: "Yumthang Valley & Return to Gangtok",
        description:
          "Morning visit to Yumthang Valley (Valley of Flowers), glacial riverbanks, and hot springs (optional Zero Point at extra cost). Return to Gangtok by evening.",
      },
      {
        day: 4,
        title: "Tsomgo Lake & Baba Mandir (or Leisure)",
        description:
          "Enjoy a day excursion to Tsomgo Lake and Baba Mandir, or opt for relaxed Gangtok local sightseeing.",
      },
      {
        day: 5,
        title: "Departure to NJP / Bagdogra",
        description:
          "After breakfast, drive back to NJP Railway Station or Bagdogra Airport.",
      },
    ],
    inclusions: [
      "Private vehicle for Gangtok & North Sikkim sector",
      "Permit application coordination",
      "Hotel & Lachung stay as finalized",
      "Meal plan in Lachung as confirmed in quote",
    ],
    exclusions: [
      "Zero Point / Katao optional excursions",
      "Train / air tickets & entry fees",
      "Costs arising from landslides, snow or permit changes",
      "Personal expenses & tips",
    ],
    gallery_urls: ["/images/sikkim-north.jpg", "/images/sikkim-main.jpg"],
    cover_image_url: "/images/sikkim-north.jpg",
    is_featured: true,
    is_active: true,
    sort_order: 6,
  },
  {
    id: "pkg-sikkim-pelling",
    slug: "sikkim-pelling-tour",
    destination_slug: "sikkim",
    name: "Pelling West Sikkim Tour",
    duration: "3 Nights / 4 Days",
    nights: 3,
    days: 4,
    price: null,
    currency: "INR",
    price_label: "Price on Request",
    summary:
      "Unwind in West Sikkim's serene ridge town with close-up Kanchenjunga panoramas, historic monasteries, and waterfalls.",
    highlights: [
      "Pemayangtse Monastery & Rabdentse Ruins",
      "Khecheopalri sacred lake & waterfalls",
      "Pelling Skywalk viewpoint",
      "Peaceful mountain stay away from crowds",
    ],
    itinerary: [
      {
        day: 1,
        title: "NJP / Bagdogra to Pelling",
        description:
          "Drive from NJP or Bagdogra through South Sikkim hills to Pelling. Check in and enjoy calm Himalayan sunset views.",
      },
      {
        day: 2,
        title: "Pelling Full-Day Sightseeing",
        description:
          "Cover Pemayangtse Monastery, Rabdentse Ruins, Khecheopalri Lake, Kanchenjunga Falls, Rimbi Falls, and the Pelling Skywalk.",
      },
      {
        day: 3,
        title: "Local Leisure or Namchi Excursion",
        description:
          "Enjoy a slow morning facing the peaks, explore local villages, or opt for an excursion toward Ravangla Buddha Park.",
      },
      {
        day: 4,
        title: "Departure to NJP / Bagdogra",
        description:
          "Check out after breakfast and drive back to NJP Station or Bagdogra Airport.",
      },
    ],
    inclusions: [
      "Private transfers & Pelling sightseeing",
      "Hotel accommodation per finalized quote",
      "Driver allowance, tolls & parking",
    ],
    exclusions: [
      "Skywalk & monument entry tickets",
      "Rail / air tickets & personal expenses",
      "Optional Ravangla / Namchi add-on charges",
    ],
    gallery_urls: ["/images/hero-himalayas.jpg", "/images/sikkim-north.jpg"],
    cover_image_url: "/images/hero-himalayas.jpg",
    is_featured: false,
    is_active: true,
    sort_order: 7,
  },
  {
    id: "pkg-sikkim-custom",
    slug: "sikkim-custom-tour",
    destination_slug: "sikkim",
    name: "Custom Sikkim Tour",
    duration: "Custom Duration",
    nights: 4,
    days: 5,
    price: null,
    currency: "INR",
    price_label: "Custom Quote",
    summary:
      "Build your own Sikkim journey combining Gangtok, North Sikkim, Pelling, Ravangla, Zuluk, or Darjeeling at your pace.",
    highlights: [
      "100% tailored itinerary & travel dates",
      "Choice of hotel category & vehicle type",
      "Family, honeymoon & group friendly",
      "Direct coordination via Siliguri / NJP team",
    ],
    itinerary: [
      {
        day: 1,
        title: "Tailored Arrival & Route Design",
        description:
          "Tell us your travel dates, group size, and preferred Sikkim stops — we design a day-by-day plan with practical driving times.",
      },
      {
        day: 2,
        title: "Your Chosen Sikkim Circuits",
        description:
          "Combine East Sikkim (Tsomgo / Nathula), North Sikkim (Lachung / Lachen), West Sikkim (Pelling), or South Sikkim (Ravangla / Namchi).",
      },
      {
        day: 3,
        title: "Transparent Quotation & Support",
        description:
          "Receive a clear itemized quote based on actual season rates before confirming your booking.",
      },
    ],
    inclusions: ["Customized per finalized quotation"],
    exclusions: ["Customized per finalized quotation"],
    gallery_urls: ["/images/sikkim-main.jpg", "/images/sikkim-north.jpg"],
    cover_image_url: "/images/sikkim-north.jpg",
    is_featured: false,
    is_active: true,
    sort_order: 8,
  },
  {
    id: "pkg-nepal-kathmandu",
    slug: "nepal-kathmandu-tour",
    destination_slug: "nepal",
    name: "Kathmandu Heritage Tour",
    duration: "3 Nights / 4 Days",
    nights: 3,
    days: 4,
    price: null,
    currency: "INR",
    price_label: "Price on Request",
    summary:
      "Explore Kathmandu Valley's timeless UNESCO temples, stupas, royal squares, and rich Himalayan spiritual heritage.",
    highlights: [
      "Pashupatinath Temple & Boudhanath Stupa",
      "Swayambhunath (Monkey Temple)",
      "Kathmandu & Patan Durbar Squares",
      "Optional Nagarkot sunrise add-on",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Kathmandu",
        description:
          "Arrive in Kathmandu and transfer to your hotel. Evening at leisure around Thamel or nearby markets.",
      },
      {
        day: 2,
        title: "Spiritual Heritage Sightseeing",
        description:
          "Visit Pashupatinath Temple, Boudhanath Stupa, and Swayambhunath Stupa with time to take in valley viewpoints.",
      },
      {
        day: 3,
        title: "Kathmandu & Patan Durbar Squares",
        description:
          "Explore historic royal courtyards, wood-carved temples, and local artisan streets in Kathmandu and Patan.",
      },
      {
        day: 4,
        title: "Departure",
        description: "Breakfast at hotel and transfer for your onward journey.",
      },
    ],
    inclusions: [
      "Private vehicle sightseeing in Kathmandu",
      "Hotel stay as confirmed in quote",
      "Arrival / departure transfers as agreed",
    ],
    exclusions: [
      "Flights, cross-border permits & visa fees (if applicable)",
      "Monument entry fees & local guide charges",
      "Personal expenses & meals not specified",
    ],
    gallery_urls: ["/images/nepal-kathmandu.jpg", "/images/nepal-main.jpg"],
    cover_image_url: "/images/nepal-kathmandu.jpg",
    is_featured: false,
    is_active: true,
    sort_order: 9,
  },
  {
    id: "pkg-nepal-pokhara",
    slug: "nepal-pokhara-tour",
    destination_slug: "nepal",
    name: "Pokhara Lake & Himalaya Tour",
    duration: "3 Nights / 4 Days",
    nights: 3,
    days: 4,
    price: null,
    currency: "INR",
    price_label: "Price on Request",
    summary:
      "Soak in Annapurna reflections across Phewa Lake, sunrise from Sarangkot, waterfalls, and relaxed lakeside evenings.",
    highlights: [
      "Sarangkot Himalayan sunrise viewpoint",
      "Phewa Lake & Tal Barahi Temple",
      "Davis Falls & Gupteshwor Cave",
      "World Peace Pagoda panorama",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Pokhara",
        description:
          "Arrive in Pokhara, check in near Lakeside, and enjoy a relaxed evening beside Phewa Lake.",
      },
      {
        day: 2,
        title: "Sarangkot Sunrise & Pokhara Sights",
        description:
          "Early morning drive to Sarangkot for Annapurna views. Later visit Davis Falls, Gupteshwor Mahadev Cave, Seti Gorge, and World Peace Pagoda.",
      },
      {
        day: 3,
        title: "Phewa Lake & Leisure Day",
        description:
          "Morning boating on Phewa Lake and visit Tal Barahi Temple. Free afternoon for cafes, shopping, or optional adventure activities at direct cost.",
      },
      {
        day: 4,
        title: "Departure",
        description: "Check out after breakfast and transfer for your onward travel.",
      },
    ],
    inclusions: [
      "Private sightseeing vehicle in Pokhara",
      "Hotel accommodation as confirmed",
      "Transfers per finalized itinerary",
    ],
    exclusions: [
      "Flights / long-distance transport unless quoted",
      "Boating, paragliding & entry tickets",
      "Personal expenses & meals not listed",
    ],
    gallery_urls: ["/images/nepal-main.jpg", "/images/nepal-kathmandu.jpg"],
    cover_image_url: "/images/nepal-main.jpg",
    is_featured: true,
    is_active: true,
    sort_order: 10,
  },
  {
    id: "pkg-nepal-combo",
    slug: "nepal-kathmandu-pokhara",
    destination_slug: "nepal",
    name: "Kathmandu + Pokhara Combo Tour",
    duration: "5 Nights / 6 Days",
    nights: 5,
    days: 6,
    price: null,
    currency: "INR",
    price_label: "Price on Request",
    summary:
      "Our signature Nepal itinerary blending the sacred heritage of Kathmandu with the lakeside beauty of Pokhara.",
    highlights: [
      "Best of both Kathmandu & Pokhara",
      "UNESCO stupas, temples & royal squares",
      "Sarangkot sunrise & Phewa Lake views",
      "Scenic overland or optional flight transfer",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Kathmandu",
        description: "Arrive in Kathmandu, transfer to hotel, and relax for the evening.",
      },
      {
        day: 2,
        title: "Kathmandu Valley Sightseeing",
        description:
          "Visit Pashupatinath Temple, Boudhanath Stupa, Swayambhunath, and Kathmandu Durbar Square.",
      },
      {
        day: 3,
        title: "Drive to Pokhara",
        description:
          "Scenic mountain highway drive from Kathmandu to Pokhara alongside river valleys. Evening free at Lakeside.",
      },
      {
        day: 4,
        title: "Sarangkot Sunrise & Pokhara Tour",
        description:
          "Sunrise from Sarangkot followed by Davis Falls, Gupteshwor Cave, Seti Gorge, and World Peace Pagoda.",
      },
      {
        day: 5,
        title: "Return to Kathmandu",
        description:
          "Enjoy a calm morning by Phewa Lake before driving back to Kathmandu (optional domestic flight upgrade available on enquiry).",
      },
      {
        day: 6,
        title: "Departure",
        description: "Breakfast and onward transfer.",
      },
    ],
    inclusions: [
      "Private transfers & sightseeing per itinerary",
      "5 nights accommodation as finalized",
      "Meal plan specified in quotation",
    ],
    exclusions: [
      "International / domestic flights unless quoted",
      "Entry fees, boating & optional activities",
      "Personal expenses, tips & insurance",
    ],
    gallery_urls: ["/images/nepal-main.jpg", "/images/nepal-kathmandu.jpg"],
    cover_image_url: "/images/nepal-kathmandu.jpg",
    is_featured: true,
    is_active: true,
    sort_order: 11,
  },
  {
    id: "pkg-nepal-custom",
    slug: "nepal-custom-tour",
    destination_slug: "nepal",
    name: "Custom Nepal Tour",
    duration: "Custom Duration",
    nights: 4,
    days: 5,
    price: null,
    currency: "INR",
    price_label: "Custom Quote",
    summary:
      "Plan a tailored Nepal trip including Kathmandu, Pokhara, Chitwan, Lumbini, Nagarkot, or Siliguri cross-border pickup.",
    highlights: [
      "Flexible route & pacing",
      "Pilgrimage, family & group customization",
      "Optional Chitwan / Lumbini / Nagarkot",
      "Cross-border Siliguri coordination",
    ],
    itinerary: [
      {
        day: 1,
        title: "Share Your Requirements",
        description:
          "Let us know your preferred dates, entry point (flight or Panitanki / Kakarbhitta border), and group size.",
      },
      {
        day: 2,
        title: "Custom Itinerary Proposal",
        description:
          "We craft a realistic day-by-day Nepal schedule matching your comfort, interests, and budget.",
      },
      {
        day: 3,
        title: "Confirm & Travel Smoothly",
        description:
          "Approve the finalized inclusions and itemized quote before confirming your journey.",
      },
    ],
    inclusions: ["Customized per finalized quotation"],
    exclusions: ["Customized per finalized quotation"],
    gallery_urls: ["/images/nepal-main.jpg", "/images/nepal-kathmandu.jpg"],
    cover_image_url: "/images/nepal-main.jpg",
    is_featured: false,
    is_active: true,
    sort_order: 12,
  },
  {
    id: "pkg-bhutan-thimphu-paro",
    slug: "bhutan-thimphu-paro",
    destination_slug: "bhutan",
    name: "Thimphu & Paro Essentials — 4 Nights / 5 Days",
    duration: "4 Nights / 5 Days",
    nights: 4,
    days: 5,
    price: null,
    currency: "INR",
    price_label: "Price on Request",
    summary:
      "A smooth introduction to Bhutan covering Phuentsholing entry, Thimphu's cultural landmarks, Paro valley, and the iconic Tiger's Nest hike.",
    highlights: [
      "NJP / Bagdogra to Jaigaon–Phuentsholing border transfer",
      "Buddha Dordenma, Memorial Chorten & Tashichho Dzong",
      "Paro Taktsang (Tiger's Nest) trek day",
      "Entry permit checklist & coordination guidance",
    ],
    itinerary: [
      {
        day: 1,
        title: "NJP / Bagdogra to Phuentsholing",
        description:
          "Pickup from NJP Station or Bagdogra Airport and drive through Dooars plains to Jaigaon / Phuentsholing border. Complete entry formalities as required and overnight in Phuentsholing.",
      },
      {
        day: 2,
        title: "Phuentsholing to Thimphu",
        description:
          "Drive uphill through winding forested ridges and river valleys to Bhutan's capital, Thimphu. Check in and relax in the evening near Clock Tower Square.",
      },
      {
        day: 3,
        title: "Thimphu Sightseeing & Transfer to Paro",
        description:
          "Visit Buddha Dordenma, National Memorial Chorten, Folk Heritage Museum, and Tashichho Dzong (outer/open hours). Afternoon scenic drive to Paro.",
      },
      {
        day: 4,
        title: "Paro Sightseeing & Tiger's Nest Hike",
        description:
          "Morning excursion to Paro Taktsang (Tiger's Nest Monastery) — optional viewpoint walk or full hike. Later visit Rinpung Dzong and Paro town.",
      },
      {
        day: 5,
        title: "Return to Phuentsholing / Onward Drop",
        description:
          "After breakfast, drive down toward Phuentsholing and continue to NJP / Bagdogra (or Paro Airport if flying out).",
      },
    ],
    inclusions: [
      "Private vehicle transfers per finalized route",
      "Hotel accommodation as selected during enquiry",
      "Meal plan agreed in final quotation",
      "Sightseeing & permit coordination guidance",
    ],
    exclusions: [
      "Bhutan Sustainable Development Fee (SDF) & permit fees unless quoted",
      "Train / air tickets & travel insurance",
      "Monument entry tickets & guide fees if applicable",
      "Personal expenses & meals not specified",
    ],
    gallery_urls: ["/images/sikkim-north.jpg", "/images/hero-himalayas.jpg"],
    cover_image_url: "/images/sikkim-north.jpg",
    is_featured: true,
    is_active: true,
    sort_order: 13,
  },
  {
    id: "pkg-bhutan-highlights",
    slug: "bhutan-classic-tour",
    destination_slug: "bhutan",
    name: "Classic Bhutan (Thimphu, Punakha & Paro)",
    duration: "5 Nights / 6 Days",
    nights: 5,
    days: 6,
    price: null,
    currency: "INR",
    price_label: "Price on Request",
    summary:
      "Our complete Bhutan circuit linking Phuentsholing, Thimphu, Dochula Pass, majestic Punakha Dzong, and Paro's cliffside monastery.",
    highlights: [
      "Dochula Pass (108 chortens) Himalayan viewpoint",
      "Punakha Dzong & Suspension Bridge",
      "Thimphu monuments & cultural sites",
      "Paro Taktsang (Tiger's Nest) excursion",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival at Phuentsholing",
        description:
          "Meet our team at NJP / Bagdogra and transfer to Jaigaon / Phuentsholing. Complete border entry steps and overnight stay.",
      },
      {
        day: 2,
        title: "Phuentsholing to Thimphu",
        description:
          "Scenic mountain drive to Thimphu. Check in, rest, and explore local craft markets in the evening.",
      },
      {
        day: 3,
        title: "Thimphu to Punakha via Dochula Pass",
        description:
          "Visit Buddha Dordenma and Memorial Chorten, then cross Dochula Pass (108 Chortens) with sweeping Himalayan views on the way to Punakha. Visit Punakha Dzong and Suspension Bridge.",
      },
      {
        day: 4,
        title: "Punakha to Paro",
        description:
          "After breakfast, drive via Chimi Lhakhang back across Dochula Pass toward Paro Valley. Evening leisure in Paro.",
      },
      {
        day: 5,
        title: "Tiger's Nest Monastery & Paro Sights",
        description:
          "Dedicated day for the iconic Paro Taktsang (Tiger's Nest) hike or lower viewpoint, followed by Rinpung Dzong and local shopping.",
      },
      {
        day: 6,
        title: "Departure Transfer",
        description:
          "Check out after breakfast and proceed back toward Phuentsholing and NJP / Bagdogra (or Paro Airport).",
      },
    ],
    inclusions: [
      "Private vehicle transfers & sightseeing",
      "5 nights hotel stay (category confirmed in quote)",
      "Meal plan as specified in final quotation",
      "Permit documentation guidance",
    ],
    exclusions: [
      "SDF & official permit fees unless explicitly quoted",
      "Rail / air fares & travel insurance",
      "Entry fees, optional pony rides & personal expenses",
      "Anything not listed in inclusions",
    ],
    gallery_urls: ["/images/sikkim-north.jpg", "/images/hero-himalayas.jpg"],
    cover_image_url: "/images/sikkim-north.jpg",
    is_featured: true,
    is_active: true,
    sort_order: 14,
  },
  {
    id: "pkg-bhutan-phobjikha",
    slug: "bhutan-valley-escape",
    destination_slug: "bhutan",
    name: "Bhutan Valley & Monastery Escape — 6 Nights / 7 Days",
    duration: "6 Nights / 7 Days",
    nights: 6,
    days: 7,
    price: null,
    currency: "INR",
    price_label: "Price on Request",
    summary:
      "An unhurried Bhutan journey adding the serene glacial meadows of Phobjikha Valley and Gangtey Monastery alongside Thimphu, Punakha & Paro.",
    highlights: [
      "Quiet alpine stay in Phobjikha Valley & Gangtey Monastery",
      "Punakha Dzong, Dochula Pass & Chimi Lhakhang",
      "Thimphu & Paro classic sightseeing",
      "Flexible pace suited for families & photographers",
    ],
    itinerary: [
      {
        day: 1,
        title: "NJP / Bagdogra to Phuentsholing",
        description: "Road transfer to the Bhutan border town of Phuentsholing and overnight stay.",
      },
      {
        day: 2,
        title: "Phuentsholing to Thimphu",
        description: "Scenic drive up into Thimphu Valley with relaxing evening leisure.",
      },
      {
        day: 3,
        title: "Thimphu to Punakha",
        description: "Cross Dochula Pass after Thimphu morning visits and explore Punakha Dzong.",
      },
      {
        day: 4,
        title: "Punakha to Phobjikha Valley",
        description: "Drive to tranquil Phobjikha Valley and visit Gangtey Monastery overlooking wide glacial meadows.",
      },
      {
        day: 5,
        title: "Phobjikha to Paro",
        description: "Return across mountain passes toward Paro Valley and unwind for the evening.",
      },
      {
        day: 6,
        title: "Paro & Tiger's Nest Excursion",
        description: "Full-day Paro sightseeing featuring Tiger's Nest Monastery and Rinpung Dzong.",
      },
      {
        day: 7,
        title: "Departure Transfer",
        description: "Drive back to Phuentsholing and onward to NJP / Bagdogra (or Paro Airport).",
      },
    ],
    inclusions: [
      "Private vehicle transfers & sightseeing",
      "6 nights hotel stay per finalized quote",
      "Meal plan as confirmed in booking quote",
    ],
    exclusions: [
      "SDF, permit charges & mandatory guide fees unless quoted",
      "Flights / train tickets & travel insurance",
      "Entry tickets & personal expenses",
    ],
    gallery_urls: ["/images/sikkim-north.jpg", "/images/hero-himalayas.jpg"],
    cover_image_url: "/images/hero-himalayas.jpg",
    is_featured: false,
    is_active: true,
    sort_order: 15,
  },
  {
    id: "pkg-bhutan-custom",
    slug: "bhutan-custom-tour",
    destination_slug: "bhutan",
    name: "Custom Bhutan Tour",
    duration: "Custom Duration",
    nights: 5,
    days: 6,
    price: null,
    currency: "INR",
    price_label: "Custom Quote",
    summary:
      "Design a bespoke Bhutan journey including Thimphu, Punakha, Paro, Phobjikha, Bumthang, or Siliguri / Dooars extensions.",
    highlights: [
      "Custom dates, hotel tier & vehicle options",
      "Border pickup via Phuentsholing or Paro flight",
      "Option to combine with Darjeeling or Sikkim",
      "Transparent itemized quotation before confirming",
    ],
    itinerary: [
      {
        day: 1,
        title: "Share Your Travel Plan",
        description: "Tell us your preferred dates, group size, and whether you plan to enter via Phuentsholing or Paro Airport.",
      },
      {
        day: 2,
        title: "Custom Itinerary & Requirements",
        description: "We prepare a practical day-by-day route and list current documentation / SDF requirements.",
      },
      {
        day: 3,
        title: "Approve Your Final Quote",
        description: "Review all inclusions, exclusions, and actual season rates before confirming your trip.",
      },
    ],
    inclusions: ["Customized per finalized quotation"],
    exclusions: ["Customized per finalized quotation"],
    gallery_urls: ["/images/sikkim-north.jpg", "/images/hero-himalayas.jpg"],
    cover_image_url: "/images/sikkim-north.jpg",
    is_featured: false,
    is_active: true,
    sort_order: 16,
  },
];

export const DEFAULT_GALLERY_IMAGES: GalleryImage[] = [
  {
    id: "gal-1",
    title: "Kanchenjunga Dawn Over Tea Gardens",
    category: "Darjeeling",
    image_url: "/images/hero-himalayas.jpg",
    caption: "Golden morning light above emerald slopes of the Eastern Himalayas.",
    sort_order: 1,
    is_featured: true,
  },
  {
    id: "gal-2",
    title: "Darjeeling Tea Estates",
    category: "Darjeeling",
    image_url: "/images/darjeeling-main.jpg",
    caption: "Terraced tea gardens curving toward misty mountain ridges.",
    sort_order: 2,
    is_featured: true,
  },
  {
    id: "gal-3",
    title: "Darjeeling Himalayan Toy Train",
    category: "Darjeeling",
    image_url: "/images/darjeeling-train.jpg",
    caption: "Iconic mountain rail journey looping through Himalayan gardens.",
    sort_order: 3,
    is_featured: true,
  },
  {
    id: "gal-4",
    title: "Tsomgo Glacial Lake",
    category: "Sikkim",
    image_url: "/images/sikkim-main.jpg",
    caption: "High-altitude waters framed by colourful prayer flags in East Sikkim.",
    sort_order: 4,
    is_featured: true,
  },
  {
    id: "gal-5",
    title: "Yumthang Valley, North Sikkim",
    category: "Sikkim",
    image_url: "/images/sikkim-north.jpg",
    caption: "Alpine streams, pine forests, and snow peaks in North Sikkim.",
    sort_order: 5,
    is_featured: true,
  },
  {
    id: "gal-6",
    title: "Phewa Lake, Pokhara",
    category: "Nepal",
    image_url: "/images/nepal-main.jpg",
    caption: "Calm sunrise boats mirroring Annapurna and Machapuchare peaks.",
    sort_order: 6,
    is_featured: true,
  },
  {
    id: "gal-7",
    title: "Boudhanath Stupa, Kathmandu",
    category: "Nepal",
    image_url: "/images/nepal-kathmandu.jpg",
    caption: "Sacred stupa and prayer flags in golden late-afternoon light.",
    sort_order: 7,
    is_featured: true,
  },
  {
    id: "gal-8",
    title: "Alpine Valley Horizon, Bhutan",
    category: "Bhutan",
    image_url: "/images/sikkim-north.jpg",
    caption: "Misty forested valleys & snow peaks inspiring Bhutan journeys (replace with your Bhutan photos in Admin).",
    sort_order: 8,
    is_featured: true,
  },
  {
    id: "gal-9",
    title: "Eastern Himalayan Horizon",
    category: "Experiences",
    image_url: "/images/hero-himalayas.jpg",
    caption: "Scenic journeys starting from NJP Station Road, Siliguri.",
    sort_order: 9,
    is_featured: true,
  },
];
