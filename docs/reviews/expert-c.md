# Expert review C: second check (fix-round lessons, earlier fixes, question placement)

Reviewer profile: physical crude and products trader, then head of chartering and operations, Geneva trading house (15 years).
Facts checked as of 2 December 2026. Checked against Platts methodology (Dubai/Oman FAQ), BIMCO (CONWARTIME/VOYWAR 2025), UK P&I Club (ISO 8217:2024), AleaSoft (TTF H1 2026 average EUR 42.94/MWh, which matches the $14.7/MMBtu used), the IMF July 2026 note (4.0 mb/d deficit for March to May), and MPA Singapore.

Line format: `<lesson id> <KPn | CARDn | qN> | problem | exact replacement text`

No em dashes were found in the dump.

---

## Fix-round lessons and key points (priority 1)

### 13.8 LNG contracts
13.8 CARD3 | Overstates the 2017 JFTC finding. The JFTC said destination restrictions and profit-sharing in FOB deals were likely illegal. For DES deals it said a seller should not refuse a diversion request without reasonable grounds. It did not say DES deals "should allow diversion" | Japan's 2017 ruling: In June 2017 the Japan Fair Trade Commission said destination restrictions and profit-sharing in FOB LNG contracts were likely to breach competition law, and that DES sellers should not refuse a reasonable request to divert. Sellers have since moved to more flexible terms.
13.8 KP3 | It says "EU and Japanese competition authorities pushed back", which is fine. But "often with profit-sharing on DES cargoes" needs to be tied to DES only, which is what the regulators accepted. Clarify to match the corrected CARD3 | **Destination clauses** used to tie cargoes to one market. EU and Japanese competition authorities pushed back, so newer deals allow **diversion**; profit-sharing is now mostly limited to DES cargoes. US FOB cargoes can go anywhere.
13.8 q4 why | Incomplete. Most SPAs give make-up rights for paid-but-untaken volume. A TA will be asked about this | why: Beyond the agreed tolerance it pays for the shortfall anyway, though most SPAs let it lift that volume later as make-up gas.
13.8 KP2, KP4, CARD2, CARD4, q1-q15 | Checked. The 115% HH + fee formula, the 12.5% slope arithmetic ($10.50 vs $8.53), the $7 Henry Hub test (US cargo $12.55, above $10.50), the 2020 cancellations (more than 100 that summer) and the MSPA/confirmation structure are all correct, and every question sits after the key point that teaches it | (no change)

### 13.9 Asian crude pricing
13.9 CARD4 | Wrong conclusion. With the EFS at $1.00, Brent-linked crude is still $1.00 dearer than Dubai on the flat price. It is not "$2.00 cheaper vs Dubai grades". It has gained $2.00 of relative competitiveness. Students will repeat this wrong in interviews | Replace last row with ['If the EFS narrows to $1.00', 'WAF crude gains $2.00/bbl against Dubai grades, before freight and quality']
13.9 q6 | "Platts allocates a cargo by lottery" is a silly distractor | Replace distractor with "They roll into next month's window".
13.9 KP0, KP1, CARD0, q9 | Verified against the Platts Dubai/Oman FAQ: 25 kb partials, 20 partials converge into 500 kb, the seller chooses from Dubai, Oman, Upper Zakum, al-Shaheen or Murban, and unconverged partials settle financially at the Platts assessment on the last day of the month. The MOC closes at 16:30 Singapore time | (no change)
13.9 KP2, CARD2 | Verified: IFAD Murban futures launched March 2021 and set ADNOC's Murban OSP. Oman futures on GME (the former DME) | (no change)
13.9 q8 | Correct here, but it is now a near-duplicate of 13.7 q10, which tests the EFS before it is taught (see 13.7) | (no change here; replace 13.7 q10)

### 10.6 Blending, bunkers and biofuels
10.6 q2 | "Blending is only allowed at sea" and "Blended cargo cannot be insured" are silly distractors, so the answer is a give-away | Which of these is a real limit on blending? || *Importing countries' fuel specs | The ship's charter party form | The PRA's assessment methodology | The LC's presentation period || why: Rules in the EU, US and importing countries such as ECOWAS limit components and final quality, whatever the sale contract says.
10.6 q7 | "Use it but hide it from the inspector" is a joke option | Replace distractor with "Use it, but only as a small share of the blend".
10.6 CARD4 | "FAME or used cooking oil biodiesel" is redundant: UCOME is a FAME | ['24%', 'FAME biodiesel, often made from used cooking oil (UCOME)']
10.6 KP2, CARD2, q4, q13 | Verified (UK P&I Club): ISO 8217:2024 allows up to 100% FAME in DF grades, adds a bio-residual table and requires fuel free of organic chlorides, capped at 50 ppm (EN 14077) | (no change)
10.6 KP3, q6, q16 | Verified: BDN kept 3 years, MARPOL sample at least 12 months (MARPOL Annex VI reg. 18) | (no change)
10.6 KP1, CARD1, q12 | Consistent with the 10.5 fix in expert A (ECOWAS 50 ppm) | (no change)
10.6 q8 | Correct: (0.50 - 0.30) / (1.00 - 0.30) = 28.6% | (no change)

