# Expert review E: Junior Trader content (sections 17, 18, 19)

Reviewer: senior physical oil and products trader, 15+ years at a Geneva house, now training juniors. Reviewed 2 December 2026.

Files: `data/sections/pnl.json` (17.x), `data/sections/strategy.json` (18.x), `data/sections/structuring.json` (19.x).

## Score: 8 / 10 for content

This is strong material. Every worked calculation and every maths answer was checked by hand, and all but one are right. Almost every dated fact I searched stands up: WTI −$37.63, the Brent $11.28 June/Dec spread and the $120k/day VLCC rate, Kpler's 180 mb on the water, the Petro-Diamond and Unipec losses, the Rosneft volumes, the Chad loan terms, Kurdistan, the COMEX $2,716.83 to $18.18 collapse, LME Notice 21/202, the Antofagasta TCs, the Platts $124.21/t freight, Kpler's TC14 levels, the ARA $98 crack, the EIA Dated premium, Glencore at Wilhelmshaven, SOFR at 3.93% and the ILT 2018 findings. The desk voice is right too: position times move, new deals against the old book, pricing day by day, hedge the net, the deal sheet. These are the habits I drill into juniors.

Points come off for:
- one wrong worked example (17.1)
- a regulation date and a plea date that are wrong
- an interest question with two defensible answers
- carry, roll and warrant mechanics are taught again where they should step up from 3.4, 5.5, 12.2 and 14.5
- product control, P&L reserves and gas/power strategy are missing

Count: 5 MUST, 20 SHOULD.

## Fixes

Locations: KP = key point, Card = card, Q = question. All count from 1 in JSON order.

### MUST

1. **MUST. 17.1, Card 4 (Marking diesel in a tank), body.** The arithmetic is wrong. With a −$25 diff the mark is $700 − $25 = $675. Against a $680 book cost that is a loss of $5 × 50,000 = $250,000, not a gain.
   - Replace with: "Illustrative. If the true diff were −$25, the mark would be $675 and the stock would show a $250,000 loss, not a $750,000 gain. The differential matters as much as the futures price."
   - Checked by hand.

2. **MUST. 18.1, Card 3 (Outright vs spread when prices fall), body.** "The outright trader lost ten times as much" says the spread trader also lost. The spread trader made $50,000.
   - Replace with: "Illustrative. The spread trader was right about tightness and made $50,000 in a falling market; the outright long lost $500,000."
   - Checked by hand: −500,000 + 550,000 = +50,000.

3. **MUST. 18.4, Card 5 (ARA fuels for West Africa), body and source; and Q16 (tf), prompt and why.** The Dutch policy rule did not "take effect in April 2023". The ILT says it entered into force on 15 August 2022, and exporters were fully compliant from late May 2023. It also covers road fuels exported to low and middle income countries outside Europe, not all exports outside the EU.
   - Card 5 body, replace the second sentence with: "A Dutch policy rule capping sulphur, benzene and manganese in road fuels exported to low and middle income countries outside Europe entered into force in August 2022, and exporters were fully compliant by mid-2023. Belgium followed in September 2024."
   - Card 5 source: "ILT, 2018, 2023 and 2025; Public Eye, 2018".
   - Q16 prompt: "Since August 2022 a Dutch policy rule has limited sulphur, benzene and manganese in road fuels exported to low and middle income countries outside Europe." (answer stays True)
   - Q16 why: "The ILT policy rule entered into force on 15 August 2022. Belgium adopted similar rules in September 2024."
   - Sources: ILT, "Policy rule on the quality requirements for fuels intended for export to low and middle income countries" (english.ilent.nl); ILT news, 14 Nov 2023 and 9 Sep 2025. The 44 tankers, about 300 times the sulphur limit and up to 30 times the manganese limit are confirmed by Public Eye, 10 July 2018.

