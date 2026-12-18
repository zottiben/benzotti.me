import { useState } from "react";

const FOOD_TAG = "🍴 Must Eat";

const days = [
  {
    date: "Sunday, 5 April",
    label: "Arrival — Mong Kok & Yau Ma Tei",
    theme: "Mong Kok / Yau Ma Tei",
    color: "#C8102E",
    accent: "#FF6B6B",
    transport: null,
    sections: [
      {
        time: "Afternoon",
        icon: "🏨",
        title: "Check In — Cordis Hotel",
        desc: "Settle in, freshen up. The hotel sits steps from Mong Kok MTR on the Tsuen Wan line — the whole city is at your feet from day one.",
      },
      {
        time: "Late Afternoon",
        icon: "🛍️",
        title: "Ladies' Market (女人街) — Leisure Walk",
        desc: "A 5-minute walk along Tung Choi Street. Classic Hong Kong street market for souvenirs, accessories, and street snacks. Bargaining expected — be playful about it!",
        transport: "🚶 5 min walk from Cordis",
      },
      {
        time: "6:30 PM",
        icon: "🍲",
        title: "Dinner — Hing Kee Restaurant (興記煲仔飯)",
        desc: "Head one stop south to Yau Ma Tei and walk to Temple Street. Hing Kee is the landmark claypot rice restaurant right on Temple Street — open-air tables, no frills, extraordinary food. The crisped bottom of the claypot rice is legendary. Spare ribs & Chinese sausage is the classic order. Opens at 5:30pm; arrive by 6:30pm to beat the queue.",
        transport: "🚇 MTR: Mong Kok → Jordan (1 stop, ~$5 HKD) then 🚶 5 min walk to Temple Street",
        food: true,
        foodInfo: "15 Temple Street, Yau Ma Tei · Opens 1:30-3:30pm & 5:30pm-midnight daily · Cash only",
        mustTry: "Spare Ribs & Chinese Sausage Claypot Rice, Crispy Pork Claypot",
      },
      {
        time: "8:00 PM",
        icon: "🌃",
        title: "Temple Street Night Market — Leisure",
        desc: "Stroll Temple Street after dinner — fortune tellers, Cantonese opera buskers, and souvenir stalls. The market comes alive after 8pm. Walk back through Jordan and catch the MTR home when ready.",
        transport: "🚇 MTR: Jordan → Mong Kok (1 stop back to hotel)",
      },
    ],
  },
  {
    date: "Monday, 6 April",
    label: "Tsim Sha Tsui",
    theme: "Tsim Sha Tsui",
    color: "#003087",
    accent: "#4A90D9",
    transport: "🚇 MTR: Mong Kok → Tsim Sha Tsui (Tsuen Wan line, 2 stops, ~5 min, $5 HKD)",
    sections: [
      {
        time: "7:00 AM",
        icon: "☕",
        title: "Breakfast — Kam Wah Bakery (金華冰廳)",
        desc: "Start the day at this Mong Kok/Prince Edward institution, open since 1973. Just a 5-minute walk from the Cordis. Come early — the polo buns (pineapple buns with thick butter) are fresh and warm at this hour and the queues are short. Order: polo bun with butter + Hong Kong milk tea (silk stocking tea). A perfect local breakfast before heading to TST.",
        transport: "🚶 5 min walk from Cordis Hotel toward Prince Edward",
        food: true,
        foodInfo: "47 Bute Street, Prince Edward · Opens 6:30am–midnight daily · Cash-friendly",
        mustTry: "Polo Bun with Butter (菠蘿油), HK Milk Tea, Egg Tart",
      },
      {
        time: "9:00 AM",
        icon: "🎨",
        title: "Hong Kong Museum of History — Culture",
        desc: "Journey through Hong Kong from prehistoric times to the handover. Free admission. With a 4-year-old, aim for 45 minutes rather than the full museum — the ground floor dioramas and life-size street recreations are the most engaging sections for kids. Located on Chatham Road South.",
        transport: "🚇 MTR to Tsim Sha Tsui, Exit B2, 12 min walk",
      },
      {
        time: "12:00 PM",
        icon: "🥟",
        title: "Lunch — Shek Kee Wonton Noodle Note",
        desc: "Note: Shek Kee Wonton Noodle is located in TST but is CLOSED on Sundays — it's been moved to your Wan Chai day (April 9). For today's lunch, explore TST options: Din Tai Fung at Silvercord Centre for legendary xiao long bao, or any of the seafood lunch sets along Kimberley Road.",
      },
      {
        time: "2:00 PM",
        icon: "🛍️",
        title: "Harbour City & Canton Road Shopping",
        desc: "One of Asia's largest malls. 700+ shops across fashion, lifestyle, beauty, and dining. Connected directly to the waterfront. Lane Crawford, Apple, and all major international brands.",
      },
      {
        time: "3:00 PM",
        icon: "🦸",
        title: "Hong Kong Avenue of Comic Stars — Kowloon Park",
        desc: "The world's first themed walkway dedicated to comics, tucked inside Kowloon Park. Phase Four (opened November 2024) features over 40 vivid, full-colour statues of iconic Hong Kong comic characters spanning the 1960s to today, plus bronze handprints of their creators, two staircases painted floor-to-ceiling with comic murals, and exhibition panels profiling over 100 HK comics artists. Characters range from classic martial arts heroes to modern manga-style figures. Free entry, beautiful for photos, and totally unique — nothing like it exists anywhere else in the world. Allow 30–45 minutes.",
        transport: "🚶 MTR Tsim Sha Tsui Exit A1, 5-10 min walk through Kowloon Park · Free admission daily",
      },
      {
        time: "4:00 PM",
        icon: "🎬",
        title: "Avenue of Stars & Hong Kong Film Awards Statue",
        desc: "Walk south from Kowloon Park to the TST waterfront for the full Avenue of Stars experience. At the Salisbury Garden entrance, a towering 4.5-metre bronze replica of the Hong Kong Film Awards statuette greets you — the city's tribute to its golden era of cinema. Along the 440-metre harbourfront promenade, nine red pillars trace 100 years of Hong Kong film history. Spot the handprints of Michelle Yeoh, Tony Leung, Jackie Chan, John Woo, and over 100 more legends set into the wooden railings. The iconic 2.5-metre bronze Bruce Lee statue stands at the eastern end, water flowing at his feet — a nod to his famous quote. The redesigned promenade also features the McDull cartoon pig statue, ambassador of HK animation.",
        transport: "🚶 10 min walk south from Kowloon Park through Salisbury Garden to the waterfront · Free admission",
      },
      {
        time: "6:00 PM",
        icon: "🌆",
        title: "Golden Hour on the Promenade — Leisure",
        desc: "Stay on the Avenue of Stars waterfront as the light changes over Victoria Harbour at dusk. The skyline transforms dramatically as the sun sets behind the HK Island towers. Grab a drink from a nearby café or a snack from the 7-Eleven on Salisbury Road and find a bench along the railing. This is one of the finest free views on earth.",
      },
      {
        time: "8:00 PM",
        icon: "✨",
        title: "A Symphony of Lights — Free Nightly Show",
        desc: "The world's largest permanent light and sound show illuminates the entire Victoria Harbour skyline precisely at 8pm every night. Dozens of buildings across both shores synchronise lasers, searchlights, and LED facades to music. Stay exactly where you are on the Avenue of Stars promenade — it's the best viewing spot in the city. Arrive by 7:45pm to hold your place at the railing. FREE entry.",
      },
      {
        time: "9:00 PM",
        icon: "🍱",
        title: "Dinner — Hutong or Aqua (One Peking Road)",
        desc: "Hutong (28/F) serves refined northern Chinese cuisine with jaw-dropping harbour views. Aqua (29/F) offers Japanese-Italian fusion with equal spectacle. Both require advance booking.",
        transport: "🚇 MTR: Tsim Sha Tsui → Mong Kok after dinner",
      },
    ],
  },
  {
    date: "Tuesday, 7 April",
    label: "Disneyland — All Day",
    theme: "Hong Kong Disneyland",
    color: "#5C2D91",
    accent: "#A67AD4",
    transport: "🚇 MTR: Mong Kok → Lai King (Tsuen Wan line) → Sunny Bay (Airport line) → Disneyland Resort line (~45 min total, ~$30 HKD) — Early Entry: 9:30am · General opening: 10am",
    sections: [
      {
        time: "8:30 AM Depart",
        icon: "🚇",
        title: "Travel to Disneyland — Early Entry",
        desc: "Depart the hotel by 8:30am to make the most of your early entry pass. The MTR Disneyland Resort line has Disney-themed carriages — fun from the moment you board. Early entry holders can access select attractions from 9:30am, a full 30 minutes before general crowds pour in. Use this window to hit the most popular rides with zero queue. Buy park tickets in advance online and have your early entry pass ready at the gate.",
      },
      {
        time: "9:30 AM",
        icon: "🏰",
        title: "Early Entry — Castle & First Rides Queue-Free",
        desc: "You're in before the crowds. Head straight to your priority rides while the park is near-empty. It's A Small World and Mystic Manor are both typically accessible during early entry and have essentially no queue at this hour. Get your photos at the Castle of Magical Dreams before the main street fills up — you'll have it almost to yourselves.",
      },
      {
        time: "Morning",
        icon: "🚀",
        title: "Tomorrowland & Fantasyland — Kid Priority Rides",
        desc: "Skip Iron Man Experience and Ant-Man & the Wasp — both are loud, intense 4D rides that are likely too overwhelming for a 4-year-old. Instead, head to Fantasyland first: It's A Small World is perfect at this age (gentle, colourful, magical), Dumbo the Flying Elephant is a favourite, and the Mad Hatter Tea Cups are great fun. RC Racer at Toy Story Land has a height requirement of 102cm — check on the day. Big Grizzly Mountain requires 81cm minimum, which should be fine, and is genuinely exciting without being frightening.",
      },
      {
        time: "Midday",
        icon: "🎡",
        title: "Fantasyland, Grizzly Gulch & Toy Story Land",
        desc: "Big Grizzly Mountain Runaway Mine Cars (family-friendly thrills), RC Racer at Toy Story Land, and the lush Adventureland Jungle River Cruise.",
      },
      {
        time: "12:30 PM",
        icon: "🍔",
        title: "Lunch — In-Park Dining",
        desc: "Plaza Inn (Fantasyland) for Cantonese-style Disney dining and character appearances, or Main Street Bakery for quick bites. Pre-book character dining online if desired.",
      },
      {
        time: "Afternoon",
        icon: "🦁",
        title: "Festival of the Lion King & Mystic Manor",
        desc: "Festival of the Lion King is the park's showpiece live performance — check schedule and arrive early. Mystic Manor is HK Disneyland's most acclaimed original attraction — a dark ride through a enchanted manor.",
      },
      {
        time: "3:00 PM",
        icon: "😴",
        title: "Midday Rest & Recharge",
        desc: "You've been in the park since 9:30am — a 4-year-old will need a proper break before the evening show. Find a quiet spot in the park, grab ice cream on Main Street, or head back to the hotel for a nap if you're staying nearby. You need the child rested and in good spirits for the 8pm show — this rest window is what makes the late night possible without a meltdown.",
      },
      {
        time: "5:00 PM",
        icon: "🦁",
        title: "Festival of the Lion King & Afternoon Rides",
        desc: "Festival of the Lion King is the park's showpiece live performance — colourful, loud, and brilliant for a 4-year-old. Check the schedule and arrive 15 minutes early for a good seat. After the show, use the quieter late-afternoon window to revisit favourite rides or explore anything you missed in the morning.",
      },
      {
        time: "6:30 PM",
        icon: "🍔",
        title: "Early Dinner — In-Park Dining",
        desc: "Eat before the evening crowds build around Main Street ahead of the show. Plaza Inn in Fantasyland is the most family-friendly option with character appearances. Get a table by 6:30pm, eat at a relaxed pace, and position yourselves on Main Street by 7:30pm for a good viewing spot.",
      },
      {
        time: "7:30 PM",
        icon: "🎆",
        title: "Momentous Nighttime Spectacular — Claim Your Spot",
        desc: "Find a spot along Main Street U.S.A. by 7:30pm — the closer to the castle the better for the full projection effect. The show starts at 8pm sharp. A well-rested 4-year-old will absolutely love this: castle projections, drones, fireworks, and music all at once. One of the most memorable things you can do in Hong Kong with a young child.",
      },
      {
        time: "After Show",
        icon: "🚇",
        title: "Return to Hotel",
        desc: "The crowds exit fast after Momentous — follow the flow to the MTR station. Last trains run well past midnight so no rush. Expect a sleepy child on the journey home.",
        transport: "🚇 MTR: Disneyland Resort → Sunny Bay → Lai King → Mong Kok (~45 min)",
      },
    ],
  },
  {
    date: "Wednesday, 8 April",
    label: "Central, SoHo & Victoria Peak",
    theme: "Central & The Peak",
    color: "#1A5C38",
    accent: "#4CAF7D",
    transport: "🚇 MTR: Mong Kok → Central (Tsuen Wan line, ~12 min, $11 HKD)",
    sections: [
      {
        time: "8:30 AM",
        icon: "🌸",
        title: "Flower Market Road & Bird Garden — Morning Wander",
        desc: "Early morning is the best time to visit — vendors are restocking, the blooms are at their freshest, and the street is peaceful before the tourist crowds arrive. Flower Market Road (花墟道) is one of Hong Kong's most photogenic streets: hundreds of stalls spilling buckets of tropical blooms, orchids, anthuriums, and exotic plants onto the pavement. Locals come here every single day. Grab a coffee from a nearby cha chaan teng on your way (plenty on Fa Yuen Street). Continue a few minutes further to Yuen Po Street Bird Garden (雀鳥花園) — a tranquil enclosure of carved wooden cages and songbirds that feels completely removed from the city around it. Allow a leisurely 90 minutes before heading back for dim sum.",
        transport: "🚶 10 min walk from Cordis Hotel toward Prince Edward · Free entry",
      },
      {
        time: "11:00 AM",
        icon: "🥟",
        title: "Brunch — One Dim Sum (一點心)",
        desc: "This former Michelin-starred dim sum institution opens at 11am on weekdays — arrive right as doors open to beat the queue. The har gow and siu mai are legendary. Cash only. Allow about an hour to eat.",
        transport: "🚶 5 min walk from the Flower Market area to 15 Playing Field Road",
        food: true,
        foodInfo: "15 Playing Field Road, Prince Edward · Mon-Fri 11am-12:30am, Sat-Sun 10am-12:30am · Cash only",
        mustTry: "Har Gow (Shrimp Dumplings), Siu Mai, BBQ Pork Bun, Fried Taro Dumpling",
      },
      {
        time: "12:15 PM",
        icon: "🚇",
        title: "Head to Central via Graham Street Market",
        desc: "MTR from Prince Edward to Central (~12 min). Surface at Exit D and drift through Graham Street Market — one of Central's oldest wet markets, with produce vendors, tofu stalls, and century-old shopfronts. It leads naturally uphill toward Gage Street. No rush today — you're not eating at Yat Lok until 2:15pm.",
        transport: "🚇 MTR: Prince Edward → Central (Tsuen Wan line, ~12 min, $11 HKD)",
      },
      {
        time: "1:15 PM",
        icon: "☕",
        title: "Milk Tea — Lan Fong Yuen (蘭芳園)",
        desc: "The birthplace of Hong Kong silk-stocking milk tea, open since 1952. At this hour you're well past the frenetic noon rush — easier to get a table, unhurried pace. The tea is strained through a cloth bag until it's extraordinarily smooth and rich. Take a seat if you can, or grab a takeaway cup and stand on Gage Street like a local. A pork chop bun alongside is a must if you have room.",
        transport: "🚶 2 min walk from Graham Street Market up to 2 Gage Street",
        food: true,
        foodInfo: "2 Gage Street, Central · Mon-Sat 7:30am-6pm · Closed Sundays · Cash only",
        mustTry: "Silk-Stocking Milk Tea (絲襪奶茶), Iced Yuenyeung (Coffee + Tea), Pork Chop Bun",
      },
      {
        time: "2:15 PM",
        icon: "🍗",
        title: "Late Lunch — Yat Lok BBQ Roast Goose (一樂燒鵝)",
        desc: "2:15pm is the sweet spot at Yat Lok — the frenzied lunchtime queue has completely dissolved, tables turn fast, and the goose is still going strong. This Michelin-starred institution on Stanley Street has been roasting geese since 1957. The skin is shimmering and lacquered, the dark meat intensely flavourful — eat it over lai fun noodles in a clear goose-fat broth. Expect no-frills service and shared tables; all part of the experience. Closed Sundays. Cash only.",
        transport: "🚶 3 min walk from Lan Fong Yuen down to Stanley Street",
        food: true,
        foodInfo: "G/F 34-38 Stanley Street, Central · Mon-Sat 10am-8:30pm · Closed Sundays · Cash only",
        mustTry: "Roast Goose with Lai Fun Noodles, Quarter Goose with Rice, Char Siu (BBQ Pork)",
      },
      {
        time: "3:30 PM",
        icon: "⛩️",
        title: "Man Mo Temple & Hollywood Road — Culture",
        desc: "Walk uphill from Stanley Street to this atmospheric 19th-century temple thick with coiled incense. Then browse the antique dealers and galleries lining Hollywood Road — a great stretch for Chinese ceramics, vintage movie posters, and genuinely interesting souvenirs.",
        transport: "🚶 15 min walk uphill, or hop on the Mid-Levels Escalator from the bottom of Central",
      },
      {
        time: "4:15 PM",
        icon: "🥐",
        title: "Pastry Stop — Bakehouse SoHo",
        desc: "Right on the Mid-Levels Escalator route through SoHo — grab a pastry to go and keep moving uphill. Their sourdough egg tart has a flaky, caramelised base unlike any traditional HK egg tart. Quick 10-minute stop.",
        transport: "🚶 On the Mid-Levels Escalator route · 5 Staunton Street, SoHo",
        food: true,
        foodInfo: "5 Staunton Street, SoHo · Daily 8am-9pm · Cards accepted",
        mustTry: "Sourdough Egg Tart, Almond Croissant",
      },
      {
        time: "5:00 PM",
        icon: "🚠",
        title: "Victoria Peak via Peak Tram — Golden Hour Ascent",
        desc: "Head back down to Central and catch the Peak Tram from Garden Road. A 5pm ascent puts you at the summit during golden hour — extraordinary light over the harbour, and perfectly positioned to watch the whole city illuminate as darkness falls.",
        transport: "🚌 Bus 26 from Des Voeux Rd or taxi to Garden Rd · 🚠 Peak Tram $88 HKD return (~8 min ride)",
      },
      {
        time: "5:30 PM",
        icon: "🏙️",
        title: "The Peak — Sunset & Circuit Walk",
        desc: "The Peak Circuit trail (45 min, easy loop) gives panoramic views of both the harbour and the wild south-side coastline. Or head to Sky Terrace 428 to watch the sun set from 428m. Bakehouse has a branch inside the Peak Tower too if you want one more egg tart before descending.",
      },
      {
        time: "7:30 PM",
        icon: "🚇",
        title: "Descend & Head to Sham Shui Po",
        desc: "Take the Peak Tram back down to Central, then MTR home via the Tsuen Wan line. Sham Shui Po is right on the way back to Mong Kok — a perfectly logical dinner stop before the final 3 stops home. Oi Man Sang's kitchen hits full stride by 8pm.",
        transport: "🚠 Peak Tram down → 🚶 short walk to Central MTR → 🚇 Tsuen Wan line: Central → Sham Shui Po (~20 min, $13 HKD)",
      },
      {
        time: "8:00 PM",
        icon: "🔥",
        title: "Dinner — Oi Man Sang (愛文生) Dai Pai Dong",
        desc: "One of Hong Kong's last great outdoor dai pai dongs, going since 1956. The master chef works a roaring open-air wok with extraordinary intensity — every dish carries that elusive smoky wok hei that's impossible to replicate at home. Take a queue number from the electronic system and watch the theatre of the kitchen while you wait. Best for 2–4 people; massive portions. English menu available.",
        transport: "🚶 5 min walk from Sham Shui Po MTR to 1 Shek Kip Mei Street",
        food: true,
        foodInfo: "1 Shek Kip Mei Street, Sham Shui Po · Daily 4:30pm-11pm · Electronic queue · Cards accepted",
        mustTry: "Stir-Fried Beef Fillet & Potato in Black Pepper Sauce, Deep-Fried Squid with Salted Egg Yolk, Garlic Steamed Razor Clams, Morning Glory",
      },
      {
        time: "After Dinner",
        icon: "🚇",
        title: "Return to Hotel",
        desc: "Sham Shui Po to Mong Kok is 3 stops on the Tsuen Wan line — one of the shortest rides home of the whole trip.",
        transport: "🚇 MTR: Sham Shui Po → Prince Edward → Mong Kok (~8 min, $4 HKD)",
      },
    ],
  },
  {
    date: "Thursday, 9 April",
    label: "Happy Valley, Wan Chai, TST & Causeway Bay",
    theme: "Wan Chai & Causeway Bay",
    color: "#8B4513",
    accent: "#D4845A",
    transport: "🚇 MTR: Mong Kok → Wan Chai (Tsuen Wan line → Island line via Admiralty, ~18 min, $13 HKD)",
    sections: [
      {
        time: "9:00 AM",
        icon: "☕",
        title: "Breakfast — Cheung Hing Coffee Shop (祥興咖啡室)",
        desc: "One of Hong Kong's most authentic cha chaan tengs, open since 1951 in Happy Valley. Take the iconic Happy Valley tram from Wan Chai for a quintessential HK transport experience ($3.50 HKD) — kids love trams. The retro wood booths and bustling atmosphere are perfect for a relaxed family breakfast. Closes at 6pm so morning is your window.",
        transport: "🚇 MTR Mong Kok → Wan Chai (via Admiralty), then 🚃 Tram to Happy Valley (~15 min) or 🚶 20 min walk from Wan Chai MTR",
        food: true,
        foodInfo: "9 Yik Yam Street, Happy Valley · Opens 7am-6pm daily · Cash-friendly",
        mustTry: "Polo Bun with Butter, HK Milk Tea (丝袜奶茶), Macaroni in Soup with Ham & Egg, Egg Tart",
      },
      {
        time: "10:15 AM",
        icon: "🏘️",
        title: "Wan Chai Blue House & Heritage Walk",
        desc: "Walk back from Happy Valley toward Wan Chai. The Blue House Cluster (Spring Garden Lane) is a Grade I historic tong lau building from the 1920s — beautiful and rare. Browse the surrounding streets for wet markets, dried seafood shops and old-school Hong Kong atmosphere.",
        transport: "🚶 ~15 min walk from Cheung Hing back toward Wan Chai, or retrace tram route",
      },
      {
        time: "11:30 AM",
        icon: "🥐",
        title: "Morning Treat — Bakehouse Wan Chai (Flagship)",
        desc: "The original and largest Bakehouse location, right in Wan Chai. The only branch with proper dine-in service — a good spot to sit, rest, and let the child recharge with a pastry before the Star Ferry crossing. Sourdough egg tarts sell out by midday so go before noon.",
        transport: "🚶 Short walk from Blue House area, on Tai Wong Street East",
        food: true,
        foodInfo: "14 Tai Wong Street East, Wan Chai · Daily 8am-9pm · Cards accepted",
        mustTry: "Sourdough Egg Tart, Pain au Chocolat, Sourdough Loaf to take home",
      },
      {
        time: "12:30 PM",
        icon: "⛴️",
        title: "Star Ferry to Tsim Sha Tsui — Scenic Crossing",
        desc: "Walk down to Wan Chai Ferry Pier and take the iconic Star Ferry across Victoria Harbour to TST. One of the world's great short journeys — $5.60 HKD for a 10-minute ride with open-air decks and panoramic harbour views. Kids love standing at the front rail watching the water. Note: there are steps at the gangway when boarding and disembarking — fold the stroller briefly if you have one.",
        transport: "⛴️ Star Ferry: Wan Chai → Tsim Sha Tsui (~10 min, $5.60 HKD)",
      },
      {
        time: "1:00 PM",
        icon: "🍜",
        title: "Lunch — Shek Kee Wonton Noodle (錫記招牌雲吞)",
        desc: "A 5-minute walk from the TST Star Ferry pier. The wontons are made with 70% fresh shrimp and 30% pork, wrapped in thin translucent skin — genuinely outstanding. Note: this is a very small, no-frills shop with bench seating. You'll be sitting close together with the child on your lap or squeezed in beside you. The food is worth it, but go in knowing the setup. The son speaks English. Cash only. Closed Sundays — today is Wednesday.",
        transport: "🚶 5 min walk from TST Star Ferry Pier toward Ichang St",
        food: true,
        foodInfo: "Shop B, 5 Ichang Street, Tsim Sha Tsui · Mon-Sat 11am-9pm · Closed Sundays · Cash only",
        mustTry: "Shrimp Wonton Noodle Soup, Mixed Bowl (wonton + fishball + beef)",
      },
      {
        time: "2:30 PM",
        icon: "⛴️",
        title: "Star Ferry Back → Causeway Bay",
        desc: "Return via Star Ferry (TST → Wan Chai) or MTR. Head east to Causeway Bay for an afternoon of shopping.",
        transport: "⛴️ Star Ferry back, or 🚇 MTR TST → Causeway Bay (~15 min)",
      },
      {
        time: "3:00 PM",
        icon: "🛍️",
        title: "Causeway Bay — Shopping Afternoon",
        desc: "Times Square mall, SOGO department store, Hysan Place (Lane Crawford, great local brands), and Jardine's Crescent for street fashion bargains. Korean beauty stores, Japanese lifestyle shops, and HK local fashion brands all concentrated here.",
        transport: "🚇 MTR: Wan Chai → Causeway Bay (1 stop, $4 HKD)",
      },
      {
        time: "4:30 PM",
        icon: "🧇",
        title: "Snack — Mammy Pancake Egg Waffles (媽咪雞蛋仔)",
        desc: "Hong Kong's most iconic street snack, and a guaranteed hit with a 4-year-old. Mammy Pancake is the Michelin-recommended gold standard — freshly made to order, crispy outside, pillowy and eggy inside. Let the child pick a flavour: original, chocolate chip, or matcha. Walk and eat — a true Hong Kong street food experience.",
        transport: "🚶 Short walk within Causeway Bay, on Haven Street (Exit F1 from MTR)",
        food: true,
        foodInfo: "Shop 17, G/F, 1-5 Haven Street, Causeway Bay · Daily 12pm-8:30pm · Cash + Cards",
        mustTry: "Original Egg Waffle (雞蛋仔), Chocolate Chip, Organic Chestnut (seasonal), Double Cheese",
      },
      {
        time: "6:00 PM",
        icon: "🍸",
        title: "Dinner — Wan Chai or Causeway Bay",
        desc: "A relaxed free-choice evening. You're already in Causeway Bay — plenty of family-friendly options nearby. For something casual and local, try the side streets off Jardine's Bazaar for Shanghainese or Chiu Chow spots, or simply eat at whatever looks good. This is a dense neighbourhood full of excellent food at every price point, and a 6pm dinner means the child is fed and home at a reasonable hour.",
        transport: "🚇 MTR: Causeway Bay → Mong Kok to return when ready (~20 min via Admiralty, $13 HKD)",
      },
    ],
  },
  {
    date: "Friday, 10 April",
    label: "Departure Day",
    theme: "Mong Kok & Farewell",
    color: "#555555",
    accent: "#888888",
    transport: null,
    sections: [
      {
        time: "Morning",
        icon: "☕",
        title: "Final Breakfast — Langham Place / Local Option",
        desc: "Langham Place mall is connected to the hotel and opens early for coffee and bakeries. Or walk over to Kam Wah Bakery once more for a farewell polo bun, or find a local cha chaan teng on Dundas Street for a classic HK breakfast set.",
      },
      {
        time: "Late Morning",
        icon: "🛍️",
        title: "Last-Minute Shopping — Mong Kok",
        desc: "Langham Place for cosmetics (Sa Sa), electronics (Mong Kok Computer Centre on Nelson Street), and snacks to take home. Pick up egg waffles (雞蛋仔) from a street cart — one last quintessential HK street food.",
      },
      {
        time: "Checkout",
        icon: "🏨",
        title: "Check Out & Head to Airport",
        desc: "In-town check-in is available at Kowloon Station (2 stops from Mong Kok on Tsuen Wan line then Airport Express). Drop your bags at Kowloon Station, check in your luggage, get your boarding pass, and you're free to explore for a few more hours before heading to the airport. Airport Express to HKIA takes ~23 min from Kowloon Station.",
        transport: "🚇 MTR: Mong Kok → Lai King → Airport Express (55 min total, $115 HKD), or In-Town Check-in at Kowloon Station",
      },
    ],
  },
];

