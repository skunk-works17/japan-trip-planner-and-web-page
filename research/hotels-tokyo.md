# Tokyo (Ueno) hotels: live prices for both stays

Researched 2026-12-23, 04:04 to 04:35 UTC (that is 22 Dec, 20:04 to 20:35 Vancouver time, and 23 Dec, 13:04 to 13:35 in Japan).
- **Stay A:** Mon 22 Feb to Tue 23 Feb 2027, 1 night.
- **Stay B:** Fri 26 Feb to Mon 1 Mar 2027, 3 nights, arriving about 21:00 to 22:00.
- **Search:** 2 adults, 1 room.
- **Main source:** Expedia For TD (https://www.expediafortd.com), read with a Node Playwright script while signed out. Nothing was booked and no sign-in was attempted.
- **Access:** Expedia For TD was **not blocked**. All 21 page loads returned HTTP 200.
- **Exchange rate:** 1 CAD = ¥112.64, from open.er-api.com (https://open.er-api.com/v6/latest/CAD), updated 2026-12-23 00:02 UTC. This is the mid-market rate. A card rate will be slightly worse.

## Rules that apply to every price below
- **What the totals include:** each CA$ total is the amount Expedia For TD showed, "Includes taxes & fees" (10% consumption tax included). **Tokyo city tax is not included.** Every hotel page says "A city tax may be collected at the property." See the city-tax section below.
- **Sign-in:** pressing **Reserve** opens a box that says "Almost there – Sign in using your existing TD online banking credentials to complete your booking." That means:
  - **Pay now or pay later: not visible before TD sign-in, so not verified.** The room cards only say "You will not be charged yet."
  - Prices were read while signed out. A signed-in price could differ, and this has not been checked.
- **TD points:** "or N points" is the per-night price in TD points (200 points = CA$1, consistent with the CA$ figure). "Earn up to N TD Rewards Points" is shown as the site displays it; the earn rate for the First Class card has not been checked.
- **One booking or two:** Stay A and Stay B **cannot be one booking**, because the nights are not consecutive. They are two separate bookings.
- **The CA$500 test for the TD credit:** every Stay A (1 night) is **below CA$500**, so it can't trigger the TD credit on its own. Every recommended Stay B (3 nights) is **CA$500 or more**.
- **Sale prices:** most rates were flagged as sales (25% to 41% off), so they may change.

## Shortlist: Expedia For TD prices (one-bed rooms only)
"Ref" means fully refundable. The Keisei Ueno and subway walk times come from each hotel's official site unless marked otherwise.

| # | Hotel (Expedia rating) | Room / bed | Stay A total, CA$ | Stay B total, CA$ (3 nights) | 4 nights, CA$ | 4 nights, ¥ (avg per night) | TD earn A / B | Walk to Keisei Ueno / subway | Luggage held across days? |
|---|---|---|---|---|---|---|---|---|---|
| 1 | **Mitsui Garden Hotel Ueno** 8.8 (1,001 reviews) | Standard, 1 bed Double, non-smoking, **18 m²**, 1 double bed | **223.65** ref (free cancellation before Thu 18 Feb). CA$201/night + CA$23 tax. Cheapest non-ref one-bed: Panda Double 244.79 | **991.80** ref (free cancellation before Mon 22 Feb). CA$297/night, CA$890 + CA$102 tax | **1,215.45** | ¥136,909 (¥34,227) | 447 / 1,984 | Keisei Ueno 6 min. Ginza/Hibiya Ueno Exit 1, 1 min. JR Asakusa exit 2 min (official) | Same day only, per a third-party listing (GLT). Not verified: **ask hotel** |
| 1b | Mitsui Garden, queen option | Standard, 1 bed Queen, 18 m² | 257.12 ref | 1,139.07 ref | 1,396.19 | ¥157,268 | 514 / 2,278 | as above | as above |
| 2 | **Dormy Inn Ueno Okachimachi Hot Spring** 8.8 (1,000 reviews) | Double Room, non-smoking, **14 m²**, 1 double bed, hot-spring bath access | **209.66** ref (before Sat 20 Feb). CA$189 + CA$21 tax | **830.00** ref (before Wed 24 Feb). CA$747 + CA$83 tax | **1,039.66** | ¥117,108 (¥29,277) | 419 / 1,660 | Keisei Ueno 5 to 6 min. Ueno subway 3 min (third-party: uenostation.com, ikyu) | Holds bags before check-in and after check-out (third-party). Multi-day not stated: **ask hotel** |
| 3 | Hotel Resol Ueno 9.2 (646 reviews) | [Non-Smoking] Economy Double, **15 m²**, 1 double bed | 226.58 ref (before Sat 20 Feb). Moderate Semi-Double non-ref 198.90 (semi-double is narrow, not advised for two) | 959.32 ref (before Wed 24 Feb). Semi-Double non-ref 850.16 | 1,185.90 | ¥133,580 (¥33,395) | 453 / 1,919 | Keisei Ueno about 6 min. Ginza/Hibiya Ueno Exit 9, 1 min. JR Iriya exit 1 min (official FAQ) | Official FAQ: "We will keep your luggage at the front desk before and after check-in"; accepts parcels sent ahead marked with the check-in date. Multi-day not stated: **ask hotel** |
| 4 | Nohga Hotel Ueno Tokyo 9.6 (1,004 reviews) | Double Room, shower booth only, **18 m²**, 1 queen bed | 325.34 (refundable before 19 Feb at +CA$0) | 999.21 (refundable before 23 Feb at +CA$0) | 1,324.55 | ¥149,198 (¥37,299) | 651 / 1,998 | About 0.5 km (Expedia). Official walk time not fetched | Official FAQ (from a search snippet; the page returned 403): **after check-out, same-day pickup only**. Poor fit for the suitcase plan |
| 5 | Tosei Hotel Cocone Ueno Okachimachi 9.0 (1,003 reviews) | Standard Double, non-smoking, **12 m²**, 1 double bed. Large King 15 m² was A 202.79; no B price shown | 161.32 ref (before Sun 21 Feb) | 524.84 ref (before Thu 25 Feb) | **686.16** | ¥77,289 (¥19,322) | 323 / 1,050 | About 510 m in a straight line from Keisei Ueno. Walk time **not verified** | Not found: **ask hotel** |
| 6 | Tosei Hotel Cocone Ueno 8.8 (1,001 reviews) | Standard Double (third-party rate: "can't make changes, except for cancellations"), size not shown. The 11 m² Standard Double with 10:00 check-out is A 167.58 / B 593.81 | 145.34 ref | 516.97 ref | 662.31 | ¥74,603 | 291 / 1,030 | About 340 m in a straight line. Not verified | A third-party FAQ says bags are held after check-out. Multi-day unknown |
| 7 | Sotetsu Fresa Inn Ueno-Okachimachi 9.0 (1,002 reviews) | [Non-Smoking] Double, **10 m²**, 1 double bed (very small) | non-ref 112.83 / ref 122.51 (before 20 Feb) | non-ref 497.06 (**below CA$500**) / ref about 540.23 (worked out from the +CA$13 a night shown) | 662.74 (ref) | ¥74,651 | 226 / 994 | Keisei Ueno 5 min. Ueno-hirokoji Exit A4, 1 min (official) | **No.** Official FAQ: bags held only on the check-in or check-out day ("日にちをまたいでのお預かりは致しておりません") |

The ¥ figures were worked out in code (totals.js). For comparison, the ¥20,000 to ¥23,000 per night guide for 4 nights is ¥80,000 to ¥92,000 = **CA$710 to CA$817**. Only the 10 to 12 m² rooms (#5 to #7) fit that guide. The 14 to 18 m² rooms cost CA$1,040 to CA$1,325 for the 4 nights, mostly because Fri to Sun nights cost about ¥31,000 to ¥37,500.

### Expedia For TD pages (open with these exact dates)
- Mitsui A: https://www.expediafortd.com/Tokyo-Hotels-Mitsui-Garden-Hotel-Ueno.h3804644.Hotel-Information?chkin=2027-02-22&chkout=2027-02-23&rm1=a2 (checked 2026-12-23 04:09 UTC; re-checked 04:27 UTC, same CA$223.65)
- Mitsui B: https://www.expediafortd.com/Tokyo-Hotels-Mitsui-Garden-Hotel-Ueno.h3804644.Hotel-Information?chkin=2027-02-26&chkout=2027-03-01&rm1=a2 (04:11 UTC; re-checked 04:27, same CA$991.80)
- Dormy A: https://www.expediafortd.com/Tokyo-Hotels-Dormy-Inn-Ueno-Okachimachi-Hot-Spring.h9736273.Hotel-Information?chkin=2027-02-22&chkout=2027-02-23&rm1=a2 (04:23 UTC; re-checked 04:28, same CA$209.66)
- Dormy B: https://www.expediafortd.com/Tokyo-Hotels-Dormy-Inn-Ueno-Okachimachi-Hot-Spring.h9736273.Hotel-Information?chkin=2027-02-26&chkout=2027-03-01&rm1=a2 (04:16 UTC; re-checked 04:28, same CA$830.00)
- Resol: https://www.expediafortd.com/Tokyo-Hotels-Hotel-Resol-Ueno.h43265393.Hotel-Information (A 04:20 UTC, B 04:13 UTC)
- Nohga: https://www.expediafortd.com/Tokyo-Hotels-NOHGA-HOTEL-UENO.h27140689.Hotel-Information (A 04:19 UTC, B 04:12 UTC)
- Cocone Ueno Okachimachi: https://www.expediafortd.com/Tokyo-Hotels-Tosei-Hotel-Cocone-Ueno-Okachimachi.h46305128.Hotel-Information (A 04:23 UTC, B 04:17 UTC)
- Cocone Ueno: https://www.expediafortd.com/Tokyo-Hotels-Tosei-Hotel-Cocone-Ueno.h31693040.Hotel-Information (A 04:21 UTC, B 04:15 UTC)
- Sotetsu Fresa: https://www.expediafortd.com/Tokyo-Hotels-Sotetsu-Fresa-Inn-Ueno-Okachimachi.h18945801.Hotel-Information (A 04:20 UTC, B 04:14 UTC)
- For any of these, add `?chkin=2027-02-22&chkout=2027-02-23&rm1=a2` (Stay A) or `?chkin=2027-02-26&chkout=2027-03-01&rm1=a2` (Stay B) to the URL.
- Search sorted by distance from Keisei-Ueno Station (regionId 6162193): https://www.expediafortd.com/Hotel-Search?destination=Keisei-Ueno%20Station%2C%20Tokyo%2C%20Tokyo%20Prefecture%2C%20Japan&regionId=6162193&startDate=2027-02-22&endDate=2027-02-23&adults=2&rooms=1&sort=DISTANCE (04:07 UTC)
- Region IDs found with the site's search-box lookup: Ueno neighbourhood 6048246; Keisei-Ueno Station 6162193; Ueno Station 6161971; Ueno-okachimachi Station 6162188.

## Cross-check: Booking.com (prices in CA$, through the Booking.com connector, 2026-12-23 about 04:25 to 04:32 UTC)
| Hotel / stay | Booking.com | Expedia For TD | Difference |
|---|---|---|---|
| Mitsui Standard Double, A | CA$239.30 "Flexible", free cancellation to 18 Feb, **city tax not included** | CA$223.65 | Expedia For TD CA$15.65 cheaper |
| Mitsui Standard Double, B | CA$1,072.15 Flexible, free cancellation to 22 Feb | CA$991.80 | Expedia For TD CA$80.35 cheaper |
| Dormy Double Room (non-smoking), B | CA$983.56 Flexible, free cancellation to 24 Feb (Booking says city tax and service charge **are included**) | CA$830.00 | Expedia For TD CA$153.56 cheaper |

- Mitsui A link: https://www.booking.com/hotel/jp/mitsui-garden-ueno.html?checkin=2027-02-22&checkout=2027-02-23&group_adults=2&no_rooms=1&selected_currency=CAD
- Mitsui B link: same as above with checkin=2027-02-26&checkout=2027-03-01
- Dormy B link: https://www.booking.com/hotel/jp/dormy-inn-ueno-okachimachi.html?checkin=2027-02-26&checkout=2027-03-01&group_adults=2&no_rooms=1&selected_currency=CAD
- Booking also lists Mitsui room sizes: Standard Double 18 m², Standard Queen 18 m², Superior Queen 20 m². These match Expedia.
- The hotels' own sites were not priced in JPY, and Google Hotels showed US$ prices with no date or tax detail, so it was not used.

## Hotels dropped
- **Hotel Coco Grand Ueno Shinobazu.** Expedia For TD says "Rooms are not available for your dates" for both stays. trulytokyo.com says it "has now permanently closed" (note dated Oct 2022): https://trulytokyo.com/hotel-coco-grand-ueno-shinobazu-tokyo/
- **&Here TOKYO UENO** (9.4). It has only family rooms with 2 or more beds (for example 2 double beds plus bunks) or an accessible twin+queen room. There is no room with one bed for a couple. A from CA$353.47, B from CA$1,370 or more.
- **Candeo Hotels Ueno-koen.** It is 1.3 km from Keisei Ueno (Negishi) and rated 7.8 on Expedia.
- **Daiwa Roynet Hotel Ueno / Richmond Hotel Ueno.** No Ueno property came up in the Expedia For TD search-box lookup, so they probably don't exist in Ueno under those names (not verified).
- **APA Hotel Keisei Ueno Ekimae.** It is right at Keisei Ueno (A CA$171), but it is rated 8.4 and APA rooms are very small.

## Tokyo accommodation tax (city tax, paid at the hotel)
**Current rule, which applies to this trip** because these stays are before 1 Apr 2027. It is charged per person per night on the room rate:
- Under ¥10,000: exempt
- ¥10,000 to ¥14,999: ¥100
- ¥15,000 or more: ¥200

**Change from 1 Apr 2027 (does not affect this trip):** 3% of the room rate, with an exemption under ¥13,000 per person per night. The new system applies to stays from that date ("令和9年4月1日の宿泊分から適用").

Source: Tokyo Metropolitan Government press release, 30 Jun 2026: https://www.metro.tokyo.lg.jp/information/press/2026/06/2026063004 (checked 2026-12-23 about 04:15 UTC).

Estimated city tax for 2 people, worked out in code:
- Mitsui: ¥200 (Stay A) + ¥400 × 3 nights (Stay B) = **¥1,400 (about CA$12.40)**
- Dormy: ¥800 to ¥1,400 (Stay B sits near the ¥15,000-per-person line)
- Nohga: ¥1,600
- Cocone, Fresa: ¥0 to ¥600

## Luggage between the two stays (main open issue)
None of the hotels confirms in writing that it will hold a suitcase from 23 to 26 Feb.
- **Said no:** Sotetsu Fresa (official FAQ) and Nohga (official FAQ, from a search snippet).
- **Same day only:** Mitsui, according to a third-party listing.
- **Holds bags before check-in and after check-out, number of days not stated:** Resol (official FAQ) and Dormy (third-party).

**Action:** email the chosen hotel before relying on this, giving both confirmation numbers and asking them to hold one suitcase from 23 Feb morning until check-in on 26 Feb.

**Fallback (not verified):** at check-out on 23 Feb, send the suitcase with Yamato TA-Q-BIN from the hotel desk to the same hotel, addressed to yourselves with the 26 Feb check-in date. Resol's FAQ says it accepts parcels sent ahead marked with the guest's name, phone number and check-in date. Ask Mitsui or Dormy whether they do the same.

Sources:
- Resol FAQ: https://en.www.resol-hotel.jp/ueno/faq
- Fresa FAQ: https://sotetsu-hotels.com/en/fresa-inn/okachimachi/faq/
- Mitsui access: https://www.gardenhotels.co.jp/ueno/eng/access/
- Fresa access: https://sotetsu-hotels.com/en/fresa-inn/okachimachi/access/

All checked 2026-12-23 about 04:15 to 04:25 UTC.

## Recommendation
**Pick: Mitsui Garden Hotel Ueno, Standard 1-bed Double (18 m²), fully refundable. A CA$223.65 + B CA$991.80 = CA$1,215.45 (about ¥136,900), plus about ¥1,400 city tax.**
- **Room:** 18 m² is the most space among the well-rated one-bed rooms near Keisei Ueno, which matters with a big suitcase. It has a real double bed (Booking.com lists a bath in the room).
- **Subway:** 1 minute from Tokyo Metro Ueno Exit 1 (Ginza and Hibiya lines) and 6 minutes from Keisei Ueno (official).
- **Rating and flexibility:** rated 8.8 from 1,001 reviews. Free cancellation until 18 Feb (A) and 22 Feb (B).
- **Price:** Expedia For TD is CA$16 to CA$80 cheaper than Booking.com.
- **TD credit:** Stay B is at least CA$500, so it can carry the TD credit (only if the charge actually posts: pay-now has not been confirmed).
- **Weak points:** the bed is a double (width not published; a queen is +CA$181 for 4 nights), and multi-day luggage storage has not been confirmed.

**Alternative: Dormy Inn Ueno Okachimachi Hot Spring, Double Room (14 m²), fully refundable. A CA$209.66 + B CA$830.00 = CA$1,039.66 (about ¥117,100). It saves CA$176 against the pick.**
- **Extras:** hot-spring public baths, which are good in February.
- **Location:** 5 to 6 minutes from Keisei Ueno and about 3 minutes from the Ueno subway (third-party sources).
- **Rating and flexibility:** rated 8.8 from 1,000 reviews. Free cancellation until 20 Feb (A) and 24 Feb (B).
- **Booking.com:** CA$154 more for Stay B than Expedia For TD.
- **Weak points:** a smaller room. The free late-night ramen probably has a pork or chicken broth, which is not verified, so skip it.

**If the budget needs cutting:** Tosei Hotel Cocone Ueno Okachimachi (9.0), Standard Double 12 m², CA$686.16 for the 4 nights. It saves CA$529 against the pick but is a cramped room for 3 nights. Hotel Resol Ueno (9.2, 15 m², CA$1,185.90) is the runner-up to the pick and has the clearest official FAQ on holding bags before check-in.

## Not verified
- Pay now or pay later, and whether the TD credit posts: the payment choice appears only after TD online-banking sign-in. Whether a pay-later booking qualifies for the credit has not been checked.
- Whether signed-in prices differ: not checked.
- Multi-day luggage storage at every hotel: ask by email.
- Bed widths (Mitsui double, Dormy double): not published in the sources found.
- Keisei Ueno walk times for Dormy (third-party), Nohga, and both Cocone hotels.
- TD points earn rate on the First Class card: shown as displayed only.
- Booking.com room-type names may not match Expedia exactly. Its "Shared bathroom" tag for Dormy conflicts with its own Q&A answer that rooms have private bathrooms.
- Prices are live sale rates and may change.

Scripts and raw data: /tmp/claude-0/s/542988743090/scratchpad/agent-hotels-tokyo/ (rooms.json, pricedetails.json, table.js, totals.js, cards-A-keisei-dist.json).
