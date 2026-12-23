# Entry, return, SOS, tax-free, weather, calendar, basics: findings (checked 2026-12-23)

Travellers: two Indian citizens, Canadian PRs (Vancouver), 15-day single-entry Japan visas, ZIPAIR YVR to Narita, 22 Feb to 1 Mar 2027.
Labels: **CONFIRMED** = copied from the official page named, opened on 2026-12-23. **UNVERIFIED** = secondary source, official page blocked, or not yet published.
Every item below was checked on 2026-12-23 unless it says otherwise.

---

## 0. Critical flags (read first)

1. **Visa validity: CONFIRMED rule. Your visa dates are not checked.** A Japanese single-entry visa is valid for 3 months. For an eVISA, the expiry is counted from the day after issue. The visa must still be valid when you land on **Mon 22 Feb 2027**, so a visa issued before about 22 Nov 2026 will have expired. Check the "valid until" / expiry date on both visas now.
   - eVISA FAQ Q5 says: "An eVISA is valid for three months after issuance(the expiry date of the eVISA is calculated from the day after the date of issue). An eVISA is valid for entering Japan on one single occasion." Source: https://www.evisa.mofa.go.jp/personal/faq
   - MOFA's validity page (https://www.mofa.go.jp/j_info/visit/visa/procedure/validity.html) returned Access Denied (Akamai) to every tool. The search-engine snippet of that page reads "the period of validity of the single-entry visa is three months", so treat the wording as CONFIRMED-by-snippet.
2. **An eVISA has no sticker.** eVISA FAQ Q3: "When checking in at the port of departure, you will be asked to display a 'visa issuance notice' on your device." Q5: you "must travel to Japan with the same passport you submitted for your application." **CONFIRMED.** Source: https://www.evisa.mofa.go.jp/personal/faq
3. **An Indian Emergency Certificate (EC) only gets you to India, not Canada.** The Osaka consulate says: "It is important to note that Emergency Certificate is a one-time travel document only for travelling back to India. Generation of Emergency Certificate automatically cancels your existing lost passport." **CONFIRMED.** Source: https://indconosaka.gov.in/pages/MjE,
   - A lost passport therefore means you need a re-issued passport to fly to Canada. The Tokyo embassy lists "4-6 weeks" Normal processing for a lost passport, and Tatkaal is marked "Damaged Passport only". Source: https://www.indembassy-tokyo.gov.in/eoityo_pages/MjE,
   - Guard both passports carefully.