### 9.2 KP5 / CARD5 (voyage estimate, EU ETS)
9.2 KP5 | "on EU voyages ... 100% of 2026 emissions must be covered" reads as if every EU voyage is covered at 100%, which q19 then contradicts | A **voyage estimate** adds up bunkers (tonnes a day x days x price), port costs, canal dues and **EU ETS** allowances: from 2026 emissions, 100% within the EU and 50% on voyages into or out of it. The CP's **ETS clause** says who pays.
9.2 CARD5 | EU allowances (EUAs) are priced in euros, not dollars. A TA who books "$80" without converting will be wrong by the FX rate | Replace the ETS row with ['EU ETS, 50% (voyage leaves the EU)', '1,635 t x €68 (about $80 at 1.17) = about $131,000']
9.2 CARD5 arithmetic, q17, q18, q19 | Checked: 35 x 30 x 600 = $630,000; 1,050 t x 3.114 = about 3,270 t CO2; total about $911,000; TCE about $16,300/day. Surrender date 30 September 2027 is correct for shipping | (no change)

### 9.3 KP5 / CARD5 (NOR wording)
9.3 KP5 | Two inaccuracies. "Reachable on arrival" does not make an NOR valid: it makes the charterer liable in damages (usually at the demurrage rate) for waiting it causes. And the Asbatankvoy rule is incomplete without the 6 hours | **NOR** wording decides who pays for waiting. Under a **berth charter** the ship only arrives at the berth, unless the CP says **WIBON** (whether in berth or not); a **reachable on arrival** clause makes the charterer pay damages for waiting instead. Asbatankvoy lets NOR be given at the usual anchorage, and laytime starts 6 hours later or on berthing, whichever comes first.
9.3 q18 | Marked [point 2], but the pumping warranty is only taught in KP5/CARD5. The question comes before its topic. "Owners claim demurrage for all of it" is also unclear, because 40 hours alone may be inside laytime | [scenario, point 5] Discharge took 40 hours. Pumping logs show the ship kept well under 100 psi at the manifold, and the shore set no limit. Owners count all 40 hours against laytime and claim demurrage. What do you argue? || *Time lost to slow pumping is the owner's | Demurrage is due in full, as agreed | The receivers must pay the extra time | Laytime never started, so nothing is due || why: Under the pumping warranty (24 hours, or 100 psi at the manifold), time lost to the ship's own poor pumping comes off laytime and demurrage.
9.3 q17, q19, CARD5 | Correct (WIBON/WIPON/WCCON/WIFPON; 24 hours or 100 psi) | (no change)

### 9.6 KP5 / CARD5 (war and sanctions clauses)
9.6 KP5 | Verified: BIMCO adopted CONWARTIME 2025 and VOYWAR 2025 in April 2025. Charterers reimburse the additional premium and the crew war bonus under both | (no change)
9.6 q18 | Fine. A tighter right answer under CONWARTIME is that the charterer must give new orders for a safe area | Replace right option with "Accept it and give orders for a safe port".

### 10.5 sampling, OBQ/ROB (KP1, KP3, KP4)
10.5 KP4 | q6 tests "corrected to 60°F", which is not taught anywhere in the lesson | **In-transit loss** is the gap between the B/L quantity and the **outturn** at discharge. Both are compared on a net basis, corrected to a standard temperature (60°F or 15°C): **free water** under the oil and **BS&W** (sediment and water in suspension) are deducted. Only losses beyond the contract allowance can be claimed.
10.5 CARD4 | The heading row says "Outturn, before water" but only BS&W is deducted; free water, named in KP4, is not shown | ['Outturn, after free water', '997,500 bbl']
10.5 KP1, KP3, CARD1, q3, q4, q7, q10, q11, q13, q14 | Checked. The 2022 Singapore contamination case (about 200 ships, chlorinated organics, Khor Fakkan cargo) is correct; OBQ/VEF/ROB logic is right; first-foot sample correctly described | (no change)
10.5 q9 | Correct (0.25% gap above 0.20% limit; 27.95% lies between) | (no change)

