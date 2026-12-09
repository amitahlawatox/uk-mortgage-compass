// Lender-specific context is included only when it helps borrowers make a
// decision. Time-sensitive terms must be checked against a primary source.

export interface LenderContent {
  /** 2-3 sentence overview unique to this lender */
  overview: string;
  /** Key product features this lender is known for */
  keyFeatures: string[];
  /** Overpayment policy specific to this lender */
  overpaymentPolicy: string;
  /** What makes this lender different from others */
  whatMakesThemDifferent: string;
  /** Who this lender is best suited for */
  bestFor: string;
  /** Typical fixed rate products offered */
  typicalProducts: string[];
  /** Current primary lender guidance for a checked overpayment statement */
  overpaymentSource?: string;
  sourceChecked?: string;
  /** Lender-specific borrower questions, shown on the overpayment route only. */
  overpaymentQuestions?: { question: string; answer: string }[];
  additionalSource?: { label: string; url: string };
}

export const LENDER_CONTENT: Record<string, LenderContent> = {
  "barclays": {
    overview: "Barclays borrowers need to check the overpayment terms for their particular mortgage account. Its published customer rate sheet distinguishes standard fixed-rate deals, Premier Exclusive fixed rates and tracker products with an early repayment charge. The calculator below does not identify which of those applies to you.",
    keyFeatures: [
      "Standard fixed-rate products: published charge-free allowance of up to 10% of the outstanding balance each year",
      "Eligible Premier Exclusive fixed rates: published allowance of up to 25% per year",
      "Tracker products with an early repayment charge: published allowance of up to 25% per year",
      "The Flexible features and Early repayment sections of your offer control your own terms"
    ],
    overpaymentPolicy: "Barclays' customer rate sheet says its fixed-rate products generally permit overpayments of up to 10% of the outstanding balance each year without an early repayment charge. The published allowance is 25% for eligible Premier Exclusive fixed rates and for tracker products where an early repayment charge applies. Do not assume every tracker is unlimited. Your mortgage information sheet and offer set the actual allowance and charge period.",
    whatMakesThemDifferent: "Barclays publishes different allowance percentages for different product groups. Compare the limit in your offer with payments already made in the relevant allowance period; this calculator only estimates interest and term effects if the extra payments are accepted without a charge.",
    bestFor: "Existing Barclays borrowers with their mortgage offer and current balance to hand who want to test monthly or lump-sum overpayments before checking the product's allowance.",
    typicalProducts: ["Fixed rate", "Premier Exclusive fixed rate", "Tracker with ERC"],
    overpaymentSource: "https://www.barclays.co.uk/content/dam/documents/personal/mortgages/CoreRangeCustomerRateSheet.pdf",
    sourceChecked: "9 December 2026",
    overpaymentQuestions: [
      { question: "Does the 10% allowance apply to my Barclays deal?", answer: "It is the published allowance for standard fixed-rate products, but eligible Premier Exclusive fixed and tracker products with an early repayment charge have a published 25% allowance. Find your product and its Flexible features in your own offer before treating either percentage as your limit." },
      { question: "How should I use the calculator with a £200,000 balance?", answer: "As a simple illustration, 10% of £200,000 is £20,000 and £200 a month is £2,400 over 12 months. That arithmetic is not a Barclays allowance calculation: the balance date, product type, other overpayments and allowance period can change the amount left for you." },
      { question: "Will an overpayment shorten my term or lower my payment?", answer: "The model holds the scheduled payment steady to show a possible earlier payoff. Ask Barclays how your chosen overpayment will be applied to your mortgage account and whether your contractual payment will be recalculated. Check any early repayment charge before sending a lump sum." }
    ]
  },
  "nationwide": {
    overview: "Nationwide Building Society is a UK mutual that offers residential mortgages. Your overpayment allowance depends on when your mortgage product was reserved and the terms of that product. Use your mortgage offer and Nationwide's current guidance when planning an extra payment.",
    keyFeatures: [
      "Overpayment allowances vary by product and reservation date",
      "Nationwide says products reserved on or after 29 May 2013 generally allow 10% of the original loan amount per year",
      "Tracker products reserved on or after 2 May 2014 have an unlimited overpayment allowance",
      "Borrowing back from an overpayment reserve is available only on eligible older mortgages"
    ],
    overpaymentPolicy: "Nationwide's published table says products reserved on or after 29 May 2013 generally allow annual overpayments of up to 10% of the original loan amount without an early repayment charge. Tracker mortgages reserved on or after 2 May 2014 have an unlimited allowance; products reserved from 1 February 2001 to 28 May 2013 generally allow £500 a month. Standard Mortgage Rate and Base Mortgage Rate mortgages have an unlimited allowance. Borrow-back is a separate feature limited to eligible mortgages taken out before 4 March 2010 and shown in the mortgage offer. Check your own offer and Nationwide's guidance before acting.",
    whatMakesThemDifferent: "Nationwide publishes an allowance table by mortgage product and reservation date. That distinction matters: a 10% allowance on the original loan amount differs from 10% of today's outstanding balance. This calculator models possible interest savings but does not calculate your personal charge-free allowance or early repayment charge.",
    bestFor: "Nationwide borrowers who want to model an extra payment using their actual balance, rate and remaining term, then compare it with the allowance in their mortgage offer.",
    typicalProducts: ["Fixed rate", "Tracker", "Standard Mortgage Rate", "Base Mortgage Rate"],
    overpaymentSource: "https://www.nationwide.co.uk/mortgages/existing-mortgage-members/overpayments",
    sourceChecked: "9 December 2026"
  },
  "hsbc": {
    overview: "HSBC UK offers residential mortgages with fixed and tracker rates. Rates, fees and repayment terms depend on the product and the borrower's circumstances. Use your own mortgage illustration when comparing options.",
    keyFeatures: [
      "Fixed-rate overpayment allowance is based on the outstanding loan balance",
      "The annual allowance reset date depends on the account or fixed-rate start date",
      "Tracker mortgages permit unlimited overpayments without an early repayment charge",
      "HSBC says to assess each loan part separately when a mortgage has more than one part"
    ],
    overpaymentPolicy: "HSBC's current guidance says fixed-rate borrowers can overpay up to 10% of the outstanding loan balance each year without an early repayment charge. The allowance resets on the account opening date, or the fixed-rate start date after a rate switch. Tracker borrowers can make unlimited overpayments without an early repayment charge. Check your offer and each loan part before paying extra.",
    whatMakesThemDifferent: "HSBC's published guidance distinguishes fixed-rate and tracker overpayments. Its calculator does not include early repayment charges, so compare any proposed overpayment with the allowance and charge shown in your own offer.",
    bestFor: "HSBC borrowers checking an overpayment scenario against their own mortgage offer. This independent calculator does not assess product suitability or eligibility.",
    typicalProducts: ["Fixed rate", "Tracker"],
    overpaymentSource: "https://www.hsbc.co.uk/mortgages/mortgage-overpayment-calculator/",
    sourceChecked: "27 November 2026"
  },
  "halifax": {
    overview: "Halifax is the UK's largest mortgage lender by volume, part of Lloyds Banking Group. Known for consistent availability and straightforward products, Halifax serves first-time buyers, home movers and remortgagers through its extensive branch network and online platform. They process more mortgage applications than any other UK lender.",
    keyFeatures: [
      "UK's largest mortgage lender by volume — extensive processing capacity",
      "Cashback on completion available on selected products",
      "Shared Equity scheme available for new-build properties",
      "Speed Promise guarantees on mortgage application processing times"
    ],
    overpaymentPolicy: "Halifax permits overpayments of up to 10% of the outstanding balance per year on fixed-rate mortgages without early repayment charges. Their Standard Variable Rate mortgage allows unlimited overpayments at any time.",
    whatMakesThemDifferent: "Halifax's scale means they can process applications faster than many competitors. Their cashback offers on completion can offset moving costs, and their dedicated first-time buyer range makes them one of the most accessible lenders for new entrants to the property market.",
    bestFor: "First-time buyers wanting a straightforward application process, borrowers who value cashback on completion, and anyone who wants the security of the UK's largest mortgage lender.",
    typicalProducts: ["2-year fixed", "5-year fixed", "10-year fixed", "Tracker", "Shared Equity new-build"]
  },
  "lloyds-bank": {
    overview: "Lloyds Bank is one of the UK's oldest and most established banks, part of Lloyds Banking Group alongside Halifax and Scottish Widows. Lloyds offers a comprehensive mortgage range with competitive rates, particularly for existing banking customers. They are a major force in both residential and buy-to-let lending.",
    keyFeatures: [
      "Existing Lloyds current account holders may access preferential rates",
      "Lend a Hand mortgage allows family members to use savings as security",
      "Competitive buy-to-let products through specialist division",
      "Green Living Reward offers reduced rates for energy-efficient homes"
    ],
    overpaymentPolicy: "Lloyds allows overpayments of up to 10% of the outstanding balance per calendar year on fixed-rate products without incurring ERCs. Tracker and variable rate mortgages typically allow unlimited overpayments.",
    whatMakesThemDifferent: "Lloyds's Green Living Reward offers a rate reduction for borrowers buying or remortgaging energy-efficient properties. Their Lend a Hand product is popular with first-time buyers whose parents want to help without gifting a deposit outright.",
    bestFor: "Existing Lloyds customers, buyers of energy-efficient homes, first-time buyers with family financial support, and buy-to-let investors.",
    typicalProducts: ["2-year fixed", "5-year fixed", "Tracker", "Green Living", "Lend a Hand", "Buy-to-let"]
  },
  "santander": {
    overview: "Santander UK offers mortgages with fixed and non-fixed rates. Its overpayment limits depend on the type of deal you hold, so use your current mortgage offer and online account when planning an extra payment.",
    keyFeatures: [
      "A fixed-rate loan has a 10% overpayment allowance per calendar year",
      "Unused fixed-rate allowance cannot be carried into the next calendar year",
      "Non-fixed-rate mortgages allow unlimited overpayments without an early repayment charge",
      "The remaining allowance and any charge can be checked in Santander online banking"
    ],
    overpaymentPolicy: "Santander says you can overpay up to 10% of each fixed-rate loan in a calendar year without an early repayment charge. Unused allowance cannot be carried forward. Paying off the mortgage in full or making certain other changes may be treated differently, so check your offer and the remaining allowance in online banking. Santander says non-fixed-rate borrowers can overpay without an early repayment charge.",
    whatMakesThemDifferent: "Santander's allowance uses a January-to-December year; changing to a different deal during that year does not reset it. The lender explains that regular and one-off overpayments can be combined.",
    bestFor: "Santander borrowers comparing a planned overpayment with their remaining calendar-year allowance and any early repayment charge in their own account.",
    typicalProducts: ["Fixed rate", "Non-fixed rate"],
    overpaymentSource: "https://www.santander.co.uk/personal/mortgages/existing-customers/mortgage-overpayments",
    sourceChecked: "27 November 2026"
  },
  "atom-bank": {
    overview: "Atom bank describes its residential mortgages as fixed-term products. This independent calculator models the balance, rate and term you enter; it does not use a live Atom product rate or apply an overpayment allowance or early repayment charge.",
    keyFeatures: [
      "Atom's current FAQ says its annual overpayment allowance is up to 20% without an early repayment charge",
      "Atom calculates the allowance from the outstanding balance at the mortgage start date and each anniversary",
      "Customers can discuss regular or lump-sum overpayments and whether these reduce the term or monthly payment",
      "The mortgage offer sets the applicable charges and dates"
    ],
    overpaymentPolicy: "Atom's FAQ says customers can currently overpay up to 20% of their mortgage each year without an early repayment charge. Atom works out the maximum using the outstanding balance at the mortgage start date and each anniversary. For example, 20% of a £200,000 balance on an allowance reset date is £40,000; this is arithmetic, not an allowance for your account. Check your mortgage offer and ask Atom for your remaining allowance and any charge before paying extra. This calculator does not enforce lender limits.",
    whatMakesThemDifferent: "The allowance is based on the balance at a specified annual date, which may differ from today's balance. Check Atom's figure before comparing a planned lump sum with a monthly overpayment scenario.",
    bestFor: "Existing Atom borrowers exploring how an overpayment could affect their own mortgage, subject to their offer's terms.",
    typicalProducts: ["Fixed-term residential mortgages"],
    overpaymentSource: "https://www.atombank.co.uk/help/faqs/",
    sourceChecked: "30 November 2026"
  },
  "vida": {
    overview: "Vida's product-switch guidance describes a rolling 12-month overpayment window. That can matter more than the calendar year when a borrower combines monthly extras with a lump sum. This independent calculator models the payment pattern you enter but does not know your previous payments or personal charge-free limit.",
    keyFeatures: [
      "Vida's published product-switch information describes a 10% allowance in any rolling 12-month period",
      "A rolling 12-month period is different from a January-to-December calendar year",
      "The published page does not state the balance used to calculate an individual allowance",
      "A redemption fee may apply when a fixed-rate mortgage is repaid before the agreed end date"
    ],
    overpaymentPolicy: "Vida's product-switch information says overpayments of up to 10% can be made in any rolling 12-month period without a charge. It does not establish the precise allowance for every existing mortgage or the balance on which your limit is calculated. Check your mortgage offer and ask Vida to confirm your remaining allowance, the applicable 12-month window and any redemption fee before acting. The calculator does not add fees or enforce the limit.",
    whatMakesThemDifferent: "Vida's published product-switch wording uses a rolling 12-month period. A borrower planning a lump sum needs a record of extra payments made during the preceding year, not just payments since January. Vida must confirm the calculation base and remaining allowance for the actual account.",
    bestFor: "Existing Vida borrowers comparing an extra payment with keeping cash available, after confirming their own product terms.",
    typicalProducts: ["Fixed-rate product switches"],
    overpaymentSource: "https://www.vidahomeloans.co.uk/intermediaries/product-switch",
    sourceChecked: "9 December 2026",
    overpaymentQuestions: [
      { question: "When does Vida's allowance reset?", answer: "The product-switch page says up to 10% can be overpaid in any rolling 12-month period without a charge. That does not describe a 1 January reset. Ask Vida which payments fall into the rolling window for your mortgage before scheduling another one." },
      { question: "What if I pay £200 monthly and then add £5,000?", answer: "Twelve £200 extras plus a £5,000 lump sum total £7,400. The calculator can model their possible effect on interest, but it does not decide whether that £7,400 falls within your charge-free allowance. Earlier payments inside the rolling window also count, and Vida's public page does not state your personal percentage base." },
      { question: "Does this model include a redemption fee?", answer: "No. Vida explains that redeeming a fixed-rate deal early can trigger a fee. Compare any projected interest saving with the charge in your mortgage offer and ask Vida for a transaction-specific figure before changing your repayment plan." }
    ]
  },
  "danske": {
    overview: "Danske Bank is Northern Ireland's largest bank and a significant mortgage lender in the region, operating under the wider Danske Bank Group headquartered in Denmark. While primarily serving Northern Ireland, Danske offers competitive mortgage products including fixed rates, trackers and buy-to-let products through their branch network and intermediary channel.",
    keyFeatures: [
      "Northern Ireland's largest bank with deep local market knowledge",
      "Competitive fixed rates often beating mainland UK high-street lenders",
      "Dedicated local branch network across Northern Ireland",
      "Business banking customers may access preferential mortgage terms"
    ],
    overpaymentPolicy: "Danske Bank typically permits overpayments of up to 10% of the outstanding balance per year on fixed-rate products. Terms vary by product, so always confirm current overpayment limits directly with Danske Bank before making additional payments.",
    whatMakesThemDifferent: "As Northern Ireland's dominant lender, Danske Bank has unmatched local knowledge of the NI property market. Their rates are frequently competitive with or below mainland UK alternatives, making them the go-to lender for many Northern Irish buyers.",
    bestFor: "Northern Ireland property buyers and remortgagers, Danske Bank existing customers, and anyone buying property in NI who wants a lender with deep local market expertise.",
    typicalProducts: ["2-year fixed", "3-year fixed", "5-year fixed", "Tracker", "Buy-to-let"]
  },
  "virgin-money": {
    overview: "Virgin Money is a digital-first bank offering competitive mortgage products online and through intermediaries. Formed from the merger of Virgin Money and Clydesdale Bank, they have grown to become a significant mortgage lender known for straightforward products and competitive pricing, particularly in the 75-90% LTV range.",
    keyFeatures: [
      "Competitive rates in the 75-90% LTV bracket",
      "Fully digital application process — no branch visit required",
      "Offset mortgage available — use savings to reduce interest",
      "Cashback on completion for selected products"
    ],
    overpaymentPolicy: "Virgin Money allows overpayments of up to 10% of the outstanding balance per year on fixed-rate mortgages without ERCs. Their offset mortgage allows you to use savings to reduce interest charges without formally overpaying.",
    whatMakesThemDifferent: "Virgin Money's offset mortgage is one of their standout products — by holding savings in a linked account, borrowers effectively reduce their mortgage interest without losing access to their money. Their digital-first approach also means faster processing for straightforward applications.",
    bestFor: "Tech-comfortable borrowers who prefer a digital application, savers who want an offset mortgage, and borrowers in the 75-90% LTV range seeking competitive rates.",
    typicalProducts: ["2-year fixed", "5-year fixed", "Tracker", "Offset", "Buy-to-let"]
  },
  "natwest": {
    overview: "NatWest is one of the UK's Big Six banks, part of the NatWest Group alongside Royal Bank of Scotland and Ulster Bank. A major mortgage provider, NatWest offers products across the full LTV range with competitive rates for both residential and buy-to-let borrowers. Their digital mortgage application process has been significantly improved in recent years.",
    keyFeatures: [
      "Large Deposit Mortgage offers competitive rates at 60% LTV and below",
      "Family Deposit Mortgage allows parents to support without gifting",
      "Green Mortgage offers reduced rates for energy-efficient homes",
      "Existing NatWest current account holders may access loyalty rates"
    ],
    overpaymentPolicy: "NatWest permits overpayments of up to 10% of the outstanding balance per calendar year on fixed-rate mortgages without early repayment charges. Variable and tracker products typically allow unlimited overpayments.",
    whatMakesThemDifferent: "NatWest's Green Mortgage is increasingly popular, offering reduced rates for properties with high EPC ratings. Their Family Deposit Mortgage provides an alternative to gifted deposits, allowing parents to support their children's purchase while retaining ownership of their savings.",
    bestFor: "Existing NatWest customers, buyers of energy-efficient properties, first-time buyers with parental financial support, and borrowers with large deposits (40%+).",
    typicalProducts: ["2-year fixed", "5-year fixed", "10-year fixed", "Tracker", "Green Mortgage", "Family Deposit"]
  },
  "coventry": {
    overview: "Coventry Building Society is the UK's second-largest building society by assets, known for consistently offering some of the most competitive mortgage rates in the market. As a mutual owned by its members, Coventry reinvests profits into better rates rather than shareholder dividends, which is reflected in their regularly appearing at the top of best-buy tables.",
    keyFeatures: [
      "Frequently tops best-buy rate tables across multiple LTV brackets",
      "No arrangement fees on many standard products",
      "Member-owned mutual — profits go to better rates, not shareholders",
      "Strong intermediary presence — widely available through mortgage brokers"
    ],
    overpaymentPolicy: "Coventry Building Society typically allows overpayments of up to 10% of the outstanding mortgage balance per year on fixed-rate deals without early repayment charges. Contact Coventry directly for current terms on your specific product.",
    whatMakesThemDifferent: "Coventry BS is remarkable for the consistency of their competitive pricing. While other lenders occasionally appear in best-buy tables, Coventry is almost always there. Their low-fee, low-rate model makes them particularly attractive for remortgagers who want a clean, competitive deal without hidden costs.",
    bestFor: "Rate-sensitive borrowers who want the cheapest deal, remortgagers looking for low fees, and anyone who prefers dealing with a mutual rather than a shareholder-owned bank.",
    typicalProducts: ["2-year fixed", "3-year fixed", "5-year fixed", "Tracker", "Buy-to-let fixed"]
  },

  "accord": {
    overview: "Accord Mortgages is the intermediary-only lending arm of Yorkshire Building Society, one of the UK's largest building societies. Operating exclusively through mortgage brokers rather than direct to consumers, Accord offers competitive residential and buy-to-let products with underwriting that is often described as pragmatic and borrower-friendly. Their strong broker relationships mean faster processing for eligible cases.",
    keyFeatures: [
      "Broker-only lender — only accessible through an FCA-authorised mortgage broker",
      "Flexible income assessment including complex employment structures",
      "Buy-to-let products available for individual and portfolio landlords",
      "Part of Yorkshire Building Society — mutually owned with no shareholder pressure"
    ],
    overpaymentPolicy: "Accord Mortgages typically permits overpayments of up to 10% of the outstanding balance per year on fixed-rate products without early repayment charges. On tracker and variable-rate deals, unlimited overpayments are usually allowed. Always confirm current terms with your broker or Accord directly.",
    whatMakesThemDifferent: "Accord's exclusivity to the broker channel means their products are rarely compared directly against high-street lenders, yet they frequently offer rates competitive with the best in the market. Their underwriting approach tends to be more flexible for borrowers with non-standard income, making them a go-to choice for brokers with complex cases.",
    bestFor: "Borrowers working through a mortgage broker, those with complex income structures such as contractors or self-employed, and buy-to-let investors.",
    typicalProducts: ["2-year fixed", "5-year fixed", "Tracker", "Buy-to-let fixed", "Remortgage"]
  },
  "leeds": {
    overview: "Leeds Building Society is one of the UK's largest building societies, with over 150 years of history serving members across the UK. As a mutual organisation, Leeds Building Society is owned by its members rather than external shareholders, which allows it to focus on delivering competitive mortgage products and strong service. They offer a comprehensive range of residential mortgages with particular strength in higher LTV lending.",
    keyFeatures: [
      "Specialist products for first-time buyers including 95% LTV deals",
      "Shared ownership mortgages with competitive rates",
      "Holiday let mortgages — one of few lenders in this specialist niche",
      "Offset mortgages allowing savings to reduce interest charges"
    ],
    overpaymentPolicy: "Leeds Building Society typically allows overpayments of up to 10% of the outstanding mortgage balance per year on fixed-rate products without incurring early repayment charges. Tracker and variable-rate mortgage holders can usually overpay without limit. Check your specific mortgage offer document for your exact terms.",
    whatMakesThemDifferent: "Leeds Building Society stands out for its willingness to lend in specialist areas that larger banks avoid — most notably holiday let mortgages and shared ownership. Their mutual structure means policy decisions are made with members in mind, which often translates into more sensible underwriting decisions for borrowers in unusual situations.",
    bestFor: "First-time buyers with smaller deposits, shared ownership purchasers, holiday let investors, and savers interested in offset mortgages.",
    typicalProducts: ["2-year fixed", "5-year fixed", "Tracker", "Offset", "Holiday let", "Shared ownership"]
  },
  "precise": {
    overview: "Precise's residential mortgage guidance explains a practical difference between applications submitted before and after 28 September 2026: how an overpayment is applied can affect your actual balance and monthly payment. The calculator's shorter-term illustration assumes the scheduled payment stays level, so check which treatment applies to your account.",
    keyFeatures: [
      "Lump-sum and regular overpayments are described in Precise's residential customer guidance",
      "An early repayment charge may apply during the charge period shown in the mortgage offer",
      "Older applications may require an instruction for the payment to reduce the interest-bearing balance",
      "For applications on or after 28 September 2026, Precise says it recalculates and reduces the monthly payment after an overpayment"
    ],
    overpaymentPolicy: "Precise says residential borrowers can make regular or lump-sum overpayments, but an early repayment charge may apply during the charge period specified in their mortgage illustration and offer. Its public guidance does not establish a universal 10% charge-free allowance. For applications submitted before 28 September 2026, tell Precise if you intend an overpayment to reduce the interest-bearing balance. For applications on or after that date, Precise says it reduces the balance and recalculates the monthly payment.",
    whatMakesThemDifferent: "The application's submission date changes the overpayment instructions described by Precise. If your monthly payment is recalculated downward, the calculator's fixed-payment path may not match what happens unless you separately maintain your total monthly outlay.",
    bestFor: "Existing Precise residential borrowers checking their offer's charge period and the effect of regular or lump-sum extra payments.",
    typicalProducts: ["Residential repayment mortgage", "Residential interest-only mortgage"],
    overpaymentSource: "https://www.precisemortgages.co.uk/customers/existing-customers-support/our-products/residential-mortgages",
    sourceChecked: "9 December 2026",
    overpaymentQuestions: [
      { question: "Is there a universal charge-free overpayment amount?", answer: "Precise's residential customer guidance says a charge may apply during the relevant period and points borrowers to the illustration and offer. We found no universal allowance on that page, so this calculator does not apply one. Check the amount and dates on your own documents." },
      { question: "What changes for a mortgage submitted before 28 September 2026?", answer: "Precise says you need to confirm that the extra payment is intended to reduce the mortgage balance and the amount on which interest is charged. Without that instruction, the overpayment may not reduce the balance or change the monthly payment as this model assumes." },
      { question: "What changes for a later application?", answer: "For a submission on or after 28 September 2026, Precise says an overpayment reduces the loan amount and the monthly payment is recalculated downward. For example, £200 extra each month is £2,400 over a year, but the actual payoff date depends on how the later scheduled payments are set. Recheck the model if Precise lowers them." }
    ]
  },
  "cumberland": {
    overview: "Cumberland Building Society is a regional mutual serving the North of England and southern Scotland, with over 145 years of history. Based in Carlisle, Cumberland operates through its branch network and intermediaries, offering competitive mortgage products with a strong focus on personal service and local underwriting. As a mutual, Cumberland is owned by its members rather than external shareholders.",
    keyFeatures: [
      "Regional focus on Cumbria, North England and Scottish borders",
      "Personal underwriting — decisions made by local staff who know the area",
      "Self-build mortgages available for unique projects",
      "New build mortgage products including Help to Build scheme"
    ],
    overpaymentPolicy: "Cumberland Building Society typically permits overpayments of up to 10% of the outstanding balance per year on their fixed-rate mortgage products without early repayment charges. Variable and tracker rate mortgages usually allow unlimited overpayments. Contact Cumberland directly to confirm the terms for your specific product.",
    whatMakesThemDifferent: "Cumberland's regional focus is both its strength and its differentiator — their underwriters genuinely understand the local property market and are more willing to lend on rural or unusual properties that London-based lenders might decline. Their self-build mortgage offering is also notably competitive for borrowers undertaking complex projects.",
    bestFor: "Buyers in Cumbria and the North of England, self-build project borrowers, rural property purchasers, and those seeking personal service from a local lender.",
    typicalProducts: ["2-year fixed", "5-year fixed", "Tracker", "Self-build", "New build", "Help to Build"]
  },
  "metro-bank": {
    overview: "Metro Bank launched in 2010 as the first new high-street bank to open in the UK in over 100 years, known for its store-based model and extended opening hours seven days a week. Metro Bank offers residential mortgages with a distinctive approach to underwriting — using human decision-making rather than fully automated credit scoring, which makes them more accessible for borrowers with complex situations.",
    keyFeatures: [
      "Seven-day branch banking with extended opening hours",
      "Manual underwriting — real people assess complex applications",
      "Specialist lending for later life borrowers and interest-only",
      "Retained interest option for certain borrower profiles"
    ],
    overpaymentPolicy: "Metro Bank mortgage customers can typically make overpayments on their mortgages, though the specific allowance depends on the product type. Fixed-rate mortgages generally allow up to 10% overpayment per year without early repayment charges. Contact Metro Bank directly to confirm the exact terms for your current product.",
    whatMakesThemDifferent: "Metro Bank's human underwriting approach is their defining advantage. Where high-street banks and building societies rely heavily on automated systems that struggle with non-standard income or complex situations, Metro Bank involves experienced staff in the decision — resulting in approvals for customers who might otherwise be declined.",
    bestFor: "Borrowers with complex income or employment history, later life lending, interest-only applicants, and customers who value in-person banking seven days a week.",
    typicalProducts: ["2-year fixed", "5-year fixed", "Tracker", "Interest-only", "Later life", "Buy-to-let"]
  },
  "principality": {
    overview: "Principality Building Society is Wales' largest building society and one of the UK's top 10 building societies by asset size. With over 165 years of history and headquarters in Cardiff, Principality serves borrowers across Wales and England with a strong mutual ethos. As a member-owned organisation, Principality focuses on long-term value for borrowers rather than short-term profit maximisation.",
    keyFeatures: [
      "Wales' largest building society with a strong regional presence",
      "Competitive rates for Welsh property buyers",
      "Offset mortgage option available",
      "Shared ownership and Help to Buy Wales products"
    ],
    overpaymentPolicy: "Principality Building Society typically allows overpayments on fixed-rate mortgages without early repayment charges up to a set annual limit, usually 10% of the outstanding balance. Tracker and variable-rate customers can usually overpay without restriction. Confirm the terms for your specific Principality mortgage by contacting them directly.",
    whatMakesThemDifferent: "Principality's deep roots in Wales give it a genuine advantage for buyers of Welsh property — their underwriters understand the Welsh market, Welsh property types, and Welsh leasehold law in a way that London-based lenders often do not. Their products are also available through Help to Buy Wales, making them a natural first port of call for Welsh first-time buyers.",
    bestFor: "Welsh property buyers especially first-time buyers, borrowers using Help to Buy Wales, those seeking an offset mortgage, and buyers of shared ownership properties in Wales.",
    typicalProducts: ["2-year fixed", "5-year fixed", "Tracker", "Offset", "Help to Buy Wales", "Shared ownership"]
  },
  "suffolk": {
    overview: "Suffolk Building Society is a regional mutual lender based in Ipswich, serving borrowers across East Anglia and the UK with bespoke mortgage products. Known for its flexible, manual underwriting approach, Suffolk Building Society specialises in cases that require a more thoughtful assessment than automated systems allow. Maximum LTV is typically 80%, reflecting their cautious and considered lending philosophy.",
    keyFeatures: [
      "Manual underwriting for every application — no automated declines",
      "Specialist lending for self-employed and complex income borrowers",
      "Lending on non-standard property types including thatched and listed buildings",
      "Maximum 80% LTV — cautious approach with robust underwriting"
    ],
    overpaymentPolicy: "Suffolk Building Society typically permits overpayments on its mortgage products, with fixed-rate mortgages generally allowing up to 10% of the outstanding balance per year without early repayment charges. Contact Suffolk Building Society directly to confirm the specific overpayment allowance on your mortgage product.",
    whatMakesThemDifferent: "Suffolk Building Society's willingness to lend on properties that mainstream lenders decline — thatched properties, listed buildings, flats above commercial premises — makes them invaluable for buyers of characterful or unusual East Anglian properties. Their manual underwriting means every application gets genuine human attention.",
    bestFor: "East Anglian property buyers, those purchasing non-standard or listed property, self-employed borrowers with complex income, and buyers needing a lender that takes a considered rather than algorithmic approach.",
    typicalProducts: ["2-year fixed", "5-year fixed", "Tracker", "Self-employed", "Non-standard property"]
  },
  "clydesdale": {
    overview: "Clydesdale Bank is a Scottish high-street bank that now operates as part of Virgin Money UK following their 2018 merger. Offering mortgages across Scotland and the UK, Clydesdale combines its traditional Scottish banking heritage with Virgin Money's digital capabilities and product range. Clydesdale Bank mortgages are available both directly and through mortgage brokers.",
    keyFeatures: [
      "Strong Scottish market presence with nationwide coverage",
      "Part of Virgin Money UK following 2018 merger",
      "Green mortgage products available for energy-efficient properties",
      "Offset mortgage option available through Virgin Money range"
    ],
    overpaymentPolicy: "Clydesdale Bank mortgage customers can typically make overpayments on their mortgages. Fixed-rate products generally allow overpayments of up to 10% of the outstanding balance per year without early repayment charges. As part of Virgin Money UK, exact product terms may align with the wider Virgin Money range — contact Clydesdale directly to confirm your specific overpayment allowance.",
    whatMakesThemDifferent: "Clydesdale Bank's Scottish heritage gives it particular relevance for buyers in Scotland, where property law operates under Scots law rather than English law. Their branch network across Scotland provides local support that London-centric digital lenders cannot match, while the Virgin Money merger has modernised their product range and digital capabilities.",
    bestFor: "Scottish property buyers and remortgagers, existing Clydesdale customers, those seeking offset mortgages, and buyers of energy-efficient properties looking for green mortgage rates.",
    typicalProducts: ["2-year fixed", "5-year fixed", "Tracker", "Offset", "Green mortgage", "Buy-to-let"]
  },

  "tsb": {
    overview: "TSB's mortgage guide measures the usual charge-free overpayment allowance against the amount owed on 1 January, not the balance on the day you make a payment. Regular and lump-sum extras both count toward that calendar-year limit. The amount can be higher for some products, so your offer's Flexible features section matters.",
    keyFeatures: [
      "Usual allowance during an early repayment charge period: 10% of the amount owed on 1 January",
      "Some offers show a higher product-specific allowance instead",
      "Regular and lump-sum overpayments share the allowance",
      "Separate mortgage parts can have separate allowance calculations"
    ],
    overpaymentPolicy: "TSB's guide says that, during a period when an early repayment charge applies, borrowers can generally overpay up to 10% of the amount owed on 1 January in each calendar year without that charge. Some products permit a higher limit stated in the offer. Amounts above the applicable limit may incur a charge on the excess. The guide also warns that repaying the loan in full within six months of an overpayment can affect the previously waived charge. Check every mortgage part and your offer before acting.",
    whatMakesThemDifferent: "TSB's reference date makes a current-balance shortcut unreliable. The calculator models interest saved, while your offer and 1 January balance determine the allowance you must check separately.",
    bestFor: "Existing TSB borrowers combining regular extras with a lump sum who have their 1 January balance, offer and overpayment history available.",
    typicalProducts: ["Fixed-rate mortgage", "Tracker mortgage", "Product transfer"],
    overpaymentSource: "https://www.tsb.co.uk/content/dam/tsb-public/documents/mortgages/TSB12031%28M%29_Web.pdf",
    sourceChecked: "9 December 2026",
    overpaymentQuestions: [
      { question: "Which balance should I use for a TSB allowance illustration?", answer: "TSB's standard 10% limit uses the amount owed at 1 January. If that amount was £120,000, 10% is £12,000 for the calendar year. Your offer may state a higher limit and a mortgage split into parts may need separate checks, so £12,000 is only an illustration." },
      { question: "Do monthly extras and a lump sum share that limit?", answer: "Yes, TSB's guide counts both. In the £12,000 illustration, £500 each month totals £6,000 over a full year, leaving £6,000 before any other extras if the standard limit applies. Confirm the actual remaining amount with TSB before adding a lump sum." },
      { question: "What if I intend to repay the mortgage in full soon?", answer: "TSB's guide warns that full repayment within six months of an overpayment can mean an early repayment charge becomes due on the portion previously exempted. Request a redemption figure before treating the modelled interest saving as a net benefit." }
    ]
  },

  "kent-reliance": {
    overview: "Kent Reliance stopped accepting new intermediary mortgage business in December 2025, but continues to support existing customers and product transfers. This page is for borrowers who already hold a Kent Reliance mortgage and want to assess an extra payment against the terms of that account.",
    keyFeatures: [
      "The published tariff allows up to £499.99 extra per month without an early repayment charge",
      "An extra payment of £500 or more in a month may incur a charge under the mortgage offer",
      "Smaller overpayments do not automatically reduce the contractual monthly payment",
      "Kent Reliance advises existing borrowers to check how an extra payment will affect their account"
    ],
    overpaymentPolicy: "Kent Reliance's current tariff says overpayments up to £499.99 per month above the contractual payment are allowed without an early repayment charge. An overpayment of £500 or more per month may incur a charge depending on the offer. The tariff says a payment below £500 will not automatically lower the monthly payment unless the borrower asks; a payment of £500 or more normally will, unless the borrower asks it not to. Confirm your own terms and how multiple extras in one month will be treated before paying.",
    whatMakesThemDifferent: "The published distinction is monthly and includes a payment-treatment difference at £500. A recurring payment and a quarterly or one-off extra can coincide in the same month; the calculator does not test that monthly threshold or recalculate the contractual payment.",
    bestFor: "Existing Kent Reliance customers checking a monthly or lump-sum overpayment with their mortgage offer and servicing team.",
    typicalProducts: ["Existing residential mortgage", "Existing buy-to-let mortgage", "Product transfer"],
    overpaymentSource: "https://www.kentreliance.co.uk/media/ps0cwhzl/1583_mortgage_fees_and_charges.pdf",
    sourceChecked: "9 December 2026",
    additionalSource: { label: "OSB Group's Kent Reliance new-lending announcement", url: "https://www.osb.co.uk/press-releases/kent-reliance-for-intermediaries-officially-withdraws-from-new-lending" },
    overpaymentQuestions: [
      { question: "Can I use this page to apply for a new Kent Reliance mortgage?", answer: "No. OSB Group says Kent Reliance for Intermediaries stopped accepting new mortgage business on 17 December 2025. This independent calculator is for existing customers modelling their current debt; contact the lender or your adviser about any product transfer." },
      { question: "Why does the £499.99 monthly figure matter?", answer: "The tariff permits up to £499.99 above the contractual payment each month without an early repayment charge and says £500 or more may trigger one. For illustration, £400 regular extra plus a £200 additional payment in the same month totals £600. Ask Kent Reliance how it would treat those payments before sending the extra £200." },
      { question: "Will Kent Reliance lower my scheduled payment?", answer: "The tariff says an overpayment below £500 does not automatically lower it unless you contact the lender. For a payment of £500 or more, the lender normally reduces it unless you request otherwise. This model assumes the scheduled payment remains unchanged, so check your actual payment after any recalculation." }
    ]
  },

};