4. **MUST. 19.6, Card 2 (Glencore, 2022), body.** Glencore pleaded guilty in the US in May 2022. Glencore Energy UK pleaded guilty to seven counts of bribery at Southwark Crown Court on 21 June 2022, not in May.
   - Replace with: "In May 2022 Glencore pleaded guilty in the US to bribery and market manipulation, and in June 2022 its UK unit pleaded guilty to seven counts of bribery. In all it agreed to pay up to about $1.5bn across the US, UK and Brazil. Bribes had been paid through agents to win oil business in several African countries."
   - Source: UK SFO press release, 21 June 2022, "Serious Fraud Office secures Glencore conviction on seven counts of international bribery".

5. **MUST. 19.2, Q11 (scenario).** "At 5% over SOFR" means the loan pays SOFR + 5%, about 8.9% with SOFR at 3.9%. That is about $3.6m of interest, not $2m. A careful learner can defend an answer that is not offered. The $2m is only the margin over the house's own funding cost. Card 4 already says "Interest margin", so the question should match.
   - Prompt: "Your house keeps $40m of a prepay at SOFR plus 5% and markets 10 mb a year at $0.40/bbl. Above its own funding cost, what does it earn each year from each part?"
   - Options: A "$2m interest margin, $4m marketing", B "$4m interest margin, $2m marketing", C "$2m interest margin, $0.4m marketing", D "$20m interest margin, $4m marketing".
   - Why: "The 5% margin on $40m is $2m above funding cost. 10 mb at $0.40 is $4m. Marketing earns twice the interest margin."
   - Checked by hand. SOFR averaged 3.93% in November 2026 (SOFRRate.com, NY Fed data).

### SHOULD

6. **SHOULD. 17.1, Card 5 (One night on a hedged book), body.** The signs do not fit together. Physical MTM is −$1.2m and futures +$1.15m, so prices fell. Yet stock revaluation is +$150,000. A sharp junior will ask why stock gained on a down day. Keep the numbers, because Q13 uses them, and explain the gain.
   - Replace with: "Illustrative. The two big numbers nearly cancel, as they should. Stock gained because its location diff firmed even as flat price fell. What is left is basis, stock and costs."

7. **SHOULD. 17.1, Card 3 (A negative mark), source; and 18.1, Card 5 (Negative WTI), source.** The settlement is NYMEX's own price, not a Platts assessment.
   - Change the source to: "CME Group (NYMEX) settlement data, April 2020". The −$37.63 and $20.43 figures are correct.

8. **SHOULD. 17.1, KP3; and Q8 (tf), why.** This is a desk realism gap. On illiquid diffs the trader often does propose the mark. Product control (the middle office) then checks it independently against brokers and PRAs. This is called independent price verification, or IPV. "Never set by the trader alone" is right, but a junior should know who product control is, because they sign off the P&L every night.
   - KP3, replace the second sentence with: "**Marks** come from exchange settlements or PRA assessments. Where none exists the trader may propose one, but **product control** checks every mark independently."
   - Q8 why: "Marks come from settlements or PRA assessments and are verified by product control. A trader marking their own book unchecked is a conflict of interest."

9. **SHOULD. 17.2, KP3; and Card 3 body.** Day-one P&L is not simply banked. Houses hold reserves against it, and under IFRS 13 a day-one gain that rests on unobservable inputs is deferred. Juniors who celebrate a day-one number learn this the hard way.
   - KP3, last sentence: "A large day-one gain is checked, and where the mark is not observable, product control may hold it in a **reserve** until the market confirms it."
   - Source: IFRS 13 and IFRS 9 B5.1.2A (day-one gain deferral).

10. **SHOULD. 17.5, KP1.** VaR was already defined in 12.6 ("1 day in 20 at 95%"). The Junior Trader step up should add what VaR misses: fat tails, correlations breaking, and liquidity. It should also say that houses add **stress limits**.
    - Replace the last clause with: "It grows with **position size** and **volatility** and misses fat tails, so risk adds **stress limits** for days like April 2020."

