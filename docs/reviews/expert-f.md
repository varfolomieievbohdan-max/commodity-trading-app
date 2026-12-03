# Expert review F: Junior Trader sections (17 P&L and the book, 18 Strategies, 19 Structuring)

Reviewer: former base metals trader and structured commodity finance head (London, Houston), now interviewing graduates for trading houses.

## Score: 7.5 / 10 for content

These lessons are a real step up from sections 1 to 16. The maths is clean: I re-did every worked calculation and every numeric answer by hand and found no arithmetic errors. The desk logic is mostly right, and the 2026 cases check out against their sources: Hormuz Dated/futures spread, USGC-UKC freight, the Kpler TC14 arb, the ARA diesel crack, Antofagasta TCs, Wilhelmshaven, and SOFR at 3.93% in November 2026. The serious problems are:
- one outdated LME warehouse rule, which also contradicts lesson 14.5;
- a few wrong dates or superlatives;
- one question with two defensible answers;
- a handful of spots where the wording would make an experienced interviewer wince: "seller picks warrant" repeated from 14.5, roll "cost", and the WTI floating storage claim that clashes with 17.4.

Counts: **8 MUST**, **22 SHOULD**.

## Fixes

1. **MUST, 18.5, key point 4 (index 3).** It says metal in a long queue "keeps paying **rent** until it leaves". That is outdated. Since the LME warehouse reforms, queue-based rent capping (QBRC) halves the rent after 30 days in the queue. Once the queue passes the threshold (50 days at first, raised to 80 days from 2020), the warehouse may charge no rent for the excess. Lesson 14.5 already says the LME "later capped rent", so this lesson contradicts it.
   Replace with: "Warrants are not all equal. The buyer cannot choose the brand or shed, so it may get metal in the wrong place. Metal in a long **load-out queue** is worth less than free metal: it is locked up for months, and the owner pays rent until the LME's **rent cap** stops the charges and must finance it all the while."
   Source: LME press release "LME proceeds with warehouse reform proposals", 2019 (QBRC threshold 50 to 80 days); Reuters via Yahoo, "LME finalises warehouse rent caps to tackle queues" (rent halved after 30 days, none after 50).

2. **MUST, 18.5, card 4 (index 3, figure "Queues cut a warrant's value").** "A 300-day queue at $0.50/t/day costs $150/t in rent" ignores the rent cap.
   Replace body with: "Illustrative. A 300-day queue ties up $10,000/t of metal for ten months: at 4% that is about $330/t of financing, plus rent until the LME rent cap applies. Free metal elsewhere at a $40/t premium is far cheaper."
   Check: 10,000 × 4% × 300/365 = $329. Update the figure labels to match.
   Source: as fix 1.

3. **MUST, 18.5, question 12.** Same error. The answer depends on 300 days of rent.
   Replace prompt with: "A warrant sits in a shed with a 300-day load-out queue. Your metal is worth $10,000/t and you fund at 4% a year. Free metal elsewhere costs LME plus $40/t. Which is cheaper?"
   Keep the options. Change why to: "Ten months of financing alone is about $330/t (10,000 × 4% × 300/365), far more than a $40/t premium, and you wait for the metal."
   Source: as fix 1.

4. **MUST, 18.5, question 13 (fill).** "While metal waits in the load-out ____, its owner keeps paying rent." This is wrong after the rent cap.
   Replace with: "Metal waiting in a long load-out ____ is worth less than free metal, because it cannot be used for months."
   Answer "queue", same bank. Why: "The metal is financed but unusable until it leaves the shed, so long queues cut a warrant's value."
   Source: as fix 1.

5. **MUST, 18.5, card 3 (index 2, copper squeeze).** "The widest in over 25 years" understates the event. The cash-3M spread hit a **record** $1,103.50/t on Monday 18 October 2021. The "free stocks down more than 90% in two months" figure could not be verified as stated. Reports gave on-warrant stocks at a 47-year low.
   Replace first sentence with: "With on-warrant LME copper stocks at a 47-year low, the cash-3M backwardation hit a record $1,103.50/t on 18 October 2021."
   The second sentence (0.5% cap, Notice 21/202 dated 19 October) is correct.
   Source: Bloomberg via BNN Bloomberg, October 2021; LME Notice 21/202, 19 October 2021.

