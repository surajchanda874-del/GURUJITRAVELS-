-- ============================================================================
-- GURUJI TRAVELS — Initial Seed Data
-- IMPORTANT:
--   • All package prices default to NULL ("Price on Request"). Admins set real
--     prices in the Admin Dashboard.
--   • Zero fake customer testimonials are seeded.
--   • Zero fabricated business statistics or office hours are seeded.
-- ============================================================================

-- Destinations
insert into public.destinations (
  slug, name, region_label, short_description, overview, hero_image_url,
  best_time_to_visit, recommended_duration, travel_info, attractions, highlights, gallery_urls, sort_order, is_featured, is_active
) values
(
  'darjeeling',
  'Darjeeling',
  'West Bengal, Eastern Himalayas',
  'Emerald tea estates, the iconic UNESCO Toy Train, misty ridge viewpoints, and sweeping Kanchenjunga sunrises.',
  'Perched in the foothills of the Eastern Himalayas in West Bengal, Darjeeling is renowned for its aromatic tea gardens, colonial-era charm, bustling Chowrasta Mall, and panoramic views of Mount Kanchenjunga. Easily reached from NJP Railway Station and Bagdogra Airport via scenic mountain roads, it is a classic getaway for families, couples, and first-time hill travellers.',
  '/images/darjeeling-main.jpg',
  'March to May and October to December offer the clearest mountain views and pleasant weather. Winter mornings are crisp and cold; monsoon (June to September) brings lush mist and frequent rain.',
  '2 Nights / 3 Days to 4 Nights / 5 Days',
  'Nearest railhead: New Jalpaiguri (NJP) — approx. 70 km (2.5 to 3.5 hours by road depending on traffic and route). Nearest airport: Bagdogra (IXB). Common scenic routes include Rohini Road, Kurseong (Hill Cart Road), and Mirik.',
  '["Tiger Hill Sunrise Point", "Batasia Loop & War Memorial", "Darjeeling Himalayan Railway (Toy Train)", "Padmaja Naidu Himalayan Zoological Park", "Himalayan Mountaineering Institute", "Peace Pagoda & Japanese Temple", "Happy Valley Tea Estate", "Mall Road (Chowrasta)", "Rock Garden & Ganga Maya Park", "Mirik Lake (optional excursion)"]'::jsonb,
  '["Kanchenjunga sunrise views from Tiger Hill", "Tea garden walks & hillside viewpoints", "Private NJP / Bagdogra road transfers", "Optional Mirik Lake & Pashupati border trip"]'::jsonb,
  '["/images/darjeeling-main.jpg", "/images/darjeeling-train.jpg", "/images/hero-himalayas.jpg"]'::jsonb,
  1, true, true
),
(
  'sikkim',
  'Sikkim',
  'Northeast India, Eastern Himalayas',
  'Glacial high-altitude lakes, serene Tibetan monasteries, alpine valleys in North Sikkim, and dramatic Himalayan passes.',
  'Tucked beside Mount Kanchenjunga, Sikkim combines vibrant Buddhist heritage with pristine alpine landscapes. From Gangtok''s lively MG Marg and monasteries to the glacial waters of Tsomgo Lake, the dramatic flower-lined meadows of North Sikkim, and the tranquil ridge town of Pelling, every circuit offers distinct scenery and memorable mountain drives.',
  '/images/sikkim-main.jpg',
  'March to May (spring rhododendrons and clear skies) and October to December (crisp views of Kanchenjunga). High-altitude North Sikkim and Nathula Pass can experience snow closures during peak winter.',
  '3 Nights / 4 Days to 6 Nights / 7 Days (customizable)',
  'Nearest railhead: New Jalpaiguri (NJP) — approx. 120 km to Gangtok (4 to 5 hours by road). Protected Area Permits (PAP) are required for Tsomgo Lake, Nathula Pass, Lachung, and Lachen — carry valid government photo ID and passport-size photographs. Foreign nationals have separate permit rules.',
  '["MG Marg, Gangtok", "Tsomgo (Changu) Lake", "Baba Harbhajan Singh Mandir", "Nathula Pass (subject to permit & availability)", "Rumtek Monastery", "Enchey Monastery & Namgyal Institute of Tibetology", "Yumthang Valley & Lachung", "Lachen & Gurudongmar Lake", "Pemayangtse Monastery, Pelling", "Khecheopalri Lake & Skywalk, Pelling"]'::jsonb,
  '["Protected Area Permit documentation guidance", "Private hill-experienced drivers from NJP / Bagdogra", "Flexible East, West & North Sikkim circuits", "Tailored pacing for families, couples & groups"]'::jsonb,
  '["/images/sikkim-main.jpg", "/images/sikkim-north.jpg", "/images/hero-himalayas.jpg"]'::jsonb,
  2, true, true
),
(
  'nepal',
  'Nepal',
  'Kathmandu Valley & Annapurna Region',
  'Timeless heritage stupas, lakeside Himalayan views in Pokhara, vibrant markets, and majestic mountain panoramas.',
  'Nepal welcomes travellers with living temple architecture, warm mountain hospitality, and towering Himalayan vistas. Whether exploring the UNESCO heritage squares and stupas of Kathmandu Valley, unwinding by Phewa Lake beneath the Annapurna massif in Pokhara, or crafting a cross-border journey from Siliguri / Bagdogra, Guruji Travels helps coordinate smooth, comfortable itineraries.',
  '/images/nepal-main.jpg',
  'October to December (clear autumn mountain views) and March to May (warm days and blooming hills). Winter is cool and clear in valleys; summer brings monsoon showers.',
  '3 Nights / 4 Days to 6 Nights / 7 Days (customizable)',
  'Indian nationals can travel via Kathmandu (Tribhuvan International Airport) or land border crossings (e.g., Kakarbhitta near Siliguri / Panitanki) with valid government-issued identity documents such as Voter ID or Passport (verify latest entry regulations before departure). Bagdogra / NJP road transfers to the border can be arranged.',
  '["Pashupatinath Temple, Kathmandu", "Boudhanath Stupa", "Swayambhunath (Monkey Temple)", "Kathmandu Durbar Square & Patan", "Phewa Lake Boating, Pokhara", "Sarangkot Sunrise Viewpoint", "Davis Falls & Gupteshwor Mahadev Cave", "World Peace Pagoda, Pokhara", "Nagarkot Sunrise Ridge (optional)"]'::jsonb,
  '["UNESCO heritage sightseeing in Kathmandu Valley", "Relaxed lakeside stays in Pokhara", "Siliguri / Panitanki border transfer coordination", "Custom plans for families, pilgrims & groups"]'::jsonb,
  '["/images/nepal-main.jpg", "/images/nepal-kathmandu.jpg", "/images/hero-himalayas.jpg"]'::jsonb,
  3, true, true
),
(
  'bhutan',
  'Bhutan',
  'Thimphu, Paro & Punakha',
  'Cliffside monasteries, fortress dzongs, pine-filled valleys, high mountain passes, and serene Himalayan culture.',
  'Known as the Land of the Thunder Dragon, Bhutan blends dramatic forested valleys, vibrant Buddhist heritage, traditional wooden architecture, and tranquil mountain passes. Easily connected overland from Siliguri / NJP / Bagdogra via the Jaigaon–Phuentsholing border, Bhutan offers unforgettable journeys through Thimphu, Punakha, Paro, and Phobjikha.',
  '/images/sikkim-north.jpg',
  'March to May (spring blossoms and clear skies) and September to November (crisp mountain air and cultural festivals). Winter offers clear views with cold nights; June to August brings monsoon rain.',
  '4 Nights / 5 Days to 6 Nights / 7 Days (customizable)',
  'Land entry from Siliguri / NJP / Bagdogra via Jaigaon–Phuentsholing border (approx. 4–5 hours by road to Jaigaon), or fly to Paro International Airport. Indian nationals require valid Passport or Voter ID, entry permits, and applicable Sustainable Development Fee (SDF) as per current Bhutan government regulations — verify latest rules before departure.',
  '["Paro Taktsang (Tiger''s Nest Monastery)", "Punakha Dzong & Suspension Bridge", "Dochula Pass (108 Chortens)", "Buddha Dordenma Statue, Thimphu", "Tashichho Dzong & Memorial Chorten", "Rinpung Dzong & National Museum, Paro", "Chele La Pass (optional excursion)", "Chimi Lhakhang", "Phobjikha Valley & Gangtey Monastery"]'::jsonb,
  '["Jaigaon / Phuentsholing pickup & transfer coordination", "Guidance on Bhutan entry permits & ID documents", "Scenic drives across Dochula Pass & valley rivers", "Private vehicle & custom pacing for families & groups"]'::jsonb,
  '["/images/sikkim-north.jpg", "/images/hero-himalayas.jpg", "/images/sikkim-main.jpg"]'::jsonb,
  4, true, true
)
on conflict (slug) do update set
  name = excluded.name,
  short_description = excluded.short_description,
  overview = excluded.overview,
  hero_image_url = excluded.hero_image_url,
  best_time_to_visit = excluded.best_time_to_visit,
  recommended_duration = excluded.recommended_duration,
  travel_info = excluded.travel_info,
  attractions = excluded.attractions,
  highlights = excluded.highlights,
  gallery_urls = excluded.gallery_urls;