const eateries = [
  { name: "Kam Wah Bakery", day: "Apr 6", type: "Breakfast", location: "Prince Edward", icon: "🥐" },
  { name: "Hing Kee Restaurant", day: "Apr 5", type: "Dinner", location: "Yau Ma Tei", icon: "🍲" },
  { name: "One Dim Sum", day: "Apr 8", type: "Brunch", location: "Prince Edward", icon: "🥟" },
  { name: "Yat Lok BBQ", day: "Apr 8", type: "Lunch", location: "Central", icon: "🍗" },
  { name: "Lan Fong Yuen", day: "Apr 8", type: "Morning Tea", location: "Central", icon: "☕" },
  { name: "Mammy Pancake (Egg Waffles)", day: "Apr 9", type: "Afternoon Snack", location: "Causeway Bay", icon: "🧇" },
  { name: "Bakehouse", day: "Apr 8 & 9", type: "Snack/Morning", location: "SoHo / Wan Chai", icon: "🥐" },
  { name: "Cheung Hing Coffee Shop", day: "Apr 9", type: "Breakfast", location: "Happy Valley", icon: "☕" },
  { name: "Shek Kee Wonton Noodle", day: "Apr 9", type: "Lunch", location: "Tsim Sha Tsui", icon: "🍜" },
  { name: "Oi Man Sang", day: "Apr 9", type: "Dinner", location: "Sham Shui Po", icon: "🔥" },
];

