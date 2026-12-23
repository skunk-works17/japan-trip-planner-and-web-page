/* Japan 2027 plan data — simplified. Facts checked 23 Dec 2026. st: ok = confirmed on an official page, est = estimate, warn = not verified. */
(function () {
const C = '23 Dec 2026';
const H = (txt, st, src) => ({ txt, st, src, d: C });
const DORMY = { name: 'Dormy Inn Ueno Okachimachi', q: 'Dormy Inn Ueno Okachimachi, Tokyo', jp: 'ドーミーイン上野・御徒町', note: 'About 6 min walk from Keisei Ueno. Hot-spring baths. Copy the street address from your confirmation into the day notes.' };
const VIA = { name: 'Via Inn Prime Kyotoeki Hachijoguchi', q: 'Via Inn Prime Kyoto Station Hachijoguchi', jp: 'ヴィアイン プライム 京都駅八条口\n京都市南区東九条上殿田町44-1', note: '2 min from the Shinkansen exits. Check-out 10:00. Check the address on your confirmation.' };

window.TRIP = {
meta: { fx: { cadJpy: 112.61, note: 'Bank of Canada, 22 Dec 2026. Edit to today’s rate.' }, budgetMax: 6500 },
photos: window.TRIP_PHOTOS || {},
fallbackPhoto: { hotelueno: 'ueno', hotelkyoto: 'kyototower', parco: 'scramble', oishi: 'kawaguchiko', shinjuku: 'fuji', yvr: 'narita', tsukiji: 'sushi' },

days: [
{ id: 'd0', date: '2027-02-21', tz: 'van', short: 'Fly', city: 'Vancouver → Tokyo', title: 'Fly to Tokyo', hero: 'yvr',
  summary: 'ZIPAIR nonstop to Narita. You land Monday at 12:45.', base: { name: 'On the plane', q: 'Narita International Airport Terminal 1' }, from: 'Vancouver International Airport',
  stops: [
    { id: 'd0b', t: '08:15', dur: 80, name: 'Check in at YVR', q: 'Vancouver International Airport', img: 'yvr', note: 'Counter closes 09:40. Bring passports with visas (eVISA notice on the phone), PR cards. Carry-on: 7 kg total each.' },
    { id: 'd0c', t: '10:40', dur: 605, name: 'ZIPAIR ZG21 to Narita', q: 'Narita International Airport Terminal 1', img: 'narita', book: 'flights', note: 'Lands Mon 12:45 Japan time. No special meals on board: bring food without pork or beef.', hours: H('Schedule seen on Google Flights, Expedia and eDreams', 'ok', 'https://www.google.com/travel/flights?hl=en&curr=CAD') },
  ], rain: [], food: [ { name: 'Hot meal at YVR', what: 'Eat properly before boarding: plane food costs CA$15–32 and has no special meals.', tags: ['Cheap eat'], q: 'Vancouver International Airport' } ] },

{ id: 'd1', date: '2027-02-22', short: 'Ueno', city: 'Tokyo · Ueno', title: 'Land and take it easy', hero: 'ueno',
  summary: 'Skyliner to Ueno, check in, a short plum-blossom walk and dinner in Ameyoko.', base: DORMY, from: 'Narita International Airport Terminal 1',
  stops: [
    { id: 'd1a', t: '12:45', dur: 75, name: 'Land at Narita Terminal 1', q: 'Narita International Airport Terminal 1', img: 'narita', note: 'Immigration and customs with your Visit Japan Web QR codes. Then set up Suica and buy Skyliner tickets at the Keisei counter.' },
    { id: 'd1b', t: '14:18', dur: 60, name: 'Skyliner to Ueno, check in', q: 'Keisei Ueno Station', img: 'skyliner', fee: '¥2,580 each', note: '45 min to Keisei Ueno (every 20 min), then 6 min on foot to the hotel. Ask the desk, in writing, to hold the big suitcase 23–26 Feb.', hours: H('Fare and timetable from Keisei', 'ok', 'https://www.keisei.co.jp/keisei/tetudou/skyliner/e-ticket/en/') },
    { id: 'd1e', t: '16:30', dur: 75, name: 'Ueno Park and Yushima Tenmangu plums', q: 'Yushima Tenmangu, Tokyo', img: 'yushima', fee: 'Free', note: 'A gentle walk after the flight. The plum festival usually runs February to early March.', hours: H('Gates 06:00–20:00; 2027 festival dates not posted', 'est', 'https://www.gotokyo.org/en/spot/73/index.html') },
    { id: 'd1f', t: '18:00', dur: 90, name: 'Ameyoko market', q: 'Ameya-Yokocho, Ueno', img: 'ameyoko', note: 'Street market under the train tracks: snacks, fruit, cheap clothes. Then dinner your way (see Food).' },
  ],
  rain: [ { id: 'd1r1', t: '16:30', dur: 90, name: 'Ameyoko under the tracks and Don Quijote', q: 'Don Quijote Ueno Station', img: 'ameyoko', note: 'Covered market plus the big discount store (open 09:00–04:00).' } ],
  food: [ { name: 'Andhra Kitchen', what: 'South Indian. Non-veg Andhra chicken meal or chicken biryani, ask for it spicy. Mon 17:00–22:00. Alternative: Halima kebab biryani (halal), chicken biryani and tikka, daily to 22:00.', price: '¥2,000–3,000 each', tags: ['Spicy', 'Treat'], q: 'Andhra Kitchen Ueno', src: 'https://tabelog.com/en/tokyo/A1311/A131101/13096305/' }, { name: 'Ayam-YA Shin-Okachimachi', what: 'Halal chicken ramen (hot broth, no pork). 17:00–23:00.', price: '¥1,000–1,500', tags: ['Cheap eat'], q: 'Ayam-YA Okachimachi', src: 'https://halalgourmet.jp/restaurant/453255' }, { name: 'Konbini near the hotel', what: 'Too tired after the flight? Hot fried chicken and a heated bento from 7-Eleven or FamilyMart, eaten in the room.', price: '¥1,500 for two', tags: ['Konbini'], q: '7-Eleven Ueno Okachimachi' } ] },

{ id: 'd2', date: '2027-02-23', short: 'Kyoto', city: 'Tokyo → Kyoto', title: 'Senso-ji at dawn, then Kyoto', hero: 'nijo',
  summary: 'Quiet Senso-ji, the bullet train to Kyoto, Nishiki Market lunch, Nijo Castle and dinner by Pontocho. Today is a Japanese holiday, so expect crowds.', base: VIA, from: 'Dormy Inn Ueno Okachimachi, Tokyo',
  stops: [
    { id: 'd2b', t: '06:30', dur: 60, name: 'Senso-ji at dawn', q: 'Senso-ji, Asakusa', img: 'sensoji', fee: 'Free', note: 'Ginza line Ueno → Asakusa, 6 min. Before the crowds; shops are still shuttered.', hours: H('Main hall from 06:30 (Oct–Mar)', 'ok', 'https://www.senso-ji.jp/about/') },
    { id: 'd2c', t: '07:45', dur: 90, name: 'Breakfast, check out, leave the big suitcase', q: 'Dormy Inn Ueno Okachimachi, Tokyo', img: 'hotelueno', note: 'Only if the hotel agreed to hold it until 26 Feb; otherwise send it with Yamato to the same hotel for your 26 Feb check-in.' },
    { id: 'd2e', t: '10:12', dur: 131, name: 'Nozomi 23 to Kyoto', q: 'Kyoto Station', img: 'shinkansen', fee: '¥13,970 each', book: 'shinkansen', note: 'Leave Ueno by 09:30 (5 min to Tokyo Station). Arrives 12:23. Ask for seat E to see Mount Fuji.', hours: H('Runs daily; smartEX fare', 'ok', 'https://smart-ex.jp/en/') },
    { id: 'd2g', t: '13:20', dur: 90, name: 'Nishiki Market lunch', q: 'Nishiki Market, Kyoto', img: 'nishiki', fee: 'Pay per stall', note: 'Drop bags at the hotel first. Try Miki Keiran rolled omelette, Konnamonja soy doughnuts, grilled scallops. Eat at the stall, not while walking.', hours: H('Shops about 10:00–18:00', 'ok', 'https://kyoto-nishiki.or.jp/en/') },
    { id: 'd2h', t: '14:50', dur: 80, name: 'Nijo Castle', q: 'Nijo Castle, Kyoto', img: 'nijo', fee: '¥1,300 each', note: 'The “nightingale floor” palace and gardens.', hours: H('Last entry 16:00; open this Tuesday', 'ok', 'https://nijo-jocastle.city.kyoto.lg.jp/guide/annai/?lang=en') },
    { id: 'd2j', t: '18:00', dur: 120, name: 'Pontocho lantern lane', q: 'Pontocho, Kyoto', img: 'pontocho', note: 'Narrow lantern-lit lane by the Kamo river; lovely after dark. Dinner nearby (see Food).' },
  ],
  rain: [ { id: 'd2r1', t: '13:20', dur: 90, name: 'Nishiki Market (covered)', q: 'Nishiki Market, Kyoto', img: 'nishiki', note: 'The whole market is roofed.' }, { id: 'd2r2', t: '15:00', dur: 90, name: 'Teramachi and Shinkyogoku arcades', q: 'Teramachi Kyogoku Shopping Street', img: 'teramachi', note: 'Covered shopping streets next to Nishiki.' } ],
  food: [ { name: 'Kerala', what: 'Indian with halal meat (listing). Kerala shrimp or fish curry, or Chicken Kerala Special, spicy. Open on the holiday, 17:00–22:00. Alternative: Roti Chicken & Jackie Tacos (Mexican) — roast chicken with tortillas and salsas.', price: '¥2,000–3,000 each', tags: ['Spicy'], q: 'Kerala Indian restaurant Kawaramachi Sanjo Kyoto', src: 'https://tabelog.com/en/kyoto/A2601/A260202/26001489/' }, { name: 'Nishiki Market stalls (lunch)', what: 'Rolled omelette, grilled scallops, soy-milk doughnuts — hot and no meat.', price: '¥300–800 each', tags: ['Cheap eat'], q: 'Nishiki Market Kyoto', src: 'https://www.kyoto-nishiki.or.jp/en/stores/mikikeiran/' }, { name: 'Honolu Grande Kyoto', what: 'Halal chicken ramen by Pontocho. 17:00–21:30.', price: '¥1,200–1,800', tags: ['Cheap eat'], q: 'Halal Ramen Honolu Grande Kyoto', src: 'https://halalramen-honolu.net/' } ] },

{ id: 'd3', date: '2027-02-24', short: 'Arashiyama', city: 'Kyoto', title: 'Bamboo grove, Kiyomizu, Gion', hero: 'bamboo',
  summary: 'Bamboo grove before the crowds, a hot soba lunch by the river, a rest, then Kiyomizu-dera and Gion at dusk.', base: VIA, from: 'Via Inn Prime Kyoto Station Hachijoguchi',
  stops: [
    { id: 'd3b', t: '07:05', dur: 70, name: 'Arashiyama bamboo grove', q: 'Arashiyama Bamboo Grove', img: 'bamboo', fee: 'Free', note: 'JR Sagano line 06:37 from Kyoto Station (¥240). Go before 8:00.' },
    { id: 'd3c', t: '08:30', dur: 60, name: 'Tenryu-ji garden', q: 'Tenryu-ji, Kyoto', img: 'tenryuji', fee: '¥500 each', note: 'North gate opens straight off the bamboo path.', hours: H('Garden 08:30–17:00', 'ok', 'https://www.tenryuji.com/en/visit/') },
    { id: 'd3f', t: '11:15', dur: 120, name: 'Togetsukyo bridge, lunch, rest', q: 'Togetsukyo Bridge, Arashiyama', img: 'togetsukyo', note: 'The classic river view. Lunch nearby (see Food), then JR back for a hotel break.' },
    { id: 'd3h', t: '14:00', dur: 120, name: 'Kiyomizu-dera and the old slopes', q: 'Kiyomizu-dera, Kyoto', img: 'kiyomizu', fee: '¥500 each', note: 'Taxi or bus 206. Walk down Sannenzaka and Ninenzaka afterwards.', hours: H('06:00–18:00 (2026 table)', 'est', 'https://www.kiyomizudera.or.jp/en/') },
    { id: 'd3k', t: '17:00', dur: 120, name: 'Yasaka Shrine and Gion at dusk', q: 'Hanamikoji, Gion, Kyoto', img: 'gion', note: 'Lanterns come on at dusk. No photos in Gion’s private alleys (¥10,000 fine).' },
  ],
  rain: [ { id: 'd3r1', t: '09:00', dur: 60, name: 'Sanjusangen-do', q: 'Sanjusangen-do, Kyoto', img: 'sanjusangendo', fee: '¥600', note: '1,001 golden statues in one long hall, all indoors.', hours: H('09:00–16:00', 'ok', 'https://www.sanjusangendo.jp/visit/') }, { id: 'd3r2', t: '14:00', dur: 90, name: 'Kiyomizu-dera (covered stage)', q: 'Kiyomizu-dera, Kyoto', img: 'kiyomizu', note: 'Fine in light rain.' } ],
  food: [ { name: 'Baan Rim Naam', what: 'Thai. Tom yum goong, pad krapow gai (chicken basil), tom kha gai; skip the beef and pork dishes. Wed to 21:30 — arrive by 20:30. Alternative: Mabrur Halal Dining (Indian/Bangladeshi), chicken curry or biryani, to 22:30.', price: '¥3,000–4,000 each', tags: ['Spicy', 'Treat'], q: 'Baan Rim Naam Kyoto', src: 'https://tabelog.com/en/kyoto/A2601/A260201/26012744/' }, { name: 'Arashiyama Yoshimura (lunch)', what: 'River-view soba: ask for hot soba in broth (atatakai soba) with tempura.', price: '¥1,500–2,500', tags: ['Treat'], q: 'Arashiyama Yoshimura', src: 'https://www.yoshimura-gr.com/arashiyama/shop/' }, { name: 'Honolu Premier Kyoto Gion', what: 'Halal ramen near Gion; the easy dinner.', price: '¥1,200–1,800', tags: ['Cheap eat'], q: 'Halal Ramen Honolu Kyoto Gion', src: 'https://halalramen-honolu.net/' } ] },

{ id: 'd4', date: '2027-02-25', short: 'Plum fest', city: 'Kyoto', title: 'Torii at sunrise, plum festival', hero: 'fushimi',
  summary: 'Fushimi Inari at sunrise, the once-a-year Kitano plum festival, then Kinkaku-ji next door. The afternoon is free.', base: VIA, from: 'Via Inn Prime Kyoto Station Hachijoguchi',
  stops: [
    { id: 'd4b', t: '06:00', dur: 150, name: 'Fushimi Inari at sunrise', q: 'Fushimi Inari Taisha', img: 'fushimi', fee: 'Free', note: 'JR 05:51 from Kyoto Station to Inari (5 min). Sunrise 06:32 from the Yotsutsuji viewpoint, 40 min up. Breakfast at the hotel after.' },
    { id: 'd4d', t: '09:40', dur: 120, name: 'Kitano Tenmangu plum festival', q: 'Kitano Tenmangu, Kyoto', img: 'kitano', fee: 'Plum garden ¥1,500 each', note: 'Held every 25 February. Geiko serve outdoor tea 10:00–15:00 (¥3,000, optional, bought at the shrine). Buses are packed: take a taxi (about ¥2,500).', hours: H('Festival 25 Feb; garden 09:00–16:00', 'est', 'https://ja.kyoto.travel/event/single.php?event_id=2595') },
    { id: 'd4f', t: '12:00', dur: 50, name: 'Kinkaku-ji', q: 'Kinkaku-ji, Kyoto', img: 'kinkakuji', fee: '¥500 each', note: '20-minute walk from Kitano. Lunch near Kitano before or after (see Food).', hours: H('09:00–17:00', 'ok', 'https://www.shokoku-ji.jp/en/kinkakuji/access/') },
    { id: 'd4g', t: '14:00', dur: 240, name: 'Free afternoon (or Nara)', q: 'Todai-ji, Nara', img: 'narapark', note: 'Rest, or a quick Nara trip: Kintetsu from Kyoto Station (33 min, ¥1,280 each way), deer park and the Great Buddha (Todai-ji ¥800, closes 17:00). Not in the budget.' },
  ],
  rain: [ { id: 'd4r1', t: '10:00', dur: 90, name: 'Plum festival tea under tents', q: 'Kitano Tenmangu, Kyoto', img: 'kitano', note: 'Goes ahead in rain.' }, { id: 'd4r3', t: '14:30', dur: 75, name: 'Gekkeikan sake museum', q: 'Gekkeikan Okura Sake Museum', img: 'fushimisake', fee: '¥600', note: 'Indoor, in Fushimi.', hours: H('09:30–16:30', 'ok', 'https://www.gekkeikan.co.jp/enjoy/museum/access/') } ],
  food: [ { name: 'chicken & tacos Raicho Jinja', what: 'Mexican-style, 7 min from Kyoto Station. 12-spice roast chicken and chicken or fish tacos (say chicken or fish — pork and beef are on the menu). Thu 18:00–01:00. Alternative: Halal Mughal (Shijo), chicken biryani.', price: '¥3,000–4,000 each', tags: ['Spicy', 'Treat'], q: 'chicken&tacos Raicho Jinja Kyoto', src: 'https://tabelog.com/en/kyoto/A2601/A260101/26038202/' }, { name: 'Toyouke-chaya (lunch)', what: 'Hot tofu and yuba rice bowls opposite Kitano Tenmangu; open on the 25th. 11:00–14:30.', price: '¥1,000–1,800', tags: ['Cheap eat'], q: 'Toyouke Chaya Kyoto', src: 'https://www.toyoukeya.co.jp/' }, { name: 'Ayam-YA Karasuma', what: 'Halal chicken ramen. 11:30–20:30.', price: '¥1,000–1,500', tags: ['Cheap eat'], q: 'Ayam-YA Karasuma Kyoto', src: 'https://halalgourmet.jp/restaurant/230603' }, { name: 'Marugame Seimen near Kyoto Station', what: 'Hot udon in broth with tempura sides; skip the meat udon.', price: '¥500–900', tags: ['Cheap eat'], q: 'Marugame Seimen Kyoto Station' } ] },

{ id: 'd5', date: '2027-02-26', short: 'Osaka', city: 'Osaka → Tokyo', title: 'Osaka, then back to Tokyo', hero: 'dotonbori',
  summary: 'Osaka Castle, seafood at Kuromon, the Dotonbori lights, then the evening bullet train to Tokyo.', base: DORMY, from: 'Via Inn Prime Kyoto Station Hachijoguchi',
  stops: [
    { id: 'd5a', t: '08:30', dur: 45, name: 'Check out, train to Shin-Osaka', q: 'Shin-Osaka Station', img: 'shinkansen', fee: '¥580 each', note: 'JR Special Rapid, 25 min. Leave the small bags in Shin-Osaka lockers for tonight.' },
    { id: 'd5b', t: '09:30', dur: 90, name: 'Osaka Castle', q: 'Osaka Castle', img: 'osakacastle', fee: '¥1,200 each', note: 'Subway to Tanimachi 4-chome.', hours: H('09:00–18:00, last entry 17:30', 'ok', 'https://www.osakacastle.net/guide/') },
    { id: 'd5c', t: '11:30', dur: 75, name: 'Kuromon Market lunch', q: 'Kuromon Ichiba Market, Osaka', img: 'kuromon', note: 'Plenty that isn’t sushi: grilled scallops, cooked crab legs, grilled eel and rolled omelette from the stalls. Sit-down seafood: Kuromon Sanpei.' },
    { id: 'd5e', t: '13:15', dur: 240, name: 'Shinsaibashi and Dotonbori', q: 'Dotonbori, Osaka', img: 'dotonbori', note: 'Covered shopping arcade, then the canal, the Glico sign and the neon. Street-food takoyaki at Akaoni (reported no pork or beef).' },
    { id: 'd5h', t: '19:15', dur: 165, name: 'Nozomi back to Tokyo', q: 'Dormy Inn Ueno Okachimachi, Tokyo', img: 'shinkansen', fee: '¥14,520 each', book: 'shinkansen', note: 'Leave Namba by 18:40 for Shin-Osaka. Arrives Tokyo 21:42; hotel about 22:15. Grab an octopus or chicken ekiben.', hours: H('Last train 21:24; smartEX fare', 'ok', 'https://smart-ex.jp/en/') },
  ],
  rain: [ { id: 'd5r1', t: '10:00', dur: 150, name: 'Osaka Aquarium Kaiyukan', q: 'Osaka Aquarium Kaiyukan', img: 'kaiyukan', fee: '≈ ¥2,700–3,200', note: 'Whale sharks; one of Japan’s best.', hours: H('10:00–20:00', 'est', 'https://www.kaiyukan.com/info/ticket/kaiyukan/') }, { id: 'd5r2', t: '13:30', dur: 120, name: 'Shinsaibashi and Kuromon (covered)', q: 'Shinsaibashi-suji Shopping Street', img: 'shinsaibashi', note: 'Stay under the arcade roofs.' } ],
  food: [ { name: 'Ali’s Kitchen', what: 'Halal Pakistani by Shinsaibashi Station. Chicken biryani or chicken karahi with tandoori chicken. Fri 17:00–22:00 (lunch 11:00–15:00). Alternative: El Pan Cho (Mexican), chicken tacos with jalapeños, all day.', price: '¥1,000–3,000 each', tags: ['Spicy'], q: 'Alis Kitchen Shinsaibashi', src: 'https://tabelog.com/en/osaka/A2701/A270201/27045608/' }, { name: 'Kuromon grill stalls (lunch)', what: 'Cooked seafood: grilled scallops, crab legs, eel skewers, rolled omelette.', price: '¥500–3,000', tags: ['Cheap eat'], q: 'Kuromon Ichiba Market', src: 'https://www.gltjp.com/en/directory/item/14539/' }, { name: 'Dotonbori Akaoni takoyaki', what: 'Hot octopus balls; reported no beef or pork in the shop.', price: '¥600–900', tags: ['Cheap eat'], q: 'Takoyaki Akaoni Dotonbori', src: 'https://www.timeout.com/osaka/restaurants/dotonbori-akaoni' }, { name: 'Honolu Grande Shinsaibashi', what: 'Halal ramen and okonomiyaki (regular okonomiyaki has pork). Eat here before the 19:15 train; station bento are served cold.', price: '¥1,200–2,000', tags: ['Cheap eat'], q: 'Halal Ramen Honolu Shinsaibashi', src: 'https://halalgourmet.jp/restaurant/660839' } ] },

{ id: 'd6', date: '2027-02-27', short: 'Tokyo', city: 'Tokyo', title: 'Gardens, Ginza and Tsukiji', hero: 'ginza',
  summary: 'Tsukiji breakfast, plum blossoms at Hamarikyu, car-free Ginza, the Imperial Palace gardens, and an optional hour in Akihabara.', base: DORMY, from: 'Dormy Inn Ueno Okachimachi, Tokyo',
  stops: [
    { id: 'd6b', t: '09:00', dur: 80, name: 'Tsukiji Outer Market breakfast', q: 'Tsukiji Outer Market', img: 'tsukiji', note: 'Hibiya line from Ueno, direct (15 min). Not just sushi: rolled omelette at Marutake, grilled scallops and crab, strawberry daifuku. Avoid Kitsuneya (beef).', hours: H('Open Sat 27 Feb; visitors 09:00–14:00', 'ok', 'https://www.tsukiji.or.jp/english/calendar/') },
    { id: 'd6e', t: '10:30', dur: 90, name: 'Hamarikyu Gardens', q: 'Hamarikyu Gardens, Tokyo', img: 'hamarikyu', fee: '¥300 each', note: 'A 10-minute walk from Tsukiji. Plum trees and yellow rapeseed flower in late February; matcha at the teahouse on the pond.', hours: H('09:00–17:00 (not re-checked)', 'est', 'https://www.tokyo-park.or.jp/teien/en/hama-rikyu/') },
    { id: 'd6d', t: '12:15', dur: 105, name: 'Car-free Ginza', q: 'Ginza 4-chome, Tokyo', img: 'ginza', fee: 'Free', note: 'The main street closes to cars on weekends; a good lunch stop (see Food).', hours: H('Pedestrian street 12:00–17:00', 'ok', 'https://www.keishicho.metro.tokyo.lg.jp/kotsu/doro/hoko.html') },
    { id: 'd6c', t: '14:15', dur: 90, name: 'Imperial Palace East Gardens', q: 'Imperial Palace East Gardens, Tokyo', img: 'eastgardens', fee: 'Free', note: 'Castle walls and the old keep base; walk out past Nijubashi bridge. 15 min on foot from Ginza.', hours: H('09:00–16:00, last entry 15:30; closed Mon and Fri', 'ok', 'https://www.kunaicho.go.jp/e-event/higashigyoen02.html') },
    { id: 'd6f', t: '16:30', dur: 150, name: 'Akihabara (optional)', q: 'Taito Station Akihabara', img: 'akihabara', fee: 'Fun money ¥4,000', note: 'An hour of crane games and purikura photo booths together (Taito Station, GiGO). Skip it for a quiet evening in Ueno.', hours: H('Arcades 10:00–23:30', 'ok', 'https://www.taito.co.jp/brooming') },
  ],
  rain: [ { id: 'd6r2', t: '11:00', dur: 90, name: 'Tokyo Station Character Street', q: 'Tokyo Character Street', img: 'tokyostn', note: 'Covered shopping under the station. 10:00–20:30.', hours: H('10:00–20:30', 'ok', 'https://www.gotokyo.org/en/spot/71/index.html') }, { id: 'd6r3', t: '13:00', dur: 90, name: 'Ginza Six', q: 'Ginza Six', img: 'ginza', note: 'Department store with a rooftop garden.' } ],
  food: [ { name: 'Nair’s Restaurant, Ginza (lunch)', what: 'Japan’s oldest Indian restaurant (1949). Order the Murgh Lunch: chicken leg, curry and rice you mix at the table. Sat 11:30–21:30; expect a queue at noon. Alternative: Gurgaon, butter chicken, spicy.', price: '¥1,600', tags: ['Spicy', 'Cheap eat'], q: 'Nair\'s Restaurant Ginza', src: 'https://tabelog.com/en/tokyo/A1301/A130101/13002329/' }, { name: 'Hasu no Sato, Shin-Okachimachi (dinner)', what: 'Thai near the hotel. Soft-shell crab egg curry (spicy), garlic chicken; skip the pork and beef dishes. Daily to 22:00; book for two. Alternative: Aarti, Akihabara (Indian), chicken curry set.', price: '¥4,000–5,000 each', tags: ['Spicy', 'Treat'], q: 'Hasu no Sato Shin-Okachimachi', src: 'https://tabelog.com/en/tokyo/A1311/A131101/13181146/' }, { name: 'Tsukiji cooked bites (breakfast)', what: 'Rolled omelette at Marutake, grilled scallops and crab, strawberry daifuku. Sushi for whoever wants it.', price: '¥300–1,500 each', tags: ['Cheap eat'], q: 'Tsukiji Marutake', src: 'https://www.tsukiji-marutake.com/' }, { name: 'Tendon Itsuki Ginza', what: 'Halal tempura rice bowls, served hot. 11:00–22:00.', price: '¥1,000–1,500', tags: ['Cheap eat'], q: 'Tendon Itsuki Ginza', src: 'https://halalgourmet.jp/restaurant/398760' }, { name: 'Honolu Grande Akihabara', what: 'Halal chicken ramen. 11:30–21:30.', price: '¥1,200–1,800', tags: ['Cheap eat'], q: 'Halal Ramen Honolu Akihabara', src: 'https://halalramen-honolu.net/' } ] },

{ id: 'd7', date: '2027-02-28', short: 'Shibuya', city: 'Tokyo', title: 'Harajuku, Shibuya, sunset view', hero: 'scramble',
  summary: 'Meiji Jingu’s forest, Takeshita Street, a stroll down Cat Street to the Scramble Crossing, a rooftop park, then sunset from Shibuya Sky.', base: DORMY, from: 'Dormy Inn Ueno Okachimachi, Tokyo',
  stops: [
    { id: 'd7b', t: '09:15', dur: 80, name: 'Meiji Jingu', q: 'Meiji Jingu, Tokyo', img: 'meiji', fee: 'Free', note: 'JR to Harajuku (30 min). Forest paths to the shrine; Sunday weddings are common.', hours: H('Gates about 06:20–16:50', 'ok', 'https://www.meijijingu.or.jp/en/visit/') },
    { id: 'd7c', t: '10:45', dur: 120, name: 'Takeshita Street and Omotesando', q: 'Takeshita Street, Harajuku', img: 'takeshita', note: 'Crêpes and kawaii fashion, then the tree-lined avenue. Lunch around here (see Food).' },
    { id: 'd7e', t: '13:00', dur: 90, name: 'Cat Street to Hachiko and the Scramble', q: 'Shibuya Scramble Crossing', img: 'catstreet', fee: 'Free', note: 'A 20-minute walk down Cat Street’s small shops from Omotesando to Shibuya, then Hachiko and the world’s busiest crossing.' },
    { id: 'd7f', t: '14:45', dur: 75, name: 'Miyashita Park and free time', q: 'Miyashita Park, Shibuya', img: 'miyashita', fee: 'Free', note: 'A long park on a rooftop above shops, right by the station: a place to sit before sunset.', hours: H('Hours not verified', 'warn', '') },
    { id: 'd7g', t: '16:20', dur: 100, name: 'Shibuya Sky at sunset', q: 'Shibuya Sky, Shibuya Scramble Square', img: 'shibuyasky', fee: '¥3,400 each', book: 'shibuyasky', note: 'Rooftop 229 m up. Sunset 17:35. No bags on the roof.', hours: H('Tickets go on sale 2 weeks ahead', 'ok', 'https://www.shibuya-scramble-square.com/sky/ticket/') },
  ],
  rain: [ { id: 'd7r3', t: '13:00', dur: 120, name: 'Shibuya Scramble Square and PARCO shops', q: 'Shibuya Scramble Square', img: 'shibuyasky', note: 'Indoors.' }, { id: 'd7r4', t: '16:20', dur: 90, name: 'Shibuya Sky indoor deck', q: 'Shibuya Sky', img: 'shibuyasky', note: 'If the roof closes, same-day cancellation is free.' } ],
  food: [ { name: 'Fonda de la Madrugada (lunch)', what: 'Proper Mexican in Harajuku. Pollo con mole, chicken enchiladas or the spicy chicken soup (caldo tlalpeño); skip carnitas, chorizo and refried beans. Bills under ¥3,000 a person add a ¥1,000 charge each. Sun 11:30–16:00. Alternative: Chao! bamboo (Thai), chicken basil, ¥976.', price: '¥3,000–4,000 each', tags: ['Spicy', 'Treat'], q: 'Fonda de la Madrugada Harajuku', src: 'https://fonda-tokyo.com/' }, { name: 'Eric South Masala Diner (dinner)', what: 'South Indian between Shibuya and Harajuku. Chicken biryani, tandoori chicken, fish in banana leaf; skip the beef kofta and pork sausage. Sun to 22:00. Alternative: Milan Nataraj Shibuya (vegetarian Indian), extra spicy.', price: '¥3,000–4,000 each', tags: ['Spicy', 'Treat'], q: 'Eric South Masala Diner Jingumae', src: 'https://tabelog.com/en/tokyo/A1303/A130301/13220984/' }, { name: 'AFURI Harajuku', what: 'Hot chicken-and-dashi ramen without chashu, or the vegan ramen.', price: '¥1,200–1,800', tags: ['Cheap eat'], q: 'AFURI Harajuku', src: 'https://afuri.com/menu/' }, { name: 'Honolu Ebisu', what: 'Halal chicken ramen, one stop from Shibuya.', price: '¥1,200–1,800', tags: ['Cheap eat'], q: 'Halal Ramen Honolu Ebisu', src: 'https://halalramen-honolu.net/' } ] },

{ id: 'd8', date: '2027-03-01', short: 'Home', city: 'Tokyo → Vancouver', title: 'Last shopping, fly home', hero: 'narita',
  summary: 'Morning shopping in Ueno, Skyliner at 12:20, the tax-refund check before check-in, home the same morning.', base: { name: 'Home', q: 'Vancouver International Airport' }, from: 'Dormy Inn Ueno Okachimachi, Tokyo',
  stops: [
    { id: 'd8b', t: '09:15', dur: 135, name: 'Ameyoko and Don Quijote', q: 'Don Quijote Ueno Station', img: 'ameyoko', note: 'Tax-free needs ¥5,000+ per shop and your passport. Keep those items in your carry-on.', hours: H('Don Quijote 09:00–04:00', 'ok', 'https://www.donki.com/store/shop_detail.php?shop_id=107') },
    { id: 'd8c', t: '11:40', dur: 30, name: 'Check out, collect the suitcase', q: 'Dormy Inn Ueno Okachimachi, Tokyo', img: 'hotelueno', note: 'Spend the Suica balance first; it can’t be refunded to a Canadian card.' },
    { id: 'd8d', t: '12:20', dur: 45, name: 'Skyliner to Narita', q: 'Narita International Airport Terminal 1', img: 'skyliner', fee: '¥2,580 each', note: 'Arrives Terminal 1 at 13:03.' },
    { id: 'd8e', t: '13:05', dur: 60, name: 'Tax-refund check, then check-in', q: 'Narita Airport Terminal 1 North Wing', img: 'narita', note: 'Customs refund kiosk (T1 Central 4F) before you check bags. ZIPAIR counter closes 15:00.', hours: H('Refund system since 1 Nov 2026', 'ok', 'https://www.mlit.go.jp/kankocho/tax-free/page01_000001_00028.html') },
    { id: 'd8g', t: '16:00', dur: 520, name: 'ZIPAIR ZG22 home', q: 'Vancouver International Airport', img: 'narita', book: 'flights', note: 'Lands Vancouver 08:40 the same Monday. Do the CBSA declaration in the app first.' },
  ],
  rain: [], food: [ { name: 'Jai Thai, Narita T1', what: 'Pad ka prao (chicken, basil, fried egg) or chicken green curry before security. 10:00–20:30.', price: '¥1,150–1,250', tags: ['Spicy', 'Cheap eat'], q: 'Jai Thai Narita Airport Terminal 1', src: 'https://www.narita-airport.jp/en/shop/shop-search/t1cb05_t0000l/' }, { name: 'Kineya Mugimaru, Narita T1', what: 'Hot udon in broth before security, 07:30–20:30.', price: '¥600–1,200', tags: ['Cheap eat'], q: 'Kineya Mugimaru Narita' }, { name: 'Konbini breakfast', what: 'Hot chicken or a heated bento from the 7-Eleven near the hotel.', price: '¥1,000 for two', tags: ['Konbini'], q: '7-Eleven Ueno' } ] },
],

swaps: {
  himeji: { short: 'Himeji', cost: { jpy: 13600, row: 'transit', label: 'Himeji day (extra trains, castle and garden)' }, onLabel: 'Swap to Himeji Castle', offLabel: 'Back to Osaka Castle', onToast: 'Friday is now Himeji', offToast: 'Friday back to Osaka',
    desc: 'Japan’s finest original castle instead of Osaka Castle and Kuromon. About ¥6,800 more each; not in the budget.',
    days: { d5: { title: 'Himeji Castle, then Dotonbori', hero: 'himeji', summary: 'The White Heron castle in the morning, Dotonbori lights in the evening, then the bullet train to Tokyo.',
      stops: [
        { id: 'h1', t: '07:55', dur: 50, name: 'Shinkansen to Himeji', q: 'Himeji Station', img: 'shinkansen', fee: '¥4,740 each', note: '45 min from Kyoto. Lockers at Himeji Station.' },
        { id: 'h2', t: '09:00', dur: 150, name: 'Himeji Castle', q: 'Himeji Castle', img: 'himeji', fee: '¥2,600 each with Koko-en', note: 'Climb the original wooden keep (shoes off, steep stairs).', hours: H('09:00–17:00, last entry 16:00', 'ok', 'https://www.himejicastle.jp/en/') },
        { id: 'h3', t: '11:40', dur: 45, name: 'Koko-en garden', q: 'Kokoen Garden, Himeji', img: 'kokoen', note: 'Nine walled gardens beside the castle.', hours: H('09:00–17:00', 'ok', 'https://himeji-machishin.jp/ryokka/kokoen/en/info_detail.php?eid=00105') },
        { id: 'h6', t: '14:30', dur: 180, name: 'Dotonbori', q: 'Dotonbori, Osaka', img: 'dotonbori', note: 'Shinkansen to Shin-Osaka (30 min), lockers, then Dotonbori and dinner at Honolu Shinsaibashi.' },
        { id: 'h8', t: '19:15', dur: 165, name: 'Nozomi back to Tokyo', q: 'Dormy Inn Ueno Okachimachi, Tokyo', img: 'shinkansen', book: 'shinkansen', note: 'Same train as the Osaka plan.' },
      ] } } },
  fuji: { short: 'Mount Fuji', on: true, cost: { jpy: 11600, row: 'transit', label: 'Mount Fuji day (highway bus both ways, local train and bus)' }, onLabel: 'Swap to Mount Fuji', offLabel: 'Back to the Tokyo plan', onToast: 'Saturday is now Mount Fuji', offToast: 'Back to the Tokyo plan',
    desc: 'Go only if Friday evening’s forecast for Kawaguchiko is sunny with rain chance 20% or less. Tsukiji moves to Monday breakfast; Hamarikyu, Ginza and the palace gardens drop out. Bus fares (¥8,800 for two) are not in the budget.',
    days: {
      d6: { title: 'Mount Fuji day trip', hero: 'fuji', summary: 'Chureito Pagoda framing Fuji, Lake Kawaguchi, back for Akihabara in the evening.',
        stops: [
          { id: 'f2', t: '07:45', dur: 110, name: 'Bus Shinjuku → Kawaguchiko', q: 'Busta Shinjuku', img: 'kawaguchiko', fee: '¥2,200 each way', book: 'fujibus', note: 'JR from Ueno to Shinjuku first (25 min).', hours: H('Fare ¥2,200; sales open about a month ahead', 'ok', 'https://highway-buses.jp/fuji') },
          { id: 'f4', t: '10:15', dur: 100, name: 'Chureito Pagoda', q: 'Chureito Pagoda', img: 'chureito', fee: 'Free', note: 'Fujikyu line to Shimoyoshida, then 398 steps. The postcard view.', hours: H('Open all hours', 'ok', 'https://en.fujiyoshida.net/spot/index.php?p=12') },
          { id: 'f6', t: '13:30', dur: 120, name: 'Oishi Park and the lake', q: 'Oishi Park, Fujikawaguchiko', img: 'oishi', fee: 'Free', note: 'Straight-on Fuji view across the water.' },
          { id: 'f7', t: '16:00', dur: 120, name: 'Bus back to Shinjuku', q: 'Busta Shinjuku', img: 'shinjuku', fee: '¥2,200 each', note: 'Book the return time too.' },
          { id: 'f8', t: '18:45', dur: 150, name: 'Akihabara (optional)', q: 'Taito Station Akihabara', img: 'akihabara', note: 'Crane games and purikura, if you still have energy.' },
        ], rain: [ { id: 'f9', t: '09:00', dur: 0, name: 'Cloudy? Keep the Tokyo plan', q: 'Busta Shinjuku', img: 'fuji', note: 'Fuji hides in cloud; cancel the bus online.' } ] },
      d8: { title: 'Tsukiji breakfast, fly home', hero: 'narita', summary: 'Tsukiji moves here, then Ameyoko, Skyliner and the flight.',
        stops: [
          { id: 'k2', t: '09:00', dur: 70, name: 'Tsukiji breakfast', q: 'Tsukiji Outer Market', img: 'tsukiji', note: 'Hibiya line direct from Ueno. Rolled omelette, grilled scallops and crab as well as sushi. Check the market calendar for Monday.', hours: H('Check the March calendar', 'warn', 'https://www.tsukiji.or.jp/english/calendar/') },
          { id: 'k3', t: '10:20', dur: 75, name: 'Ameyoko last shopping', q: 'Don Quijote Ueno Station', img: 'ameyoko', note: 'Tax-free items go in your carry-on.' },
          { id: 'k4', t: '11:40', dur: 30, name: 'Check out, collect the suitcase', q: 'Dormy Inn Ueno Okachimachi, Tokyo', img: 'hotelueno', note: 'Spend the Suica balance first.' },
          { id: 'k5', t: '12:20', dur: 45, name: 'Skyliner to Narita', q: 'Narita International Airport Terminal 1', img: 'skyliner', note: 'Arrives 13:03.' },
          { id: 'k6', t: '13:05', dur: 60, name: 'Tax-refund check, then check-in', q: 'Narita Airport Terminal 1 North Wing', img: 'narita', note: 'Before you check bags.' },
          { id: 'k7', t: '16:00', dur: 520, name: 'ZIPAIR ZG22 home', q: 'Vancouver International Airport', img: 'narita', book: 'flights', note: 'Lands 08:40 Monday, Vancouver time.' },
        ] },
    } },
},

bookings: [
  { id: 'docs', short: 'Check visa and PR card dates', title: 'Check visa, passport and PR card dates', opens: '2026-12-22', by: '2026-12-27', row: null, st: 'ok',
    why: 'A single-entry Japanese visa is valid for <b>3 months from issue</b>: both must still be valid on 22 Feb. PR cards must be valid to fly home.',
    links: [ { l: 'eVISA FAQ', u: 'https://www.evisa.mofa.go.jp/personal/faq' } ] },
  { id: 'kyotohotel', short: 'Kyoto hotel (pay now)', title: 'Kyoto hotel, 23–26 Feb', opens: '2026-12-22', by: '2026-12-24', row: 'hotels', st: 'ok', est: 'CA$525.87', estCad: 525.87,
    why: 'Via Inn Prime Kyotoeki Hachijoguchi, Deluxe Double (king), breakfast rate, refundable to 21 Feb. On Expedia For TD with “pay now”, booked by 24 Dec it may also earn TD’s 2026 $100 credit (not counted in the budget). Alternative: Mitsui Garden Hotel Kyoto Station, CA$583.98.',
    links: [ { l: 'Via Inn Prime, our dates', u: 'https://www.expediafortd.com/Kyoto-Hotels-Via-Inn-Kyoto-Station-Hachijoguchi.h33382855.Hotel-Information?chkin=2027-02-23&chkout=2027-02-26&rm1=a2' }, { l: 'All Kyoto hotels', u: 'https://www.expediafortd.com/Hotel-Search?destination=Kyoto%20Station%2C%20Kyoto%2C%20Japan&startDate=2027-02-23&endDate=2027-02-26&adults=2&rooms=1' } ] },
  { id: 'tokyoA', short: 'Tokyo hotel, 1st night', title: 'Tokyo hotel, 22–23 Feb', opens: '2026-12-22', by: '2026-12-31', row: 'hotels', st: 'ok', est: 'CA$209.66', estCad: 209.66,
    why: 'Dormy Inn Ueno Okachimachi, Double, hot-spring baths, refundable to 20 Feb. Alternative: Mitsui Garden Hotel Ueno, CA$223.65.',
    links: [ { l: 'Dormy Inn, 22–23 Feb', u: 'https://www.expediafortd.com/Tokyo-Hotels-Dormy-Inn-Ueno-Okachimachi-Hot-Spring.h9736273.Hotel-Information?chkin=2027-02-22&chkout=2027-02-23&rm1=a2' } ] },
  { id: 'flights', short: 'ZIPAIR flights + bags', title: 'ZIPAIR flights for two, with one bag each way', opens: '2026-12-22', by: '2027-01-08', row: 'flights', st: 'ok', est: '≈ CA$2,226', estCad: 2226,
    why: 'CA$2,014 fare on 23 Dec plus one checked bag each way (CA$114 out, ¥11,000 back). Pay with the Scotiabank Gold Amex (no foreign fee). Seats free at online check-in, 24 h before.',
    links: [ { l: 'ZIPAIR', u: 'https://www.zipair.net/en' } ] },
  { id: 'shinkansen', short: 'Shinkansen, both trips', title: 'Shinkansen: Tokyo→Kyoto 23 Feb and Shin-Osaka→Tokyo 26 Feb', opens: '2026-12-22', by: '2027-01-21', row: 'trains', st: 'ok', est: '¥56,980 for two', estAmt: { jpy: 56980 },
    why: 'On smartEX: Nozomi 23 at 10:12 (¥13,970 each) and the 19:15 back (¥14,520 each). Request now; seats confirm one month ahead (22 and 25 Jan, 16:00 Vancouver). Free changes until departure.',
    links: [ { l: 'smartEX', u: 'https://smart-ex.jp/en/' } ] },
  { id: 'insure', short: 'Call card insurers', title: 'Call both card insurers to confirm cover', opens: '2026-12-22', by: '2027-01-15', row: null, st: 'est',
    why: 'Ask whether permanent residents on BC MSP are covered. TD insurer 1-866-374-1129 · Manulife (Scotia) 1-800-263-0997. Both include emergency medical (TD 21 days, Scotia 25 days).',
    links: [ { l: 'TD certificate (PDF)', u: 'https://www.td.com/content/dam/tdct/document/pdf/personal-banking/12281-4a-fct-infinite-roc-single-e-01-a1-final-en.pdf' } ] },
  { id: 'tokyoB', short: 'Tokyo hotel, last 3 nights', title: 'Tokyo hotel, 26 Feb – 1 Mar', opens: '2027-01-01', by: '2027-01-10', row: 'hotels', st: 'ok', est: 'CA$830.00', estCad: 830.00,
    why: 'Same Dormy Inn, refundable to 24 Feb. Booking on or after 1 Jan (pay now) may earn TD’s 2027 $100 credit (not counted). Then email the hotel about holding your suitcase 23–26 Feb.',
    links: [ { l: 'Dormy Inn, 26 Feb – 1 Mar', u: 'https://www.expediafortd.com/Tokyo-Hotels-Dormy-Inn-Ueno-Okachimachi-Hot-Spring.h9736273.Hotel-Information?chkin=2027-02-26&chkout=2027-03-01&rm1=a2' } ] },
  { id: 'fujibus', swap: 'fuji', short: 'Fuji bus seats', title: 'Mount Fuji day: bus Shinjuku ⇄ Kawaguchiko, Sat 27 Feb', opens: '2027-01-27', by: '2027-02-20', row: 'transit', estAmt: { jpy: 8800 }, st: 'est', est: '¥2,200 each way',
    why: 'Sales open about a month ahead (Keio on highwaybus.com, Fujikyu on FUJIYAMA CONNECT). Book the 07:45 out and 16:00 back, refundable. If Friday evening’s Kawaguchiko forecast is cloudy, cancel and tap “Back to the Tokyo plan”.',
    links: [ { l: 'Highway buses', u: 'https://highway-buses.jp/fuji' } ] },
  { id: 'shibuyasky', short: 'Shibuya Sky tickets', title: 'Shibuya Sky, Sun 28 Feb, 16:20', opens: '2027-02-13', opensTime: '08:00', by: '2027-02-13', row: 'tickets', st: 'ok', est: '¥3,400 each', estAmt: { jpy: 6800 },
    why: 'Sales open Sat 13 Feb at 08:00 Vancouver time (midnight in Japan). Sunset slots sell out fast.',
    links: [ { l: 'Shibuya Sky', u: 'https://www.shibuya-scramble-square.com/sky/ticket/' } ] },
  { id: 'prep', short: 'Final-week prep', title: 'Final week: eSIM, phones, Visit Japan Web, yen', opens: '2027-02-12', by: '2027-02-19', row: null, st: 'ok',
    why: '<ol><li>Buy and install an Airalo 10 GB eSIM each (CA$21.50).</li><li>Keep the Rogers line on with data roaming off and Wi-Fi Calling on, so bank codes still arrive.</li><li>Register both of you on Visit Japan Web; screenshot the QR codes.</li><li>Buy ¥50,000 at VBCE (about CA$456).</li><li>Add the Scotia Amex to Apple Wallet for Suica.</li></ol>',
    links: [ { l: 'Airalo', u: 'https://www.airalo.com/japan-esim?currency=CAD' }, { l: 'Visit Japan Web', u: 'https://services.digital.go.jp/en/visit-japan-web/guide/' }, { l: 'VBCE', u: 'https://www.vbce.ca/' } ] },
],

hotelStays: [
  { id: 'A', label: 'Tokyo, Ueno — Mon 22 to Tue 23 Feb', in: '2027-02-22', out: '2027-02-23', nights: 1,
    search: [ { l: 'Expedia For TD', u: 'https://www.expediafortd.com/Hotel-Search?destination=Ueno%2C%20Tokyo%2C%20Japan&startDate=2027-02-22&endDate=2027-02-23&adults=2&rooms=1' }, { l: 'Expedia.ca', u: 'https://www.expedia.ca/Hotel-Search?destination=Ueno%2C%20Tokyo%2C%20Japan&startDate=2027-02-22&endDate=2027-02-23&adults=2&rooms=1' }, { l: 'Booking.com', u: 'https://www.booking.com/searchresults.html?ss=Ueno%2C+Tokyo&checkin=2027-02-22&checkout=2027-02-23&group_adults=2&no_rooms=1&selected_currency=CAD' } ],
    rows: [
      { name: 'Mitsui Garden Hotel Ueno', alt: true, where: '6 min to Keisei Ueno · subway 1 min', total: 'CA$223.65', night: '¥25,200', note: 'Double, 18 m², refundable to 18 Feb. 8.8/10.', u: 'https://www.expediafortd.com/Tokyo-Hotels-Mitsui-Garden-Hotel-Ueno.h3804644.Hotel-Information?chkin=2027-02-22&chkout=2027-02-23&rm1=a2' },
      { name: 'Dormy Inn Ueno Okachimachi', pick: true, where: '5–6 min to Keisei Ueno', total: 'CA$209.66', night: '¥23,600', note: 'Double, 14 m², hot-spring baths. 8.8/10.', u: 'https://www.expediafortd.com/Tokyo-Hotels-Dormy-Inn-Ueno-Okachimachi-Hot-Spring.h9736273.Hotel-Information?chkin=2027-02-22&chkout=2027-02-23&rm1=a2' },
      { name: 'Tosei Hotel Cocone Ueno Okachimachi', where: 'about 510 m', total: 'CA$161.32', night: '¥18,200', note: 'Double, 12 m² (small). 9.0/10.' },
    ], src: [ { l: 'Expedia For TD, signed out', u: 'https://www.expediafortd.com/', d: C } ] },
  { id: 'K', label: 'Kyoto Station — Tue 23 to Fri 26 Feb', in: '2027-02-23', out: '2027-02-26', nights: 3,
    search: [ { l: 'Expedia For TD', u: 'https://www.expediafortd.com/Hotel-Search?destination=Kyoto%20Station%2C%20Kyoto%2C%20Japan&startDate=2027-02-23&endDate=2027-02-26&adults=2&rooms=1' }, { l: 'Expedia.ca', u: 'https://www.expedia.ca/Hotel-Search?destination=Kyoto%20Station%2C%20Kyoto%2C%20Japan&startDate=2027-02-23&endDate=2027-02-26&adults=2&rooms=1' }, { l: 'Booking.com', u: 'https://www.booking.com/searchresults.html?ss=Kyoto+Station&checkin=2027-02-23&checkout=2027-02-26&group_adults=2&no_rooms=1&selected_currency=CAD' } ],
    rows: [
      { name: 'Via Inn Prime Kyotoeki Hachijoguchi', pick: true, where: '2 min to Shinkansen exits', total: 'CA$525.87 with breakfast', night: '≈ ¥19,700', note: 'Deluxe Double, 180 cm king, 26 m². Room only CA$442.12 (under the CA$500 credit minimum). 9.2/10.', u: 'https://www.expediafortd.com/Kyoto-Hotels-Via-Inn-Kyoto-Station-Hachijoguchi.h33382855.Hotel-Information?chkin=2027-02-23&chkout=2027-02-26&rm1=a2' },
      { name: 'Mitsui Garden Hotel Kyoto Station', alt: true, where: 'north side, near subway', total: 'CA$583.98', night: '≈ ¥21,900', note: 'Wide King, 21 m², refundable to 19 Feb. 9.4/10.', u: 'https://www.expediafortd.com/Kyoto-Hotels-Mitsui-Garden-Hotel-Kyoto-Station.h33777060.Hotel-Information?chkin=2027-02-23&chkout=2027-02-26&rm1=a2' },
      { name: 'Miyako Hotel Kyoto Hachijo', where: 'next to station', total: 'CA$496.11', night: '≈ ¥18,600', note: 'Queen, 23 m², sale price. 9.0/10.' },
    ], src: [ { l: 'Expedia For TD, signed out', u: 'https://www.expediafortd.com/', d: C }, { l: 'Kyoto accommodation tax', u: 'https://www.city.kyoto.lg.jp/gyozai/page/0000236942.html', d: C } ] },
  { id: 'B', label: 'Tokyo, Ueno — Fri 26 Feb to Mon 1 Mar', in: '2027-02-26', out: '2027-03-01', nights: 3,
    search: [ { l: 'Expedia For TD', u: 'https://www.expediafortd.com/Hotel-Search?destination=Ueno%2C%20Tokyo%2C%20Japan&startDate=2027-02-26&endDate=2027-03-01&adults=2&rooms=1' }, { l: 'Expedia.ca', u: 'https://www.expedia.ca/Hotel-Search?destination=Ueno%2C%20Tokyo%2C%20Japan&startDate=2027-02-26&endDate=2027-03-01&adults=2&rooms=1' }, { l: 'Booking.com', u: 'https://www.booking.com/searchresults.html?ss=Ueno%2C+Tokyo&checkin=2027-02-26&checkout=2027-03-01&group_adults=2&no_rooms=1&selected_currency=CAD' } ],
    rows: [
      { name: 'Mitsui Garden Hotel Ueno', alt: true, where: '6 min to Keisei Ueno · subway 1 min', total: 'CA$991.80', night: '≈ ¥37,200', note: 'Double, 18 m², refundable to 22 Feb. Weekend nights cost more.', u: 'https://www.expediafortd.com/Tokyo-Hotels-Mitsui-Garden-Hotel-Ueno.h3804644.Hotel-Information?chkin=2027-02-26&chkout=2027-03-01&rm1=a2' },
      { name: 'Dormy Inn Ueno Okachimachi', pick: true, where: '5–6 min', total: 'CA$830.00', night: '≈ ¥31,200', note: 'Double, 14 m², refundable to 24 Feb.', u: 'https://www.expediafortd.com/Tokyo-Hotels-Dormy-Inn-Ueno-Okachimachi-Hot-Spring.h9736273.Hotel-Information?chkin=2027-02-26&chkout=2027-03-01&rm1=a2' },
      { name: 'Tosei Hotel Cocone Ueno Okachimachi', where: 'about 510 m', total: 'CA$524.84', night: '≈ ¥19,700', note: 'Double, 12 m² — the budget cut option.' },
    ], src: [ { l: 'Expedia For TD, signed out', u: 'https://www.expediafortd.com/', d: C }, { l: 'Expedia (plugin) cross-check, USD', u: 'https://www.expedia.com/', d: C } ] },
],

hotels: [
  { name: DORMY.name, when: '22–23 Feb and 26 Feb – 1 Mar', addr: 'Ueno / Okachimachi — copy the street address from your confirmation', q: DORMY.q, jp: DORMY.jp },
  { name: VIA.name, when: '23–26 Feb', addr: '44-1 Higashikujo Kamitonoda-cho, Minami-ku, Kyoto (check your confirmation)', q: VIA.q, jp: VIA.jp },
],

budget: {
  payWith: ['Scotia Gold Amex', 'TD Visa', 'Cash', 'Suica'],
  rows: [
    { id: 'flights', label: 'Flights and bags', c: 'var(--ai)', kind: 'booked', low: { cad: 2226 }, exp: { cad: 2226 }, st: 'ok', note: 'ZIPAIR fare CA$2,014 (23 Dec) + one checked bag each way. Seats free at check-in; bring your own plane food.', src: [ { l: 'Google Flights', u: 'https://www.google.com/travel/flights?hl=en&curr=CAD', d: C }, { l: 'ZIPAIR baggage', u: 'https://www.zipair.net/en/service/baggage', d: C } ] },
    { id: 'hotels', label: 'Hotels, 7 nights', c: 'var(--ume)', kind: 'booked', low: { cad: 1515.5 }, exp: { cad: 1599.2 }, st: 'ok', note: 'Dormy Inn Ueno (CA$1,039.66) + Via Inn Prime Kyoto with breakfast (CA$525.87) + city taxes (about ¥3,800). TD credits not counted.', src: [ { l: 'Expedia For TD', u: 'https://www.expediafortd.com/', d: C } ] },
    { id: 'trains', label: 'Shinkansen and Skyliner', c: 'var(--tokyo)', kind: 'booked', low: { jpy: 61776 }, exp: { jpy: 69256 }, st: 'ok', note: 'Two Nozomi rides each (¥56,980 for two) + 4 Skyliner rides (¥10,320) + short JR hops. Low uses the cheaper no-change EX Hayatoku fares.', src: [ { l: 'smartEX', u: 'https://smart-ex.jp/en/', d: C }, { l: 'Keisei', u: 'https://www.keisei.co.jp/keisei/tetudou/skyliner/e-ticket/en/', d: C } ] },
    { id: 'transit', label: 'Local trains, buses, taxis', c: 'var(--fuji)', kind: 'daily', low: { jpy: 24000 }, exp: { jpy: 32000 }, st: 'est', note: 'Suica fares for two plus a few Kyoto taxis.' },
    { id: 'food', label: 'Food', c: 'var(--shu)', kind: 'daily', low: { jpy: 56000 }, exp: { jpy: 64000 }, perDay: 8000, st: 'est', note: 'A flexible ¥8,000 a day for two: mix konbini (about ¥2,000 a day), cheap eats (about ¥2,500 a meal) and the odd treat (¥6,000+). Log meals and watch the daily pace here.' },
    { id: 'tickets', label: 'Tickets and fun', c: 'var(--osaka)', kind: 'daily', low: { jpy: 19400 }, exp: { jpy: 26400 }, st: 'est', note: 'Nijo, Tenryu-ji, Kiyomizu, Kinkaku-ji, Osaka Castle, Kitano plum garden, Hamarikyu, Shibuya Sky, plus ¥8,000 for crane games and photo booths. Not included: plum-festival tea, Nara, Fuji or Himeji swaps.' },
    { id: 'shopping', label: 'Shopping', c: '#ffd36e', kind: 'daily', low: { cad: 200 }, exp: { cad: 300 }, st: 'est', note: 'Tax is refunded at Narita on ¥5,000+ per shop per day.' },
    { id: 'extras', label: 'Phone, cash fees, airport rides', c: 'var(--fly)', kind: 'daily', low: { cad: 89 }, exp: { cad: 191 }, st: 'est', note: 'Airalo eSIMs CA$43, two possible Rogers $18 days for bank texts, cash exchange cost, Canada Line or taxi to YVR, lockers or a suitcase courier.' },
    { id: 'buffer', label: 'Buffer', c: '#8f86c9', kind: 'daily', low: { cad: 150 }, exp: { cad: 300 }, st: 'est', note: 'For surprises. Last thing to cut.' },
  ],
  notIn: 'Swaps add their cost while switched on (Fuji ≈ ¥11,600, Himeji ≈ ¥13,600 for two). Not in the budget: TD travel credits (up to CA$200 back if they post), the plum-festival tea (¥6,000) and Nara (≈ ¥8,100).',
  cut: [
    '<b>Tokyo hotel</b>: Tosei Cocone Ueno Okachimachi instead of Dormy Inn saves about CA$350 (12 m² rooms).',
    '<b>Food</b>: more konbini and cheap-chain meals — ¥7,000 a day instead of ¥8,000 saves about CA$70.',
    '<b>Shopping</b>: CA$200 instead of CA$300.',
    'Keep the buffer to the end.',
  ],
},

money: [
  { title: 'Which card to use', cards: [
    { h: 'Everyday in Japan: Scotiabank Gold Amex', pick: true, st: 'ok', html: '<p>No foreign transaction fee. Amex works across Japan through JCB, though some shops refuse it; then use the TD Visa (2.5% fee). Always pay in <b>yen</b>, never CAD.</p>', src: [ { l: 'Amex in Japan', u: 'https://www.americanexpress.com/en-sg/business/merchant/explore-japan-with-amex/where-you-can-use-americanexpress/', d: C } ] },
    { h: 'Flights: Scotiabank Gold Amex', st: 'ok', html: '<p>No FX fee whatever currency ZIPAIR bills; its trip cover needs 75% of the cost on the card.</p>', src: [ { l: 'Scotia certificate', u: 'https://www.scotiabank.com/content/dam/scotiabank/canada/common/documents/pdf/SCOTIABANK-GOLD-Amex-Eng-Ekit.pdf', d: C } ] },
    { h: 'Hotels: TD on Expedia For TD', st: 'ok', html: '<p>8 TD points per dollar. Two separate “pay now” bookings of CA$500+ (Kyoto in 2026, Tokyo after 1 Jan) may each earn a $100 credit — not counted in the budget until it posts.</p>', src: [ { l: 'TD Rewards terms', u: 'https://www.td.com/content/dam/tdct/document/pdf/personal-banking/12282-td-rewards-ts-and-cs-e-v2-12-12-final-en.pdf', d: C } ] },
  ] },
  { title: 'Insurance (from the certificates)', cards: [
    { h: 'What you have', st: 'ok', html: '<ul><li>Emergency medical: TD 21 days up to $2M; Scotia 25 days up to $1M. Spouse covered; trip need not be on the card. Requires Canadian residence with BC MSP.</li><li>Trip cancellation: TD needs the full trip on TD; Scotia needs 75% on Scotia.</li><li>Flight delay over 4 h: $500 each on both.</li><li>Hotel theft cover does <b>not</b> apply in Japan.</li></ul><p class="small">Call both to confirm PR eligibility (Bookings tab).</p>', src: [ { l: 'TD certificate', u: 'https://www.td.com/content/dam/tdct/document/pdf/personal-banking/12281-4a-fct-infinite-roc-single-e-01-a1-final-en.pdf', d: C } ] },
  ] },
  { title: 'Getting ¥50,000 cash', cards: [
    { h: 'VBCE in Vancouver: about CA$456', pick: true, st: 'ok', html: '<p>About 2.8% over the mid-market rate (CA$444). Top up in Japan with a Scotiabank debit card at 7-Eleven ATMs (about CA$460 per ¥50,000). Never use a credit card cash advance.</p>', src: [ { l: 'VBCE', u: 'https://www.finder.com/ca/vancouver-bullion-currency-exchange', d: C } ] },
  ] },
],

guide: [
  { id: 'before', title: 'Before you go', items: [
    { h: 'The short list', st: 'ok', html: '<ol><li>Check both visas are valid on 22 Feb (3 months from issue) and both PR cards are valid.</li><li>Register on Visit Japan Web for the arrival QR codes.</li><li>Airalo eSIM for data; keep the Rogers line on (data roaming off, Wi-Fi Calling on) for bank texts.</li><li>Add the Scotia Amex to Apple Wallet and create a Suica (Wallet → + → Transit Card → Suica).</li><li>Buy ¥50,000 at VBCE.</li><li>Scan passports, visas and PR cards (front and back) to the cloud.</li></ol>', src: [ { l: 'MOFA eVISA FAQ', u: 'https://www.evisa.mofa.go.jp/personal/faq', d: C }, { l: 'Apple Suica', u: 'https://support.apple.com/en-ca/118669', d: C } ] },
    { h: 'Bank texts in Japan', st: 'warn', html: '<p>Rogers says incoming texts don’t trigger roaming charges, but another Rogers page lists texting among uses that start the $18 day. Don’t answer calls or send texts on the Rogers line; check the bill after day one.</p>', src: [ { l: 'Rogers roaming', u: 'https://rogers.com/mobility/roaming/understand-roaming', d: C } ] },
  ] },
  { id: 'first', title: 'First time in Japan', items: [
    { h: 'Essentials', st: 'ok', html: '<ul><li>Japan is <b>16 hours ahead</b> of Vancouver.</li><li>No tipping. Quiet on trains. Bins are rare: carry a small bag.</li><li>Shoes off where there is a step up. No eating while walking at Nishiki.</li><li>Canadian plugs fit (100 V). Max 2 power banks each in carry-on, not used in flight.</li><li>Carry cash for shrines, stalls and small restaurants.</li></ul>', src: [ { l: 'JNTO', u: 'https://www.japan.travel/en/faq/', d: C } ] },
  ] },
  { id: 'food', title: 'Food without beef or pork', items: [
    { h: 'Ask first', st: 'ok', html: '<ul><li><b>Curry:</b> regular Japanese curry contains beef and pork, even chicken curry. At CoCo Ichibanya order the Vegetarian curry.</li><li><b>Ramen:</b> tonkotsu is pork; chashu is pork. Halal shops (Honolu, Ayam-YA) are easy.</li><li><b>Always pork:</b> gyoza, regular okonomiyaki, katsu.</li><li><b>Spicy places:</b> at Thai restaurants say chicken (gai) or shrimp (goong), no pork (moo), and skip cold salads; at Mexican ones skip refried beans (may contain lard) and chorizo.</li></ul>', src: [ { l: 'CoCoIchi allergen sheet', u: 'https://www.ichibanya.co.jp/menu/pdf/allergy.pdf', d: C } ] },
    { h: 'Safe defaults', st: 'ok', html: '<p>Hot and cooked: tempura and tendon, hot soba or udon in broth (kake, not cold zaru), yakitori, karaage, oyakodon (chicken and egg), halal chicken ramen, grilled fish and eel; sushi for whoever likes it. Fish dashi is fine. Konbini: ask them to heat a bento (they offer: “Atatamemasu ka?” — say “Hai”), or hot karaage from the counter. App: <b>Halal Gourmet Japan</b>.</p><p><b>No sushi or cold food for one of you:</b> every day has a hot, cooked pick. Markets (Nishiki, Tsukiji, Kuromon) all have rolled omelette and grilled seafood. CoCo Ichibanya’s Vegetarian curry with a chicken cutlet topping works too (one shared fryer).</p>', src: [ { l: 'Halal Gourmet Japan', u: 'https://www.halalgourmet.jp/', d: C } ] },
  ] },
  { id: 'eat', title: 'Eat for less: konbini, cheap chains, ordering in', items: [
    { h: 'Konbini (7-Eleven, FamilyMart, Lawson)', st: 'est', html: '<ul><li><b>Hot counter:</b> fried chicken — Famichiki (FamilyMart), Karaage-kun (Lawson), 7-Eleven’s chicken; about ¥200–250 each.</li><li><b>Heated bento:</b> say “Hai” when asked “Atatamemasu ka?” — check the label for 豚 (pork) or 牛 (beef).</li><li><b>Oden</b> (winter hot pot, fish broth): daikon, egg, konnyaku, fish cakes are fine; skip sausage and beef tendon.</li><li>Skip nikuman (pork buns) and most cup noodles (pork extract).</li><li>A konbini breakfast for two is about ¥800–1,200.</li></ul>' },
    { h: 'Cheap chains (¥500–1,200 a person)', st: 'est', html: '<ul><li><b>Marugame Seimen / Hanamaru Udon:</b> hot udon in broth plus tempura sides; skip niku (meat) udon.</li><li><b>Tenya:</b> tempura rice bowls.</li><li><b>Yayoiken / Ootoya:</b> set meals with grilled fish or chicken.</li><li><b>CoCo Ichibanya:</b> Vegetarian curry with a chicken cutlet topping; ask for extra spice.</li><li><b>Indian curry houses:</b> lunch sets with chicken curry and naan, about ¥1,000; ask for “karakuchi” (spicy).</li></ul><p class="small">Use Google Maps to find the nearest branch; most have picture menus.</p>' },
    { h: 'Order in to the hotel', st: 'est', html: '<p><b>Uber Eats</b> works in Tokyo, Kyoto and Osaka with a foreign card; meet the rider in the lobby. Menu prices plus delivery and service fees usually come to ¥500–1,000 more than eating in, so it’s best for a tired night. Supermarkets (and some konbini) cut bento prices in the evening, often 20–50% after about 20:00.</p>' },
  ] },
  { id: 'around', title: 'Getting around', items: [
    { h: 'Trains', st: 'ok', html: '<ul><li>Suica works in Tokyo, Kyoto, Osaka and Nara.</li><li>Shinkansen on smartEX; skip the JR Pass (costs more).</li><li>Google Maps gives the right exit number: follow it.</li><li>Taxis: GO or Uber both take foreign cards.</li></ul>', src: [ { l: 'smartEX', u: 'https://smart-ex.jp/en/', d: C } ] },
    { h: 'The big suitcase', st: 'warn', html: '<p>Leave it at the Ueno hotel 23–26 Feb only if they confirm in writing. Otherwise send it with Yamato from the desk to the same hotel for your 26 Feb check-in (about ¥2,500–3,200).</p>' },
  ] },
  { id: 'anime', title: 'Anime (optional)', items: [
    { h: 'One evening, together', st: 'ok', html: '<p>Saturday evening in Akihabara: crane games and purikura photo booths at Taito Station or GiGO, about an hour. For Naruto, Bleach, JJK, Demon Slayer or AoT goods, animate is next door; JUMP SHOP is at Tokyo Station Character Street.</p>', src: [ { l: 'Taito Station', u: 'https://www.taito.co.jp/brooming', d: C } ] },
  ] },
  { id: 'shopping', title: 'Tax-free and customs', items: [
    { h: 'How it works now', st: 'ok', html: '<ol><li>Spend ¥5,000+ in one shop on one day; show your passport.</li><li>You pay the tax; keep goods unopened with the receipt.</li><li>At Narita, before checking bags, scan at the customs kiosk (T1 Central 4F).</li><li>Back in Canada: CA$800 duty-free each after 7+ days.</li></ol>', src: [ { l: 'Japan Tourism Agency', u: 'https://www.mlit.go.jp/kankocho/tax-free/page01_000001_00028.html', d: C }, { l: 'CBSA', u: 'https://www.cbsa-asfc.gc.ca/travel-voyage/declare-eng.html', d: C } ] },
  ] },
  { id: 'packing', title: 'Packing list', items: [] },
  { id: 'weather', title: 'Weather', items: [
    { h: 'Late February', st: 'ok', html: '<p>Tokyo 11 / 3 °C, Kyoto 11 / 2 °C, Osaka 10.5 / 3 °C (day / night). About 1 rain day in 5. Plum blossoms are out. Sunset about 17:30.</p>', src: [ { l: 'JMA normals', u: 'https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_ym.php?prec_no=44&block_no=47662', d: C } ] },
  ] },
  { id: 'sources', title: 'What isn’t verified yet', items: [
    { h: 'Check before relying on it', st: 'warn', html: '<ul><li>Whether insurers cover permanent residents.</li><li>Whether the hotel will hold the suitcase for 3 days.</li><li>ZIPAIR’s price and fees on its own site (it blocked automated checks).</li><li>Whether Skyliner online tickets are back on sale (buy at the counter otherwise).</li><li>2027 plum-festival details; Hamarikyu and Miyashita Park hours; Honolu Ebisu hours. Spicy restaurant hours come from Tabelog listings (checked 23 Dec); halal status of Halima, Mabrur and Halal Mughal isn’t verified by Halal Gourmet Japan.</li><li>Whether Rogers charges for received texts.</li><li>Hotel addresses: check your confirmations.</li></ul><p class="small">Everything else was checked on official pages on 23 Dec 2026; each stop shows its source under Details.</p>' },
  ] },
],

sos: {
  numbers: [
    { label: 'Police (Japan)', num: '110', tel: '110' },
    { label: 'Ambulance or fire', num: '119', tel: '119', note: 'Kyoto 119 has interpreters' },
    { label: 'Japan Visitor Hotline (24/7, English)', num: '050-3816-2787', tel: '+81503816 2787'.replace(' ', ''), alt: true, note: 'JNTO: illness, accidents, disasters' },
    { label: 'Embassy of India emergency (24/7)', num: '+81-80-3301-5242', tel: '+818033015242', alt: true, note: 'Call, WhatsApp or SMS' },
    { label: 'Medical advice #7119 (Tokyo)', num: '03-3212-2323', tel: '+81332122323', alt: true, note: 'Kyoto 0570-00-7119 · Osaka 06-6582-7119' },
    { label: 'HIMAWARI medical info (Tokyo, English)', num: '03-5285-8181', tel: '+81352858181', alt: true, note: 'Daily 9:00–20:00' },
    { label: 'TD card lost (collect from abroad)', num: '416-307-7722', tel: '+14163077722', alt: true, note: 'Or lock it in the TD app' },
    { label: 'Scotiabank Amex lost (collect)', num: '416-701-7200', tel: '+14167017200', alt: true, note: 'Or lock it in the Scotia app' },
  ],
  offices: [
    { name: 'Embassy of India, Tokyo', st: 'ok', addr: '2-2-11 Kudan-Minami, Chiyoda-ku, Tokyo 102-0074', jp: 'インド大使館\n東京都千代田区九段南2-2-11', q: 'Embassy of India Tokyo', phones: [ { num: '+81-3-3262-2397', tel: '+81332622397', l: 'reception 09:00–17:30 working days' }, { num: '+81-80-3301-5242', tel: '+818033015242', l: 'emergency 24×7' }, { num: '+81-80-7109-4857', tel: '+818071094857', l: 'passport, police, hospital matters' } ], note: 'Email sscons.tokyo@mea.gov.in (emergency) or cons.tokyo@mea.gov.in. Closed Tue 23 Feb (Japanese holiday).', src: [ { l: 'Embassy contacts', u: 'https://www.indembassy-tokyo.gov.in/eoityo_pages/MjIyOQ,,', d: C } ] },
    { name: 'Consulate General of India, Osaka-Kobe', st: 'ok', addr: '10F HF Sakaisuji Honmachi Bldg, 1-9-26 Kyutaromachi, Chuo-ku, Osaka 541-0056', jp: 'インド総領事館\n大阪市中央区久太郎町1-9-26 HF堺筋本町ビル10階', q: 'Consulate General of India Osaka-Kobe', phones: [ { num: '06-6261-7299', tel: '+81662617299', l: 'office' }, { num: '06-6261-9299', tel: '+81662619299', l: 'office' }, { num: '+81-80-2524-1798', tel: '+818025241798', l: 'emergency' }, { num: '+81-80-8805-2207', tel: '+818088052207', l: 'emergency' } ], note: 'Covers Kyoto and Osaka. Email cons.osakakobe@mea.gov.in.', src: [ { l: 'Consulate contacts', u: 'https://indconosaka.gov.in/pages/MTI,', d: C } ] },
    { name: 'Embassy of Canada, Tokyo', st: 'ok', addr: '7-3-38 Akasaka, Minato-ku, Tokyo 107-8503', q: 'Embassy of Canada Tokyo', phones: [ { num: '+81-3-5412-6200', tel: '+81354126200', l: 'main' } ], note: 'Consular help is for Canadian citizens only. As permanent residents, your consular help comes from the Embassy of India; PR card problems go to IRCC (see below).', src: [ { l: 'Canada in Japan', u: 'https://www.international.gc.ca/country-pays/japan-japon/tokyo.aspx?lang=eng', d: C } ] },
  ],
  steps: [
    { title: 'Lost Indian passport', st: 'ok', items: [ 'Report it at the nearest koban (police box) and get the loss certificate.', 'Call the embassy or consulate (numbers above).', 'Apply online at mportal.passportindia.gov.in/mission, then go in person with a photo, the fee, the police report, a passport copy and your air ticket.', 'An Emergency Certificate (¥2,530–2,690) only gets you to <b>India</b>. To fly home to Canada you need a re-issued passport (the embassy lists 4–6 weeks).', 'With the new passport, ask immigration to transfer the landing permission (証印転記願出書); ISA Inquiry Center 0570-013904.' ], src: [ { l: 'Osaka consulate', u: 'https://indconosaka.gov.in/pages/MjE,', d: C }, { l: 'ISA Q&A', u: 'https://www.moj.go.jp/isa/immigration/faq/kanri_qa.html', d: C } ] },
    { title: 'Lost PR card', st: 'ok', items: [ 'Get a police report at a koban.', 'Apply for a Permanent Resident Travel Document (PRTD) online the same day: form IMM 5444, $50.', 'Tick “urgent” and attach proof of travel within 5 days and a letter; approval isn’t guaranteed.', 'IRCC emails where to send the passport for the counterfoil. Expect to rebook the flight.', 'Have scans of 5 years of passport pages and proof of residence ready.' ], src: [ { l: 'IRCC PRTD', u: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/permanent-residents/travel-document.html', d: C } ] },
    { title: 'Lost or stolen card', st: 'ok', items: [ 'Lock it in the TD or Scotia app straight away.', 'Call the collect numbers above.', 'Use the other card; keep some yen in a separate pocket.' ] },
    { title: 'Medical', st: 'ok', items: [ 'Emergency: 119.', 'Advice: #7119 (or the numbers above). Japan Visitor Hotline 050-3816-2787 can find English-speaking hospitals.', 'Call your card insurer’s assistance line before paying large bills; keep every receipt.' ], src: [ { l: 'Kyoto hospitals', u: 'https://kyoto.travel/en/info/safety/hospital.html', d: C } ] },
    { title: 'Lost each other', st: 'est', items: [ 'Agree today: if separated, go back to the last station exit you passed together, or to the hotel.', 'Share live location with each other in Find My.', 'Lost property in Tokyo: Metropolitan Police 0570-550-142.' ] },
  ],
},
phrases: [
  { id: 'p1', key: true, jp: '私たちは牛肉と豚肉を食べません。スープ、だし、エキス、ラード、ハム、ベーコンなど、牛や豚を使ったものもすべて食べられません。鶏肉・魚・魚介類は大丈夫です（魚や昆布のだしも大丈夫です）。', ro: 'Watashitachi wa gyūniku to butaniku o tabemasen. Sūpu, dashi, ekisu, rādo, hamu, bēkon nado, ushi ya buta o tsukatta mono mo subete taberaremasen. Toriniku, sakana, gyokairui wa daijōbu desu.', en: 'We don’t eat beef or pork, including soup, stock, extract, lard, ham or bacon. Chicken, fish and seafood are fine (fish or kelp dashi too).' },
  { id: 'p2', key: true, jp: 'この料理に牛肉や豚肉は入っていますか？スープやだし、エキスに牛や豚を使っていますか？', ro: 'Kono ryōri ni gyūniku ya butaniku wa haitte imasu ka? Sūpu ya dashi, ekisu ni ushi ya buta o tsukatte imasu ka?', en: 'Does this dish contain beef or pork? Is beef or pork used in the soup, stock or extract? (入っています = yes · 入っていません = no)' },
  { id: 'p16', key: true, jp: '妻は生の魚、お寿司、冷たい料理が食べられません。温かい料理はありますか？', ro: 'Tsuma wa nama no sakana, osushi, tsumetai ryōri ga taberaremasen. Atatakai ryōri wa arimasu ka?', en: 'My wife doesn’t eat raw fish, sushi or cold dishes. Do you have hot, cooked dishes?' },
  { id: 'p3', jp: 'チャーシュー抜きでお願いします。', ro: 'Chāshū nuki de onegai shimasu.', en: 'No chashu (pork), please.' },
  { id: 'p4', jp: 'このスープは鶏ですか、豚ですか？', ro: 'Kono sūpu wa tori desu ka, buta desu ka?', en: 'Is this soup chicken or pork?' },
  { id: 'p5', jp: 'このカレーは牛肉や豚肉（エキスやラードも含めて）を使っていますか？', ro: 'Kono karē wa gyūniku ya butaniku (ekisu ya rādo mo fukumete) o tsukatte imasu ka?', en: 'Is this curry made with beef or pork, including extract or lard?' },
  { id: 'p6', jp: '牛肉と豚肉が入っていないメニューはどれですか？', ro: 'Gyūniku to butaniku ga haitte inai menyū wa dore desu ka?', en: 'Which dishes have no beef or pork?' },
  { id: 'p7', jp: '鶏肉か魚の料理はありますか？', ro: 'Toriniku ka sakana no ryōri wa arimasu ka?', en: 'Do you have chicken or fish dishes?' },
  { id: 'p8', jp: '二人です。', ro: 'Futari desu.', en: 'A table for two.' },
  { id: 'p9', jp: 'お会計をお願いします。', ro: 'O-kaikei o onegai shimasu.', en: 'The bill, please.' },
  { id: 'p10', jp: '英語のメニューはありますか？', ro: 'Eigo no menyū wa arimasu ka?', en: 'Do you have an English menu?' },
  { id: 'p11', key: true, jp: '救急車を呼んでください。', ro: 'Kyūkyūsha o yonde kudasai.', en: 'Please call an ambulance.' },
  { id: 'p12', jp: 'パスポートをなくしました。交番はどこですか？', ro: 'Pasupōto o nakushimashita. Kōban wa doko desu ka?', en: 'I lost my passport. Where is the police box?' },
  { id: 'p13', jp: '英語が通じる病院はありますか？', ro: 'Eigo ga tsūjiru byōin wa arimasu ka?', en: 'Is there a hospital where English is spoken?' },
  { id: 'p14', jp: '免税でお願いします。', ro: 'Menzei de onegai shimasu.', en: 'Tax-free, please.' },
  { id: 'p15', jp: 'この荷物を預かっていただけますか？', ro: 'Kono nimotsu o azukatte itadakemasu ka?', en: 'Could you keep this luggage for us?' },
],
packing: [
  { id: 'k1', cat: 'Documents', text: 'Passports (the ones the visas were issued on)' },
  { id: 'k2', cat: 'Documents', text: 'Japanese visas / eVISA issuance notices (on phone + printed)' },
  { id: 'k3', cat: 'Documents', text: 'PR cards (check expiry)' },
  { id: 'k4', cat: 'Documents', text: 'Scans of passports, visas, PR cards and 5 years of passport pages (in cloud)' },
  { id: 'k5', cat: 'Documents', text: 'Hotel and ZIPAIR confirmations; insurance policy numbers' },
  { id: 'k6', cat: 'Money', text: 'Scotiabank Gold Amex + TD Visa + a debit card' },
  { id: 'k7', cat: 'Money', text: '¥50,000 cash and a coin purse' },
  { id: 'k8', cat: 'Tech', text: 'Phones with Airalo eSIM installed; Suica added' },
  { id: 'k9', cat: 'Tech', text: 'Chargers and USB-C cables (Canadian plugs fit)' },
  { id: 'k10', cat: 'Tech', text: 'One power bank each, under 160 Wh, in carry-on' },
  { id: 'k10b', cat: 'Tech', text: 'Rogers line kept on (data roaming off, Wi-Fi Calling on) for bank codes' },
  { id: 'k11', cat: 'Clothes', text: 'Warm jacket, scarf and gloves (2–12 °C)' },
  { id: 'k12', cat: 'Clothes', text: 'Comfortable walking shoes that slip off easily' },
  { id: 'k13', cat: 'Clothes', text: 'Socks without holes (shoes come off in temples)' },
  { id: 'k15', cat: 'Clothes', text: 'Compact umbrella' },
  { id: 'k16', cat: 'Health', text: 'Medicines in original packs, with prescriptions' },
  { id: 'k17', cat: 'Health', text: 'Hand sanitiser, tissues and a small towel (many restrooms have no paper towels)' },
  { id: 'k18', cat: 'Plane', text: 'Carry-on under 7 kg total per person (ZIPAIR)' },
  { id: 'k19', cat: 'Plane', text: 'Neck pillow, warm layer, snacks without pork' },
  { id: 'k20', cat: 'Extras', text: 'Foldable tote for shopping and a small rubbish bag' },
  { id: 'k21', cat: 'Extras', text: 'Room in the suitcase for gifts (and tax-free items in carry-on on the last day)' },
]};
})();