6. **MUST, 18.1, question 12.** Option D, "Nothing, as the two legs offset", is defensible. The roll trade itself books zero P&L on the day: both legs are done at market. The $240,000 is the roll-down given up if the curve stays unchanged.
   Change prompt to: "You are short 200 January Brent lots as a hedge for stored crude. You roll: buy January at $81.20 and sell February at $80.00. If the curve does not move, how much does the new hedge give up by the time February is prompt?"
   Replace D with "$120,000, half the spread". Keep why.
   Also change card 4 (index 3) row label "Cost" to "Given up if the curve stays flat".
   Source: hand check. The roll is executed at market, so day-one P&L is zero.

7. **MUST, 19.6, card 2 (index 1, Glencore 2022).** "In May 2022 Glencore pleaded guilty in the US and UK" is wrong for the UK. The US pleas were entered on 24 May 2022. The UK plea, seven counts at Southwark Crown Court, came on 21 June 2022.
   Replace first sentence with: "In May 2022 Glencore pleaded guilty in the US to bribery and market manipulation, and in June 2022 in the UK to seven counts of bribery. It agreed to pay up to about $1.5bn across the US, UK and Brazil."
   Source: UK SFO press release, 21 June 2022; US DOJ, 24 May 2022.

8. **MUST, 18.4, card 5 (index 4, ARA fuels).** "A Dutch policy rule ... took effect in April 2023" is wrong. The ILT says the policy rule took effect on **15 August 2022**, and companies were complying from the end of May 2023. The 2018 facts are correct: 44 tankers, diesel about 300 times the EU sulphur limit, manganese up to 30 times.
   Replace second sentence with: "A Dutch policy rule capping sulphur, benzene and manganese in road fuels exported to low and middle income countries took effect in August 2022 and was fully complied with by mid-2023; Belgium followed in 2024."
   Source: ILT, "Policy rule on the quality requirements for fuels intended for export" and ILT news 14 November 2023; Public Eye press release 10 July 2018.

9. **SHOULD, 18.4, question 16 (tf).** For the same reason as fix 8, change to: "Since 2022 a Dutch rule limits sulphur, benzene and manganese in road fuels exported to low and middle income countries."
   Answer True. Why: "The ILT policy rule took effect in August 2022, and Belgium adopted similar rules in 2024."
   Source: ILT, as fix 8.

10. **SHOULD, 18.4, key point 5 (index 4).** This matches fix 8. "export rules now cap..." is fine, but add "(Netherlands from 2022, Belgium from 2024)" so the dates are consistent across the card and question.

11. **SHOULD, 19.4, key point 2 (index 1), card 2 (index 1) and question 6.** These contradict 17.4. Lesson 17.4 card 5 and question 15 teach that floating storage "barely paid" at the end of March 2020: Brent June/Dec $11.28 against VLCC cost of about $10.80. Lesson 19.4 says the curve "paid for the ship with room to spare". Both are true on their own dates, because VLCC six-month rates fell from about $120,000/day to about $86,000/day by 17 April while the contango widened. But a learner gets opposite messages. Also, WTI at Cushing is landlocked and cannot be loaded onto a VLCC directly.
   Key point 2, replace the last sentence with: "By mid-April 2020 the contango had widened so far that even **floating storage** paid well, though two weeks earlier it had barely covered the ship."
   Card 2, add to body: "Two weeks earlier, at about $120,000 a day, the same trade barely paid (lesson 17.4). Cushing barrels need a pipeline to the Gulf before they can go on a ship."
   Question 6: change "the WTI contango" to "the crude contango".
   Source: S&P Global Platts, 17 April 2020 ($14.96, $86,000/day, about $57/t); Reuters, 31 March 2020 ($11.28, about $120,000/day, $10.80/bbl).

12. **SHOULD, 18.5, card 2 (index 1, copper cash-and-carry).** "If the contango narrows to under $150/t, the trade stops paying" is misleading. Once both legs are fixed, later narrowing does not change the locked margin.
   Replace body with: "Illustrative. The margin is locked when both legs are done. At entry, a contango under $150/t would not cover the carry."
   Source: hand check.

