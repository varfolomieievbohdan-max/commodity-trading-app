"""Write categories 7 and 8 (delivery terms and contracts; documents and payment) into the content files."""
import json, sys
R = sys.argv[1]

def mc(prompt, right, wrong, why, t='mc'):
    opts = [right] + wrong
    return {'type': t, 'prompt': prompt, 'options': [{'key': k, 'text': o} for k, o in zip('ABCD', opts)], 'answer': 'A', 'why': why}
def sc(prompt, right, wrong, why): return mc(prompt, right, wrong, why, 'scenario')
def tf(prompt, ans, why): return {'type': 'tf', 'prompt': prompt, 'answer': 'True' if ans else 'False', 'why': why}
def fill(prompt, ans, bank, why): return {'type': 'fill', 'prompt': prompt, 'answer': ans, 'bank': bank + [ans], 'why': why}

LESSONS = [
 {'id': '7.1', 'title': 'Delivery terms: who does what', 'category': 7, 'keyPoints': [
  'The **delivery term** says where the seller hands over the cargo, who books the ship, who insures it, and where **risk** passes. Oil and LNG desks mostly use **FOB, CFR, CIF and DES/DAP**.',
  '**Incoterms 2020** are the ICC\'s standard definitions. Oil deals often use the majors\' **GT&Cs** (such as BP\'s), which define the same terms in more detail. They usually say Incoterms apply only where they do not conflict, so the GT&Cs win.',
  '**FOB**: the seller loads the buyer\'s ship. The **buyer charters** the vessel, pays freight and insures. Risk passes when the cargo is **on board** at the load port.',
  '**CFR**: the **seller charters** and pays freight to the discharge port, but risk still passes **at loading**. **CIF** is CFR plus insurance the seller buys for the buyer (Incoterms minimum: Institute Cargo Clauses C, 110% of value).',
  '**DES / DAP**: the seller delivers **at the discharge port**, so it carries cost and risk for the whole voyage. DES left Incoterms in 2010 (DAP replaced it) but lives on in oil and LNG contracts.',
  'The term decides **who faces whom on laytime**: on FOB the buyer\'s ship meets the seller\'s load terminal; on CFR, CIF and DES the seller\'s ship meets the buyer\'s discharge terminal.']},
 {'id': '7.2', 'title': 'Title, law and the contract', 'category': 7, 'keyPoints': [
  '**Risk** (who bears loss or damage) and **title** (who owns the cargo) can pass at different moments. Under most oil GT&Cs both pass at loading, but a contract can keep title with the seller **until it is paid**.',
  'A deal is the **recap** plus the **GT&Cs** it names. Where they clash, the recap usually wins. A long-form contract may follow, but the deal is already binding.',
  'Most oil and metals deals are under **English law**, with disputes at **London arbitration** or the English courts. US domestic deals often use **New York law**.',
  'Clauses Ops and TAs use every week: **laytime and demurrage**, **quantity and quality** (and who inspects), **payment and security**, **claims and time bars**.',
  'Protective clauses: **force majeure** (excuse for events outside control), **sanctions** (exit if a deal becomes unlawful), **limitation of liability** (no indirect losses) and **termination on default or insolvency**.']},
 {'id': '8.1', 'title': 'The bill of lading', 'category': 8, 'keyPoints': [
  'The **bill of lading (B/L)** is issued by the carrier at loading. It does three jobs: **receipt** for the cargo, **evidence of the contract of carriage**, and **document of title**.',
  'Because it is a document of title, the holder of an **original order B/L** can demand the cargo. Originals usually come as a **full set of three (3/3)**; one is enough to take delivery.',
  'An **order B/L** ("to order", or to the order of a bank) is passed down a chain by **endorsement**. A **straight B/L** names one consignee and cannot be traded.',
  'A **clean B/L** has no remarks about damage or shortage. Banks and buyers want clean B/Ls; a **claused** B/L can stop payment under an LC.',
  'The **B/L date** drives **pricing** (days around B/L), **payment** (e.g. 30 days after B/L) and **LC deadlines**. Backdating a B/L is fraud.',
  '**Electronic B/Ls** (essDOCS, Bolero, WAVE BL and others) avoid slow couriers. The UK\'s Electronic Trade Documents Act 2023 gives them the same legal standing as paper.']},
 {'id': '8.2', 'title': 'The document set and LOIs', 'category': 8, 'keyPoints': [
  'A typical oil **document set**: commercial invoice, **3/3 original B/Ls**, certificates of **quantity** and **quality**, certificate of **origin**, cargo manifest, and for CIF an **insurance certificate**. The contract lists what is required.',
  'Documents often travel slower than ships, especially in **chains** and short voyages. So sellers present a **letter of indemnity (LOI)** instead of originals and get paid against it.',
  'A **payment LOI** goes from seller to buyer: the seller promises it has title, will hand over originals, and will cover any loss. Some buyers ask for it to be **bank-countersigned**.',
  'A **delivery LOI** goes from the charterer to the shipowner, so the ship discharges without originals. It usually uses the **International Group of P&I Clubs\' standard wording**, and owners may ask for a bank countersignature. In a chain, each seller asks its own buyer for a matching LOI.',
  'An LOI is only as good as **the company behind it**. When a trader fails, its LOIs can be worthless, as banks found after Hin Leong collapsed in 2020.']},
 {'id': '8.3', 'title': 'Letters of credit', 'category': 8, 'keyPoints': [
  'A **documentary letter of credit (LC)** is a bank\'s promise to pay the seller when it presents **documents that comply** with the LC. It swaps buyer credit risk for **bank risk**.',
  'The parties: the **applicant** (buyer) asks its **issuing bank** to open the LC in favour of the **beneficiary** (seller). An **advising bank** passes it on; a **confirming bank** adds its own promise.',
  'Most LCs follow the ICC\'s **UCP 600**. Banks deal **in documents, not goods**, and apply **strict compliance**: a typo can be a discrepancy.',
  'Banks have up to **five banking days** after presentation to check documents. Unless the LC says otherwise, documents must be presented within **21 days after shipment** and before the LC **expires**.',
  'If documents are **discrepant**, the bank can refuse them. It may ask the buyer whether it will **waive** the discrepancies, but the buyer does not have to. In a falling market a buyer may use a small discrepancy to walk away or bargain.',
  'A **standby LC (SBLC)** works differently: the seller ships on open terms and only draws on the SBLC if the buyer **fails to pay**. Many oil deals use SBLCs.']},
]