// Generic template for lenders without custom content
export function getGenericContent(lenderName: string, _maxLtv: number, svr: number): LenderContent {
  return {
    overview: "Use the RepayWise independent calculator below to estimate monthly repayments, total interest and potential overpayment savings for a " + lenderName + " mortgage. This tool uses standard UK amortisation mathematics and is not affiliated with " + lenderName + ".",
    keyFeatures: [
      "This estimate does not apply product-specific LTV limits or underwriting criteria",
      "The prefilled " + svr.toFixed(2) + "% rate is an editable example, not a current " + lenderName + " SVR",
      "Always confirm actual rates and terms directly with " + lenderName
    ],
    overpaymentPolicy: "Overpayment terms vary by product. Check your mortgage offer or contact " + lenderName + " to confirm your allowance and any early repayment charge before making an overpayment.",
    whatMakesThemDifferent: "RepayWise provides this calculator as an independent estimation tool. For the most accurate and up-to-date information about " + lenderName + " mortgage products, rates and eligibility criteria, please visit their official website or speak to a qualified mortgage adviser.",
    bestFor: "Borrowers researching " + lenderName + " mortgage options who want a quick, independent estimate before approaching the lender directly.",
    typicalProducts: ["Fixed rate", "Tracker", "Variable rate"]
  };
}