13. **SHOULD, 18.5, key point 1 (index 0).** This nearly repeats lesson 14.5's last key point word for word ("buy at one premium, sell at a higher one, net of freight, finance and storage"). "Premiums are hard to hedge" is also too absolute: CME lists US Midwest aluminium and Rotterdam duty-paid premium futures.
   Replace with: "A physical metal price is **LME plus a premium**. With the LME leg hedged, the trader's risk is the **premium**. Only a few premiums, such as US Midwest and Rotterdam duty-paid aluminium, have futures, and those are thin, so most premium risk is managed by matching buys and sells, not hedged."
   Source: CME Group contract listings (Aluminum MW US Transaction Premium Platts, Aluminium European Premium Duty-Paid).

14. **SHOULD, 18.5, question 11.** Option B, "The LME allocates by lottery", is close enough to the truth to cause argument. LMEsword, not the buyer, allocates delivered warrants to longs.
   Replace B with: "Buyers bid for the warrants they want".
   Source: CRU Aluminum Market Update, "AMU 101: buying physical metal on the LME".

15. **SHOULD, 18.1, card 3 (index 2).** The body says "the outright trader lost ten times as much". The spread trader made money, so "ten times as much" does not compare like with like.
   Replace with: "Illustrative. The spread trader was right about tightness and made $50,000 in a falling market; the outright long lost $500,000."

16. **SHOULD, 17.1, key point 4 (index 3).** "Trading houses usually carry stock at fair value less costs to sell" is true for IFRS reporters using the IAS 2 broker-trader exemption, such as Glencore marketing and Trafigura. US GAAP reporters (many Houston houses) generally use lower of cost and net realisable value.
   Replace second sentence with: "Under IFRS, houses that act as **broker-traders** may carry stock at **fair value less costs to sell**, so a wrong differential can hide a loss. US GAAP firms mostly use lower of cost and net realisable value."
   Question 10: change "usually" to "under the IFRS broker-trader rule".
   Source: IAS 2 paragraphs 3(b) and 5; ASC 330.

17. **SHOULD, 17.1, key point 3 (index 2).** "Checked by risk, never set by the trader alone" is right in spirit. The desk term the learner will hear is **independent price verification (IPV)** by product control or middle office. For illiquid diffs, traders often propose marks, which IPV then tests.
   Replace the last clause with: "...and tested by **product control** through independent price verification (IPV), never left to the trader alone."
   Question 8's why should match.
   Source: standard desk practice (Basel prudent valuation and IPV); no web source needed.

18. **SHOULD, 17.2, key point 3 (index 2).** Add the accounting point an interviewer would probe. Under IFRS 9 (B5.1.2A), a day-one gain that rests on unobservable inputs, such as a desk diff mark with no quotes, cannot be booked straight away. It is deferred.
   Append: "If the mark is not observable in the market, accounting may defer the day-one gain."
   Source: IFRS 9 paragraph B5.1.2A; IFRS 13 paragraph 60.

19. **SHOULD, 18.2, card 3 (index 2).** This card hedges a US Gulf diesel purchase with ICE gasoil, which is fine as a simplification. On a real desk the US leg is usually hedged in NYMEX ULSD (HO), and the arb is traded as the **HO/gasoil spread ("HOGO")**. Graduates are asked about this in interviews.
   Add to body: "Many desks hedge the US leg in NYMEX ULSD instead and trade the HO/gasoil spread (the 'HOGO')."

20. **SHOULD, 19.2, card 5 (index 4, Chad).** "Cutting the rate from 7.5% to Libor plus 2%" mixes a margin with an all-in rate. Reports describe the cut as from 7.5% to 2%, the margin over Libor.
   Replace with: "...stretching maturity to 2030 and cutting the margin over Libor from 7.5% to 2%."
   Source: AFP via The Citizen, June 2018 ("reduced from 7.5% to 2%"); Reuters, February 2018; IMF Country Report 18/260 (lower rate, Libor floor 1%).

21. **SHOULD, 19.2, question 11, and card 4 (index 3).** "$2m interest" is really the interest **margin**. The SOFR part pays for the trader's own funding. Calling it "interest" will mislead graduates in a structured finance interview.
   Change option A to "$2m interest margin, $4m marketing" and B to "$4m interest margin, $2m marketing". Change C and D to match.
   Why: "5% over SOFR on $40m is $2m of margin above funding cost. 10 mb at $0.40 is $4m."

22. **SHOULD, 18.4, question 1.** Add "by mass" ("You blend, by mass, 80% of..."). Sulphur is linear by mass, and key point 1 makes that exact point.

