# Kyoto hotels: Tue 23 Feb to Fri 26 Feb 2027 (3 nights, 2 adults, 1 room, one bed)

Researched 2026-12-23, 04:04 to 04:26 UTC. Nothing was booked. I did not sign in, enter any personal data, or click "Reserve".
Main source: Expedia For TD (https://www.expediafortd.com/), not signed in. It worked the whole time: every page returned HTTP 200 and there was no bot block.
Exchange rate used for JPY: **1 CAD = ¥112.64** (ECB via https://api.frankfurter.dev/v1/latest?from=CAD&to=JPY, dated 2026-12-22; open.er-api.com gave the same, 2026-12-23 00:02 UTC).

## Key findings (read first)

1. **Prices are below the ¥20,000–23,000/night assumption.** The good one-bed rooms near Kyoto Station run CA$442–600 for 3 nights, including taxes. That is about ¥16,600–22,500 per night.
2. **Watch the "+ CA $0" labels on Expedia (verified by clicking).** Some rooms show two "Fully refundable" radio buttons, both marked "+ CA $0". The default is often a rate that is only refundable for a few days (before Dec 24 or Dec 26), which is effectively non-refundable. Selecting the "before Feb 21" option changed the total a lot: Daiwa Roynet Terrace Hachijo Superior Double went from CA$456.90 to **CA$633.74**, and the City View room from CA$503.99 to **CA$685.79**. The prices in the table are the totals shown after selecting each option.
3. **Price deltas on Expedia rate options are per night.** For example, Daiwa Ekimae "+CA$9" took the total from CA$569.09 to CA$599.10.
4. **Kyoto accommodation tax is not in the Expedia totals.** Every Expedia page says: "A city tax may be collected at the property… JPY 100–10,000 per person, per night". So it is paid at the hotel.
5. **Pay now vs. pay later: UNVERIFIED.** None of the ~106 search cards or 16 hotel pages on Expedia For TD showed any "Reserve now, pay later" or "pay at property" option. Every room card says "You will not be charged yet", which is the pre-checkout message. The payment choice only appears at checkout, and I did not open checkout. Assume pay now (Expedia charges the card at booking) and confirm at checkout.
6. **TD credit rule (TD's own wording on https://www.expediafortd.com/how-it-works, checked 2026-12-23 ~04:15 UTC):** "one $100.00 TD Travel Credit on your first Eligible Travel Credit Purchase posted to the Account in a calendar year … Hotel … Purchase of $500.00 CAD or more made with Expedia For TD". The "Earn up to N TD Rewards Points" figure on the cards works out to 2 pts per $1 because I was not signed in. The same page says First Class Travel Visa Infinite earns **8 pts per $1** on Expedia For TD.
7. **Hotel names on the candidate list:** "Hotel Kintetsu Kyoto Station" is now **Miyako City Kintetsu Kyoto Station**. "Miyako City Kyoto Hachijo" does not exist; the hotel is **Miyako Hotel Kyoto Hachijo**. "Daiwa Roynet Kyoto Ekimae" is now **Daiwa Roynet Hotel Kyoto Ekimae PREMIER**. **Daiwa Roynet Hotel Kyoto Terrace Hachijo PREMIER** is a separate hotel from **Daiwa Roynet Kyoto Hachijoguchi**. All candidates exist.

## Main table: Expedia For TD, cheapest one-bed room per hotel

All rows: 2 adults, 3 nights, check-in 2027-02-23, check-out 2027-02-26. "Total" is the 3-night amount Expedia shows as "Includes taxes & fees" (10% consumption tax, plus a service charge where the hotel adds one). The Kyoto city tax is extra. Ratings are Expedia guest scores out of 10, with review counts. Nothing here is a member-only price: no "Member Price" tag appeared, and I was not signed in.

| Hotel (walk to Kyoto Stn) | Room / bed | Refundable rate: 3-night total (per night) | Non-ref / short-refund rate | ≥CA$500? | Rating | Checked (UTC) | Expedia For TD URL |
|---|---|---|---|---|---|---|---|
| **VIA INN PRIME Kyotoeki Hachijoguchi** (JR West Group). Official: 2 min to JR Hachijo West Exit | Deluxe Double, room only: **1 King** (official: 180 cm), 26 m², separate bath/toilet | **CA$442.12** (CA$402 + CA$40 tax), refundable before Sun 21 Feb. ≈¥49,800 (¥16,600/night) | n/a (single rate) | No | 9.2 (2,477); this room 10/10 (19) | 04:13 & 04:18 | https://www.expediafortd.com/Kyoto-Hotels-Via-Inn-Kyoto-Station-Hachijoguchi.h33382855.Hotel-Information?chkin=2027-02-23&chkout=2027-02-26&rm1=a2 |
| same | Deluxe Double **with breakfast buffet**, 1 King, 26 m² | **CA$525.87** (CA$478 + CA$48 tax), refundable before Sun 21 Feb. ≈¥59,234 (¥19,745/night) | n/a | **Yes** | room 9.0 (22) | 04:24 | same |
| **Mitsui Garden Hotel Kyoto Station**. About 3 min east of the Central (Karasuma) exit (ikyu listing) | Standard, "1 bed WideKing", 21 m² | **CA$583.98** (CA$531 + CA$53 tax), refundable before 19 Feb. ≈¥65,780 (¥21,927/night) | NR shown at CA$599.79 (higher, oddly) | **Yes** | 9.4 (1,005) | 04:12 & 04:19 | https://www.expediafortd.com/Kyoto-Hotels-Mitsui-Garden-Hotel-Kyoto-Station.h33777060.Hotel-Information?chkin=2027-02-23&chkout=2027-02-26&rm1=a2 |
| **Miyako Hotel Kyoto Hachijo**. About 2 min to Hachijo exit (third-party listings) | South Wing Double, **1 Queen**, 23 m² | **CA$496.11** (CA$410 + CA$86 taxes & fees), refundable before Sun 21 Feb ("49% off", "3 left"). ≈¥55,882 | n/a | No (CA$3.89 short) | 9.0 (2,106) | 04:11 & 04:19 | https://www.expediafortd.com/Kyoto-Hotels-Miyako-Hotel-Kyoto-Hachijo.h26999.Hotel-Information?chkin=2027-02-23&chkout=2027-02-26&rm1=a2 |
| **Daiwa Roynet Hotel Kyoto Ekimae PREMIER**. North side; Booking.com says directly connected / 4 min | Standard Double, **1 Double**, 18 m² | **CA$599.10**, refundable before 16 Feb | CA$569.09 non-refundable | Yes | 9.4 (1,003) | 04:07 & 04:20 | https://www.expediafortd.com/Kyoto-Hotels-Daiwa-Roynet-Hotel-Kyoto-Ekimae.h15120209.Hotel-Information?chkin=2027-02-23&chkout=2027-02-26&rm1=a2 |
| **Daiwa Roynet Hotel Kyoto Terrace Hachijo PREMIER**. Official: 2 min to Hachijo East Exit (Shinkansen side) | Superior Double, **1 Double** (official: 154×203 cm), 20 m² | **CA$633.74**, refundable before 21 Feb | CA$456.90, refundable only before **26 Dec** | Yes / No | 9.2 (742) | 04:08 & 04:17 | https://www.expediafortd.com/Kyoto-Hotels-Daiwa-Roynet-Hotel-Kyoto-Terrace-Hachijo-Higashiguchi.h35355896.Hotel-Information?chkin=2027-02-23&chkout=2027-02-26&rm1=a2 |
| same | Superior Double CITY VIEW, 1 Double | CA$685.79, refundable before 21 Feb | CA$503.99, refundable only before 26 Dec | Yes | room 9.4 (9) | 04:16 | same |
| **Hotel Keihan Kyoto GRANDE**. Hachijo side | Double, **1 King**, 19 m² | **CA$510.15**, refundable before 19 Feb | CA$484.65 non-refundable | Yes / No | 8.6 (1,010) | 04:10 & 04:21 | https://www.expediafortd.com/Kyoto-Hotels-Hotel-Keihan-Kyoto-GRANDE.h3903784.Hotel-Information?chkin=2027-02-23&chkout=2027-02-26&rm1=a2 |
| **Daiwa Roynet Hotel Kyoto Hachijoguchi**. Official: 4 min to Hachijo East Exit | "Double Room Non-smoking Superior Double" (bed size not listed on this rate) | CA$532.12, refundable before 22 Feb | Moderate Double, 1 Queen, 18 m²: CA$410.10, refundable only before **24 Dec** | Yes / No | 9.0 (1,000) | 04:08 | https://www.expediafortd.com/Kyoto-Hotels-Daiwa-Roynet-Hotel-Kyoto-Hachijoguchi.h4167295.Hotel-Information?chkin=2027-02-23&chkout=2027-02-26&rm1=a2 |
| **Sotetsu Fresa Inn Kyoto-Hachijoguchi** | Comfort Double, **1 Queen**, 16 m² | CA$470.89, refundable before 21 Feb | CA$454.10 non-refundable | No | 9.2 (1,004) | 04:09 & 04:22 | https://www.expediafortd.com/Kyoto-Hotels-Sotetsu-Fresa-Inn-Kyoto-Hachijoguchi.h16709166.Hotel-Information?chkin=2027-02-23&chkout=2027-02-26&rm1=a2 |
| **Miyako City Kintetsu Kyoto Station** (ex-Hotel Kintetsu Kyoto Station). Above Kintetsu platforms | Standard Double, **1 Double**, 16 m² (small) | CA$264.81, refundable before 22 Feb ("1 left") | n/a | No | 8.8 (1,009) | 04:09 | https://www.expediafortd.com/Kyoto-Hotels-Miyako-City-Kintetsu-Kyoto-Station.h9776902.Hotel-Information?chkin=2027-02-23&chkout=2027-02-26&rm1=a2 |
| **Hotel Granvia Kyoto** (inside the station) | Standard, **1 Queen**, no view, 26 m² | CA$743.37, refundable before 21 Feb | n/a | Yes | 9.4 (1,846) | 04:12 | https://www.expediafortd.com/Kyoto-Hotels-Hotel-Granvia-Kyoto.h444770.Hotel-Information?chkin=2027-02-23&chkout=2027-02-26&rm1=a2 |
| **THE THOUSAND KYOTO** | Superior Double, **1 King**, 37 m² | CA$1,135.20, fully refundable before 2 Feb | CA$1,017.12, partially refundable before 9 Jan | Yes | 9.6 (1,004) | 04:11 | https://www.expediafortd.com/Kyoto-Hotels-The-Thousand-Kyoto.h29393917.Hotel-Information?chkin=2027-02-23&chkout=2027-02-26&rm1=a2 |
| **Hotel Vischio Kyoto by GRANVIA** | Moderate Double, 1 King: **SOLD OUT**. Only twins and "2 Double Beds" rooms left (from CA$389.44) | n/a | n/a | n/a | 9.4 (1,537) | 04:06 | https://www.expediafortd.com/Kyoto-Hotels-Hotel-Vischio-Kyoto-By-GRANVIA.h30990875.Hotel-Information?chkin=2027-02-23&chkout=2027-02-26&rm1=a2 |
| Dormy Inn Premium Kyoto Ekimae | Only twin rooms available | n/a | n/a | n/a | 9.2 (1,078) | 04:13 | https://www.expediafortd.com/Kyoto-Hotels-Dormy-Inn-Premium-Kyoto-Ekimae-Natural-Hot-Spring.h4360912.Hotel-Information?chkin=2027-02-23&chkout=2027-02-26&rm1=a2 |
| **Shijo-Karasuma: Daiwa Roynet Hotel Kyoto Shijo Karasuma** (0.2 km from Shijo stn, 2 subway stops from Kyoto Stn) | Moderate Double, **1 Queen**, 21 m² | CA$471.54, refundable before 21 Feb | n/a | No | 8.8 (1,003) | 04:15 | https://www.expediafortd.com/Kyoto-Hotels-Daiwa-Roynet-Hotel-Kyoto-Shijo-Karasuma.h5052262.Hotel-Information?chkin=2027-02-23&chkout=2027-02-26&rm1=a2 |
| same | Deluxe Double, 1 Queen, 25 m² | CA$539.45, refundable before 21 Feb | n/a | Yes | | 04:15 | same |
| Shijo: Mitsui Garden Hotel Kyoto Shijo | One-bed rooms offered only as "Smoking, Electronic Cigarette Only" (1 Double, 17 m², CA$467.19). Non-smoking one-bed rooms not available | n/a | n/a | n/a | 9.0 (1,004) | 04:14 | https://www.expediafortd.com/Kyoto-Hotels-Mitsui-Garden-Hotel-Kyoto-Shijo.h3806437.Hotel-Information?chkin=2027-02-23&chkout=2027-02-26&rm1=a2 |
| Shijo: Hotel Resol Kyoto Shijo Muromachi | Only twin and "Hollywood twin" (two beds pushed together) rooms; no one-bed room | n/a | n/a | n/a | 9.2 (558) | 04:15 | https://www.expediafortd.com/Kyoto-Hotels-Hotel-Resol-Kyoto-Shijo-Muromachi.h23196129.Hotel-Information?chkin=2027-02-23&chkout=2027-02-26&rm1=a2 |

Search pages used:
- Kyoto Station, regionId 6160767, sorted by distance (04:04 UTC): https://www.expediafortd.com/Hotel-Search?destination=Kyoto%20Station%2C%20Kyoto%2C%20Japan&startDate=2027-02-23&endDate=2027-02-26&adults=2&rooms=1&sort=DISTANCE
- Shijo Station, regionId 6174041 (04:05 UTC): https://www.expediafortd.com/Hotel-Search?destination=Shijo%20Station%2C%20Kyoto%2C%20Japan&startDate=2027-02-23&endDate=2027-02-26&adults=2&rooms=1&sort=DISTANCE

## Cross-check: Booking.com (CAD, same dates, 2 adults), checked 2026-12-23 about 04:08–04:26 UTC via the Booking.com connector

| Hotel | Same/similar room on Booking.com | Booking.com total | Free cancellation until | vs Expedia For TD |
|---|---|---|---|---|
| Via Inn Prime Kyotoeki Hachijoguchi | Deluxe Double (26 m²), room only | **CA$416.24** | 21 Feb 2027 23:59 JST | CA$25.88 cheaper than Expedia (CA$442.12) |
| same | Deluxe Double + breakfast | CA$495.09 | 21 Feb 23:59 JST | Expedia CA$525.87 |
| Mitsui Garden Hotel Kyoto Station | Standard King, 22 m² | CA$581.66 | 19 Feb 23:59 JST | Essentially equal (Expedia CA$583.98) |
| Miyako Hotel Kyoto Hachijo | Double Room, South Wing, 23 m² | **CA$797.50** | 21 Feb 23:59 JST | Expedia is CA$301 cheaper. The Expedia rate looks like a one-off "49% off" deal (UNVERIFIED that it will last) |
| Daiwa Roynet Kyoto Ekimae PREMIER | Standard Double, 18 m² | CA$560.43 | 15 Feb 23:59 JST | Expedia refundable CA$599.10 |
| Daiwa Roynet Terrace Hachijo PREMIER | cheapest room (type not confirmed) | CA$457.05 | (not pulled) | |
| Keihan Kyoto Grande / Fresa Inn / Kintetsu / Granvia / Daiwa Hachijoguchi / Daiwa Shijo-Karasuma | cheapest room (type not confirmed) | CA$537.68 / 406.89 / 290.37 / 858.03 / 479.40 / 449.05 | | |

Booking.com URLs (dates already set):
- Via Inn: https://www.booking.com/hotel/jp/vuiainjing-du-yi-ba-tiao-kou.html?checkin=2027-02-23&checkout=2027-02-26&group_adults=2&no_rooms=1&selected_currency=CAD
- Mitsui Garden Kyoto Station: https://www.booking.com/hotel/jp/mitsui-garden-hotel-kyoto-station-japan.html?checkin=2027-02-23&checkout=2027-02-26&group_adults=2&no_rooms=1&selected_currency=CAD
- Miyako Hachijo: https://www.booking.com/hotel/jp/new-miyako.html?checkin=2027-02-23&checkout=2027-02-26&group_adults=2&no_rooms=1&selected_currency=CAD

Booking.com guest scores: Via Inn 8.9 (5,311 reviews), Mitsui Garden Station 9.0 (4,199), Daiwa Ekimae PREMIER 9.0 (3,586), Vischio 9.1 (4,384), Miyako Hachijo 8.6 (1,269), Keihan Grande 8.5 (2,325).
All Booking.com prices show "City tax … not included".
I did not cross-check against official hotel sites in JPY; their booking engines are JavaScript-only.

## Kyoto accommodation tax (宿泊税), verified on Kyoto City's official page

Source: https://www.city.kyoto.lg.jp/gyozai/page/0000236942.html (page 236942, updated 2026-03-27; checked 2026-12-23 ~04:10 UTC).

Rate per guest, per night, from 1 Mar 2026. It is based on the accommodation charge per person per night: room plus service charge, **excluding meals and consumption tax**.

| Accommodation charge per person per night | Tax per person per night |
|---|---|
| under ¥6,000 | ¥200 |
| ¥6,000 to under ¥20,000 | ¥400 |
| ¥20,000 to under ¥50,000 | ¥1,000 |
| ¥50,000 to under ¥100,000 | ¥4,000 |
| ¥100,000 or more | ¥10,000 |

- How it is paid: the official page says to pay it to the hotel. It "may be included" in a booking-site payment, so check with the hotel.
- Expedia For TD and Booking.com both say it is **not included** in their price and is collected at the property.
- **For the pick (Via Inn, room only):** pre-tax room charge is CA$402 ÷ 3 nights = CA$134/night ≈ ¥15,094/room, or **¥7,547 per person**. That falls in the ¥6,000–20,000 band, so ¥400 × 2 people × 3 nights = **¥2,400 (≈ CA$21.31), paid at the hotel**.
- The breakfast rate (about ¥8,974/person, before meals are taken out), Mitsui Garden (¥9,969/person) and every other one-bed option in the table under about CA$1,000 also fall in the ¥400 band. The total is still ¥2,400.
- Estimate caveat: the hotel may use its own rate, not Expedia's, to pick the band. Every option here sits comfortably inside the ¥400 band either way.

## Walking access and luggage

- **Via Inn Prime Kyotoeki Hachijoguchi** (official access page https://viainn.com/en/kyoto-h/access, checked ~04:26 UTC):
  - 2 min to the JR Kyoto Station Hachijo West Exit.
  - 2 min to the Kintetsu Kyoto Station Hachijo West Exit (for Nara).
  - 7 min to Kyoto City Subway Kyoto Station Exit 6 (Karasuma line).
  - Directions from the hotel: leave JR by the West Exit ticket gate (2F), turn left, take stairs ①B down at the Hachijo West Exit, cross the road, and go straight; the hotel is the building with a 7-Eleven.
  - It shares the address 44-1 Kamitonoda-cho with Hotel Vischio.
  - Platforms (third-party sources): JR Sagano line platforms 31–33 are in the station's north-west corner (Arashiyama). JR Nara line platforms 8–10 are next to the Shinkansen central transfer gate (Fushimi Inari).
  - The Shinkansen Hachijo-side gates are on the same south side. My estimate is 3–5 min from the hotel to the Shinkansen gates and 5–8 min to the Sagano platform (UNVERIFIED).
  - Check-in from 3:00 PM; **check-out before 10:00 AM** (Expedia policies). The hotel accepts credit cards and cash.
  - Luggage storage is listed as a facility on Booking.com, with a 24-hour front desk. The terms (free, same day only?) are **UNVERIFIED** on the official site.
- **Mitsui Garden Hotel Kyoto Station** (alternative): about 3 min east of the JR Central (Karasuma) exit (ikyu listing, not official). That puts it near the Karasuma subway and the Kyoto Station bus terminal. Check-in 3 PM, check-out 11 AM. **Card only; cash is not accepted** (Expedia policies). Booking.com lists luggage storage. WideKing bed width is UNVERIFIED.
- **Daiwa Roynet Terrace Hachijo PREMIER** (official https://www.daiwaroynet.jp/en/kyoto-terrace): 2 min to the Hachijo East Exit (Shinkansen side) and 2 min to the subway south ticket gate. Check-in 14:00, check-out 11:00. "Our hotel can keep your luggage for one day" (official).
- **Arrival day (Tue 23 Feb):** you arrive by Shinkansen at about 12:30, before the 15:00 check-in. Drop the small bags at the front desk.
- **Check-out day (Fri 26 Feb):** you go on to Osaka and take the evening Shinkansen to Tokyo, so you won't come back to Kyoto and a hotel bag-hold doesn't help. Simplest option: check out, take JR to Shin-Osaka (or Osaka), put the small bags in coin lockers there in the morning, and collect them before the evening Shinkansen. Locker sizes and prices are UNVERIFIED. If the evening train will leave from Kyoto instead, the hotel can hold the bags for the day.

## Recommendation

**PICK: VIA INN PRIME Kyotoeki Hachijoguchi (JR West Group), Deluxe Double, 1 King (180 cm), 26 m².**
- Book the **breakfast-included rate, CA$525.87**, if this booking will use a TD $100 credit. That brings it to CA$425.87 after the credit, which is less than the room-only rate.
- Otherwise book **room only at CA$442.12**. Both rates are refundable before Sun 21 Feb 2027.
- Why this one:
  - It is the largest true one-bed room for the money. A 180 cm king is wider than a Canadian queen, and the room has a separate bath and toilet.
  - It is 2 min from the Hachijo (Shinkansen and Kintetsu) side, which suits the Fushimi Inari, Nara and Arashiyama plans.
  - Guest scores are strong and come from many reviews: 9.2 on Expedia (2,477 reviews) and 8.9 on Booking.com (5,311).
  - It is the cheapest of the high-rated options.
- Caveats:
  - Check-out is at 10:00.
  - The breakfast is a buffet, so you will need to choose around pork and beef items (UNVERIFIED what is served).
  - Booking.com is CA$26 cheaper, but that rate gets no TD credit and no 8x points.

**ALTERNATIVE: Mitsui Garden Hotel Kyoto Station, Standard "1 bed WideKing", 21 m²: CA$583.98, refundable before Fri 19 Feb.**
- Reasons:
  - It is over CA$500 on its own, so it qualifies for the TD credit (CA$483.98 after the credit).
  - It is rated 9.4 on Expedia (1,005 reviews) and 9.0 on Booking.com (4,199).
  - It is on the north (Karasuma) side, close to the Karasuma subway and city buses to Kiyomizu and Gion.
  - The price matches Booking.com (CA$581.66), so it is a stable rate.
- Caveats: card only, and the bed width is not stated.
- Value note: Miyako Hotel Kyoto Hachijo South Wing Double is CA$496.11 (23 m², queen, full-service). The same room is CA$797.50 on Booking.com and the Expedia rate shows "3 left", so treat it as a short-lived deal. It is CA$3.89 below the CA$500 TD threshold.

## UNVERIFIED / open items
- Whether Expedia For TD offers pay later or pay at property for these rates. I saw none; checkout was not opened. When the charge posts for the 31 Dec 2026 credit deadline is also unverified: book a pay-now rate by about 28 Dec to allow 1–3 business days over the holidays (estimate).
- Whether a TD credit is reversed if a refundable booking is later cancelled. Not checked in TD's full terms PDF: https://www.td.com/content/dam/tdct/document/pdf/personal-banking/12282-td-rewards-ts-and-cs-e-v2-12-12-final-en.pdf
- Whether the 2026 TD credit is still unused on the user's account.
- Prices signed in to Expedia For TD with a TD login; they may differ.
- Bed widths for Miyako South Wing, Mitsui WideKing and Keihan King.
- Luggage-storage terms at Via Inn and Mitsui; walking times to the Shinkansen gates and the Sagano platform.
- Expedia free-cancellation deadline wording: "before Sun, Feb 21", in property local time. Expedia's policy pop-up said "before [date] at 11:59 p.m." for another hotel, and Booking.com shows 21 Feb 23:59 JST for Via Inn. That is 07:59 Vancouver time using the 16-hour offset given; if Vancouver is on PST that day it is 06:59. Treat the deadline as about 20 Feb in Vancouver to be safe.
- Prices change. Everything here is a snapshot from 2026-12-23 04:04–04:26 UTC.

Raw captures (page text, room parses, option clicks) are in /tmp/claude-0/s/542988743090/scratchpad/agent-hotels-kyoto/ (d_*.txt, o_*.opts.txt, s1.json, s2.json).