### 15.4 KP4 / CARD4
15.4 KP4 | "Prompt spreads and differentials usually move more than flat price" is too strong, since flat price usually moves more in dollars. It also does not match q14 ("often") | On the day, the desk checks **exposure** first: positions, ships near the area, contract clauses such as **force majeure**, and freight. Prompt spreads and differentials often move further than flat price, in relative terms.
15.4 CARD4, q8, q10, q16 | Sound desk practice, and the questions sit at the right point | (no change)

---

## Items changed by expert A (priority 2)

13.1 CARD2 / 9.5 CARD4 / 15.4 CARD1 / 15.4 KP1 / 13.1 KP2 / 15.4 CARD5 / 15.4 q1 | The standard 2026 wording is applied word for word in all three cards, and the KP and CARD5 match it ($144.42 Dated, about $118 futures). Consistent | (no change)
15.1 CARD1 | Verified (IMF, 16 July 2026: deficit about 4.0 mb/d in March to May). But the IMF also credits demand compression and about 2 mb/d of extra non-Gulf output, so "almost entirely by drawing stocks" overstates it | ≈ 4 mb/d Stocks took the hit: With Hormuz effectively shut, the IMF put the March to May 2026 oil deficit at about 4 mb/d, after demand cuts and extra non-Gulf output, and it was met by drawing commercial and strategic stocks. Inventories are the shock absorber.
13.2 CARD1 / 9.1 KP1 (LR2) | Now aligned at 75-90 kt cargoes | (no change)
13.2 KP1 / CARD1 vs 9.1 KP1 (MR) | 13.2 says MR "about 30 to 40 kt", while 9.1 says "about 35,000 to 40,000 tonnes". Align them | 9.1 KP1: ...and **MR** tankers (cargoes of about 30,000 to 40,000 tonnes). The MR is the workhorse of gasoline and diesel trade.
13.2 q4 (ECA) | The new question is correct (Med ECA since 1 May 2025), but 13.2 KP5 never mentions ECAs or 0.10%, so the question is not taught by its point | 13.2 KP5: **Bunkers** are ship fuel. Since **IMO 2020**, ships must burn fuel with at most 0.5% sulphur (**VLSFO**), or 0.10% inside **emission control areas**, unless they have scrubbers. **Singapore** is the biggest bunkering port.
13.2 CARD5 | 56.77 Mt (+3.4% on 54.92 Mt) matches MPA's 2025 record | (no change)
13.3 CARD1 / 10.3 CARD0 (EUR/USD 1.17) | Both give $12.00/MMBtu. Consistent | (no change)
13.3 CARD4 / 13.4 q8 (TTF $14.7) | Verified: TTF front-month averaged €42.94/MWh in H1 2026, which is about $14.7/MMBtu at 1.17 | (no change)
13.4 KP1 / CARD1 / 9.1 KP2 (LNG cargo energy) | Now consistent: 174k cbm ≈ 3.6 Bcf ≈ 3.7-4 million MMBtu | (no change)
13.7 KP4 / CARD4 / q6 (price cap) | Consistent across KP, card and why ($44.10 frozen July 2026; US $60) | (no change)
13.7 q10 | Expert A's rewrite fixed the direction, but the question sits at [point 2] (West Africa) and the EFS is not taught anywhere in 13.7. It is taught in 13.9 KP4, which now has the same question (13.9 q8). Replace it with a question on the West Africa point | [scenario, point 2] You are the TA. Dangote switches part of its crude slate from Nigerian grades to US WTI. What happens to Nigerian grades? || *More must be exported, so their diffs weaken | Dangote takes all of them at a premium | They switch to Dubai-linked pricing | Nothing, as Dangote buys only products || why: Barrels a local refinery no longer takes must find buyers in Europe and Asia, so sellers cut differentials to Dated.
9.1 q7 | The right option ("Plan reverse lightering") conflicts with the corrected why (the FOB buyer usually arranges it), and the distractor "Ignore it, since the FOB buyer charters" is half right. There is no single right answer | You sell a 2 million barrel WTI cargo FOB Corpus Christi. The buyer nominates a VLCC, but the dock can only part-load it. What do you raise? || *Who arranges and pays for reverse lightering | Nothing, as the dock will load it fully | Ask the buyer to send a Q-Max instead | Load it fully and accept the draft risk || why: The dock can only part-load a VLCC, so the rest must be topped up offshore. On FOB the buyer usually arranges and pays for it, but the deal must say so: raise it before the ship is accepted.
9.5 q2 | Expert A's replacement is correct but sits at [point 4], and no key point or card in 9.5 names the East-West or Habshan-Fujairah lines. q8 (Yanbu) has the same gap. Teach it in KP4 | 9.5 KP4: In 2026 **Hormuz** became a war zone. After strikes on Iran began on 28 February, flows fell to about 2.7 mb/d in March to May; only Saudi Arabia's **East-West pipeline to Yanbu** and the UAE's **Habshan-Fujairah** line bypassed the strait. The **IEA** released a record 400 million barrels. By November, Gulf flows were back to about 75-85% of normal.
9.5 q10 | Distractor fixed correctly | (no change)
9.6 CARD2 / CARD4 | Fixed correctly | (no change)
9.3 CARD0 | Fixed correctly | (no change)
10.1 CARD2 | Fixed (TAN ≈ 1). Small clash with 13.1 CARD0, which gives WCS "about 3.5% sulphur" against 3.7% here | 13.1 CARD0 row: ['Western Canadian Select', 'Heavy sour, about 21° API, about 3.5 to 3.7% sulphur']
10.5 KP2 (umpire) / q9 | Fixed correctly and consistent | (no change)
15.5 q10 | Fixed correctly | (no change)
16.1 KP1 / KP2 / CARD3 / CARD4 / q10 | Fixed correctly | (no change)
16.2 KP0 / CARD0 / CARD1 | Fixed correctly | (no change)
16.4 q6 | Expert A's distractor "They only hire from Swiss universities" makes no sense for US firms in Stamford and Houston | Replace distractor with "They trade only financial contracts".