MORE = {
 '7.1': [
  mc('Under FOB, who usually charters the ship?', 'The buyer', ['The seller', 'The load terminal', 'The seller\'s insurer'], 'FOB means the buyer brings the ship to the seller\'s load port.'),
  mc('Under CFR, where does risk pass from seller to buyer?', 'When the cargo is on board at loading', ['When the ship arrives at discharge', 'When the cargo is discharged', 'When the buyer pays'], 'CFR moves freight cost to the seller, but risk still passes at loading.'),
  mc('What does CIF add to CFR?', 'Insurance the seller buys for the buyer', ['The seller\'s risk until discharge', 'Customs clearance at destination', 'Demurrage at the discharge port'], 'Cost, Insurance and Freight: the seller insures, though risk passes at loading.'),
  mc('Under DES, who carries the risk during the voyage?', 'The seller', ['The buyer', 'The shipowner alone', 'The cargo insurer alone'], 'On a delivered term the seller owns the voyage risk until the cargo arrives.'),
  sc('You sell a crude cargo FOB. The buyer\'s ship arrives and waits 2 days for your terminal\'s berth. Who might claim demurrage from you?', 'The buyer, for its ship\'s waiting time', ['The shipowner, directly from you', 'Nobody, the buyer chartered the ship', 'The terminal, for berth fees'], 'On FOB the buyer\'s ship meets the seller\'s terminal, so the buyer can pass its demurrage to the seller under the sale contract.'),
  sc('You sell CIF Rotterdam. Mid-voyage the cargo is damaged in a storm. Who bears the loss?', 'The buyer, though it can claim on the CIF insurance', ['The seller, as it chartered the ship', 'The shipowner in every case', 'Seller and buyer half each'], 'Risk passed at loading. The buyer claims on the policy the seller had to buy for it.'),
  sc('A buyer wants the seller to carry the voyage risk and deliver at its refinery port, without chartering ships itself. Which term fits?', 'DES (or DAP)', ['FOB', 'FCA', 'EXW'], 'On a delivered term the seller handles shipping and delivers at the discharge port.'),
  tf('Under CFR, the seller pays the freight but risk passes at the load port.', True, 'Cost and risk split at different points: a classic exam trap.'),
  tf('Incoterms 2020 still include DES.', False, 'DES and DEQ were dropped in 2010 and replaced by DAP and DAT (now DPU). Oil and LNG contracts still use DES.'),
  tf('Where a contract uses BP\'s GT&Cs, their FOB definition can differ from Incoterms and wins.', True, 'Industry GT&Cs define the terms in detail and usually say they prevail over Incoterms.'),
  tf('Under CIF Incoterms 2020, the seller must buy the widest insurance cover (Institute Cargo Clauses A).', False, 'CIF only needs the minimum, Clauses C, for 110% of value. CIP needs Clauses A.'),
  tf('On a DES sale, laytime at the discharge port is between the seller\'s ship and the buyer\'s terminal.', True, 'The seller brings the ship, so delays at the buyer\'s berth fall under the sale contract\'s laytime.'),
  fill('On FOB, risk passes when the cargo is on ____ at the load port.', 'board', ['arrival', 'discharge', 'payment'], 'Incoterms 2020 FOB: risk passes when the goods are placed on board the vessel.'),
  fill('The ICC\'s standard delivery terms are called ____.', 'Incoterms', ['GT&Cs', 'UCP 600', 'Worldscale'], 'Incoterms are published by the International Chamber of Commerce; the current set is from 2020.'),
  mc('Which delivery term makes the seller carry the risk for the whole sea voyage?', 'DAP', ['CFR', 'CIF', 'FOB'], 'DAP (or DES in oil) delivers at destination. Under CFR and CIF risk passes at loading.'),
  sc('Your FOB buyer is late nominating its ship, and your terminal needs a name. What do you rely on?', 'The nomination deadline and remedies in the contract', ['The terminal\'s choice of ship', 'Your trader\'s memory of the call', 'Incoterms, which set the deadline'], 'Incoterms do not set nomination deadlines; the sale contract or GT&Cs do.'),
 ],
 '7.2': [
  mc('What is title?', 'Ownership of the cargo', ['Responsibility for damage', 'The right to charter the ship', 'The cargo\'s insurance cover'], 'Title is ownership; risk is who bears loss or damage.'),
  mc('Where the recap and the named GT&Cs say different things, which usually wins?', 'The recap', ['The GT&Cs', 'Incoterms', 'Whichever is older'], 'The recap holds the specific deal terms; GT&Cs fill the gaps.'),
  mc('Which law governs most international oil and metals deals?', 'English law', ['Swiss law', 'Singapore law', 'Delaware law'], 'Even deals done in Geneva usually choose English law and London arbitration.'),
  mc('A sanctions clause lets a party:', 'Suspend or exit a deal that becomes unlawful', ['Raise the price if sanctions rise', 'Skip KYC on known counterparties', 'Use any ship it likes'], 'Sanctions can change mid-deal; the clause gives a lawful way out.'),
  mc('A limitation of liability clause usually excludes:', 'Indirect and consequential losses, such as lost profit', ['Demurrage claims', 'Quality claims', 'Payment of the price'], 'Direct losses are paid; lost profits and knock-on losses usually are not.'),
  sc('A seller keeps title until it is paid, but risk passed at loading. The ship sinks before payment. Who bears the loss?', 'The buyer, because risk had passed', ['The seller, because it still owned the cargo', 'The shipowner in every case', 'The bank financing the cargo'], 'Risk and title split: loss follows risk, not ownership.'),
  sc('A port strike stops loading. Your supplier says force majeure. What does Ops check first?', 'The FM clause\'s definition, notice time limits and effects', ['Whether the price has gone up', 'Whether the ship is vetted', 'Whether the LC is confirmed'], 'Force majeure only works as the clause says, and notice deadlines are strict.'),
  sc('Your counterparty files for insolvency mid-deal. Which clause matters most?', 'Termination on insolvency or default', ['Laytime and demurrage', 'Quality and inspection', 'Governing law alone'], 'It lets you close out the deal and limit exposure.'),
  sc('The trader asks if a deal is binding before the long-form contract is signed. What is the usual answer?', 'Yes, once agreed and recapped, unless subjects are open', ['No, only the signed contract binds', 'Only if the price is fixed', 'Only once the ship is nominated'], 'Most deals bind at agreement; the long form records them.'),
  tf('Risk and title always pass at the same moment.', False, 'The contract sets each separately. They often pass together, but title can be kept until payment.'),
  tf('A seller can keep title until it is paid, to protect itself if the buyer fails.', True, 'Retention of title is a common seller protection.'),
  tf('A force majeure clause usually covers a rise in market prices.', False, 'Price moves are a normal business risk, not force majeure.'),
  tf('London arbitration is a common way to settle oil trading disputes.', True, 'It is private, specialist and widely enforceable abroad.'),
  fill('A clause that excuses a party when events beyond its control stop performance is called ____ majeure.', 'force', ['vis', 'act', 'event'], 'Force majeure; the contract lists the events and the notice rules.'),
  fill('The recap plus the ____ it names make up the contract.', 'GT&Cs', ['Incoterms', 'Q88', 'SOF'], 'General terms and conditions fill everything the recap leaves out.'),
  mc('Which clause decides how long you have to bring a claim?', 'The time bar', ['Force majeure', 'Governing law', 'The sanctions clause'], 'Miss the time bar and the claim is lost.'),
 ],
 '8.1': [
  mc('Which is NOT a function of the bill of lading?', 'Proof the cargo has been paid for', ['Receipt for the cargo', 'Evidence of the contract of carriage', 'Document of title'], 'The B/L says nothing about payment.'),
  mc('Who issues the bill of lading?', 'The carrier, or the master for it', ['The seller', 'The load terminal', 'The issuing bank'], 'The ship signs for what it loaded.'),
  mc('How many originals usually make up a full set of B/Ls?', 'Three', ['One', 'Two', 'Five'], 'A full set is usually 3/3; presenting one original is enough to take the cargo.'),
  mc('A B/L made out "to order" is passed to the next buyer by:', 'Endorsement and delivery', ['Emailing a copy', 'A new nomination', 'Asking the master to amend it'], 'The holder signs it over and hands it on.'),
  mc('A B/L with a remark like "drums dented" is:', 'Claused', ['Clean', 'Straight', 'Switched'], 'Any remark on the cargo\'s condition makes it claused, which banks usually reject.'),
  sc('A cargo prices on 5 days around B/L. Loading finishes a day later than planned, so the B/L is dated a day later. What is affected?', 'The pricing days, so the hedge must follow', ['Only the freight bill', 'Nothing, pricing is fixed at signing', 'Only the cargo insurance'], 'The B/L date anchors the pricing period.'),
  sc('The seller asks the master to date the B/L two days early so it fits the LC. What is this?', 'Fraud: B/Ls must show the true date', ['Normal practice in tight markets', 'A switch B/L', 'Acceptable if the buyer agrees by phone'], 'A false B/L date misleads banks and buyers and voids protection.'),
  sc('A straight B/L names Refinery X as consignee. Your trader wants to resell the cargo afloat. What is the issue?', 'A straight B/L cannot be endorsed to a new buyer', ['None, any B/L can be endorsed', 'The cargo must be reloaded', 'The bank must issue a new LC'], 'Only order B/Ls move down a chain by endorsement.'),
  tf('The holder of an original order B/L can demand the cargo from the ship.', True, 'That is what document of title means.'),
  tf('A copy of the B/L is enough for the ship to release the cargo.', False, 'Without an original, the owner wants an LOI before it discharges.'),
  tf('Banks usually reject claused B/Ls under an LC.', True, 'UCP 600 requires a clean transport document unless the LC says otherwise.'),
  tf('Electronic B/Ls have no legal standing in English law.', False, 'The Electronic Trade Documents Act 2023 gives qualifying electronic B/Ls the same standing as paper.'),
  fill('A B/L with no remarks about damage or shortage is called ____.', 'clean', ['claused', 'straight', 'original'], 'Clean B/Ls are what buyers and banks expect.'),
  fill('A B/L that names one consignee and cannot be traded is a ____ B/L.', 'straight', ['clean', 'order', 'switch'], 'It cannot be endorsed to anyone else, but under English law the named consignee must still present it to take the cargo.'),
  sc('Payment is due 30 days after B/L. Which date do you put in the payment tracker?', 'The B/L date plus 30 days, under the contract\'s day count', ['The NOR date plus 30 days', 'The invoice date plus 30 days', 'The arrival date plus 30 days'], 'Payment terms usually count from the B/L date, as the contract sets out.'),
  mc('Which document lets a buyer resell a cargo while it is still at sea?', 'An order B/L', ['A cargo manifest', 'A Q88', 'A certificate of origin'], 'Endorsing the order B/L passes title down the chain.'),
 ],
 '8.2': [
  mc('Which is usually NOT in an oil cargo\'s document set?', 'The vessel\'s Q88', ['Certificate of quality', 'Certificate of origin', 'Commercial invoice'], 'Q88 is for vetting the ship, not for payment.'),
  mc('Which document does the seller add because it sold CIF?', 'The insurance certificate', ['The certificate of quality', 'The B/L', 'The commercial invoice'], 'Under CIF the seller insures for the buyer, so it shows the cover.'),
  mc('Why do so many oil cargoes use LOIs?', 'Original documents often arrive after the cargo', ['LOIs are cheaper than B/Ls', 'Banks prefer them to originals', 'They replace the sale contract'], 'Chains and short voyages make paper slower than ships.'),
  mc('Who gives a payment LOI, and to whom?', 'The seller, to the buyer', ['The buyer, to the seller', 'The charterer, to the owner', 'The bank, to the terminal'], 'It lets the seller get paid without presenting originals.'),
  mc('Who gives a delivery LOI, and to whom?', 'The charterer, to the shipowner', ['The seller, to the buyer', 'The shipowner, to the receiver', 'The terminal, to the charterer'], 'It covers the owner for releasing cargo without an original B/L.'),
  sc('Your seller offers an LOI for payment. You have never traded with them and their credit is weak. What do you ask for?', 'A bank countersignature on the LOI', ['A second unsigned copy', 'A faster ship', 'A lower freight rate'], 'An LOI is only as strong as whoever stands behind it.'),
  sc('The ship arrives at discharge. The originals are stuck in a bank chain. What usually happens?', 'Discharge against a delivery LOI, as the contracts allow', ['The ship waits until the originals arrive, always', 'The terminal releases the cargo on a copy B/L', 'The cargo is sold to someone else'], 'This is daily practice in oil, using standard LOI wording.'),
  sc('Your buyer\'s required documents include a certificate of origin, but the inspector did not issue one. What do you do?', 'Get it issued before presenting, as payment needs the full set', ['Present without it and explain later', 'Replace it with the quality certificate', 'Ask the buyer to pay anyway'], 'A missing document can delay or stop payment.'),
  tf('A payment LOI includes the seller\'s promise to hand over the originals later.', True, 'And to cover the buyer for any loss caused by not having them.'),
  tf('An LOI from a strong, well-rated company carries no risk.', False, 'It still depends on that company staying solvent and honest.'),
  tf('The documents required for payment are set by the sale contract or the LC.', True, 'Ops prepares exactly the list the contract or LC asks for.'),
  tf('A delivery LOI is given by the receiver\'s bank to the terminal.', False, 'It goes from the charterer to the shipowner.'),
  fill('A promise to cover the other side for any loss from acting without original documents is a letter of ____.', 'indemnity', ['credit', 'protest', 'intent'], 'LOI: letter of indemnity.'),
  fill('The certificate of ____ shows where the cargo comes from.', 'origin', ['quality', 'quantity', 'insurance'], 'Needed for customs, sanctions checks and some contracts.'),
  sc('A seller\'s LOI states it has full title. Later you learn the same oil was pledged to two banks. What risk hit you?', 'Fraud: the LOI promise is only worth the issuer', ['Freight risk', 'Basis risk', 'Demurrage risk'], 'This happened in Singapore after Hin Leong failed in 2020.'),
  mc('Which document shows the quantity loaded, as measured by the inspector?', 'Certificate of quantity', ['Certificate of origin', 'Cargo manifest', 'Commercial invoice'], 'Quantity and quality certificates come from the independent inspector.'),
 ],
 '8.3': [
  mc('In an LC, the beneficiary is:', 'The seller, who gets paid', ['The buyer, who applies', 'The issuing bank', 'The confirming bank'], 'The LC is opened in favour of the seller.'),
  mc('What does a confirming bank add?', 'Its own promise to pay, on top of the issuing bank\'s', ['A check of the cargo\'s quality', 'Cheaper finance for the buyer', 'A longer expiry date'], 'Confirmation protects the seller if the issuing bank or its country fails.'),
  mc('Which rules do most documentary LCs follow?', 'UCP 600', ['Incoterms 2020', 'ISDA', 'Worldscale'], 'The ICC\'s Uniform Customs and Practice for Documentary Credits, 2007 revision.'),
  mc('Under UCP 600, how long does a bank have to examine documents?', 'Up to five banking days', ['One hour', 'Thirty days', 'Until the LC expires'], 'Article 14 sets a maximum of five banking days after presentation.'),
  mc('Unless the LC says otherwise, documents must be presented within:', '21 days after shipment', ['5 days after shipment', '90 days after shipment', '1 year after shipment'], 'UCP 600 Article 14(c), and always before the LC expires.'),
  mc('What does a standby LC (SBLC) do?', 'Pays only if the buyer fails to pay', ['Pays on every shipment', 'Replaces the B/L', 'Finances the seller\'s storage'], 'The seller trades on open terms with the SBLC as a safety net.'),
  sc('The LC says "Gasoil 10 ppm" but the invoice says "Gasoil 50 ppm". What might happen?', 'The bank may call it a discrepancy and refuse to pay', ['Nothing, banks check the cargo, not words', 'The bank pays and corrects the B/L', 'The LC is cancelled'], 'Strict compliance: documents must match the LC\'s terms.'),
  sc('Prices fell 20% after loading. The buyer finds a small typo in your documents. What risk do you face?', 'The buyer refuses to waive it, to walk away or bargain', ['None, typos never matter', 'The bank pays anyway, by rule', 'The ship must return to load port'], 'Discrepancies give buyers an option in a falling market.'),
  sc('The LC expires 10 March and the ship loads 12 March. What do you do before loading?', 'Ask the buyer to extend the LC', ['Ask the master to date the B/L 10 March', 'Load and present after expiry', 'Ask the bank to ignore the date'], 'Presentation after expiry is not covered.'),
  sc('Your buyer is in a country where banks have weak ratings. What protects you most?', 'An LC confirmed by a strong bank', ['An unconfirmed LC from its local bank', 'Open credit with a short tenor', 'A payment LOI from the buyer'], 'The confirming bank takes the issuing bank and country risk.'),
  tf('Under UCP 600, banks deal with documents, not goods.', True, 'They pay on compliant papers, whatever happened to the cargo.'),
  tf('A bank must pay if the cargo matches the contract, even if the documents do not match the LC.', False, 'Banks only look at documents. Discrepant papers can be refused.'),
  tf('A seller can still be paid on discrepant documents if the buyer waives the discrepancies.', True, 'The issuing bank asks the applicant, who may accept them.'),
  tf('Under UCP 600, LCs are revocable unless they say otherwise.', False, 'UCP 600 credits are irrevocable.'),
  fill('The buyer who asks its bank to open an LC is the ____.', 'applicant', ['beneficiary', 'issuer', 'confirmer'], 'Applicant (buyer) and beneficiary (seller).'),
  fill('A mismatch between the documents and the LC is a ____.', 'discrepancy', ['tolerance', 'deviation', 'claim'], 'Discrepancies let the bank refuse payment.'),
  mc('Which LC party usually checks the documents first, near the seller?', 'The advising or nominated bank', ['The shipowner', 'The inspector', 'The applicant'], 'The seller presents to the nominated bank, which checks them and forwards them to the issuing bank. An advising bank only passes the LC on.'),
 ],
}

