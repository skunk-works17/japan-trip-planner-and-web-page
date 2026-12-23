# Flights research: YVR ⇄ Tokyo, Sun 21 Feb – Mon 1 Mar 2027, 2 adults

All checks done on 2026-12-23 (UTC). Nothing was booked or paid for, and no personal data was entered anywhere.
Exchange rates used for conversions are the Bank of Canada daily averages for 2026-12-22: USD/CAD 1.4347, JPY/CAD 0.008880 (so CAD 1 = about ¥112.6), EUR/CAD 1.5354. Source: https://www.bankofcanada.ca/valet/observations/FXUSDCAD,FXJPYCAD,FXEURCAD/json?recent=3 (checked 2026-12-23).

---

## 0. What could not be opened (read this first)

- **zipair.net is blocked to automation.** The booking engine and every www.zipair.net page (baggage, seats, fares, Canadian tariff) return a **Cloudflare "Sorry, you have been blocked" page / HTTP 403**, both in Playwright and with plain fetch. I did not try to get around the block. Result: **I could not step through the ZIPAIR booking flow, and I could not read the fare-type or fee pages directly.**
  - ZIPAIR facts below therefore come from (a) ZIPAIR's own fare-finder subdomain flights.zipair.net, which did load; (b) search-engine extracts of zipair.net pages, labelled **"[zipair.net via search index]"** because I could not open the page myself; (c) Google Flights, Expedia and eDreams results; (d) Narita Airport's live departures page.
- **Google Flights** worked once (1-adult search, CAD). Every later attempt hit Google's "unusual traffic" CAPTCHA, so I stopped. A 2-adult Google Flights read was **not** possible.
- **Kayak (ca.kayak.com)** showed a "verify you are a real user" CAPTCHA, so I stopped there too.
- **Expedia** (via its connector) returned live 2-adult prices, but in **USD** (the expedia.com point of sale). **eDreams** returned **EUR**.

To confirm the ZIPAIR fare and fees, open https://www.zipair.net/en in a normal browser, search YVR→NRT 21 Feb / NRT→YVR 1 Mar for 2 adults, and stop at passenger details. Compare what you see with the numbers below.

---

## 1. ZIPAIR (ZG): the pick

### 1a. Schedule (CONFIRMED by 3 independent live sources)
| Leg | Flight | Departs | Arrives | Block time |
|---|---|---|---|---|
| Out | **ZG21** (ZG021), Boeing 787-8 | YVR **Sun 21 Feb 2027 10:40** (Vancouver PCT, UTC−7) | NRT **Mon 22 Feb 12:45** JST | **10 h 05 min** |
| Back | **ZG22** (ZG022), Boeing 787-8 | NRT **Mon 1 Mar 2027 16:00** JST | YVR **Mon 1 Mar 08:40** (Vancouver PCT) | **8 h 40 min** |

Sources:
- Google Flights, 1 adult, nonstop, CAD: ZIPAIR 10:40 AM – 12:45 PM+1, 10 hr 5 min, YVR–NRT (checked 2026-12-23). https://www.google.com/travel/flights?hl=en&curr=CAD&q=Flights%20to%20NRT%20from%20YVR%20on%202027-02-21%20through%202027-03-01%20nonstop
- Expedia connector, 2 adults (checked 2026-12-23): ZG 21 YVR 10:40 → NRT 12:45 (+1), 10h 5m; ZG 22 NRT 4:00 PM → YVR 8:40 AM same day, 8h 40m.
- eDreams connector, 2 adults (checked 2026-12-23): ZG021 2027-02-21T10:40 → 2027-02-22T12:45 (605 min); ZG022 2027-03-01T16:00 → 2027-03-01T08:40 (520 min).
- Schedule-filing background: AeroRoutes, 29 Jul 2026: from 05JAN27 to 27MAR27 ZIPAIR flies YVR daily (7 a week). Timings "ZG022 NRT1600 – 0840YVR 788 x2" and "ZG021 YVR1040 – 1245+1NRT 788 x2", where x2 means every day except Tuesday. Tuesdays run 15 minutes later. https://www.aeroroutes.com/eng/260729-zg1q27yvr (checked 2026-12-23). Both our dates are on non-Tuesdays (21 Feb is a Sunday, 1 Mar is a Monday), so the 10:40 and 16:00 times apply.