-- Tour Packages (12 requested packages — price = NULL so admin sets real rates)
insert into public.packages (
  slug, destination_slug, name, duration, nights, days, price, currency, price_label,
  summary, highlights, itinerary, inclusions, exclusions, gallery_urls, cover_image_url,
  is_featured, is_active, sort_order
) values
(
  'darjeeling-2n-3d', 'darjeeling', 'Darjeeling Escape — 2 Nights / 3 Days',
  '2 Nights / 3 Days', 2, 3, NULL, 'INR', 'Price on Request',
  'A crisp weekend retreat covering NJP/Bagdogra transfer, Tiger Hill sunrise, iconic Darjeeling sights, and Mall Road.',
  '["Private pickup & drop from NJP / Bagdogra", "Tiger Hill sunrise & Batasia Loop", "Darjeeling local sightseeing circuit", "Evening leisure at Chowrasta Mall"]'::jsonb,
  '[{"day":1,"title":"NJP / Bagdogra to Darjeeling","description":"Meet our driver at NJP Station or Bagdogra Airport and drive uphill to Darjeeling through winding tea-estate roads. Check in at your hotel and enjoy an evening stroll along Mall Road (Chowrasta). Overnight in Darjeeling."},{"day":2,"title":"Tiger Hill Sunrise & Local Sightseeing","description":"Early morning drive to Tiger Hill for sunrise over Kanchenjunga (weather permitting). Visit Ghoom Monastery and Batasia Loop on the return. After breakfast, cover Himalayan Mountaineering Institute, Zoological Park (closed Thursdays), Tenzing Rock, Peace Pagoda, and outer view of a tea estate. Overnight in Darjeeling."},{"day":3,"title":"Departure to NJP / Bagdogra","description":"After breakfast, check out and drive back down to NJP Railway Station or Bagdogra Airport for your onward journey."}]'::jsonb,
  '["Private vehicle transfers (NJP/Bagdogra round trip)", "Hotel accommodation as selected", "Meal plan as agreed in final quote", "Local sightseeing as per itinerary", "Driver allowance, toll & parking charges"]'::jsonb,
  '["Airfare / train tickets", "Entry tickets, camera fees & Toy Train joyride tickets", "Meals not specified & personal expenses", "Optional excursions & travel insurance", "Anything not listed in inclusions"]'::jsonb,
  '["/images/darjeeling-main.jpg", "/images/darjeeling-train.jpg", "/images/hero-himalayas.jpg"]'::jsonb,
  '/images/darjeeling-main.jpg', true, true, 1
),
(
  'darjeeling-3n-4d', 'darjeeling', 'Classic Darjeeling — 3 Nights / 4 Days',
  '3 Nights / 4 Days', 3, 4, NULL, 'INR', 'Price on Request',
  'A balanced Darjeeling tour pairing classic hill sightseeing with a relaxed Mirik Lake excursion and tea garden time.',
  '["Tiger Hill sunrise & Batasia Loop", "Full-day Darjeeling sightseeing", "Day trip to Mirik Lake & pine forests", "Comfortable private hill vehicle"]'::jsonb,
  '[{"day":1,"title":"Arrival in Darjeeling","description":"Transfer from NJP Railway Station or Bagdogra Airport to Darjeeling. Check in, unwind, and spend the evening browsing local cafes and shops around Chowrasta."},{"day":2,"title":"Tiger Hill & Darjeeling Heritage Tour","description":"Early morning Tiger Hill sunrise visit followed by Ghoom Monastery and Batasia Loop. Later visit Padmaja Naidu Zoo, HMI, Japanese Temple, Peace Pagoda, Tenzing Rock, and a local tea estate."},{"day":3,"title":"Mirik Lake Excursion","description":"Scenic full-day excursion to Mirik Lake and Gopaldhara tea viewpoints. Enjoy peaceful lakeside walks and optional boating (at direct cost) before returning to Darjeeling."},{"day":4,"title":"Check-out & Drop to NJP / Bagdogra","description":"Enjoy breakfast with mountain air, check out, and transfer smoothly back to NJP or Bagdogra."}]'::jsonb,
  '["Private vehicle transfers & sightseeing", "3 nights hotel stay (tier selected during quote)", "Meal plan as confirmed in final booking", "Driver allowance, tolls & parking"]'::jsonb,
  '["Train / flight fares", "Monument entry tickets, boating & Toy Train tickets", "Personal expenses, tips & laundry", "Meals not specified in the quote"]'::jsonb,
  '["/images/darjeeling-train.jpg", "/images/darjeeling-main.jpg", "/images/hero-himalayas.jpg"]'::jsonb,
  '/images/darjeeling-train.jpg', true, true, 2
),
(
  'darjeeling-4n-5d', 'darjeeling', 'Leisure Darjeeling — 4 Nights / 5 Days',
  '4 Nights / 5 Days', 4, 5, NULL, 'INR', 'Price on Request',
  'An unhurried Himalayan holiday with extra time for Rock Garden, tea tasting, Mirik, and optional offbeat stops.',
  '["Relaxed pace suited for families & couples", "Tiger Hill, Batasia Loop & Peace Pagoda", "Mirik Lake & Gopaldhara viewpoints", "Rock Garden & leisure café day"]'::jsonb,
  '[{"day":1,"title":"NJP / Bagdogra to Darjeeling","description":"Private transfer from NJP / Bagdogra to Darjeeling. Check in and spend a calm evening around Mall Road."},{"day":2,"title":"Tiger Hill Sunrise & Classic Sights","description":"Catch sunrise at Tiger Hill, visit Ghoom Monastery and Batasia Loop, then cover HMI, Zoo, Peace Pagoda, and tea gardens."},{"day":3,"title":"Rock Garden & Local Leisure","description":"Explore Rock Garden and Ganga Maya Park, followed by free afternoon time for Darjeeling tea shopping or an optional Toy Train joyride."},{"day":4,"title":"Mirik Lake Day Trip","description":"Scenic drive through pine-lined hills to Mirik Lake, tea viewpoints, and optional Pashupati market visit on the Nepal border (as permitted)."},{"day":5,"title":"Departure Transfer","description":"After breakfast, depart for NJP Station or Bagdogra Airport with memorable views along the descent."}]'::jsonb,
  '["Private vehicle for all listed transfers & sightseeing", "4 nights accommodation as confirmed", "Meal plan per finalized quotation", "Driver charges, tolls & parking"]'::jsonb,
  '["Rail / air fares", "Activity, Toy Train & entry fees", "Personal expenses & optional excursions", "Anything not explicitly included"]'::jsonb,
  '["/images/hero-himalayas.jpg", "/images/darjeeling-main.jpg", "/images/darjeeling-train.jpg"]'::jsonb,
  '/images/hero-himalayas.jpg', false, true, 3
),
(
  'sikkim-gangtok-tour', 'sikkim', 'Gangtok City & Culture Tour',
  '2 Nights / 3 Days', 2, 3, NULL, 'INR', 'Price on Request',
  'Discover Gangtok''s peaceful Tibetan monasteries, panoramic ropeway views, and lively MG Marg promenade.',
  '["NJP / Bagdogra to Gangtok transfers", "Rumtek & Enchey monasteries", "Namgyal Institute of Tibetology & Do Drul Chorten", "Evening leisure on MG Marg"]'::jsonb,
  '[{"day":1,"title":"Arrival in Gangtok","description":"Pickup from NJP / Bagdogra and scenic drive along the Teesta River to Gangtok. Check in and relax at MG Marg in the evening."},{"day":2,"title":"Gangtok Local Sightseeing","description":"Full-day local circuit covering Rumtek Monastery, Namgyal Institute of Tibetology, Do Drul Chorten, Enchey Monastery, Ganesh Tok, Hanuman Tok, Tashi Viewpoint, and Bakthang Waterfall."},{"day":3,"title":"Departure to NJP / Bagdogra","description":"Breakfast at hotel and smooth return transfer to NJP Station or Bagdogra Airport."}]'::jsonb,
  '["Private transfers & Gangtok sightseeing vehicle", "Hotel accommodation as finalized", "Meal plan as specified in final quote", "Driver allowance & parking"]'::jsonb,
  '["Ropeway tickets & entry fees", "Train / air tickets", "Personal expenses & meals not mentioned", "Optional day excursions"]'::jsonb,
  '["/images/sikkim-main.jpg", "/images/sikkim-north.jpg"]'::jsonb,
  '/images/sikkim-main.jpg', false, true, 4
),
(
  'sikkim-gangtok-tsomgo', 'sikkim', 'Gangtok + Tsomgo Lake Tour',
  '3 Nights / 4 Days', 3, 4, NULL, 'INR', 'Price on Request',
  'Combine Gangtok''s vibrant culture with an unforgettable high-altitude excursion to glacial Tsomgo Lake and Baba Mandir.',
  '["Tsomgo (Changu) Lake & Baba Mandir excursion", "Optional Nathula Pass (permit & day restrictions apply)", "Gangtok monasteries & viewpoints", "Permit documentation guidance"]'::jsonb,
  '[{"day":1,"title":"NJP / Bagdogra to Gangtok","description":"Scenic drive along the Teesta valley to Gangtok. Hotel check-in and evening stroll on MG Marg."},{"day":2,"title":"Tsomgo Lake & Baba Mandir Excursion","description":"After breakfast, ascend to the glacial Tsomgo Lake (12,310 ft) and Baba Harbhajan Singh Mandir. Optional Nathula Pass visit can be arranged subject to permits, opening days, and weather."},{"day":3,"title":"Gangtok Local Sightseeing","description":"Visit Rumtek Monastery, Do Drul Chorten, Tibetology Institute, Enchey Monastery, Tashi Viewpoint, and local handicraft centre."},{"day":4,"title":"Return to NJP / Bagdogra","description":"Check out after breakfast and travel down to NJP Railway Station or Bagdogra Airport."}]'::jsonb,
  '["Private vehicle transfers & sightseeing", "Permit coordination support for Tsomgo Lake", "3 nights hotel stay (category chosen on enquiry)", "Driver allowance, tolls & parking"]'::jsonb,
  '["Nathula Pass permit & extra vehicle cost (if opted)", "Yak rides, cable car & entry tickets", "Rail / air fares & personal expenses", "Costs due to weather / roadblocks"]'::jsonb,
  '["/images/sikkim-main.jpg", "/images/sikkim-north.jpg"]'::jsonb,
  '/images/sikkim-main.jpg', true, true, 5
),
(
  'sikkim-north-tour', 'sikkim', 'North Sikkim Tour (Lachung & Yumthang)',
  '4 Nights / 5 Days', 4, 5, NULL, 'INR', 'Price on Request',
  'Venture into Sikkim''s alpine heartlands — misty pine valleys, cascading waterfalls, Lachung village, and Yumthang Valley.',
  '["Lachung & Yumthang Valley alpine circuit", "Scenic waterfalls along the North Sikkim highway", "Optional Lachen & Gurudongmar Lake extension", "Protected Area Permit assistance"]'::jsonb,
  '[{"day":1,"title":"NJP / Bagdogra to Gangtok","description":"Transfer to Gangtok, submit required ID documents for North Sikkim permits, and relax on MG Marg."},{"day":2,"title":"Gangtok to Lachung","description":"Drive north past Seven Sisters Waterfall, Naga Waterfall, and sweeping mountain gorges to reach the quiet village of Lachung. Overnight in Lachung."},{"day":3,"title":"Yumthang Valley & Return to Gangtok","description":"Morning visit to Yumthang Valley (Valley of Flowers), glacial riverbanks, and hot springs (optional Zero Point at extra cost). Return to Gangtok by evening."},{"day":4,"title":"Tsomgo Lake & Baba Mandir (or Leisure)","description":"Enjoy a day excursion to Tsomgo Lake and Baba Mandir, or opt for relaxed Gangtok local sightseeing."},{"day":5,"title":"Departure to NJP / Bagdogra","description":"After breakfast, drive back to NJP Railway Station or Bagdogra Airport."}]'::jsonb,
  '["Private vehicle for Gangtok & North Sikkim sector", "Permit application coordination", "Hotel & Lachung stay as finalized", "Meal plan in Lachung as confirmed in quote"]'::jsonb,
  '["Zero Point / Katao optional excursions", "Train / air tickets & entry fees", "Costs arising from landslides, snow or permit changes", "Personal expenses & tips"]'::jsonb,
  '["/images/sikkim-north.jpg", "/images/sikkim-main.jpg"]'::jsonb,
  '/images/sikkim-north.jpg', true, true, 6
),
(
  'sikkim-pelling-tour', 'sikkim', 'Pelling West Sikkim Tour',
  '3 Nights / 4 Days', 3, 4, NULL, 'INR', 'Price on Request',
  'Unwind in West Sikkim''s serene ridge town with close-up Kanchenjunga panoramas, historic monasteries, and waterfalls.',
  '["Pemayangtse Monastery & Rabdentse Ruins", "Khecheopalri sacred lake & waterfalls", "Pelling Skywalk viewpoint", "Peaceful mountain stay away from crowds"]'::jsonb,
  '[{"day":1,"title":"NJP / Bagdogra to Pelling","description":"Drive from NJP or Bagdogra through South Sikkim hills to Pelling. Check in and enjoy calm Himalayan sunset views."},{"day":2,"title":"Pelling Full-Day Sightseeing","description":"Cover Pemayangtse Monastery, Rabdentse Ruins, Khecheopalri Lake, Kanchenjunga Falls, Rimbi Falls, and the Pelling Skywalk."},{"day":3,"title":"Local Leisure or Namchi Excursion","description":"Enjoy a slow morning facing the peaks, explore local villages, or opt for an excursion toward Ravangla Buddha Park."},{"day":4,"title":"Departure to NJP / Bagdogra","description":"Check out after breakfast and drive back to NJP Station or Bagdogra Airport."}]'::jsonb,
  '["Private transfers & Pelling sightseeing", "Hotel accommodation per finalized quote", "Driver allowance, tolls & parking"]'::jsonb,
  '["Skywalk & monument entry tickets", "Rail / air tickets & personal expenses", "Optional Ravangla / Namchi add-on charges"]'::jsonb,
  '["/images/hero-himalayas.jpg", "/images/sikkim-north.jpg"]'::jsonb,
  '/images/hero-himalayas.jpg', false, true, 7
),
(
  'sikkim-custom-tour', 'sikkim', 'Custom Sikkim Tour',
  'Custom Duration', 4, 5, NULL, 'INR', 'Custom Quote',
  'Build your own Sikkim journey combining Gangtok, North Sikkim, Pelling, Ravangla, Zuluk, or Darjeeling at your pace.',
  '["100% tailored itinerary & travel dates", "Choice of hotel category & vehicle type", "Family, honeymoon & group friendly", "Direct coordination via Siliguri / NJP team"]'::jsonb,
  '[{"day":1,"title":"Tailored Arrival & Route Design","description":"Tell us your travel dates, group size, and preferred Sikkim stops — we design a day-by-day plan with practical driving times."},{"day":2,"title":"Your Chosen Sikkim Circuits","description":"Combine East Sikkim (Tsomgo / Nathula), North Sikkim (Lachung / Lachen), West Sikkim (Pelling), or South Sikkim (Ravangla / Namchi)."},{"day":3,"title":"Transparent Quotation & Support","description":"Receive a clear itemized quote based on actual season rates before confirming your booking."}]'::jsonb,
  '["Customized per finalized quotation"]'::jsonb,
  '["Customized per finalized quotation"]'::jsonb,
  '["/images/sikkim-main.jpg", "/images/sikkim-north.jpg"]'::jsonb,
  '/images/sikkim-north.jpg', false, true, 8
),
(
  'nepal-kathmandu-tour', 'nepal', 'Kathmandu Heritage Tour',
  '3 Nights / 4 Days', 3, 4, NULL, 'INR', 'Price on Request',
  'Explore Kathmandu Valley''s timeless UNESCO temples, stupas, royal squares, and rich Himalayan spiritual heritage.',
  '["Pashupatinath Temple & Boudhanath Stupa", "Swayambhunath (Monkey Temple)", "Kathmandu & Patan Durbar Squares", "Optional Nagarkot sunrise add-on"]'::jsonb,
  '[{"day":1,"title":"Arrival in Kathmandu","description":"Arrive in Kathmandu and transfer to your hotel. Evening at leisure around Thamel or nearby markets."},{"day":2,"title":"Spiritual Heritage Sightseeing","description":"Visit Pashupatinath Temple, Boudhanath Stupa, and Swayambhunath Stupa with time to take in valley viewpoints."},{"day":3,"title":"Kathmandu & Patan Durbar Squares","description":"Explore historic royal courtyards, wood-carved temples, and local artisan streets in Kathmandu and Patan."},{"day":4,"title":"Departure","description":"Breakfast at hotel and transfer for your onward journey."}]'::jsonb,
  '["Private vehicle sightseeing in Kathmandu", "Hotel stay as confirmed in quote", "Arrival / departure transfers as agreed"]'::jsonb,
  '["Flights, cross-border permits & visa fees (if applicable)", "Monument entry fees & local guide charges", "Personal expenses & meals not specified"]'::jsonb,
  '["/images/nepal-kathmandu.jpg", "/images/nepal-main.jpg"]'::jsonb,
  '/images/nepal-kathmandu.jpg', false, true, 9
),
(
  'nepal-pokhara-tour', 'nepal', 'Pokhara Lake & Himalaya Tour',
  '3 Nights / 4 Days', 3, 4, NULL, 'INR', 'Price on Request',
  'Soak in Annapurna reflections across Phewa Lake, sunrise from Sarangkot, waterfalls, and relaxed lakeside evenings.',
  '["Sarangkot Himalayan sunrise viewpoint", "Phewa Lake & Tal Barahi Temple", "Davis Falls & Gupteshwor Cave", "World Peace Pagoda panorama"]'::jsonb,
  '[{"day":1,"title":"Arrival in Pokhara","description":"Arrive in Pokhara, check in near Lakeside, and enjoy a relaxed evening beside Phewa Lake."},{"day":2,"title":"Sarangkot Sunrise & Pokhara Sights","description":"Early morning drive to Sarangkot for Annapurna views. Later visit Davis Falls, Gupteshwor Mahadev Cave, Seti Gorge, and World Peace Pagoda."},{"day":3,"title":"Phewa Lake & Leisure Day","description":"Morning boating on Phewa Lake and visit Tal Barahi Temple. Free afternoon for cafes, shopping, or optional adventure activities at direct cost."},{"day":4,"title":"Departure","description":"Check out after breakfast and transfer for your onward travel."}]'::jsonb,
  '["Private sightseeing vehicle in Pokhara", "Hotel accommodation as confirmed", "Transfers per finalized itinerary"]'::jsonb,
  '["Flights / long-distance transport unless quoted", "Boating, paragliding & entry tickets", "Personal expenses & meals not listed"]'::jsonb,
  '["/images/nepal-main.jpg", "/images/nepal-kathmandu.jpg"]'::jsonb,
  '/images/nepal-main.jpg', true, true, 10
),
(
  'nepal-kathmandu-pokhara', 'nepal', 'Kathmandu + Pokhara Combo Tour',
  '5 Nights / 6 Days', 5, 6, NULL, 'INR', 'Price on Request',
  'Our signature Nepal itinerary blending the sacred heritage of Kathmandu with the lakeside beauty of Pokhara.',
  '["Best of both Kathmandu & Pokhara", "UNESCO stupas, temples & royal squares", "Sarangkot sunrise & Phewa Lake views", "Scenic overland or optional flight transfer"]'::jsonb,
  '[{"day":1,"title":"Arrival in Kathmandu","description":"Arrive in Kathmandu, transfer to hotel, and relax for the evening."},{"day":2,"title":"Kathmandu Valley Sightseeing","description":"Visit Pashupatinath Temple, Boudhanath Stupa, Swayambhunath, and Kathmandu Durbar Square."},{"day":3,"title":"Drive to Pokhara","description":"Scenic mountain highway drive from Kathmandu to Pokhara alongside river valleys. Evening free at Lakeside."},{"day":4,"title":"Sarangkot Sunrise & Pokhara Tour","description":"Sunrise from Sarangkot followed by Davis Falls, Gupteshwor Cave, Seti Gorge, and World Peace Pagoda."},{"day":5,"title":"Return to Kathmandu","description":"Enjoy a calm morning by Phewa Lake before driving back to Kathmandu (optional domestic flight upgrade available on enquiry)."},{"day":6,"title":"Departure","description":"Breakfast and onward transfer."}]'::jsonb,
  '["Private transfers & sightseeing per itinerary", "5 nights accommodation as finalized", "Meal plan specified in quotation"]'::jsonb,
  '["International / domestic flights unless quoted", "Entry fees, boating & optional activities", "Personal expenses, tips & insurance"]'::jsonb,
  '["/images/nepal-main.jpg", "/images/nepal-kathmandu.jpg"]'::jsonb,
  '/images/nepal-kathmandu.jpg', true, true, 11
),
(
  'nepal-custom-tour', 'nepal', 'Custom Nepal Tour',
  'Custom Duration', 4, 5, NULL, 'INR', 'Custom Quote',
  'Plan a tailored Nepal trip including Kathmandu, Pokhara, Chitwan, Lumbini, Nagarkot, or Siliguri cross-border pickup.',
  '["Flexible route & pacing", "Pilgrimage, family & group customization", "Optional Chitwan / Lumbini / Nagarkot", "Cross-border Siliguri coordination"]'::jsonb,
  '[{"day":1,"title":"Share Your Requirements","description":"Let us know your preferred dates, entry point (flight or Panitanki / Kakarbhitta border), and group size."},{"day":2,"title":"Custom Itinerary Proposal","description":"We craft a realistic day-by-day Nepal schedule matching your comfort, interests, and budget."},{"day":3,"title":"Confirm & Travel Smoothly","description":"Approve the finalized inclusions and itemized quote before confirming your journey."}]'::jsonb,
  '["Customized per finalized quotation"]'::jsonb,
  '["Customized per finalized quotation"]'::jsonb,
  '["/images/nepal-main.jpg", "/images/nepal-kathmandu.jpg"]'::jsonb,
  '/images/nepal-main.jpg', false, true, 12
),
(
  'bhutan-thimphu-paro', 'bhutan', 'Thimphu & Paro Essentials — 4 Nights / 5 Days',
  '4 Nights / 5 Days', 4, 5, NULL, 'INR', 'Price on Request',
  'A smooth introduction to Bhutan covering Phuentsholing entry, Thimphu''s cultural landmarks, Paro valley, and the iconic Tiger''s Nest hike.',
  '["NJP / Bagdogra to Jaigaon–Phuentsholing border transfer", "Buddha Dordenma, Memorial Chorten & Tashichho Dzong", "Paro Taktsang (Tiger''s Nest) trek day", "Entry permit checklist & coordination guidance"]'::jsonb,
  '[{"day":1,"title":"NJP / Bagdogra to Phuentsholing","description":"Pickup from NJP Station or Bagdogra Airport and drive through Dooars plains to Jaigaon / Phuentsholing border."},{"day":2,"title":"Phuentsholing to Thimphu","description":"Drive uphill through forested ridges to Bhutan''s capital, Thimphu."},{"day":3,"title":"Thimphu Sightseeing & Transfer to Paro","description":"Visit Buddha Dordenma, Memorial Chorten, Folk Heritage Museum, and Tashichho Dzong, then drive to Paro."},{"day":4,"title":"Paro Sightseeing & Tiger''s Nest Hike","description":"Excursion to Paro Taktsang (Tiger''s Nest Monastery) and Rinpung Dzong."},{"day":5,"title":"Return to Phuentsholing / Onward Drop","description":"Drive back toward Phuentsholing and continue to NJP / Bagdogra (or Paro Airport)."}]'::jsonb,
  '["Private vehicle transfers per finalized route", "Hotel accommodation as selected during enquiry", "Meal plan agreed in final quotation", "Sightseeing & permit coordination guidance"]'::jsonb,
  '["Bhutan Sustainable Development Fee (SDF) & permit fees unless quoted", "Train / air tickets & travel insurance", "Monument entry tickets & guide fees if applicable", "Personal expenses & meals not specified"]'::jsonb,
  '["/images/sikkim-north.jpg", "/images/hero-himalayas.jpg"]'::jsonb,
  '/images/sikkim-north.jpg', true, true, 13
),
(
  'bhutan-classic-tour', 'bhutan', 'Classic Bhutan (Thimphu, Punakha & Paro)',
  '5 Nights / 6 Days', 5, 6, NULL, 'INR', 'Price on Request',
  'Our complete Bhutan circuit linking Phuentsholing, Thimphu, Dochula Pass, majestic Punakha Dzong, and Paro''s cliffside monastery.',
  '["Dochula Pass (108 chortens) Himalayan viewpoint", "Punakha Dzong & Suspension Bridge", "Thimphu monuments & cultural sites", "Paro Taktsang (Tiger''s Nest) excursion"]'::jsonb,
  '[{"day":1,"title":"Arrival at Phuentsholing","description":"Transfer from NJP / Bagdogra to Jaigaon / Phuentsholing border and complete entry formalities."},{"day":2,"title":"Phuentsholing to Thimphu","description":"Scenic mountain drive to Thimphu."},{"day":3,"title":"Thimphu to Punakha via Dochula Pass","description":"Cross Dochula Pass (108 Chortens) to Punakha; visit Punakha Dzong and Suspension Bridge."},{"day":4,"title":"Punakha to Paro","description":"Drive via Chimi Lhakhang back across Dochula Pass to Paro Valley."},{"day":5,"title":"Tiger''s Nest Monastery & Paro Sights","description":"Dedicated day for Paro Taktsang (Tiger''s Nest) and Rinpung Dzong."},{"day":6,"title":"Departure Transfer","description":"Return toward Phuentsholing and NJP / Bagdogra (or Paro Airport)."}]'::jsonb,
  '["Private vehicle transfers & sightseeing", "5 nights hotel stay (category confirmed in quote)", "Meal plan as specified in final quotation", "Permit documentation guidance"]'::jsonb,
  '["SDF & official permit fees unless explicitly quoted", "Rail / air fares & travel insurance", "Entry fees, optional pony rides & personal expenses", "Anything not listed in inclusions"]'::jsonb,
  '["/images/sikkim-north.jpg", "/images/hero-himalayas.jpg"]'::jsonb,
  '/images/sikkim-north.jpg', true, true, 14
),
(
  'bhutan-valley-escape', 'bhutan', 'Bhutan Valley & Monastery Escape — 6 Nights / 7 Days',
  '6 Nights / 7 Days', 6, 7, NULL, 'INR', 'Price on Request',
  'An unhurried Bhutan journey adding the serene glacial meadows of Phobjikha Valley and Gangtey Monastery alongside Thimphu, Punakha & Paro.',
  '["Quiet alpine stay in Phobjikha Valley & Gangtey Monastery", "Punakha Dzong, Dochula Pass & Chimi Lhakhang", "Thimphu & Paro classic sightseeing", "Flexible pace suited for families & photographers"]'::jsonb,
  '[{"day":1,"title":"NJP / Bagdogra to Phuentsholing","description":"Road transfer to Phuentsholing border town."},{"day":2,"title":"Phuentsholing to Thimphu","description":"Scenic drive up into Thimphu Valley."},{"day":3,"title":"Thimphu to Punakha","description":"Cross Dochula Pass and explore Punakha Dzong."},{"day":4,"title":"Punakha to Phobjikha Valley","description":"Drive to Phobjikha Valley and visit Gangtey Monastery."},{"day":5,"title":"Phobjikha to Paro","description":"Return across mountain passes toward Paro Valley."},{"day":6,"title":"Paro & Tiger''s Nest Excursion","description":"Full-day Paro sightseeing featuring Tiger''s Nest Monastery and Rinpung Dzong."},{"day":7,"title":"Departure Transfer","description":"Drive back to Phuentsholing and onward to NJP / Bagdogra (or Paro Airport)."}]'::jsonb,
  '["Private vehicle transfers & sightseeing", "6 nights hotel stay per finalized quote", "Meal plan as confirmed in booking quote"]'::jsonb,
  '["SDF, permit charges & mandatory guide fees unless quoted", "Flights / train tickets & travel insurance", "Entry tickets & personal expenses"]'::jsonb,
  '["/images/sikkim-north.jpg", "/images/hero-himalayas.jpg"]'::jsonb,
  '/images/hero-himalayas.jpg', false, true, 15
),
(
  'bhutan-custom-tour', 'bhutan', 'Custom Bhutan Tour',
  'Custom Duration', 5, 6, NULL, 'INR', 'Custom Quote',
  'Design a bespoke Bhutan journey including Thimphu, Punakha, Paro, Phobjikha, Bumthang, or Siliguri / Dooars extensions.',
  '["Custom dates, hotel tier & vehicle options", "Border pickup via Phuentsholing or Paro flight", "Option to combine with Darjeeling or Sikkim", "Transparent itemized quotation before confirming"]'::jsonb,
  '[{"day":1,"title":"Share Your Travel Plan","description":"Tell us your preferred dates, group size, and entry point (Phuentsholing or Paro Airport)."},{"day":2,"title":"Custom Itinerary & Requirements","description":"We prepare a practical day-by-day route and list current documentation / SDF requirements."},{"day":3,"title":"Approve Your Final Quote","description":"Review all inclusions, exclusions, and actual season rates before confirming your trip."}]'::jsonb,
  '["Customized per finalized quotation"]'::jsonb,
  '["Customized per finalized quotation"]'::jsonb,
  '["/images/sikkim-north.jpg", "/images/hero-himalayas.jpg"]'::jsonb,
  '/images/sikkim-north.jpg', false, true, 16
)
on conflict (slug) do nothing;