23. **SHOULD, 18.4, card 1 (index 0, how specs blend).** The most common real VLSFO blending failure since 2020 is **stability and compatibility**: total sediment and asphaltene drop-out when paraffinic LS resid meets HSFO. Sulphur and viscosity are not the main risk.
   Add a row: `["Stability", "Not additive: mixing paraffinic and asphaltenic fuels can make sludge; test total sediment"]`.
   Source: ISO 8217 (total sediment potential); industry experience after IMO 2020.

24. **SHOULD, 19.3, card 6 (index 5).** Units and exact figure. TCs are per dry metric tonne. Reuters reported tender results of minus $310 (Centinela) and "minus $330s" (Los Pelambres).
   Change value to "≈ −$310/dmt" and title to "Antofagasta tender TCs, October 2026". Lesson 14.3 already gives the Fastmarkets spot index at −$272.20/t, and this keeps the two consistent.
   Source: Reuters via Kitco, 16 October 2026.

25. **SHOULD, 17.5, question 14; 18.3, question 9; 18.2, question 11.** These test recall of a headline number, not the skill the key point teaches. The content guide says questions must test what the point teaches.
   - 17.5 Q14, replace with: "Unipec lost money for months before its president was suspended. What does the case teach?" A: "Risk must watch positions independently of the trader's view". Wrong options: "Futures cannot hedge physical crude", "State-owned traders cannot take positions", "Losses only matter once realised".
   - 18.3 Q9, replace with: "Diesel cracks hit a record while gasoline is average. Which crude will refiners bid up most?" A: "Middle-distillate-rich grades".
   - 18.2 Q11: keep, but reword to "In October 2026, which input shut the US Gulf to Europe diesel arb?" with options Freight / Diesel price at origin / Rotterdam diesel price / Port costs.

26. **SHOULD, answer-length giveaways.** The right answer is the strictly longest option in 6 of 10 MC/scenario questions in 19.2 (Q3, Q4, Q6, Q8, Q14, Q15) and in 5 of 10 in 17.2 (Q8, Q9, Q12, Q13, Q15) and 18.1 (Q4, Q6, Q10, Q14, Q15). The guide allows about a third. Trim the right answer or lengthen distractors in at least two questions per lesson.
   Example, 19.2 Q14: A "Pipeline exports to Ceyhan stopped"; C "Traders cancelled their offtake contracts".
   Source: count from the JSON.

27. **SHOULD, 18.5, key point 3 (index 2) and question 10.** The dominant-holder lending rule repeats lesson 14.7 key point 4. Make this point add the October 2021 detail instead: "From October 2021, holders of 80% or more of warrants and cash must lend at no more than 0.25% of the previous cash price, and tom-next backwardation is capped at 0.5%."
   Source: LME Notice 21/202, 19 October 2021.

28. **SHOULD, 17.4, card 5 (index 4).** This is correct as written: Reuters, 31 March 2020, $11.28 June/Dec and about $120,000/day = $10.80/bbl; Kpler about 180 mb in the week of 11 May 2020 per S&P Global Platts. Add one clause so the link to 19.4 is explicit: "Two weeks later, cheaper ships and a wider contango made it pay well (lesson 19.4)."

29. **SHOULD, 18.6, card 4 (index 3).** "WTI Midland was most often the most competitive grade in its first year" is supported loosely. Reuters, June 2024, says WTI Midland set Dated Brent "more than half the time".
   Use that wording: "...and WTI Midland set the benchmark more than half the time in its first year."
   Source: Reuters via Kitco, 12 June 2024.

30. **SHOULD, 19.5, card 2 (index 1, Metallgesellschaft).** The figures are fine. Penn State gives 160 to 180 mb over 10 years and futures losses of almost $1.5bn. Tighten to: "...about 160 to 180 mb ... The parent closed the hedges at a loss of about $1.5bn." That makes the card match its own cited source.
   Source: Penn State EBF 301, Case Study 3.

## Checked and correct (no change needed)