11. **SHOULD. 17.5, Q16 (fill), bank.** "occasionally", "voluntarily" and "privately" are not believable distractors.
    - Replace the bank with: ["independently", "jointly", "informally", "retrospectively"].

12. **SHOULD. 17.5, Q14 (mc); and 18.3, Q9 (mc).** Both questions test recall of a number ($687m, $98/bbl), not judgement. Turn them into reasoning questions.
    - 17.5 Q14 prompt: "Unipec's 2018 loss grew as oil fell for months. Which control is designed to stop that?" Options: A "Independent risk monitoring and stop-losses", B "A higher VaR limit for the desk", C "Monthly instead of daily marks", D "More syndicated bank funding". Why: "Risk acts on the numbers, not the view, before a falling market turns a loss into $687m."
    - 18.3 Q9 prompt: "ARA diesel cracks hit a record $98/bbl in September 2026. What does that tell a crude trader?" Options: A "Refiners will pay up for diesel-rich crude", B "Light gasoline-rich crude is now in demand", C "Refiners will cut runs to save cost", D "Crude backwardation must be narrowing". Why: "A record diesel crack makes every extra barrel of diesel valuable, so middle-distillate-rich grades are bid up."

13. **SHOULD. 17.6, KP5.** This misses how the desk actually sees the cost. Most houses charge each book an internal **funding charge** on inventory and receivables. That is why a late payment shows up in the trader's own P&L.
    - Add after the first sentence: "Treasury books that cost to the desk as a daily **funding charge**."

14. **SHOULD. 18.2, Card 3 (Hedging both legs of a diesel arb).** A US Gulf diesel purchase prices against NYMEX ULSD (heating oil, HO), not ICE gasoil. Real desks hedge the purchase in HO and switch into ICE gasoil, or they hold the HO/gasoil spread (the "HOGO"). That spread is how the transatlantic arb is quoted and traded.
    - Rows: ["Hedge on", "Sell NYMEX ULSD as it loads"], ["Switch", "Buy back ULSD, sell 370 ICE gasoil lots (HO/gasoil spread)"].
    - Body: "Illustrative. Flat price is locked from loading to sale. The HO/gasoil spread and the regional diffs are what still move."

15. **SHOULD. 18.5, KP3.** "Must deliver or roll daily through tom-next" is loose. A 3M short only has to act at its prompt date. Daily tom-next rolling is what a short does once it is at cash and keeps rolling.
    - Replace the first sentence with: "A short with no metal must deliver on its prompt date or roll it forward, often day by day through **tom-next**."

16. **SHOULD. 18.5, KP4 and Card 4; and 18.6, Q12.** These repeat 14.5 almost word for word: the seller picks the warrant, queues and rent. Step them up to valuation.
    - KP4: "Value a warrant as LME cash minus the rent until load-out, minus the cost of moving it to where you need it. Compare that with free metal at a premium."
    - 18.6 Q12: replace with a calculation that applies that rule. Card 4 and 18.5 Q12 already have the numbers.

17. **SHOULD. 18.6, Card 3 (US LNG cancellations, 2020), source.** The April to August total could not be known in June. Platts tallied 2 cargoes for April, 44 for June, 45 for July and 40 for August, and "as many as 167" from April to October.
    - Source: "S&P Global Platts, August 2020".
    - Body: "Between April and August 2020 buyers cancelled about 130 US LNG cargoes, and about 167 by October, as gas prices in Europe and Asia collapsed. ..."

18. **SHOULD. 18.6, Card 4 (The cheapest grade sets Dated Brent), body.** Make it match the source.
    - Replace "was most often the most competitive grade in its first year" with "set Dated Brent more than half the time in its first year".
    - Source: Reuters via Kitco, 12 June 2024.

19. **SHOULD. 19.3, Card 1 (Glencore takes a German toll), body.** Reuters (31 July 2026) says the plant "has produced low-sulphur marine fuels" and in 2026 exported mainly fuel oil and gasoil, about 5,000 b/d.
    - Replace the last sentence with: "The partly restarted site has made low-sulphur marine fuel and in 2026 exported mainly fuel oil and gasoil."