### 1b. Fare for 2 adults (cheapest Standard seat fare)
| Source | What it shows | Total for 2, round trip | Status |
|---|---|---|---|
| **Google Flights** (1-adult search, CAD; Google location setting was "United States") | ZIPAIR **CA$1,007 round trip per adult** | **CAD 2,014** (1,007 × 2) | CONFIRMED for 1 adult. The ×2 assumes both seats sell at the same fare, which the Expedia 2-adult search supports. **Unchanged from the CAD 2,014 reference of 22 Dec 2026.** |
| Expedia (2 adults, USD) | "STANDARD" fare, USD 730.05 per traveller | **USD 1,460.10** (base 1,292.82 + taxes 167.28) ≈ **CAD 2,094.81** | CONFIRMED in USD. The CAD figure is my conversion at the BoC rate. |
| Expedia one-way, 2 adults | Out ZG21: **USD 789.62**; back ZG22: **USD 670.48** | ≈ CAD 1,132.87 + CAD 961.94 | CONFIRMED in USD. The two legs add up exactly to the round-trip price. |
| eDreams (2 adults, EUR) | ZG021/ZG022 | EUR 1,354 (EUR 1,230 with Prime) ≈ CAD 2,078.93 | CONFIRMED in EUR |
| flights.zipair.net (ZIPAIR's own fare finder; fares "collected within the last 48hrs") | YVR–NRT 2027/02/21 – 2027/02/28 "From CAD 1,031" round trip, Standard. February 2027 "from CAD 856" (8–23 Feb) | n/a (our exact dates are not listed) | CONFIRMED as a cached fare. https://flights.zipair.net/en-ca/flights-from-vancouver-to-tokyo (checked 2026-12-23) |

- **Each way for 2 (ESTIMATE):** Google's CAD 2,014 split in Expedia's leg ratio gives about **CAD 1,089 out and CAD 925 back**. Converting Expedia's USD legs directly gives about CAD 1,133 out and CAD 962 back.
- **Currency charged (UNVERIFIED):** A booking on ZIPAIR's Canada site is expected to be charged in **CAD**, but I could not reach the payment page to confirm. Expedia.com charges in USD. A Canadian card would add an FX fee unless the card has none.
- **Fare type names:** ZIPAIR sells by seat type: **Standard** (economy) and **ZIP Full-Flat** (lie-flat), plus U6 Standard for children aged 6 and under. Price depends on how many seats are forecast to be left. The fare rules table calls the cheapest ones "Standard Value" / "ZIP Full-Flat Value": no changes, non-refundable. ZIPAIR's fare page also says a booking can be cancelled for a full refund within 24 hours. **[zipair.net via search index]** https://www.zipair.net/en/ticket/fare, https://www.zipair.net/en/farerules, https://www.zipair.net/en/ticket/cancel (checked 2026-12-23). Expedia labels the fare "STANDARD" and gives changes and refunds as "UNKNOWN".
- **What the base fare includes:** **7 kg of carry-on only.** Meals, checked bags and advance seat selection all cost extra. Without paying, seats are assigned at check-in. **[zipair.net via search index]** https://www.zipair.net/en/ticket/fare. This matches Expedia's "Seat choice at check-in" and "1st checked bag for a fee".
- **Current ZIPAIR sale:** I found **none for December 2026**. The newest Vancouver promotion I found was a one-way sale from CAD 361, booked 30 Sep – 5 Oct 2026 for travel 1 Oct 2026 – 28 Feb 2027, and it has ended. https://slickdeals.net/f/20078634-zipair-standard-one-way-sale-to-tokyo-japan-from-lax-sfo-iah-hnl-travel-thru-february-2027-book-until-sold-out (checked 2026-12-23). ZIPAIR's sale pages for "christmas-sale2026" and "winter-sale2026" on lp.zipair.net return 404. UNVERIFIED whether a sale will run later.

### 1c. Add-on fees (from ZIPAIR's own pages, which I could only read through the search index)
**Checked bag (per piece, per direction, max 30 kg, sum of sides ≤ 203 cm)**
- **Vancouver → Narita: CAD 114** for flights on or after 25 Oct 2026 (it was CAD 83 before). **Narita → Vancouver: ¥11,000** (it was ¥8,000), about CAD 97.68. **[zipair.net via search index]** https://www.zipair.net/en/service/baggage (checked 2026-12-23).
- ZIPAIR's Canadian tariff gives **CAD 114 / ¥11,000 per piece for bags 1 to 5** on Canada–Japan flights. **[zipair.net via search index]** https://www.zipair.net/en/carriage/canada (checked 2026-12-23).
- **Corroborated by Expedia (CONFIRMED in USD):** first bag outbound **USD 79.46–86.43** (= CAD 114–124) and return **USD 68.06–74.24** (= CAD 97.65–106.51, i.e. ¥11,000–12,000). Round trip per person **USD 158.92–172.86** (= CAD 228–248).
- **At booking vs. later online vs. at the airport:**
  - Buying at booking and buying later on the website cost the **same** fee. You can buy online any time before travel.
  - Buying at the **airport counter or by phone** adds a **¥1,000 handling fee** per transaction (about CAD 8.88). **[zipair.net via search index]** https://www.zipair.net/en/service/baggage
  - UNVERIFIED whether the website fee steps up close to departure. No source said it does.
  - A 23 kg bag costs the same as a 30 kg bag (the fee is per piece).
- **For 2 people, 1 bag each, both directions:** **CAD 456** if every leg is billed at CAD 114 (the planning number). About CAD 423 if the return is billed at ¥11,000. Up to **CAD 496** at Expedia's upper range.

**Value package (ESTIMATE / conflicting)**
- Includes advance seat selection, a standard meal and one 30 kg checked bag. **CAD 155 / ¥15,000 per person per flight** on Vancouver–Japan through 27 Mar 2027. The same page also shows **CAD 161 / ¥15,500**. **[zipair.net via search index]** https://www.zipair.net/en/carriage/canada, https://www.zipair.net/en/service/package
- For 2 people both ways that is **CAD 620–644**, about CAD 164–188 more than bags alone, and it adds seats and meals. Packages must be bought at least 48 h before departure.
- The **Premium package** adds 8 kg of carry-on (15 kg total) and the amenity set. I found no current CAD price for it.

**Seat selection (Standard seat, Vancouver → Narita, CAD; flights on or after 25 Oct 2026)**
- ZIPAIR has 5 Standard seat categories. **[zipair.net via search index]** https://www.zipair.net/en/service/seat (the extracted table was jumbled, so the category labels are UNVERIFIED):
  - lowest tier **CAD 10** (was 7)
  - rear aisle/window **CAD 31** (was 28)
  - front aisle/window **CAD 42** (was 36)
  - front row / emergency exit **CAD 83**
  - ZIP Full-Flat seat assignment **CAD 42**
- **Range: CAD 10–83 per seat per flight.** The return leg is priced in JPY; I found no exact ¥ table.
- Changing a seat later means paying the fee again. Seat selection closes 24 h before departure.
- Planning number for 2 people sitting together, front aisle/window, both ways: about **CAD 168** (4 × 42). This is an ESTIMATE, and it is **already included if you buy the Value package**.

**Meals:** **CAD 15–32 / ¥1,500–3,000 per meal** **[zipair.net via search index, Canadian tariff]**. Meals are pre-ordered, and some items can be bought on board. ZIPAIR offers no religious or special meal codes (none found), so for **no beef / no pork** choose a chicken, fish or vegetarian item and read each item's description. UNVERIFIED which menu items are free of pork or beef stock on the YVR route. https://www.zipair.net/en/service/meal

**Blanket / amenity set:** No free blanket is mentioned anywhere. The **Amenity Set costs ¥4,000** (about CAD 35.52) and includes a blanket, earplugs, eye mask, neck pillow and slippers. It must be bought at least 48 h before departure from outside Japan and 24 h before from Japan. **[zipair.net via search index]** https://www.zipair.net/en/service/amenity. A late-February cabin can feel cool, so bring a warm layer or buy the set.

**Carry-on:** **2 pieces with a combined 7 kg limit.** Piece 1 up to 55 × 40 × 25 cm; piece 2 up to 35 × 45 × 25 cm. ZIPAIR says nothing about a separate free "personal item"; assume a handbag or laptop bag counts toward the 2 pieces and the 7 kg. Extra carry-on weight (up to 15 kg total) can be bought up to 24 h before departure, **not** at the airport. **[zipair.net via search index]** https://www.zipair.net/en/service/baggage, https://www.zipair.net/en/faq/baggage/rule1, https://www.zipair.net/en/carriage/canada

### 1d. Airports and check-in
- **Narita: Terminal 1, North Wing, check-in island "C".** CONFIRMED today on Narita's live departures board: ZG0022 to VANCOUVER, 16:00, Terminal T1-North, Check-in C, Gate 22 (for the 23 Dec 2026 flight). https://www.narita-airport.jp/en/flight/dep-search/?keywordAirlineCodeL=ZIPAIR+Tokyo&keywordAirlineCodeV=ZG (checked 2026-12-23). Narita says counters can change day to day, so recheck on the day. On arrival (22 Feb) you land at T1. The Skyliner station is "Narita Airport Terminal 1" in the basement. That station detail is general knowledge, not checked today.
- **YVR: International Terminal** (ZIPAIR's route-launch notice). **[zipair.net via search index]** https://www.zipair.net/en/notification/208. I found no ZIPAIR counter number on yvr.ca. Use YVR's "Departing Flights" page on the day: https://www.yvr.ca/en/passengers/flights/check-in
- **Counter check-in:** opens **3 h** before departure and **closes 1 h** before. Bags must be dropped **at least 1 h before**. **[zipair.net via search index]** https://www.zipair.net/en/boarding/checkin, https://www.zipair.net/en/faq/checkIn/departureTerminalTime
- **Online / mobile check-in:** **available on Vancouver flights in both directions**, opening 24 h before departure. ZIPAIR's own pages differ on the cutoff; 90 min before departure is the best-supported figure. **[zipair.net via search index]** https://www.zipair.net/en/boarding/checkin, https://www.zipair.net/en/notification/199. Even after mobile check-in you still need the counter for checked bags and for document checks. Bring your passports with Japan visas, and the **PR cards for the return to Canada**.

### 1e. Side note (outside flights, for the transport agent)
Narita Airport posted a notice on **2026-12-23**: "Due to a derailment accident on the Keisei Oshiage Line, train services are experiencing delays across all Keisei lines." https://www.narita-airport.jp/en/news/access-accident/. This is a current incident and probably irrelevant by 22 Feb. Separately, a search snippet says Keisei published a notice on 12 Nov 2026 about a **"Temporary Suspension of Skyliner Ticketless Services"** after unauthorized access to its seat-reservation system (UNVERIFIED; snippet only). Recheck Skyliner online ticket sales before relying on them.

---

## 2. Alternatives with no US connections (nonstop only, economy, 2 adults)

| Airline / flights | Times | Google Flights (1 adult, CAD) ×2 | Expedia (2 adults, USD → CAD) | Bags included | Notes |
|---|---|---|---|---|---|
| **JAL JL17 / JL18** YVR–NRT | Out 13:55 → 16:00+1 (10h05). Back NRT 19:05 → YVR 11:45 (8h40) | CA$1,548 → **CAD 3,096** | USD 2,147 → **CAD 3,080** ("Economy Special Saver") | **2 × 23 kg** (Expedia), carry-on 10 kg | Non-refundable, no changes (Expedia). Meals included. **Hindu non-vegetarian meal (HNML): no beef, no pork, contains chicken/lamb/fish.** Order ≥25 h before departure online. https://www.jal.co.jp/jp/en/inter/service/meal/special/menu/religious/ , https://faq-jp.jal.co.jp/en/s/article/jdsp000000R0000000003382int |
| **Air Canada AC3 / AC4** YVR–NRT | Out 14:30 → 16:40+1 (10h10). Back NRT 18:15 → YVR 11:00 (8h45) | CA$1,629 → CAD 3,258 | USD 2,245 → CAD 3,221 ("Standard") | Standard: 1st bag free. **Basic: no free bag** (1st bag CA$90 to Asia) | Change fee CAD 100 (Expedia). Google's CA$1,629 may be a Basic fare (UNVERIFIED). https://www.aircanada.com/us/en/aco/home/book/travel-news-and-updates/baggage-fee-changes.html |
| **ANA NH115 / NH116** YVR–**HND** | Out 16:20 → 18:55+1 (10h35). Back HND 21:50 → YVR 14:40 (8h50) | not read (Google blocked) | USD 2,094.40 → **CAD 3,005** ("ECO I BASIC 1N") | 1 × 23 kg (Expedia) | No changes, non-refundable (Expedia). Lands at Haneda at night, so no Skyliner/Ueno plan. Late return gives almost a full last day. |
| JAL / AA codeshares | same JAL metal | — | USD 2,327 and up | — | Ignore. These are American Airlines and WestJet flight numbers on the same JAL plane, and they cost more. |

±1 day (Expedia, 2 adults, USD; checked 2026-12-23):
- 20 Feb – 28 Feb: ZIPAIR USD 1,600.26 (≈ CAD 2,296); JAL USD 2,811. **More expensive.**
- 22 Feb – 2 Mar: ZIPAIR USD 1,387.06 (≈ CAD 1,990, return 16:15 on a Tuesday); JAL USD 1,993 (≈ CAD 2,859); ANA USD 1,990.40. About USD 73 (ZIPAIR) to USD 154 (JAL) less. **Not much cheaper**, and moving the dates shifts the whole plan, so **keep 21 Feb – 1 Mar**.

**Alternative pick: JAL JL17/JL18 (~CAD 3,080–3,096 for 2, bags and meals included).**
Why JAL:
- Same Narita arrival, so the Skyliner → Ueno plan still works (lands 16:00 instead of 12:45).
- 2 checked bags each and meals are included.
- A guaranteed **Hindu meal (no beef/pork)** can be pre-ordered.
- The later return (19:05) gives a few more hours on the last day.

The cost: about **CAD 450–630 more** than ZIPAIR with bags or the Value package. ANA to Haneda is about CAD 75 cheaper than JAL on Expedia, but it lands at 18:55 at Haneda, so it breaks the Ueno/Skyliner arrival plan.

**ZIPAIR all-in planning numbers for 2 (round trip):**
- Fare only: **CAD 2,014** (confirmed for 1 adult on Google Flights, ×2).
- **+ 1 checked bag each, both ways: CAD 2,470** (planning total). Upper case CAD ~2,591 if charged at the Expedia-converted fare plus the top of the bag range.
- + Value package instead of bags (bag + seat + meal): **CAD 2,634–2,658**.
- + amenity set ×2 one way: about CAD 71 more.

---

## 3. Time zone: Vancouver in Feb–Mar 2027

- **CONFIRMED: Vancouver is on permanent UTC−7 ("Pacific Time", PCT) throughout 2027.**
  - BC government: "Pacific time (PCT) is the name of the time zone associated with B.C.'s year-round single time standard"; it "operates at seven hours behind co-ordinated universal time (UTC-7)". The last clock change was **8 March 2026** ("the final time change in British Columbia"). **No change on 1 Nov 2026.** The change was brought into force by regulation on 8 Mar 2026 under the 2019 Interpretation Amendment Act. Page dated 30 Oct 2026. https://www2.gov.bc.ca/gov/content/governments/celebrating-british-columbia/daylight-saving-time (checked 2026-12-23)
  - timeanddate.com: Vancouver is "PCT — Pacific Time", "UTC/GMT -7 hours". On 1 Nov 2026 there was "No offset (DST end, TZ change)". For 2027: "No known changes, UTC -7 hours all of the period". https://www.timeanddate.com/time/zone/canada/vancouver and https://www.timeanddate.com/time/change/canada/vancouver?year=2027 ("No further time changes in 2027 in Vancouver") (checked 2026-12-23)
- **Japan (JST, UTC+9) is 16 hours ahead of Vancouver on every trip date** (21 Feb – 1 Mar 2027). It is not 17: 17 would only apply under the old PST (UTC−8), which BC no longer uses.
- In Vancouver time:
  - **Outbound ZG21:** leaves YVR Sun 21 Feb 10:40 PCT and lands Mon 22 Feb 12:45 JST, which is **Sun 21 Feb 20:45 in Vancouver**. Duration **10 h 05 min**.
  - **Return ZG22:** leaves NRT Mon 1 Mar 16:00 JST (= Mon 1 Mar 00:00 Vancouver time) and **lands YVR Mon 1 Mar 08:40 PCT**. Duration **8 h 40 min**. You land about 7 h 20 min "before" you took off by the clock.
  - Arithmetic check: 10:40 PCT = 17:40 UTC; 12:45 JST = 03:45 UTC next day → 10h05. 16:00 JST = 07:00 UTC; 08:40 PCT = 15:40 UTC → 8h40. Both match the 605 and 520 minutes that Google, Expedia and eDreams list.
- Caution for the calendar export: some phones and calendar apps with an outdated time-zone database may still treat Vancouver as PST (UTC−8) in winter. Store events with explicit Asia/Tokyo times, or as UTC.

---

## 4. Still unverified

1. **The ZIPAIR fare for 2 on zipair.net itself.** The site blocked automation. CAD 2,014 comes from Google Flights for 1 adult ×2 and is consistent with Expedia's USD 1,460.10 for 2. The charge currency on ZIPAIR's site is expected to be CAD but was not seen.
2. **Every ZIPAIR fee figure** (bag CAD 114 / ¥11,000, Value package CAD 155 vs 161, seats CAD 10–83, meals CAD 15–32, amenity set ¥4,000, ¥1,000 counter fee, 7 kg carry-on, check-in times) was read through search-engine extracts of zipair.net, not the live page. The CAD 114 / ¥11,000 bag fee is independently backed by Expedia's USD bag ranges.
3. ZIPAIR's mobile check-in cutoff (90 min vs. not stated) and the ZIPAIR counter location at YVR.
4. Which ZIPAIR meals are free of beef and pork, including stock.
5. The Air Canada fare type behind Google's CA$1,629, and whether it includes a bag. The ANA Haneda price in CAD (only USD was seen).
6. Google Flights prices were read with Google's location set to "United States" (prices shown in CAD). A Canadian point of sale could differ slightly.
7. The Keisei Skyliner online-ticket suspension (snippet only).