4. **Indian Embassy and both Indian consulates are closed on Tue 23 Feb 2027 (Emperor's Birthday).** Office order TOK/579/1/G/2005 dated 28 Sep 2026 lists "Emperor's Birthday 23.02.2027 Tuesday" as a holiday for Embassy Tokyo, CGI Osaka and CGI Fukuoka. **CONFIRMED** (image PDF, read visually). Source: https://www.indembassy-tokyo.gov.in/public_files/assets/pdf/list_of_holidays_2027_06_10_2026.pdf
5. **Time zone: CONFIRMED that Japan is 16 h ahead.** IANA tzdata 2026f (installed on this machine) has America/Vancouver on a fixed UTC-7 from 1 Nov 2026 (`-8 C PDT 2026 N 1 2` then `-7 - MST`). Japan is UTC+9, so Japan is **16 h ahead** in Feb 2027, as the user said. Source: tzdata 2026f, `/usr/share/zoneinfo/tzdata.zi`. I did not open a BC government page.
6. **Brief correction on CBSA amounts.** The brief said "48 h = CAD 200". The official figures are: >24 h = CAD 200, >48 h = CAD 800, >7 days = CAD 800. See section 2.

---

## 1. Entry to Japan

### Visit Japan Web (VJW): CONFIRMED
Source: https://services.digital.go.jp/en/visit-japan-web/guide/ (Digital Agency).
- Steps:
  - STEP 0: create an account (email needed).
  - STEP 1: register user information (passport).
  - STEP 2: register entry/return plan.
  - STEP 3: fill in "Quarantine (Confirmation of Health Condition)" and "Immigration clearance and Customs declaration".
  - STEP 4: display the 2D code.
- "The 2D Code for immigration clearance and customs declaration can be used at the immigration counter, and at the electronic declaration terminal or inspection table for customs declaration. After completing the declaration at the electronic declaration terminal, you can use the electronic declaration gate."
- You can register from a PC, but "you will need to present your 2D code ... using your smartphone or tablet."
- Tax-free use: "Eligible users are foreign nationals whose status of residence is Temporary Visitor ... To create a Tax-Free 2D Code ... you must register your passport facial image and landing permission seal details." The same landing-seal details are needed for the online customs confirmation at departure. "Screenshots cannot be used."
- Scam warning (VJW notice, 5 Jun 2025): "the Digital Agency Japan never request Visit Japan Web users to pay some fees." Source: https://services.digital.go.jp/en/visit-japan-web/news/20250605-01
- Maintenance window: Wed 20 Jan 2027 01:00–04:00 JST. Not on your travel days.

### Landing examination at Narita: CONFIRMED (ISA, Japanese)
Source: https://www.moj.go.jp/isa/immigration/procedures/zyouriku_00001.html
- Fingerprints and a face photo are required: "法令により提供が免除されている場合を除き、入国審査官に対し、個人識別情報（指紋及び顔写真）の提供を行わなければなりません。"
- The landing seal / sticker in the passport is your proof of lawful entry. It matters for tax-free shopping and if the passport is lost.
- Landing conditions, from ISA Q&A Q9 (https://www.moj.go.jp/isa/immigration/faq/kanri_qa.html): valid passport and visa; activities not false; period of stay compliant; no grounds for refusal.

### What to carry at Narita
Practical list. Officers may ask about any of it, but no single official checklist was found (**UNVERIFIED as an official list**).
- Passport with the visa, or for an eVISA the "visa issuance notice" on your phone (CONFIRMED, see 0.2).
- VJW 2D code on your phone (no screenshots for the tax-free code).
- Return e-ticket for ZIPAIR, 1 Mar.
- Name, address and phone of each hotel: Tokyo, Kyoto, Tokyo.
- PR card (needed to fly home; see section 2).
- Credit cards plus some yen.

### Japan Customs duty-free allowances (arrival): CONFIRMED
Source: https://www.customs.go.jp/english/summary/passenger.htm
- Alcoholic beverages: 3 bottles ("A bottle contains approximately 760cc").
- Cigarettes: 200. Cigars: 50. Heat-not-burn: 10 packages. Other tobacco: 250 g.
- Perfume: 2 ounces ("about 28ml" each).
- Others: total overseas market value under ¥200,000. Items under ¥10,000 each are exempt and not counted. There is no allowance for an item worth more than ¥200,000.
- Cash or other means of payment over **¥1 million** must be declared.
- Not checked here: meat-product and medicine import rules. Japan's animal quarantine generally bans meat products, including chicken jerky and sausages. **UNVERIFIED.**

---

## 2. Returning to Canada (PR card, PRTD, CBSA)

### PR card is required to board: CONFIRMED (IRCC, page date 2025-08-07)
Source: https://www.canada.ca/en/immigration-refugees-citizenship/services/permanent-residents/travel-outside-canada.html
- "If you're travelling in a commercial vehicle, you need a valid PR card, along with a valid passport or travel document, to return to Canada." Airplane is listed as a commercial vehicle.
- "If you're outside Canada and don't have a valid PR card, or your card has been lost, stolen or damaged, you need to apply for a permanent resident travel document (PRTD) to return to Canada."
- "You can apply for a PRTD only from outside Canada."
- **Check both PR card expiry dates are after 1 Mar 2027.** IRCC: "Apply for or renew your PR card before you leave Canada. You can get your card only when you're in Canada."

### PRTD: CONFIRMED (IRCC, page date 2026-11-27)
Main page: https://www.canada.ca/en/immigration-refugees-citizenship/services/permanent-residents/travel-document.html
- **Fee: $50.** "Processing time: Varies." "Valid for: Single (one-time) entry." "All PRTD applications are processed on a priority basis."
- **How to apply:**
  - Apply online through the Permanent Residence Portal: https://prson-srpel.apps.cic.gc.ca/en/login
  - Form: IMM 5444 (application). Guide: IMM 5529. Checklist: IMM 5644.
  - Pay online: https://ircc.canada.ca/english/information/fees/pay.asp
  - Each person must file a separate complete application.
- **Documents** (Guide 5529: https://www.canada.ca/en/immigration-refugees-citizenship/services/application/application-forms-guides/guide-5529-applying-permanent-resident-travel-document.html):
  - "Copy of your current and valid passport."
  - "Copies of all pages of the passport(s) or travel document(s) used in the past five (5) years."
  - Proof of meeting the residency obligation (past 5 years).
  - Fee receipt.
  - Completed document checklist.
- **Urgent processing:** "If you are applying online and your request is urgent, check 'Yes, my request is urgent' in the portal." You must show you will travel "within the next 5 days" for a listed reason. One listed reason is "lost/stolen Permanent Resident card while on temporary travel outside of Canada". Include "a letter explaining the reason for the urgency with your date of travel; and proof of urgency". The guide adds: "we can't guarantee that you will get your PRTD on time."
- **Passport hand-in:** if approved, IRCC will "email you with instructions on how and where to submit your valid passport or travel document". The PRTD counterfoil goes in the passport. Which IRCC office serves Japan is **UNVERIFIED**.
- **Urgent eligibility tool:** https://www.canada.ca/en/immigration-refugees-citizenship/services/permanent-residents/card/urgent.html
- **Processing-time tool:** https://www.canada.ca/en/immigration-refugees-citizenship/services/application/check-processing-times.html. The PRTD page itself says "Varies".
- **After return:** "A PRTD is normally only valid for one single entry. You should apply for a new PR card as soon as you return to Canada."

### What to do first if a PR card is lost or stolen in Japan (practical sequence)
1. Report it at the nearest koban / police station and get the report receipt number (遺失届 / 盗難届). IRCC asks for "proof of urgency". A police report is the natural evidence, but IRCC's text does not name it (**UNVERIFIED as an IRCC requirement**).
2. The same day, apply for a PRTD online and tick Urgent. Upload the 5-year passport copies, residency proof, flight booking and police report.
3. Expect to rebook the 1 Mar flight if the PRTD is not issued in time. The ZIPAIR change-fee policy is not checked here.
4. **Carry copies.** Keep scans in the cloud and on paper, separate from the originals:
   - passport bio page and the Japan visa (or eVISA notice)
   - PR card front and back
   - all passport pages from the last 5 years (needed for a PRTD)
   - hotel bookings and return ticket.

### Canadian consular help: CONFIRMED that it is mostly not available to PRs
- **Embassy of Canada to Japan:**
  - Address: "3-38 Akasaka 7-chome, Minato-ku, Tokyo, Japan, 107-8503"
  - Telephone: "81 (3) 5412-6200". Fax: "81 (3) 5412-6289".
  - Consular email: tokyo-consul@international.gc.ca
  - Hours: Mon–Fri 09:00–17:30 (Appointment).
  - "Emergency consular assistance is available 24/7."
  - Source: https://www.international.gc.ca/country-pays/japan-japon/tokyo.aspx?lang=eng
- **Who gets consular help.** The Canadian Consular Services Charter says "We can assist: Canadian citizens; in some locations, citizens of countries with which Canada has consular services sharing agreements..." Permanent residents are not listed. Source: https://travel.gc.ca/en/assistance/consular-services/canadian-consular-services-charter
- **Emergency Watch and Response Centre.** The page says "Canadian citizens can contact the Emergency Watch and Response Centre for 24/7 consular assistance. We do not provide information about immigration, permanent residence or visas." Source: https://travel.gc.ca/assistance/emergency-assistance
  - Contact details: +1-613-996-8885 (call collect where available); SOS@international.gc.ca; SMS +1-613-686-3658; WhatsApp +1-613-909-8881.
  - **For PRs: your consular help is the Embassy of India. Your PR-card problem goes through IRCC (PRTD), not the Canadian embassy.**

### CBSA personal exemptions (residents returning): CONFIRMED
Source: https://www.cbsa-asfc.gc.ca/travel-voyage/declare-eng.html
- PRs qualify ("a Canadian resident returning from a trip outside Canada").
- **Absence of more than 24 hours:** "You can claim goods worth up to CAN$200." No alcohol or tobacco. If you go over, duty applies on the whole amount.
- **Absence of more than 48 hours:** "You can claim goods worth up to CAN$800." Alcohol and tobacco are allowed within limits. "Goods must be in your possession."
- **Absence of more than 7 days:** "You can claim goods worth up to CAN$800." Goods other than alcohol and tobacco may follow by courier or post. "When calculating the number of days you have been absent, exclude the day you left Canada but include the day you returned."
  - Your trip, Sun 21 Feb to Mon 1 Mar, counts as **8 days**, so the 7-day exemption applies.
- **Exemptions do not combine:** "if you are absent from Canada for 9 days total, you cannot combine your 48-hour exemption (CAN$800) with your 7-day exemption (CAN$800)."
  - They are per person and cannot be transferred.
  - Report values in CAD, including foreign taxes.
- Alcohol limit after 48 h or more: 1.5 L wine, or 1.14 L spirits, or 8.5 L beer. BC minimum age is 19.

### Advance Declaration and kiosks at YVR: CONFIRMED
- "You can make your customs and immigration declaration using Advance Declaration in the ArriveCAN app ... up to 72 hours before a flight." YVR is listed as a participating airport. Page date 2024-09-07. Source: https://www.canada.ca/en/border-services-agency/services/arrivecan.html
- Kiosks are at YVR. "eGates are currently available at the following location: Toronto Pearson International Airport (YYZ) (Terminal 1)". Page modified 2026-02-03. Source: https://www.cbsa-asfc.gc.ca/services/border-tech-frontiere/pik-bip-eng.html
- So **at YVR expect kiosks, not eGates.** A future "CBSA app" replacing ArriveCAN is reported in the press only (**UNVERIFIED**).

---

## 3. Emergency contacts (verbatim)

### Embassy of India, Tokyo: CONFIRMED
Helpline page "As on 16.10.2024", page last updated 22 Dec 2026: https://www.indembassy-tokyo.gov.in/eoityo_pages/MjIyOQ,,
- **Address:** "Embassy of India, 2-2-11 Kudan-Minami, Chiyoda-ku, Tokyo 102-0074". Access: Kudanshita Station (Hanzomon, Shinjuku and Tozai Subway Lines), Exit 2.
- **Reception (general & consular queries):** "+81-3-3262-2397 (0900 - 1730 Hrs JST on working days)". Fax: "+81 3 3234-4866".
- **Emergency Helpline Number** ("only for Indian nationals in distress and not for consular queries."): "+81-80330-15242 (24x7) (Direct Call, WhatsApp & SMS)". Email: sscons.tokyo@mea.gov.in
- **General queries only, not consular:** "+81-90389-29291 (24x7)".
- **Passport / Police / Hospital / Medical / consular matters:** "+81-80710-94857 (0900 - 1730 Hrs JST on working days) (Direct Call, WhatsApp & SMS)". Email: cons.tokyo@mea.gov.in
- **Consular counter hours** (https://www.indembassy-tokyo.gov.in/eoityo_pages/NzMy): "0930 - 1130 hrs Accepting Applications; 1600 - 1700 hrs Delivery of Passports/Documents".
- WhatsApp / SMS messages should include name, address, contact number and nature of query.

### Consulate General of India, Osaka-Kobe: CONFIRMED (covers Kyoto, Osaka, Nara, Hyogo and more)
- **Address** (https://indconosaka.gov.in/pages/MTI,): "10th Floor, HF Sakaisuji Honmachi Building, 1-9-26, Kyutaromachi, Chuo Ward, Osaka-541-0056, Japan".
  - Access: "1 minute from Sakaisuji-Hommachi Station [Exit No. 6 / 7]".
  - Older third-party listings call the building "Lucid Square Semba". Same street address.
- **Phone (Indian Passport Holders):** "(00-81-6)-6261-7299". Telephone enquiries for passport / visa: "14:00-16:30 hours".
- Fax: "(00-81-6)-6261-7201". Email: cons.osakakobe@mea.gov.in
- **Emergency** (https://indconosaka.gov.in/pages/MjQ,): "This number is for use by Indian nationals only and in case of an emergency. +81-80-2524-1798 / +81-80-8805 2207". Office lines: "Tel: 06-6261-7299, 06-6261-9299".
- Office hours: Mon–Fri 9.00–5.30. Consular applications 0930–1130. Delivery 1530–1630 (https://indconosaka.gov.in/pages/OA,,).

### Lost Indian passport in Japan: CONFIRMED (Osaka page MjE,; Tokyo page MjE,)
Osaka-Kobe guidelines, verbatim steps:
1. "Immediately inform the nearest Lost & Found Department, report to the nearest Police Station and obtain Police report from them."
2. "Inform this Consulate on Tel No. +81-6-6261-7299 / +81-6-6261-9299 or the emergency no. +81-80-2524-1798 / +81-80-8805-2207."
3. "Submit online application for Emergency Certificate at https://mportal.passportindia.gov.in/mission and take its printout after generating an ARN No."
4. Appear in person with:
   - the EC application form
   - "One passport size photograph (3cm x 3cm)"
   - "Fee of JPY 2530/-"
   - police report
   - copy of the lost passport or other proof of Indian nationality
   - "Copy of flight details / air tickets."

Tokyo Embassy differences (https://www.indembassy-tokyo.gov.in/eoityo_pages/MjE,):
- EC fee is listed as **¥2,690** (Osaka says ¥2,530).
- It also asks for a request letter explaining the circumstances.
- Replacement of a lost passport: ¥40,090 (36 pages) / ¥48,050 (60 pages), "4-6 weeks Normal". Tatkaal applies to "Damaged Passport only".
- Fees "Include service charge of JPY300 per document".

**Remember the EC is for travel to India only (flag 0.3).** To return to Canada you need a new passport plus your PR card. If the PR card was in the same lost wallet, you also need a PRTD, and the PRTD is placed in the new passport.

### Replacing the Japanese landing record after a lost passport: CONFIRMED (ISA Q&A Q29, Japanese)
Source: https://www.moj.go.jp/isa/immigration/faq/kanri_qa.html
- "新たな旅券の発給を受けた方で、旧旅券に押されている現に有効な上陸許可...に係る証印について、新旅券への転記を希望される場合には、あなたの住居地を管轄する地方出入国在留管理局等で、証印転記願出書（地方出入国在留管理局等で入手できます）を提出してください。紛失証明書などをお持ちの場合には、それも持参してください。"
- Plain English: once you have the new passport, file a "seal transcription request" (証印転記願出書) at the regional immigration bureau. Bring the police loss certificate.
- Which bureau handles a tourist with no Japanese address is **UNVERIFIED**. Ask the ISA Inquiry Center.
- **ISA Inquiry Center** (https://www.moj.go.jp/isa/consultation/center/index.html):
  - "TEL ０５７０－０１３９０４"
  - Hours: 8:30–17:15, weekdays only, closed public holidays and 29 Dec–3 Jan.
  - English supported.
  - From overseas or IP phones, a secondary ISA document gives 03-5796-7112 (**UNVERIFIED**; the link on the page was not followed).

### Japan national numbers: CONFIRMED
Source: https://www.japan.travel/en/plan/hotline/ (JNTO)
- Police: **110**. Fire / ambulance: **119**.
- **Japan Visitor Hotline (JNTO): "050-3816-2787"; from overseas "+81-50-3816-2787".** "24 hours a day, 365 days a year". English, Chinese, Korean. It covers accidents, illness, disasters and tourist information.
- Police Lost & Found: "0570-550-142". Police general information: "(03) 3503-8484 (English & Several Other Foreign Languages)". Both are Tokyo Metropolitan Police lines.
- Kyoto 119 interpretation (kyoto.travel): "Kyoto City offers a simultaneous telephone interpretation service in five languages (English, Chinese, Korean, Spanish and Portuguese)". Say "fire" or "emergency" and hold the line. Source: https://kyoto.travel/en/info/safety/emergency.html

### #7119 non-emergency medical advice (24 h, mostly Japanese-language)
- **Tokyo:** Tokyo Fire Department Emergency Consultation Center, **#7119** or **03-3212-2323** (23 wards), "24時間365日". **CONFIRMED.** Source: https://www.tfd.metro.tokyo.lg.jp/lfe/kyuu_adv/soudan-center.html. English support is **UNVERIFIED**; Tokyo pages describe it as Japanese.
- **Kyoto Prefecture:** 救急安心センターきょうと, **#7119**, or **0570-00-7119** from dial or IP phones. "24時間365日（年中無休）". Available to "府民及び府内に滞在する者". **CONFIRMED.** Source: https://www.pref.kyoto.jp/iryo/7119.html
- **Osaka Prefecture:** 救急安心センターおおさか, **#7119** or **06-6582-7119**, "24時間365日 年中無休". **CONFIRMED.** Source: https://www.pref.osaka.lg.jp/o100030/iryo/qq/osaka-qq-navi_11.html
- Osaka Emergency Medical Information Center 06-6693-1199 (24 h, hospital search only) is **UNVERIFIED** (from a search summary).

### Foreign-language medical information
- **AMDA International Medical Information Center: CONFIRMED.** Source: https://www.amdamedicalcenter.com/u9j972nrfkeldd20awta-36/english
  - Multilingual line: "0120-339-266 (03-6233-9266)".
  - English page: "Monday to Friday 10:00 ～ 16:00 ... If you cannot find which clinic / hospital you can go, 03-6233-9266".
  - AMDA also offers phone interpretation at medical sites, by reservation, with languages varying by weekday.
  - Closed on holidays and 29 Dec–3 Jan per secondary sources (**UNVERIFIED**).
- **Tokyo "HIMAWARI" (Tokyo medical institution information service): CONFIRMED.** Source: https://www.hokeniryo.metro.tokyo.lg.jp/iryo/iryo_hoken/medical_info_eng/himawari
  - "Phone number 03-5285-8181". "Everyday from 9 a.m. to 8 p.m. (365 days a year)".
  - English, Chinese, Korean, Thai, Spanish.
  - The old himawari.metro.tokyo.jp host would not connect (proxy 502).
- **Kyoto:** no dedicated 24 h foreign-language medical line was found.
  - Use 119 (interpreted), #7119, the JNTO hotline, or AMDA.
  - Hospital list with phone numbers (kyoto.travel): https://kyoto.travel/en/info/safety/hospital.html
    - University Hospital Kyoto Prefectural University of Medicine: Tel +81-75-251-5255.
    - Japanese Red Cross Kyoto Daini Hospital: +81-75-231-5171.
    - Japanese Red Cross Kyoto Daiichi Hospital: +81-75-561-1121.
  - Kyoto Prefecture's COVID-era line 075-414-5487 is still on its site but is COVID-specific. Do not rely on it.
- **Osaka** (https://osaka-info.jp/en/information/disaster_prevention/):
  - Osaka Medical Net hospital search: https://www.mfis.pref.osaka.jp/omfo/
  - Osaka Call Center (tourist information): "06-6131-4550 (Open every day from 9:00 to 17:30)".
  - **CONFIRMED.**

### Lost credit cards (calling from Japan)
- **TD First Class Travel Visa Infinite: CONFIRMED.**
  - TD website (current): "If you think your card has been lost or stolen, lock it and call 1-800-983-8472 right away". "Or outside Canada & U.S. call collect 416-307-7722" (7:00am–12:00am ET). Source: https://www.td.com/ca/en/personal-banking/advice/day-to-day-banking/lock-credit-card
  - TD FCT welcome guide (PDF dated Sep 2022): "Loss Prevention Centre (24 hours): ... Outside Canada and the U.S., call collect: 416-308-3763".
  - Same guide: Emergency Travel Assistance "In other countries, call collect 416-977-4425".
  - Visa Infinite concierge from outside Canada: "1-630-350-4545".
  - Guide source: https://www.td.com/content/dam/tdct/document/pdf/personal-banking/12271-wg-fct-e-12-x4-a2-final-en.pdf
  - The 24 h line is from the 2022 PDF; the website gives the 416-307-7722 line. **Use the number on the back of the card if it differs.**
- **Scotiabank Gold American Express: CONFIRMED.** Help Centre, "Last updated November 30, 2026": "1-800-472-6842; 416-701-7200 (Greater Toronto/outside Canada and USA, call collect)". You can lock the Visa or Amex card in the Scotia app. Source: https://help.scotiabank.com/article/what-do-i-do-if-my-card-was-lost-or-stolen
- How to place a collect call from a Japanese or roaming phone is **UNVERIFIED**. Practical route: lock the card in the app first, then dial +1-416-… directly on Rogers roaming or Wi-Fi calling.

---

## 4. Japan tax-free shopping, refund method from 1 Nov 2026: CONFIRMED (Japan Tourism Agency)
Main page: https://www.mlit.go.jp/kankocho/tax-free/page01_000001_00028.html

**Pay tax first, refund later.**
- "for purchases made on or after November 1, 2026 ... Japan has transitioned to a 'Refund Method.'"
- "Purchasers must now buy tax-free goods at the tax-inclusive (taxable) price at tax-free shops. An amount equivalent to the consumption tax will be refunded after the export of the goods is confirmed upon departure."

**Minimum spend.**
- "Purchases totaling JPY 5,000 or more (excluding tax) per day at the same store are eligible."
- Exception: shops using a shared procedure counter can combine same-day purchases from several stores toward the ¥5,000.

**Upper limits.**
- The ¥500,000 cap on consumables is "Abolished". So are special packaging and the business-use check. Source: https://www.mlit.go.jp/kankocho/tax-free/content/001990246.pdf
- The new limit is "quantities that the purchaser can personally carry and take out of Japan upon departure".
- For a unit price of ¥1,000,000 or more (excluding tax), customs may ask for a certificate of authenticity or warranty.
- Excluded goods: gold and platinum bullion and coins, and tax-exempt items.

**Consumables.**
- Sealed packaging is no longer required. But "if consumable goods such as food, beverages, or cosmetics are consumed within Japan, you cannot receive customs confirmation (refund)."
- If any part was consumed, declare it at the customs counter and do not use the kiosk.

**Passport at purchase.**
- Temporary Visitors present their passport. Source: https://www.mlit.go.jp/kankocho/tax-free/content/002029258.pdf
- Or use the VJW Tax-Free 2D Code at shops that support it.

**Departure confirmation.**
- "within 90 days from the purchase date ... you must present your passport upon departure at a tax-free procedure terminal (kiosk terminal or electronic terminal)."
- Green result = done. Red result = goods inspected at the customs area.
- At Narita and other busy airports you can do it online in VJW, but only on the customs Wi-Fi and only before security.

**It is per receipt.**
- "If you are not in possession of even one of the tax-free goods included in a single purchase transaction (receipt, etc.), you cannot receive customs confirmation (refund) for any of the goods in that transaction."
- Receipts are not always needed at inspection, but customs may ask for them.

**Before check-in.**
- "you cannot complete the procedure at the terminal after checking in your baggage ... you cannot retrieve baggage once it has been checked."
- "If you abandon the inspection halfway ... you will not be deemed to have received customs confirmation."
- If you miss your flight because of this, "neither the airline nor customs will provide compensation".

**How refunds are paid.**
- JTA FAQ (https://www.mlit.go.jp/kankocho/tax-free/page01_000001_00056.html): "Specific refund methods vary depending on the tax-free shop". Refunds are issued "after the tax-free sale is confirmed through the customs inspection".
- Narita (https://www.narita-airport.jp/en/service/exchange/taxrefund/):
  - "Cash（Japanese yen only）Please use a cash refund kiosk situated in the airport."
  - "If you want to get a tax refund by a credit card, QR code payment service (Alipay, etc.), or bank transfer, complete the refund procedure online according to the guidance at the time of purchase."
  - "Some stores do not offer a cash refund in the airport."
- Any deadline for claiming the refund from the shop after customs confirmation is **UNVERIFIED** (shop-specific).

**Narita specifics: CONFIRMED.**
- ZIPAIR checks in at **T1 North Wing 4F** (https://www.zipair.net/en/about; airport listing "T1-North, Check-in: C").
- T1 has "Customs Tax Refund – T1 Central Building / 4F / Before Security Check".
- Cash refund kiosks are on T1 Central 4F before security, and T1 North/South 3F after security.
- VJW customs Wi-Fi is on T1 4F: SSID "Customs_WiFi_For_TaxRefund", password "jcustoms".

**Departure-day steps, Mon 1 Mar (flight 16:00).**
1. Keep every tax-free item and its receipt in one carry-on or an open suitcase. Do not use or eat any consumables you bought tax-free.
2. Arrive at Narita T1 by about 12:30. That leaves time for a possible red-result inspection.
3. On T1 4F, before check-in, either:
   - connect to Customs_WiFi_For_TaxRefund and open VJW, then tap "Tax Refund procedure", or
   - scan your passport at the Customs Tax Refund kiosk (T1 Central 4F).
4. If the result is red, show the goods at the customs inspection area.
5. Only then check bags at ZIPAIR (North Wing 4F, row C).
6. Collect refunds:
   - card / QR / bank: follow each shop's online instructions
   - cash: at a cash refund kiosk (T1 Central 4F, or after security on 3F) if that shop's refund operator supports it.

---

## 5. Weather and seasonal

### JMA normals (1991–2020): CONFIRMED
Monthly source: https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_ym.php?prec_no=44&block_no=47662 (Tokyo); prec_no=61&block_no=47759 (Kyoto); prec_no=62&block_no=47772 (Osaka). Rain-day counts come from the `&view=a1` version of each page.

| | Mean °C | Mean high °C | Mean low °C | Precip mm | Days ≥1 mm |
|---|---|---|---|---|---|
| Tokyo, Feb | 6.1 | 10.9 | 2.1 | 56.5 | 5.2 |
| Tokyo, Mar | 9.4 | 14.2 | 5.0 | 116.0 | 9.2 |
| Kyoto, Feb | 5.4 | 10.0 | 1.6 | 65.1 | 7.3 |
| Kyoto, Mar | 8.8 | 14.1 | 4.3 | 106.2 | 9.5 |
| Osaka, Feb | 6.6 | 10.5 | 3.2 | 60.5 | 6.3 |

Daily normals for your dates (high / low °C), from JMA `nml_sfc_d.php` (month=2 and month=3):
- Tokyo: 22 Feb 11.4/2.6; 25 Feb 11.7/2.9; 28 Feb 12.0/3.2; 1 Mar 12.1/3.3.
- Kyoto: 22 Feb 10.9/2.2; 25 Feb 11.4/2.5; 28 Feb 11.8/2.9; 1 Mar 12.0/3.0.
- Osaka: 26 Feb 11.8/4.2.
- Kyoto mornings near 2 °C mean an Arashiyama visit before 8:00 or a Fushimi Inari sunrise will be about 0–3 °C. Pack gloves and a warm layer.

### Sunrise / sunset (NAOJ, 2027): CONFIRMED
Tokyo: https://eco.mtk.nao.ac.jp/koyomi/dni/2027/s1302.html and s1303.html. Kyoto: s2702.html and s2703.html. Osaka: s2802.html.

| Date | Tokyo rise | Tokyo set | Kyoto rise | Kyoto set |
|---|---|---|---|---|
| Mon 22 Feb | 6:21 | 17:29 | 6:36 | 17:46 |
| Tue 23 Feb | 6:19 | 17:30 | 6:35 | 17:47 |
| Wed 24 Feb | 6:18 | 17:31 | 6:33 | 17:48 |
| Thu 25 Feb | 6:17 | 17:32 | 6:32 | 17:48 |
| Fri 26 Feb | 6:16 | 17:33 | 6:31 | 17:49 |
| Sat 27 Feb | 6:14 | 17:34 | 6:30 | 17:50 |
| Sun 28 Feb | 6:13 | 17:35 | 6:29 | 17:51 |
| Mon 1 Mar | 6:12 | 17:36 | 6:27 | 17:52 |

- Osaka on 26 Feb: sunrise 6:32, sunset 17:51.
- Shibuya Sky "at sunset" on Sun 28 Feb means sunset at 17:35. Book a slot around 16:40–17:00.

### Plum and early cherry
- **Kitano Tenmangu Baikasai (plum festival)** is held on 25 Feb every year, the anniversary of Sugawara no Michizane's death. The 2027 date matches Thu 25 Feb, but I found no official 2027 notice (**UNVERIFIED** for 2027). Shrine gates: "開門時間 7時〜17時" (official site; year not stated). Plum garden ("花の庭") dates, hours and fee for 2027 are **UNVERIFIED**. Source: https://kitanotenmangu.or.jp/
- **Kawazu-zakura near Tokyo:**
  - Shinjuku Gyoen (Ministry of the Environment garden). Its foundation's 14–20 Feb 2026 post said the kawazu-zakura in front of the Service Center was at peak. Typical peak is mid to late Feb, so likely still blooming on 27–28 Feb (**UNVERIFIED** for 2027). Source: https://fng.or.jp/shinjuku/2026/02/21/20260221-01/
  - The Kawazu Sakura Festival in Izu (2026 dates were 7 Feb–8 Mar) is too far for this trip. 2027 dates are not yet published.

---

## 6. Calendar

- **Tue 23 Feb 2027 is a national holiday.** The Cabinet Office 2027 table lists "天皇誕生日 2月23日". **CONFIRMED.** Source: https://www8.cao.go.jp/chosei/shukujitsu/gaiyou.html
  - Effects:
    - Heavier holiday crowds at Senso-ji and on the Shinkansen to Kyoto that morning. Reserve seats.
    - The Indian embassy and consulates are closed.
    - Normal Shinkansen service.
- **Emperor's Birthday public greeting.** The 2026 format was entry by the Main Gate (Nijubashi) 9:30–11:20, appearances around 10:20, 11:00 and 11:40, and a greeting book 12:30–15:30. In 2026 "The East Gardens of the Imperial Palace are closed on the day." Source: https://www.kunaicho.go.jp/e-event/sanga02.html
  - **2027 details are not yet published (UNVERIFIED).** Expect the same pattern on Tue 23 Feb.
  - This does not affect the plan, because you are in Kyoto from mid-morning on 23 Feb and the East Gardens visit is on Sat 27.
- **Tokyo Marathon 2027 is Sunday 7 March 2027.** **CONFIRMED.** Source: https://www.marathon.tokyo/en/about/outline/
  - It is not on 28 Feb, so there are **no marathon road closures during the trip**.
  - One aggregator (marathonguide) shows 28 Feb. It is wrong.

---

## 7. First-timer basics: CONFIRMED (JNTO unless noted)

- **Power:** "Japan's standard voltage is 100V ... 50Hz or 60Hz ... Power outlets use Type A plugs." (https://www.japan.travel/en/faq/). Kyoto and Osaka are on 60 Hz. Canadian two-flat-pin plugs fit Type A outlets. Grounded (3-pin) plugs may need an adapter. Phone and laptop chargers are normally 100–240 V; check the label. The plug-fit statement is my inference (Canada also uses Type A/B).
- **Power banks on Japanese airlines (ZIPAIR is Japanese):** from 24 Apr 2026: "A maximum limit 2 power banks (each ≤160Wh) in carry-on". "Charging power banks onboard aircrafts no longer permitted". "Using power banks to charge devices onboard aircrafts no longer permitted". Source: https://www.japan.travel/en/ca/news/new-carry-on-power-bank-regulations-are-coming-into-effect-from-apr-24-2026-jst/
- **No tipping:** "In Japan, it's not common to tip for services such as those provided in bars, cafes, restaurants, taxis, and hotels." Source: https://www.japan.travel/en/plan/tipping-in-japan/
- **Cash vs card:**
  - "Credit, debit and prepaid cards of international brands are generally accepted throughout the country ... you can't always use them for short distance train/subway fares. You can withdraw cash at ATMs in Japan Post Bank and in Seven Bank." Suica / Pasmo work for transit and many shops. Source: https://www.japan.travel/en/plan/credit-cards/
  - The same page advises keeping card issuers' numbers separate from the cards.
- **Bins, trains, shoes** (JNTO FAQ):
  - "On trains and buses, people usually avoid talking loudly or making phone calls."
  - "Queuing is important".
  - "Public trash cans can be limited, so you may need to carry your trash with you".
  - "In some stores and private homes, you may be asked to remove your shoes."
- **Temples:** behave quietly; avoid overly revealing clothing; observe photo restrictions.
- **Onsen and tattoos:** "some onsen (hot springs), public baths, and pools may restrict entry for guests with tattoos". Wash before entering. No swimsuits. "Do not put towels in the bathwater." (JNTO FAQ)
- **Dining:** slurping noodles is fine. "Eating while walking is discouraged in some areas." (JNTO FAQ; relevant to Nishiki and Kuromon markets)

---

## 8. UNVERIFIED / open items
1. The actual issue and expiry dates of both Japanese visas. **Must be valid on 22 Feb 2027.**
2. MOFA visa-validity page (blocked to all tools). The rule is confirmed via the eVISA FAQ and a search snippet.
3. Which Japanese regional immigration bureau handles a lost-passport seal transcription for a tourist. The ISA overseas number 03-5796-7112 is from a secondary document.
4. Which IRCC visa office would take the passport for a PRTD issued in Japan, and real PRTD turnaround.
5. Whether a police report is formally required by IRCC for an urgent PRTD (recommended anyway).
6. Tokyo #7119 English support.
7. The TD 24 h Loss Prevention number (416-308-3763) comes from a 2022 PDF. The current TD web page gives 416-307-7722. Check the back of the card.
8. Placing collect calls from Japan.
9. Kitano Tenmangu 2027 plum garden dates and fees, and Baikasai 2027 confirmation.
10. Emperor's Birthday 2027 public greeting details.
11. Kawazu-zakura 2027 bloom timing.
12. Japan animal-quarantine and medicine import rules (not researched).
13. Shop-specific refund deadlines and methods under the refund system.
14. A future CBSA app replacing ArriveCAN (press reports only).
15. The Himawari host himawari.metro.tokyo.jp was unreachable (proxy 502). Its number was confirmed via the Tokyo Metropolitan Government's hokeniryo site instead.