---

## Spot-check of the rest and question placement (priority 3)

9.5 q16 | Marked [point 0], but KP0 covers oil only; Hormuz LNG is not taught in 9.5 | 9.5 KP0: A **chokepoint** is a narrow sea passage that much trade must use. The biggest for oil are **Malacca** (about 23 mb/d) and **Hormuz** (about 20 mb/d, plus about a fifth of world LNG). If one closes, ships take longer routes or cargoes stop.
15.1 q5 | "Days of cover" is tested at [point 1] but is not taught anywhere in the lesson | 15.1 KP1: The gap shows up in **inventories**. Builds mean surplus, draws mean deficit. Desks also read stocks as **days of cover** (stocks ÷ daily demand). Weekly stock data (EIA, ARA, LME) is how the desk checks whether a balance is right.
16.3 KP1 | Wrong date: Gunvor's offer was made and accepted by Lukoil on 30 October 2025, not in November; only the withdrawal (6 November) was in November. It also clashes with 16.3 CARD1 and 13.7 CARD5 | In late October 2025 Gunvor bid for Lukoil's foreign assets after US sanctions on Lukoil. The US Treasury called it **the Kremlin's puppet**, and Gunvor withdrew the bid on 6 November.
13.1, 13.3, 13.4, 13.5, 13.6, 13.7 (other items), 9.1 (other items), 9.4, 10.1-10.4, 15.2, 15.3, 15.5, 16.1-16.4 (other items) | Spot-checked the arithmetic (gasoil crack, TTF conversions, Worldscale, TCE, demurrage, Cape diversion, carry, blend shares) and the main facts (Dated Brent basket, Kirkuk-Ceyhan restart 27 September 2025, Med ECA, TMX May 2024, Q-Max 266k cbm, Baltic TC routes, Germany 573 negative hours, Uri cap, OPEC+ dates). No other errors found | (no change)

---

## Score

| Area | Score | Comment |
|---|---|---|
| New lessons 13.8, 13.9, 10.6 | 8.5/10 | Accurate and well built. One wrong conclusion (13.9 CARD4), one overstated ruling (13.8 CARD3), a few weak distractors |
| New key points 9.2/9.3/9.6 KP5, 10.5, 15.4 KP4 | 8/10 | Solid. EUA currency, the NOR/reachable-on-arrival mix-up, and one question taught too late (9.3 q18) |
| Expert A fixes | 8.5/10 | Applied faithfully and consistently. Two rewrites created new problems (13.7 q10 placement, 9.1 q7 answer vs why) |
| Question placement | 7.5/10 | Eight questions test material not taught at their point (9.3 q18, 9.5 q2/q8/q16, 13.2 q4, 13.7 q10, 15.1 q5, 10.5 q6) |
| **Overall** | **8.3/10** | |
