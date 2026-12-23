# Cash, phone data, Suica and cards: Japan trip 22 Feb to 1 Mar 2027

Everything was checked on **2026-12-23** unless a line says otherwise. Labels:
- **CONFIRMED**: I read the official page myself today (via Playwright, curl or the bank's own API).
- **ESTIMATE**: my own maths or assumption.
- **UNVERIFIED**: comes from a third party or a search snippet, or the official page blocked my fetch.

---

## 1. Today's CAD to JPY rate

| Source | Value | Date | Status |
|---|---|---|---|
| Bank of Canada daily average, series FXJPYCAD | **0.008880 CAD per JPY = 112.61 JPY per CAD** | 2026-12-22 (latest published; earlier days: 0.008900 on 12-21, 0.008920 on 12-18, 0.008950 on 12-17) | CONFIRMED. https://www.bankofcanada.ca/valet/observations/FXJPYCAD/json?recent=5 |
| Wise mid-market | **C$1 = 112.6 JPY** | 2026-12-23 | CONFIRMED. https://wise.com/ca/currency-converter/cad-to-jpy-rate?amount=450 |
| Bank of Canada USD/CAD (used to convert USD-priced eSIMs) | 1.4347 | 2026-12-22 | CONFIRMED. https://www.bankofcanada.ca/valet/observations/FXUSDCAD/json?recent=2 |

At mid-market, **¥50,000 = CAD 444.00** (Bank of Canada) or CAD 444.05 (Wise).

Unrelated check that matters for the plan: B.C. moved to permanent UTC-7 ("PCT") on 8 Mar 2026 and will not fall back. Japan (UTC+9) is therefore **16 hours ahead of Vancouver** in February 2027, which matches the brief. Source: https://www2.gov.bc.ca/gov/content/governments/celebrating-british-columbia/daylight-saving-time (seen in a search snippet, UNVERIFIED by direct read).

---

## 2. Ways to get ¥50,000 in cash: cost in CAD

Formula: ¥50,000 × the provider's rate, plus published fees. The baseline is Bank of Canada 0.008880, so mid-market cost is CAD 444.00. For card networks (Visa and Amex) I used the Bank of Canada rate as a stand-in for the network rate. That is an **ESTIMATE**; network rates usually sit within about 0.5% of mid.

| # | Method | Rate and fees used (source, checked 2026-12-23) | CAD for ¥50,000 | Over mid | Status |
|---|---|---|---|---|---|
| b | **VBCE (Vancouver Bullion & Currency Exchange) cash, bought in Vancouver** | Sells JPY at **0.009128** CAD/JPY. No separate fee is listed (the margin is in the spread). https://www.vbce.ca/travel-rates | **456.40** | +2.8% | Rate CONFIRMED (the page shows no timestamp). "No fee" is UNVERIFIED (reviews only, e.g. https://www.finder.com/ca/vancouver-bullion-currency-exchange) |
| e2 | Scotiabank Gold Amex cash advance at a 7-Eleven ATM, card paid off within about 5 days | No FX fee ("We will not charge you Foreign Transaction Fees on foreign currency transactions, including purchases"). Cash-advance ATM fee outside Canada **$7.50**. Cash-advance rate **22.99%**. Sources: https://www.scotiabank.com/ca/en/personal/credit-cards/american-express/gold-card.html and https://www.scotiabank.com/ca/en/personal/credit-cards/fees.html | about **452.90** (about 451.50 if the card is prepaid into credit first) | +2.0% | Fees CONFIRMED. The Amex network rate, interest starting on the day of the advance, and Seven Bank's fee for Amex are UNVERIFIED |
| e1 | TD First Class Travel Visa Infinite cash advance, card **prepaid into a credit balance** | 2.5% FX fee. The cash-advance fee is waived when the account is in credit. Outside Canada the fee is otherwise $5 (+$3 at a PLUS ATM). Cash-advance rate 22.99%. Source: https://www.td.com/content/dam/tdct/document/pdf/personal-banking/fct-roc-en.pdf | **455.10** (prepaid) / about 467 to 470 (normal: fees plus 25 days of interest) | +2.5% / +5.2% | Fees CONFIRMED. "No interest when in credit" is ESTIMATE |
| c | Wise account + Wise debit card at a Japanese ATM | CAD to JPY conversion **0.52%** (CAD 2.32 on CAD 450 balance-to-balance; Wise public price API https://wise.com/gateway/v1/price?sourceAmount=450&sourceCurrency=CAD&targetCurrency=JPY). ATM: **free up to CAD 100 per calendar month**, then **CAD 2.69 + 2.69%** per withdrawal (https://wise.com/ca/pricing/card-fees). The page says "% of withdrawn amount" in the text but "% of amount over 100 CAD" in its table, so I show both. Card: **free**, standard delivery **up to 14 working days**, express **from CAD 15.41** (same page). Fees count per account, so each spouse gets their own CAD 100. | **458.26 to 460.95** (+ Japanese ATM fee) | +3.2 to 3.8% | CONFIRMED (the ATM fee wording is ambiguous on Wise's own page) |
| d2 | Scotiabank debit card at a 7-Eleven (Seven Bank) ATM | **$5.00** per international withdrawal outside the U.S. Conversion fee **2.5%** built into the Visa rate. Non-Scotiabank ATMs may add their own fee. https://www.scotiabank.com/ca/en/personal/ways-to-bank/manage-accounts/everyday-abm-transactions.html | **460.10** (+ any Seven Bank fee) | +3.6% | CONFIRMED |
| a2 | Scotiabank, buy yen in branch | JPY non-cash rate 0.009204, effective 22 Dec 2026 (the cash rate is higher still). Yen is **not** on Scotiabank's foreign-cash list (only USD, EUR, AUD). Limit CAD 2,000 per customer per week. Fees are "face value + FX + commissions + delivery fees" with no amounts given. https://www.scotiabank.com/ca/en/personal/rates-prices/foreign-exchange-rates.html and https://www.scotiabank.com/ca/en/personal/bank-accounts/currency-services/available-currencies-denominations.html | ≥ 460.20 | ≥ +3.6% | CONFIRMED that yen is not listed. Not recommended |
| a1 | TD, order yen through EasyWeb or 1-866-222-3456 | Cash sell rate **0.009226**, "as of Tue Dec 22 2026 11:00 PM EST" (https://ix0.apps.td.com/en/fxcal, Cash tab). Pickup at your chosen TD branch in **3 to 7 business days** (https://www.td.com/ca/en/personal-banking/solutions/currency-exchange-services/). | **461.30** (+ order fee, if any) | +3.9% | Rate and timing CONFIRMED. Order fee UNVERIFIED (not stated; check the EasyWeb screen) |
| d1 | TD Visa Debit (Access Card) at a Seven Bank ATM | **$5** per withdrawal outside Canada, the U.S. or Mexico (waived on the All-Inclusive plan) + **3.5%** FX fee on the Visa-converted amount, ATM fee included. https://www.td.com/ca/en/personal-banking/ways-to-bank/ways-to-pay/visa-debit-card | **464.54** (459.54 on All-Inclusive) | +4.6% | CONFIRMED |
| f | Change CAD cash at Narita airport (GPA counters, 8 shops) | GPA buys CAD at **104.11 JPY per CAD**, timestamp 2026.12.23 11:04 JST. https://www.gpa-net.co.jp/ja/passenger-service/rate/ | **480.26** | +8.2% | CONFIRMED. Worst option |

### Japanese ATM operator fees for overseas cards (on top of the above)
- **Seven Bank (7-Eleven)**: the official page says only "Fees for cards issued overseas vary by the card brand." Accepts Visa and Mastercard 24 h; Amex 00:05 to 23:50; JCB, Discover and UnionPay 00:10 to 23:50; Diners 00:05 to 23:55. Limit **¥100,000 per withdrawal** (¥30,000 for magnetic-stripe cards). https://www.sevenbank.co.jp/intlcard/card2.html and https://www.sevenbank.co.jp/intlcard/service2.html: CONFIRMED. The actual fee amount is UNVERIFIED; third parties report ¥0 to ¥220. The screen shows the fee before you confirm.
- **Seven Bank DCC (dynamic currency conversion)**: on Visa and Mastercard the ATM asks which currency to bill in. **Pick "Japanese yen"**, not CAD. Source: https://www.sevenbank.co.jp/intlcard/service2.html. CONFIRMED.
- **Japan Post Bank**: Visa, PLUS, Mastercard, Maestro, Cirrus, JCB, UnionPay and Discover (**no Amex**). "An ATM usage fee (¥220 tax included per use) may apply." Single withdrawal limit **¥50,000**. Post-office ATMs run Mon to Sat 7:00 to 23:00 and Sun/holidays 7:00 to 21:00. https://www.jp-bank.japanpost.jp/en/ias/en_ias_index.html: CONFIRMED.
- **AEON Bank**: ¥880 per overseas Visa or Mastercard withdrawal, according to a search snippet of https://www.aeonbank.co.jp/atm/card/securities_credit/oversea/fee. Direct fetch was blocked (403), so UNVERIFIED. Avoid.

### Recommendation
- **Pick: buy about ¥50,000 from VBCE in Vancouver before flying.** It costs about **CAD 456** at today's rate (0.009128), roughly CAD 12 over mid-market, with no ATM hunting on arrival day. Branches: 120-800 W Pender St (Mon to Fri 9:00 to 17:00), 2447 Granville St (also Sat 10:00 to 16:00), Richmond (6061 No. 3 Rd), Burnaby (Metrotown), Surrey (Guildford). Call 604-685-1008 to confirm yen stock. Locations: https://www.vbce.ca/locations (CONFIRMED). Go before about 12 Feb 2027 to allow for stock.
- **Alternative (top-ups in Japan): Scotiabank debit card at a 7-Eleven ATM.** About CAD 460 per ¥50,000 (2.5% + $5). Withdraw larger amounts less often because the $5 is per withdrawal. Always choose **yen** on the DCC screen.
- Cheapest on paper, but with more steps: Scotiabank Gold Amex cash advance (0% FX, $7.50 fee, 22.99% interest from day one, about CAD 452.90 if repaid within a few days). Or TD First Class cash advance with the card prepaid into credit (about CAD 455.10). Needs a credit-card PIN and same-week repayment. Interest treatment is UNVERIFIED, so do not rely on it.
- Avoid: exchanging at Narita (+8%), TD Visa Debit (3.5%), credit-card cash advances that are not repaid at once, and AEON ATMs.
- Wise is only worth it for **card spending** (0.52% conversion, about CAD 446 per ¥50,000 spent). It is not worth it for ATM cash, and the card can take up to 14 working days to arrive. Not needed, since the Scotiabank Gold Amex already has no FX fee.

---

## 3. Phone data

### Rogers (CONFIRMED, https://www.rogers.com/mobility/roaming/asia/japan, checked 2026-12-23; prices in CAD before tax)
- **Roam Like Home "International - Daily": $18.00 per day.**
- **Asia Travel Pass** (covers Japan): 3 days $30, **7 days $55**, **14 days $70**, 30 days $90.
- International Travel Pass: 3 days $45, 7 days $75, 14 days $100, 30 days $120.
- Passes have no separate data bucket; they use the data in your Rogers plan. A pass "will activate automatically at 12 a.m. ET on your chosen start date." Satellite-to-mobile roaming is now included in Japan.
- Day counting (ESTIMATE): you land 22 Feb 12:45 JST, which is 21 Feb 22:45 ET, and depart 1 Mar 16:00 JST, which is 1 Mar 02:00 ET. That spans **9 Eastern-time calendar days**, so a 7-day pass leaves both edge days exposed to $18 daily charges. The 14-day pass ($70 per phone) covers everything.
- WiFi Calling while abroad: calls and texts to non-Canadian numbers incur roaming charges; incoming calls and calls back to Canada do not. https://www.rogers.com/mobility/roaming/billing. CONFIRMED.
- A cap of "max 20 charged days per billing cycle" was mentioned in a search snippet. UNVERIFIED and irrelevant for 9 days.

### Japan eSIMs (data only, no Japanese number; prices CONFIRMED on each seller's page, checked 2026-12-23)
| eSIM | Plan that fits about 9 days | Price per phone | Networks | Source |
|---|---|---|---|---|
| **Airalo** (Japan) | **10 GB / 15 days CA$21.50**; 20 GB / 15 days CA$31.50; unlimited 10 days CA$38.50 (USD: $15 / $22 / $27) | CA$21.50 | SoftBank + 2 others | https://www.airalo.com/japan-esim?currency=CAD |
| Ubigi | 10 GB / 30 days **US$16.50** (about CA$23.67). Promo code SNOWY gives 15% off one-off plans until about 4 Jan 2027. "Smartstart": the plan starts on arrival. | about CA$23.67 | KDDI, NTT Docomo, SoftBank | https://cellulardata.ubigi.com/rates-and-coverage/japan-data-plans/japan-10gb-30-days/ |
| Saily | 10 GB / 30 days CA$26.99; 20 GB / 30 days CA$36.99; unlimited 15 days CA$72.99. 180-day activation window. | CA$26.99 | n/a | https://saily.com/esim-japan/?currency=CAD |
| Holafly | Unlimited: 7 days US$27.50, **10 days US$36.50** (about CA$52.37) | about CA$52 | n/a | https://esim.holafly.com/esim-japan/ |
| IIJ "Japan Travel SIM" (IIJmio) | 3 to 55 GB / 30 days on NTT Docomo; unlimited 10/15/31 days. **Price set by the retailer** (bought in Japan at shops such as Lawson or BIC Camera). The 2024 launch list was ¥2,480 (3 GB) to ¥5,780 (55 GB) tax-free; a third party quotes 10 GB at ¥3,280. | about ¥3,280 (UNVERIFIED) | NTT Docomo | https://tr.iijmio.jp/select/, https://www.iij.ad.jp/en/news/pressrelease/2024/0117-2.html |
| Mobal | Monthly Japanese SIM with a voice number (¥4,950 starter); overkill for 9 days | n/a | n/a | https://www.mobal.com/japan-sim-card/ |

- Airalo activation rule: depending on the package, validity starts either when the eSIM connects in Japan or when it is installed. Check the package page. A 15-day package covers 22 Feb to 1 Mar either way if you install 1 to 2 days before flying.
- Whether Airalo adds sales tax at checkout for Canadian buyers: UNVERIFIED.

### iPhone requirements
- eSIM needs an **iPhone XS / XR or later**. https://support.apple.com/en-ca/118669 (CONFIRMED).
- To check the phone is unlocked: **Settings > General > About > Carrier Lock** must read **"No SIM restrictions"**. Only the carrier can unlock. https://support.apple.com/en-us/HT5014 (seen via search, UNVERIFIED by direct read).
- Rogers: "Devices sold after December 1, 2017 come unlocked… There is no charge to unlock your device and there is no wait period" (account in good standing). https://www.rogers.com/customer/support/article/unlock-your-phone: CONFIRMED.
- Caveat: in 2026 the CRTC allowed a conditional stay letting carriers sell devices **locked for up to 2 business days** (Notice 2026-210 and Decision 2026-306, 27 Nov 2026). This only matters if a phone is bought just before the trip. https://crtc.gc.ca/eng/archive/2026/2026-306.htm (direct fetch blocked, so UNVERIFIED).

### Pick
- **Pick: Airalo Japan 10 GB / 15 days, CA$21.50 per phone = CA$43 for two** (or 20 GB at CA$63 for two if you stream or video-call a lot).
  - Install over Wi-Fi a day or two before 21 Feb and label it "Japan".
  - In Settings > Cellular, set the Japan eSIM for Cellular Data, turn its Data Roaming ON, and leave the Rogers line's data roaming OFF.
  - Keep the Rogers line on for iMessage and Wi-Fi Calling.
  - Unverified: whether an incoming SMS on the Rogers line while Roam Like Home is enrolled triggers the $18 fee. The Rogers FAQ only says incoming texts are free when opted out. Use bank-app push approvals instead of SMS where possible.
- **Alternative: Rogers Asia Travel Pass 14 days, $70 per phone = $140 for two (about CA$156.80 with an estimated 12% GST+PST).** No setup, keeps your number, and uses your plan's data.
- For comparison: Roam Like Home daily for 9 days × 2 phones = $324 (about $363 with tax). Ubigi 10 GB × 2 is about CA$47; Saily 10 GB × 2 is CA$54; Holafly unlimited 10 days × 2 is about CA$105.

---

## 4. Suica on iPhone (Apple Wallet)

**CONFIRMED (Apple, https://support.apple.com/en-ca/HT207155, published 25 Mar 2026).** What you need:
- An Apple Account with two-factor authentication.
- An iPhone 8 or later on the latest iOS (Apple also lists iPhone 7 or later for Suica).
- An **eligible payment card in Wallet**.

Apple does not name card brands.

**Visa caveat (UNVERIFIED but consistent across sources).** Atadistance's guide, updated 2026-01-28, says: "Some payment card networks, especially VISA, block Suica recharge in Wallet app when the iPhone is located outside of Japan… 'Payment Not Completed' error." Foreign Mastercard and Amex are reported to work.
- https://atadistance.net/all-about-apple-pay-suica-recharge/
- https://atadistance.net/2025/03/10/troubleshooting-apple-pay-suica/

So: **fund Suica with the Scotiabank Gold Amex** (also no FX fee), and keep the TD Visa as a backup. If the Visa fails, retry after landing in Japan with Location Services on.

**Steps (each spouse on their own iPhone; one Suica per device):**
1. Update iOS. Make sure Face ID or a passcode is set and you are signed in to your Apple Account with 2FA.
2. Add the Scotiabank Gold Amex to Wallet if it is not already there.
3. Open Wallet, tap **+**, then **Transit Card**, then **Suica**, then **Add New Card** (Apple's wording; some iOS versions show "Continue").
4. Choose an amount (e.g. ¥5,000) and tap **Add**. Confirm with Face ID. **Express Mode turns on automatically** for the first transit card, so you can tap gates without unlocking the phone.
5. To top up later: Wallet > Suica > **Add Money** (Apple Pay). You can also top up with cash at a 7-Eleven till or ATM, or at station machines.
   - Atadistance (UNVERIFIED): Mobile Suica card recharge is down for maintenance about 2:00 to 4:00 JST.
6. **Limits:** the maximum stored balance is **¥20,000**. Per a search snippet of JR East's official page https://www.jreast.co.jp/multi/en/pass/suica.html: "maximum balance is 20,000 yen". The page itself blocked direct fetch (403), so treat this as near-confirmed.
7. Leftover balance can only be refunded to a Japanese bank account (¥220 fee, per atadistance). **Spend it down** on the last day at a konbini or at Narita.
8. Use it on JR, Tokyo Metro, Toei, Keisei local fares, buses, and in Kansai (Kyoto and Osaka buses and subways via ICOCA interoperability). It also works at konbini and vending machines. It does **not** replace Shinkansen tickets.

**Welcome Suica Mobile** (JR East app for visitors). Launched 6 Mar 2025 according to a JR East release reported by Business Wire (https://www.businesswire.com/news/home/20250310510899/en, fetch blocked, UNVERIFIED). Details from the App Store listing (CONFIRMED, https://apps.apple.com/ca/app/welcome-suica-mobile/id6738336566):
- Needs iOS 17.2 or later.
- Top-ups only through Apple Pay cards.
- No deposit or issuance fee.
- **No refunds; the balance expires 180 days after issue.**
- English support only.
- Rated 3.7 from 38 ratings; a user review says foreign cards are "hit or miss".
- Latest version 1.3.1 (20 Nov).

Verdict: the standard Wallet Suica is better. It has no expiry and you can keep it for later trips. Use Welcome Suica Mobile only if Wallet refuses both cards.

Note on tap-to-pay with credit cards: 11 Kanto operators (including Toei) accept contactless credit cards since 25 Mar 2026, and Osaka Metro and Kintetsu do too. **JR lines generally do not** (JR Kyushu is the exception). So Suica is still needed. Sources: https://www.kotsu.metro.tokyo.jp/eng/guides/contactless/ and https://www.japan-guide.com/e/e2359_credit_card_tap.html (search results, UNVERIFIED by direct read).

---

## 5. Card acceptance in Japan (short)

- JNTO: "Credit, debit and prepaid cards of international brands are generally accepted throughout the country… you can't always use them for short distance train/subway fares." Also: "Japan… is very much a cash-based society, so keep cash on you… Not all ATMs are 24 hours." Sources: https://www.japan.travel/en/plan/credit-cards/ and https://www.japan.travel/en/plan/currency/. CONFIRMED.
- Amex: "accepted all over Japan through our partnership with JCB", including supermarkets, convenience stores, family restaurants, and "many" trains, buses and taxis. "Some stores may not accept Amex Cards." https://www.americanexpress.com/en-sg/business/merchant/explore-japan-with-amex/where-you-can-use-americanexpress/. CONFIRMED.
- Card plan: use the **Scotiabank Gold Amex first** (no 2.5% FX fee). Use the **TD First Class Visa** where Amex is refused (2.5% FX fee). Always pay in **JPY** when a terminal offers CAD.
- Places that are often cash-only (UNVERIFIED general guidance, consistent across guides): shrine and temple entry, offerings and omamori; small family restaurants; ramen ticket machines; market stalls (Nishiki, Kuromon, Tsukiji outer stalls); some rural taxis and buses; coin lockers (some take IC cards).
- ATMs that take foreign cards:
  - **7-Eleven / Seven Bank** (best coverage, 24 h for Visa and Mastercard, Amex accepted). CONFIRMED, links above.
  - **FamilyMart**: Seven Bank-run "Famima ATM" rolled out from **1 Jun 2026** (about 16,000 units over about 4 years; same functions, fees and hours as Seven Bank). Older FamilyMarts may still have E-net ATMs. https://www.family.co.jp/company/news_releases/2026/20260601_01.html. CONFIRMED.
  - **Japan Post Bank**: no Amex, ¥220 fee may apply, ¥50,000 limit. CONFIRMED.
  - **Lawson Bank**: accepts Visa, Mastercard, JCB, UnionPay and others; fee about ¥110 to ¥220; limit about ¥50,000. UNVERIFIED (third party only).

---

## Unverified / to recheck
1. Seven Bank's actual fee per withdrawal for Canadian Visa debit and Amex cards (official page says only "varies by brand").
2. TD EasyWeb foreign-cash order fee (not published); VBCE "no commission" claim; rates will move before February.
3. Wise ATM fee base (whole amount vs amount over CAD 100). Wise's own page contradicts itself.
4. Whether TD and Scotiabank charge no interest on a cash advance taken while the card is in credit balance; the Amex network exchange rate.
5. Whether Visa still blocks foreign cards from topping up Suica in Wallet. The Jan 2026 third-party guide says yes when outside Japan; Amex is the safe choice.
6. Whether Airalo adds tax for Canadian buyers; whether incoming SMS on the Rogers line triggers the Roam Like Home daily fee.
7. CRTC 2026-306 / 2026-210 locked-device stay details (direct fetch blocked).
8. Suica ¥20,000 cap and Welcome Suica Mobile launch date: JR East pages blocked direct fetch; seen via search snippet or App Store only.
9. Taxes on Rogers passes (12% GST+PST assumed).