-- Gallery Images (local editorial photography — admin can upload more to Supabase Storage)
insert into public.gallery_images (title, category, image_url, caption, sort_order, is_featured)
select * from (values
  ('Kanchenjunga Dawn Over Tea Gardens', 'Darjeeling', '/images/hero-himalayas.jpg', 'Golden morning light above emerald slopes of the Eastern Himalayas.', 1, true),
  ('Darjeeling Tea Estates', 'Darjeeling', '/images/darjeeling-main.jpg', 'Terraced tea gardens curving toward misty mountain ridges.', 2, true),
  ('Darjeeling Himalayan Toy Train', 'Darjeeling', '/images/darjeeling-train.jpg', 'Iconic mountain rail journey looping through Himalayan gardens.', 3, true),
  ('Tsomgo Glacial Lake', 'Sikkim', '/images/sikkim-main.jpg', 'High-altitude waters framed by colourful prayer flags in East Sikkim.', 4, true),
  ('Yumthang Valley, North Sikkim', 'Sikkim', '/images/sikkim-north.jpg', 'Alpine streams, pine forests, and snow peaks in North Sikkim.', 5, true),
  ('Phewa Lake, Pokhara', 'Nepal', '/images/nepal-main.jpg', 'Calm sunrise boats mirroring Annapurna and Machapuchare peaks.', 6, true),
  ('Boudhanath Stupa, Kathmandu', 'Nepal', '/images/nepal-kathmandu.jpg', 'Sacred stupa and prayer flags in golden late-afternoon light.', 7, true),
  ('Alpine Valley Horizon, Bhutan', 'Bhutan', '/images/sikkim-north.jpg', 'Misty forested valleys & snow peaks inspiring Bhutan journeys.', 8, true),
  ('Eastern Himalayan Horizon', 'Experiences', '/images/hero-himalayas.jpg', 'Scenic journeys starting from NJP Station Road, Siliguri.', 9, true)
) as v(title, category, image_url, caption, sort_order, is_featured)
where not exists (select 1 from public.gallery_images limit 1);