20. **SHOULD. 19.4, KP2, Card 2 and Q6.** Two problems here.
    - **Cross-lesson clash.** Lesson 17.4 (31 March 2020, Brent) says floating storage "barely paid". Lesson 19.4 (mid-April, WTI) says it paid "with room to spare". Both are true, because VLCC six-month rates fell from about $120,000 to about $86,000 a day while the contango widened. Say so, or the learner sees a contradiction.
    - **Landlocked WTI.** WTI delivers at landlocked Cushing. To store WTI at sea, the barrels must first be piped to the Gulf Coast.
    - Card 2 body, add: "Two weeks earlier the same ship cost about $120,000 a day (lesson 17.4). WTI is delivered at Cushing, so it must be piped to the Gulf before it can go on a ship."
    - Source: S&P Global Platts, 17 April 2020 ($14.96 first-to-sixth, $86,000/day); Reuters, March 2020 ($120,000/day).

21. **SHOULD. 19.4, KP2 and Q4/Q5.** Carry is now taught a fourth time (5.5, 17.4, 18.1 KP2, 19.4). Refocus 19.4 KP2 on how to value a lease.
    - New KP2: "Value a lease against its fee. A 1 mb tank at $0.40/bbl a month costs $4.8m a year whatever the curve does, so the trader needs the expected contango, plus the chance to trade around it, to beat that **fixed cost**."
    - Reuse Q4 with these numbers.

22. **SHOULD. 19.5, Card 2 (Metallgesellschaft, 1993), source.** A course page is a weak source.
    - Use "Culp and Miller, Journal of Applied Corporate Finance, 1995; Reuters, 1994". The facts (about 160 mb, up to 10 years, losses over $1bn) match.

23. **SHOULD. 19.2, mc and scenario answers.** Option A is the longest in 6 of 10 questions, against a guide limit of about a third. Pad the distractors or shorten A.
    - Q3 A: "You lose the offtake, the main prize".
    - Q6 D: "Sell futures on the other $350m of value".
    - Q8 B: "It pays a higher rate on the cash balance".
    - 17.2 and 18.1 are at 5 of 10 and need the same treatment.

24. **SHOULD. 18.4, Q1 (mc), prompt.** KP1 stresses that sulphur blends by mass, but the prompt gives plain percentages.
    - Prompt: "You blend 80% by mass of a 0.30% sulphur fuel with 20% by mass of a 1.30% sulphur fuel. What is the blend's sulphur?"

25. **SHOULD. 18.1, KP4; and 18.2, KP4.** Roll risk and "arbs close themselves" repeat 12.2 and 4.4.
    - 18.1 KP4: lead with the step up. "Choose **when** to roll: rolling early in a widening contango, or late into a squeeze, is itself a spread trade the junior is accountable for."
    - 18.2 KP4: lead with the "on the water" check, which is the new and valuable part.

## Missing topics

- **Product control and month-end.** Who owns the official P&L, independent price verification (IPV), reserves (bid-offer, liquidity, model), the daily sign-off, and why desk P&L and official P&L break.
- **P&L budget and capital.** How a book's P&L target, its funding and capital charges, and the bonus pool link together. Juniors are judged on net P&L after these charges.
- **Gas, LNG and power strategies.** The strategy section is oil and metals only. At least one lesson should cover LNG destination arbs (JKM against TTF less shipping), gas storage valued as a spread option, and spark spreads, all of which the guide's scope includes.
- **Quality arbs and inter-benchmark spreads.** For example Brent/Dubai EFS, the HO/gasoil spread, and EFP or DFL as trades in their own right, not only as hedges.
- **Options as a strategy.** Buying or selling volatility around known events, and why the physical seller is usually short options it never priced.
- **Credit risk transfer in structuring.** Risk participations sold to banks and credit insurance on prepays and term sales, including how much of the exposure a house actually keeps. LMA PXF and ISDA documents are worth a mention.