EXTRAS = {
 '7.1': {
  '0': {'kind': 'figure', 'figure': 'incoterms-risk', 'title': 'Where risk passes', 'body': 'Under FOB, CFR and CIF the buyer carries the sea voyage risk. Under DES or DAP the seller does. Who pays freight is a separate question.'},
  '1': {'kind': 'case', 'title': 'Why oil writes its own rules', 'body': 'Incoterms were written for all goods. Oil needs more: laycan, nominations, laytime, measurement. So oil deals often name a major\'s GT&Cs. BP\'s 2015 General Terms are one of the most widely used sets.', 'source': 'ICC; BP Oil International GTCs 2015'},
  '2': {'kind': 'table', 'title': 'FOB: who does what', 'rows': [['Charters the ship', 'Buyer'], ['Loads the cargo', 'Seller'], ['Pays freight', 'Buyer'], ['Insures the voyage', 'Buyer'], ['Risk passes', 'On board at load port']], 'body': 'Typical split under FOB. Oil GT&Cs often move risk and title at the vessel\'s permanent hose connection rather than "on board".'},
  '3': {'kind': 'table', 'title': 'CFR and CIF side by side', 'rows': [['Charters and pays freight', 'Seller (both)'], ['Buys insurance', 'Buyer (CFR) / Seller (CIF)'], ['CIF minimum cover', 'Clauses C, 110% of value'], ['Risk passes', 'On board at load port (both)']], 'body': 'The seller pays for the voyage but does not carry its risk. That gap is why CIF insurance is bought for the buyer.'},
  '4': {'kind': 'case', 'title': 'LNG sold DES', 'body': 'Many LNG contracts into Japan, Korea and Europe are DES: the seller ships the LNG and delivers at the buyer\'s regas terminal. Portfolio sellers like Shell or TotalEnergies like DES because they control the ships and can divert cargoes.', 'source': 'GIIGNL'},
  '5': {'kind': 'math', 'title': 'Who claims from whom', 'rows': [['FOB sale, buyer\'s ship waits at our berth', 'Buyer claims from us'], ['CFR sale, our ship waits at buyer\'s berth', 'We claim from buyer'], ['Our ship\'s owner', 'Claims from us under the charter'], ['Gap if terms differ', 'Ours to keep or pay']], 'body': 'Illustrative. The delivery term decides who meets whom, and so who chases whom for demurrage.'},
 },
 '7.2': {
  '0': {'kind': 'figure', 'figure': 'risk-title', 'title': 'Risk and title can split', 'body': 'Risk and title usually pass together at loading, but some sellers keep title until paid. Then, between the two, the buyer bears loss of a cargo it does not own yet.'},
  '1': {'kind': 'example', 'title': 'How the pieces fit', 'rows': [['Recap', 'Price, quantity, laycan, ports, payment'], ['GT&Cs', 'Laytime rules, claims, liability, law'], ['Long-form contract', 'Records the whole deal, if used'], ['Conflict', 'Recap usually prevails']], 'body': 'Illustrative. Ops works from the recap first, then the GT&Cs for everything it does not say.'},
  '2': {'kind': 'case', 'title': 'Swiss desks, English law', 'body': 'A Geneva trader selling Nigerian crude to an Indian refiner will usually agree English law and London arbitration. Courts and arbitrators worldwide know English commercial law, and awards can be enforced in over 170 countries under the New York Convention.', 'source': 'UNCITRAL'},
  '3': {'kind': 'table', 'title': 'Clauses you will open weekly', 'rows': [['Laytime and demurrage', 'Who pays for waiting'], ['Quantity and quality', 'Whose figures count'], ['Payment and security', 'When and how we get paid'], ['Claims and time bars', 'How long we have to claim']], 'body': 'These four cover most daily questions from the trader and the counterparty.'},
  '4': {'kind': 'case', 'title': 'Force majeure in a pandemic', 'body': 'In February 2020 China\'s CNOOC declared force majeure on some LNG import contracts as Covid-19 cut demand. Shell and TotalEnergies rejected the notices. Whether FM works depends on the exact clause, not on how bad things look.', 'source': 'Reuters, 2020'},
 },
 '8.1': {
  '0': {'kind': 'figure', 'figure': 'bl-functions', 'title': 'One paper, three jobs', 'body': 'Receipt for the cargo, evidence of the carriage contract, and title to the goods. The third job is why originals matter so much.'},
  '1': {'kind': 'example', 'title': 'Who holds the originals', 'rows': [['Day 0', 'Master signs 3/3 originals at loading'], ['Day 2', 'Seller presents them to its bank under the LC'], ['Day 9', 'Buyer\'s bank releases them to the buyer'], ['Day 12', 'Buyer shows one original to take the cargo']], 'body': 'Illustrative. In a chain, the same set may pass through several banks and traders.'},
  '2': {'kind': 'table', 'title': 'Order or straight', 'rows': [['"To order" / "to order of X Bank"', 'Can be endorsed down a chain'], ['Named consignee only', 'Straight B/L, not tradable'], ['Endorsed in blank', 'Holder can take delivery']], 'body': 'Traders want order B/Ls so cargoes can be resold afloat.'},
  '3': {'kind': 'case', 'title': 'Clean means clean', 'body': 'A remark such as "cargo discoloured" on the B/L can make a bank refuse to pay under an LC, even if the buyer is happy with the oil. That is why sellers push for clean B/Ls and inspectors\' reports are checked before signing.'},
  '4': {'kind': 'case', 'title': 'Backdated bills', 'body': 'Backdating B/Ls to fit a pricing period or LC deadline is a classic fraud. English courts treat a falsely dated B/L as a misrepresentation, and a shipowner that knowingly signs a misdated B/L loses its P&I cover for the resulting claims.', 'source': 'UK P&I Club guidance'},
  '5': {'kind': 'number', 'value': '2023', 'title': 'Electronic B/Ls gain full legal standing in English law', 'body': 'The UK Electronic Trade Documents Act came into force on 20 September 2023. Qualifying electronic B/Ls can now be possessed and endorsed like paper ones.', 'source': 'UK Government, 2023'},
 },
 '8.2': {
  '0': {'kind': 'example', 'title': 'A crude cargo\'s document set', 'rows': [['Commercial invoice', 'Seller'], ['3/3 original B/Ls', 'Master'], ['Quantity and quality certificates', 'Inspector'], ['Certificate of origin', 'Chamber of commerce or authority'], ['Insurance certificate (CIF)', 'Insurer']], 'body': 'Illustrative. The contract or LC lists the exact set.'},
  '1': {'kind': 'figure', 'figure': 'paper-vs-ship', 'title': 'Paper is slower than ships', 'body': 'Originals pass through several banks and traders. A short voyage can finish long before they arrive, so the seller is paid against an LOI instead.'},
  '2': {'kind': 'table', 'title': 'What a payment LOI promises', 'rows': [['Seller has good title', 'Warranty'], ['Originals will follow', 'Undertaking'], ['Any loss will be covered', 'Indemnity'], ['Bank countersign', 'Optional, if asked']], 'body': 'Standard wording. Most majors\' GT&Cs include a form to use.'},
  '3': {'kind': 'case', 'title': 'Delivery without originals', 'body': 'Shipowners release cargo without original B/Ls only against an LOI, usually on the International Group of P&I Clubs\' standard wording. If the wrong party takes the cargo, the owner claims under the LOI.', 'source': 'International Group of P&I Clubs'},
  '4': {'kind': 'case', 'title': 'Hin Leong', 'body': 'Singapore\'s Hin Leong collapsed in April 2020 owing 23 banks about $3.85bn. Some cargoes behind its financing did not exist or were pledged twice. In November 2024 founder OK Lim was sentenced to 17.5 years for cheating HSBC and abetting forgery; on appeal in 2026 the term was cut to 13.5 years.', 'source': 'Singapore Police Force, 2024; Singapore High Court, 2026'},
 },
 '8.3': {
  '0': {'kind': 'figure', 'figure': 'lc-flow', 'title': 'How an LC pays', 'body': 'The buyer\'s bank promises to pay. The seller ships, presents compliant documents, and is paid by the bank, not the buyer.'},
  '1': {'kind': 'table', 'title': 'Who is who in an LC', 'rows': [['Applicant', 'Buyer'], ['Issuing bank', 'Buyer\'s bank, makes the promise'], ['Beneficiary', 'Seller'], ['Advising bank', 'Passes the LC to the seller'], ['Nominated bank', 'Where the seller presents; checks and may pay'], ['Confirming bank', 'Adds its own promise']], 'body': 'One bank can play two roles, such as advising and confirming.'},
  '2': {'kind': 'case', 'title': 'Documents, not goods', 'body': 'In February 2023 Trafigura said nickel cargoes it had bought held lower-value material instead, and booked a charge of about $577m. A bank paying under an LC would have paid anyway if the papers complied. LCs protect against non-payment, not against what is in the container.', 'source': 'Trafigura, February 2023'},
  '3': {'kind': 'math', 'title': 'Counting the LC deadlines', 'rows': [['B/L date', '1 March'], ['Latest presentation (21 days)', '22 March'], ['LC expiry', '20 March'], ['Real deadline', '20 March, the earlier date']], 'body': 'Illustrative. Present by whichever comes first: 21 days after shipment or the LC expiry.'},
  '4': {'kind': 'number', 'value': '≈ 70%', 'title': 'of LC presentations are often said to be discrepant the first time', 'body': 'Bankers have long quoted figures between 60% and 75%. Most are small errors: spelling, dates, a missing signature. Each one gives the buyer a chance to delay.', 'source': 'Industry estimates, ICC Banking Commission'},
  '5': {'kind': 'table', 'title': 'LC or SBLC', 'rows': [['Documentary LC', 'Paid on every cargo, against documents'], ['Standby LC', 'Drawn only if the buyer defaults'], ['Rules', 'UCP 600 / ISP98'], ['Common in', 'Risky buyers / regular oil flows']], 'body': 'SBLCs cost less work per cargo, which suits repeat business.'},
 },
}

L = json.load(open(f'{R}/scripts/content/lessons.parsed.json'))
L = [l for l in L if l['category'] < 7]
for l in LESSONS:
    L.append({**l, 'rank': 'senior', 'questions': []})
json.dump(L, open(f'{R}/scripts/content/lessons.parsed.json', 'w'), ensure_ascii=False, indent=1)
json.dump({k: v for k, v in MORE.items() if k.startswith('7')}, open(f'{R}/data/more/cat7.json', 'w'), ensure_ascii=False, indent=1)
json.dump({k: v for k, v in MORE.items() if k.startswith('8')}, open(f'{R}/data/more/cat8.json', 'w'), ensure_ascii=False, indent=1)
e = json.load(open(f'{R}/data/extras.json'))
e.update(EXTRAS)
json.dump(e, open(f'{R}/data/extras.json', 'w'), ensure_ascii=False, indent=1)
print({k: len(v) for k, v in MORE.items()}, sum(map(len, MORE.values())))