const tips = [
  { icon: "💳", title: "Octopus Card", desc: "Buy at the airport on arrival. Works on MTR, buses, trams, Star Ferry, and even 7-Eleven. Essential." },
  { icon: "⛴️", title: "Star Ferry", desc: "Don't just use the MTR to cross the harbour. The Star Ferry is a genuine icon — only $5.60 HKD and one of the world's great short trips." },
  { icon: "🚃", title: "Trams (Ding Dings)", desc: "Take the historic double-decker trams along HK Island for $3.50 HKD. Slow, charming, and very local. The Happy Valley loop is a must." },
  { icon: "💵", title: "Cash", desc: "Several key restaurants are cash only: Yat Lok, One Dim Sum, Shek Kee, Lan Fong Yuen, Hing Kee. Keep HKD notes on hand at all times." },
  { icon: "🌡️", title: "April Weather", desc: "Warm and humid — 22–27°C. Light rain possible. Carry a compact umbrella and layer for heavily air-conditioned malls." },
  { icon: "📱", title: "Connectivity", desc: "Buy a local SIM at the airport (3HK or CMHK). Google Maps and Citymapper both work excellently for HK navigation." },
  { icon: "⏰", title: "Restaurant Timing", desc: "Arrive at popular spots (Yat Lok, One Dim Sum, Oi Man Sang) before peak hours: 12-1pm for lunch, 7-8pm for dinner. Mid-afternoon is always easiest." },
  { icon: "📞", title: "Reservations", desc: "Book Hing Kee, Hutong/Aqua, and Lan Kwai Fong dinner spots in advance. Most other eateries on this list are walk-in only." },
];