- WTI May 2020 at −$37.63 and June at $20.43.
- Unipec: suspension on 27 December 2018; 4.65bn yuan, $687m, disclosed January 2019.
- Petro-Diamond: $320m loss, disguised as hedges, risk-system data altered, found during his mid-August absence.
- SOFR November 2026 average of 3.93%.
- EIA: Dated Brent more than $25 over futures in early April 2026.
- USGC-UKC 38 kt clean freight at $124.21/t on 24 March 2026, 185% above the five-year average.
- Kpler TC14: WS250 to over WS400, about $1/bbl closed, reopening near WS330.
- ARA diesel crack of $98 on 1 September 2026; June average $44.75.
- COMEX-LME premium of $2,716.83 to $18.18 on 30 to 31 July 2025.
- LME 0.5% tom-next cap.
- US LNG: about 130 cancellations since April 2020.
- Rosneft: 46.9 Mt and 20.1 Mt, up to $10bn.
- Kurdistan: March 2023 to September 2025.
- Chad: $1.45bn in 2014; restructured 2015 and 2018.
- Vertex: Mobile 88,000 b/d; Chapter 11 on 24 September 2024.
- Glencore takes over the Wilhelmshaven processing deal from Hartree, July 2026.
- All calculations in 17.x, 18.x and 19.x: P&L, VaR (1.65σ), carry, cracks (7.45, 42), blends, TC margins, ATM rule 0.4σ√T·S and straddle 0.8σ√T·S, cover ratios, repo haircut, hurdle.

## Missing topics

- **EFP and EFS**: how a physical Brent or WTI position and its futures hedge are swapped, a daily TA task.
- **Expected shortfall, VaR back-testing and stress limits** alongside VaR in 17.5. Lesson 12.6 only says VaR "says little about the worst days".
- **Month-end P&L sign-off**: desk P&L against product control P&L, reserves (bid/offer, liquidity, model) and why they move the reported number.
- **Risk participation and credit insurance in prepays**: banks taking unfunded participations, limited-recourse funding of the trader's slice, political risk insurance. This is how houses actually keep a $10bn prepay off their own risk.
- **Option greeks beyond delta for embedded options**: gamma (why the tolerance hedge must be re-done often) and vega (why the option gets dearer in a crisis).
- **Metals refined deals**: QP and premium risk on a cathode offtake, and the free-metal and payables gap in concentrate (payable 96.5% against recovery) as a trader margin source alongside TC/RC.

## Sources used

- LME press release 2019, "LME proceeds with warehouse reform proposals" (lme.com)
- Reuters via Yahoo, "London Metal Exchange finalises warehouse rent caps to tackle queues"
- LME Notice 21/202, 19 October 2021 (lme.com)
- BNN Bloomberg, "London Metal Exchange intervenes to calm the copper market", October 2021
- CRU Aluminum Market Update, "AMU 101: buying physical metal on the London Metal Exchange"
- Argus Media, "Cu plummets as US spares cathodes from tariff", 31 July 2025
- UK SFO press release, 21 June 2022, Glencore conviction on seven counts
- ILT (english.ilent.nl), policy on fuels for export; ILT news 14 November 2023
- S&P Global, "Belgium approves ban on low-quality fuel exports to West Africa", May 2024
- Public Eye press release, 10 July 2018
- S&P Global Platts, 17 April 2020 (WTI $14.96, VLCC $86,000/day); 14 May 2020 (Kpler 180 mb); 22 June 2020 (LNG cancellations, about 130 since April)
- Reuters via Yahoo, "Freight rate surge trims oil traders' profits despite wide contango", March 2020
- sofrrate.com, SOFR November 2026
- EIA Today in Energy, 24 April 2026
- Hellenic Shipping News / S&P Global, "Trans-Atlantic clean tanker rates surge", March 2026
- Kpler, "Diesel arbitrage: why freight has shut the Europe import window", 21 October 2026
- S&P Global, "European diesel margins surge as US supply crunch supports rally", 3 September 2026
- Reuters via Kitco, "Antofagasta nets its highest ever copper treatment charges", 16 October 2026
- Reuters via Hydrocarbon Processing, "Glencore wins processing contract for Germany's Wilhelmshaven oil refinery", July 2026
- Vitol press release, "Rosneft signs long-term contracts with Glencore and Vitol", March 2013
- Africanews / Reuters, February 2018; The Citizen / AFP, June 2018; IMF Country Report 18/260 (Chad)
- Argus Media, "Vertex Energy files for bankruptcy, seeks sale", 25 September 2024
- Bloomberg and Irish Times, September 2019 (Petro-Diamond)
- Euronews / Reuters, 25 January 2019; Caixin, 28 December 2018 (Unipec)
- Penn State EBF 301, Case Study 3: Metallgesellschaft
- Reuters via Kitco, 12 June 2024 (WTI Midland in Dated Brent)