-- Default Site Content
insert into public.site_content (key, value) values
(
  'hero',
  '{
    "eyebrow": "DARJEELING  |  SIKKIM  |  NEPAL  |  BHUTAN",
    "headline": "GURUJI TRAVELS",
    "tagline": "YOUR JOURNEY, OUR RESPONSIBILITY.",
    "subheadline": "Thoughtfully planned Himalayan journeys from NJP Station Road, Siliguri. Private road transfers, flexible itineraries, and transparent custom quotes tailored to your travel dates."
  }'::jsonb
),
(
  'company',
  '{
    "brandName": "GURUJI TRAVELS",
    "tagline": "YOUR JOURNEY, OUR RESPONSIBILITY.",
    "focus": "DARJEELING | SIKKIM | NEPAL | BHUTAN",
    "phone": "+91 9382914589",
    "secondaryPhone": "+91 9932055203",
    "whatsapp": "919382914589",
    "email": "rajchanda537@gmail.com",
    "address": "NJP Station Road, Siliguri, West Bengal, India",
    "officeHours": "Contact us on Phone or WhatsApp for current desk timings",
    "intro": "Located on NJP Station Road in Siliguri — the natural gateway to the Eastern Himalayas — Guruji Travels plans comfortable, personalized tours across Darjeeling, Sikkim, Nepal, and Bhutan.",
    "mission": "To make every Himalayan journey clear, comfortable, and well-coordinated by providing honest guidance, dependable transfers, and itineraries built around each traveller''s pace and budget."
  }'::jsonb
)
on conflict (key) do nothing;