export default function Itinerary() {
  const [activeDay, setActiveDay] = useState(0);
  const [showEateries, setShowEateries] = useState(false);
  const [showTips, setShowTips] = useState(false);

  const day = days[activeDay];

  return (
    <div style={{
      fontFamily: "'Georgia', 'Times New Roman', serif",
      background: "#0a0a0f",
      minHeight: "100vh",
      color: "#e8e0d4",
    }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #1a0a0a 0%, #0d1a2e 50%, #0a0a0f 100%)",
        borderBottom: "1px solid rgba(200,16,46,0.3)",
        padding: "40px 24px 28px",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "radial-gradient(circle at 20% 50%, rgba(200,16,46,0.08) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(0,48,135,0.08) 0%, transparent 50%)",
        }} />
        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{ fontSize: "11px", letterSpacing: "4px", color: "#C8102E", textTransform: "uppercase", marginBottom: "12px", fontFamily: "sans-serif" }}>
            Travel Itinerary
          </div>
          <h1 style={{ fontSize: "clamp(28px, 6vw, 50px)", fontWeight: "400", margin: "0 0 6px", letterSpacing: "-1px", color: "#f0e8dc" }}>
            Hong Kong
          </h1>
          <div style={{ fontSize: "15px", color: "#8a8070", letterSpacing: "2px", fontFamily: "sans-serif", fontWeight: "300" }}>
            5 – 10 April 2026
          </div>
          <div style={{ marginTop: "12px", fontSize: "12px", color: "#5a5048", fontFamily: "sans-serif" }}>
            🏨 Cordis Hotel, Mong Kok &nbsp;·&nbsp; 🍴 10 Must-Eat Spots Included
          </div>
        </div>
      </div>

      {/* Eateries Quick Reference */}
      <div style={{
        background: "#0c0c14",
        borderBottom: "1px solid #1a1a28",
        padding: "0 16px",
      }}>
        <button
          onClick={() => setShowEateries(!showEateries)}
          style={{
            width: "100%",
            background: "transparent",
            border: "none",
            color: "#e8c84a",
            fontFamily: "sans-serif",
            fontSize: "11px",
            fontWeight: "700",
            letterSpacing: "2px",
            textTransform: "uppercase",
            cursor: "pointer",
            padding: "14px 0",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
          }}>
          🍴 8 Featured Eateries At A Glance {showEateries ? "▲" : "▼"}
        </button>
        {showEateries && (
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
            gap: "8px",
            paddingBottom: "16px",
          }}>
            {eateries.map((e, i) => (
              <div key={i} style={{
                background: "#0f0f1c",
                border: "1px solid rgba(232,200,74,0.2)",
                borderLeft: "3px solid #e8c84a",
                borderRadius: "6px",
                padding: "10px 12px",
                display: "flex",
                gap: "10px",
                alignItems: "flex-start",
              }}>
                <span style={{ fontSize: "18px", flexShrink: 0 }}>{e.icon}</span>
                <div>
                  <div style={{ fontSize: "13px", fontFamily: "sans-serif", fontWeight: "700", color: "#e8e0d4" }}>{e.name}</div>
                  <div style={{ fontSize: "11px", fontFamily: "sans-serif", color: "#8a8070", marginTop: "2px" }}>
                    {e.day} · {e.type} · {e.location}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Day Tabs */}
      <div style={{
        display: "flex",
        overflowX: "auto",
        background: "#0f0f18",
        borderBottom: "1px solid #1e1e2e",
        padding: "0 12px",
        scrollbarWidth: "none",
      }}>
        {days.map((d, i) => (
          <button
            key={i}
            onClick={() => setActiveDay(i)}
            style={{
              flexShrink: 0,
              padding: "14px 14px",
              border: "none",
              background: "transparent",
              color: activeDay === i ? d.color : "#3a3858",
              fontFamily: "sans-serif",
              fontSize: "10px",
              fontWeight: "700",
              letterSpacing: "1px",
              textTransform: "uppercase",
              cursor: "pointer",
              borderBottom: activeDay === i ? `2px solid ${d.color}` : "2px solid transparent",
              transition: "all 0.2s",
              whiteSpace: "nowrap",
            }}>
            Apr {5 + i}
            <div style={{ fontSize: "8px", color: activeDay === i ? d.accent : "#252538", marginTop: "3px", fontWeight: "400", textTransform: "none", letterSpacing: "0" }}>
              {d.label.split("—")[0].trim().split(",")[0]}
            </div>
          </button>
        ))}
      </div>

      {/* Day Content */}
      <div style={{ maxWidth: "740px", margin: "0 auto", padding: "28px 18px" }}>
        {/* Day Header */}
        <div style={{ marginBottom: "24px" }}>
          <div style={{
            display: "inline-block",
            background: `${day.color}18`,
            border: `1px solid ${day.color}40`,
            borderRadius: "4px",
            padding: "3px 10px",
            fontSize: "10px",
            fontFamily: "sans-serif",
            letterSpacing: "2px",
            textTransform: "uppercase",
            color: day.accent,
            marginBottom: "10px",
          }}>
            {day.theme}
          </div>
          <h2 style={{ fontSize: "clamp(18px, 4vw, 26px)", fontWeight: "400", margin: "0 0 6px", color: "#f0e8dc" }}>
            {day.date}
          </h2>
          <div style={{ fontSize: "13px", fontStyle: "italic", color: "#5a5048", marginBottom: "14px" }}>{day.label}</div>

          {day.transport && (
            <div style={{
              background: "#0d1220",
              border: `1px solid ${day.color}30`,
              borderLeft: `3px solid ${day.color}`,
              borderRadius: "6px",
              padding: "10px 14px",
              fontSize: "12px",
              fontFamily: "sans-serif",
              color: "#8090b0",
              lineHeight: "1.5",
            }}>
              <span style={{ color: day.accent, fontWeight: "700", fontSize: "9px", letterSpacing: "1px", textTransform: "uppercase", display: "block", marginBottom: "3px" }}>Getting There from Cordis Hotel</span>
              {day.transport}
            </div>
          )}
        </div>

        {/* Timeline */}
        <div style={{ position: "relative" }}>
          <div style={{
            position: "absolute",
            left: "19px",
            top: "8px",
            bottom: "8px",
            width: "1px",
            background: `linear-gradient(to bottom, ${day.color}60, ${day.color}08)`,
          }} />

          {day.sections.map((s, i) => (
            <div key={i} style={{ display: "flex", gap: "18px", marginBottom: "20px", position: "relative" }}>
              <div style={{ width: "38px", flexShrink: 0, display: "flex", flexDirection: "column", alignItems: "center", paddingTop: "8px" }}>
                <div style={{
                  width: s.food ? "10px" : "7px",
                  height: s.food ? "10px" : "7px",
                  borderRadius: "50%",
                  background: s.food ? "#e8c84a" : day.color,
                  boxShadow: s.food ? "0 0 10px rgba(232,200,74,0.6)" : `0 0 6px ${day.color}60`,
                  flexShrink: 0,
                  marginTop: "4px",
                  border: s.food ? "1px solid rgba(255,240,150,0.5)" : "none",
                }} />
              </div>

              <div style={{
                flex: 1,
                background: s.food ? "rgba(20,18,8,0.95)" : "#0f0f18",
                border: s.food ? "1px solid rgba(232,200,74,0.3)" : "1px solid #1a1a28",
                borderRadius: "10px",
                padding: "14px 16px",
                position: "relative",
                overflow: "hidden",
              }}>
                {s.food && (
                  <div style={{
                    position: "absolute",
                    top: 0, right: 0,
                    background: "rgba(232,200,74,0.12)",
                    borderLeft: "1px solid rgba(232,200,74,0.2)",
                    borderBottom: "1px solid rgba(232,200,74,0.2)",
                    borderBottomLeftRadius: "8px",
                    padding: "3px 8px",
                    fontSize: "9px",
                    fontFamily: "sans-serif",
                    fontWeight: "700",
                    letterSpacing: "1px",
                    color: "#e8c84a",
                    textTransform: "uppercase",
                  }}>
                    🍴 Featured Eatery
                  </div>
                )}

                <div style={{ display: "flex", alignItems: "flex-start", gap: "10px", marginBottom: "8px" }}>
                  <span style={{ fontSize: "18px", flexShrink: 0 }}>{s.icon}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{
                      fontSize: "9px",
                      letterSpacing: "1.5px",
                      color: s.food ? "#e8c84a" : day.accent,
                      fontFamily: "sans-serif",
                      fontWeight: "700",
                      textTransform: "uppercase",
                      marginBottom: "3px",
                    }}>{s.time}</div>
                    <div style={{ fontSize: "15px", fontWeight: "600", color: s.food ? "#f5f0dc" : "#e8e0d4", lineHeight: "1.3" }}>{s.title}</div>
                  </div>
                </div>

                <p style={{ margin: "0 0 10px", fontSize: "13px", color: "#7a7068", lineHeight: "1.7", fontFamily: "sans-serif" }}>
                  {s.desc}
                </p>

                {s.food && s.foodInfo && (
                  <div style={{
                    background: "rgba(232,200,74,0.06)",
                    border: "1px solid rgba(232,200,74,0.15)",
                    borderRadius: "6px",
                    padding: "8px 10px",
                    marginBottom: "8px",
                    fontSize: "11px",
                    fontFamily: "sans-serif",
                    color: "#a09858",
                    lineHeight: "1.5",
                  }}>
                    📍 {s.foodInfo}
                  </div>
                )}

                {s.food && s.mustTry && (
                  <div style={{
                    background: "rgba(232,200,74,0.04)",
                    borderRadius: "5px",
                    padding: "7px 10px",
                    fontSize: "11px",
                    fontFamily: "sans-serif",
                    color: "#807848",
                  }}>
                    <span style={{ color: "#e8c84a", fontWeight: "700" }}>Must Try: </span>{s.mustTry}
                  </div>
                )}

                {s.transport && (
                  <div style={{
                    background: "#0a0a14",
                    borderRadius: "5px",
                    padding: "7px 10px",
                    fontSize: "11px",
                    fontFamily: "sans-serif",
                    color: "#505080",
                    marginTop: s.food ? "8px" : "0",
                  }}>
                    {s.transport}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Day Nav */}
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: "16px" }}>
          <button
            onClick={() => setActiveDay(Math.max(0, activeDay - 1))}
            disabled={activeDay === 0}
            style={{
              background: "transparent",
              border: `1px solid ${activeDay === 0 ? "#1e1e2e" : day.color}`,
              color: activeDay === 0 ? "#2a2a3e" : day.color,
              borderRadius: "6px",
              padding: "8px 16px",
              fontFamily: "sans-serif",
              fontSize: "11px",
              cursor: activeDay === 0 ? "default" : "pointer",
              letterSpacing: "1px",
            }}>← Previous
          </button>
          <button
            onClick={() => setActiveDay(Math.min(days.length - 1, activeDay + 1))}
            disabled={activeDay === days.length - 1}
            style={{
              background: activeDay === days.length - 1 ? "transparent" : day.color,
              border: `1px solid ${activeDay === days.length - 1 ? "#1e1e2e" : day.color}`,
              color: activeDay === days.length - 1 ? "#2a2a3e" : "#fff",
              borderRadius: "6px",
              padding: "8px 16px",
              fontFamily: "sans-serif",
              fontSize: "11px",
              cursor: activeDay === days.length - 1 ? "default" : "pointer",
              letterSpacing: "1px",
            }}>Next →
          </button>
        </div>
      </div>

      {/* Tips */}
      <div style={{ borderTop: "1px solid #1a1a28", padding: "24px 18px", maxWidth: "740px", margin: "0 auto" }}>
        <button
          onClick={() => setShowTips(!showTips)}
          style={{
            background: "transparent",
            border: "none",
            color: "#c8b89a",
            fontFamily: "Georgia, serif",
            fontSize: "16px",
            cursor: "pointer",
            padding: "0",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            marginBottom: showTips ? "18px" : "0",
          }}>
          Essential Travel Tips {showTips ? "▲" : "▼"}
        </button>

        {showTips && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "12px" }}>
            {tips.map((tip, i) => (
              <div key={i} style={{
                background: "#0f0f18",
                border: "1px solid #1a1a28",
                borderRadius: "8px",
                padding: "12px 14px",
                display: "flex",
                gap: "10px",
              }}>
                <span style={{ fontSize: "20px", flexShrink: 0 }}>{tip.icon}</span>
                <div>
                  <div style={{ fontSize: "12px", fontFamily: "sans-serif", fontWeight: "700", color: "#b0a088", marginBottom: "3px" }}>{tip.title}</div>
                  <div style={{ fontSize: "11px", fontFamily: "sans-serif", color: "#5a5048", lineHeight: "1.5" }}>{tip.desc}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div style={{ textAlign: "center", padding: "20px", fontSize: "10px", color: "#252532", fontFamily: "sans-serif", letterSpacing: "2px" }}>
        HAVE A WONDERFUL TRIP — 旅途愉快
      </div>
    </div>
  );
}
