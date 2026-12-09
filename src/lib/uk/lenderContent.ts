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
}

export const LENDER_CONTENT: Record<string, LenderContent> = {
  "barclays": {
    overview: "Barclays is one of the UK's Big Six high-street banks, consistently ranking among the top five mortgage lenders by volume. Founded in 1690, Barclays offers mortgages through its branch network, online portal and intermediary channels. Their mortgage range covers first-time buyers, home movers and remortgagers with LTVs up to 95%.",
    keyFeatures: [
      "Existing Barclays current account holders may qualify for preferential rates",
      "Cashback offers available on selected fixed-rate products",
      "Porting available if you move home during your fixed-rate period",
      "Family Springboard mortgage available for first-time buyers with parental support"
    ],
    overpaymentPolicy: "Barclays typically allows overpayments of up to 10% of the outstanding balance per year on fixed-rate products without early repayment charges. Unlimited overpayments are usually permitted on tracker and variable-rate mortgages. Always confirm current terms directly with Barclays before overpaying.",
    whatMakesThemDifferent: "Barclays is known for competitive two-year and five-year fixed rates, particularly for borrowers with 25%+ deposits. Their Family Springboard product, which allows parents to use their savings as security, has been particularly popular with first-time buyers unable to save a full deposit.",
    bestFor: "Existing Barclays customers seeking loyalty rates, first-time buyers with parental support, and borrowers with 25%+ deposits looking for competitive fixed rates.",
    typicalProducts: ["2-year fixed", "5-year fixed", "Tracker", "Family Springboard", "Buy-to-let fixed"]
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
    overview: "Vida's product-switch information describes overpayments alongside fixed-rate deals and redemption fees. This independent calculator uses the numbers you enter; it cannot determine your personal allowance or charge.",
    keyFeatures: [
      "Vida's published product-switch information describes a 10% allowance in any rolling 12-month period",
      "A rolling 12-month period is different from a January-to-December calendar year",
      "The published page does not state the balance used to calculate an individual allowance",
      "A redemption fee may apply when a fixed-rate mortgage is repaid before the agreed end date"
    ],
    overpaymentPolicy: "Vida's product-switch information says overpayments of up to 10% can be made in any rolling 12-month period without a charge. It does not establish the precise allowance for every existing mortgage or the balance on which your limit is calculated. Check your mortgage offer and ask Vida to confirm your remaining allowance, the applicable 12-month window and any redemption fee before acting. The calculator does not add fees or enforce the limit.",
    whatMakesThemDifferent: "The rolling 12-month window matters when planning a lump sum after earlier overpayments; do not assume the allowance resets on 1 January. Confirm the dates with Vida for your account.",
    bestFor: "Existing Vida borrowers comparing an extra payment with keeping cash available, after confirming their own product terms.",
    typicalProducts: ["Fixed-rate product switches"],
    overpaymentSource: "https://www.vidahomeloans.co.uk/intermediaries/product-switch",
    sourceChecked: "30 November 2026"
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
    overview: "Precise Mortgages is a specialist lending brand operated by Charter Court Financial Services, now part of OneSavings Bank Group. Designed for borrowers who fall outside mainstream lender criteria, Precise serves customers with complex credit histories, multiple income sources, or non-standard property types. All applications are processed through FCA-authorised mortgage brokers.",
    keyFeatures: [
      "Adverse credit mortgages — serves borrowers with CCJs, defaults or missed payments",
      "Complex buy-to-let including HMOs and multi-unit freehold blocks",
      "Self-employed borrowers assessed on flexible income criteria",
      "Broker-only — not available direct to consumers"
    ],
    overpaymentPolicy: "Precise Mortgages allows overpayments on their products, though the specific terms vary by product type and when the mortgage was taken out. Fixed-rate products typically allow up to 10% per year without ERCs. Contact your broker or Precise Mortgages directly to confirm current overpayment terms.",
    whatMakesThemDifferent: "Precise Mortgages fills a gap in the market for borrowers who have experienced financial difficulties or have complex circumstances. Rather than a straight decline, Precise uses experienced underwriters who assess each case on its merits — making them one of the most important lenders for borrowers who have been turned down elsewhere.",
    bestFor: "Borrowers with adverse credit history, landlords with complex portfolios or HMOs, self-employed applicants with variable income, and those with non-standard property types.",
    typicalProducts: ["Adverse credit residential", "Buy-to-let complex", "HMO", "Let-to-buy", "Self-employed"]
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
