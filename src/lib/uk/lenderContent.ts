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
  /** Distinct decision guidance for a repayment route, where verified. */
  repaymentQuestions?: { question: string; answer: string }[];
  repaymentSource?: string;
  /** Decision guidance shown only on a broker or lender borrowing route. */
  borrowingQuestions?: { question: string; answer: string }[];
}

export const LENDER_CONTENT: Record<string, LenderContent> = {
  "barclays": {
    overview: "Barclays borrowers need to check the overpayment terms for their particular mortgage account. Its published customer rate sheet distinguishes standard fixed-rate deals, Premier Exclusive fixed rates and tracker products with an early repayment charge. This calculator does not identify which of those applies to you or calculate the remaining allowance.",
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
    sourceChecked: "17 December 2026",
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
    overview: "Halifax's overpayment guidance is most useful when read alongside your 1 January balance and any separate mortgage sub-accounts. A regular extra payment and a later lump sum can use the same annual allowance. This independent calculator models one capital-and-interest balance, so it cannot allocate money between sub-accounts or calculate an early repayment charge.",
    keyFeatures: [
      "Where an ERC applies, Halifax's published allowance uses the amount owed on 1 January",
      "Regular and one-off extras both count towards the calendar-year allowance",
      "A payment can be directed to a particular sub-account; otherwise Halifax normally divides it across the account",
      "Extra payments do not automatically shorten the contractual term or lower the monthly payment"
    ],
    overpaymentPolicy: "Halifax says that where an early repayment charge applies, up to 10% of the balance owed on 1 January can be overpaid during that calendar year without the charge. Regular and one-off overpayments share the allowance. If the total exceeds it, Halifax says it charges only on the excess. The account's offer, earlier payments and sub-account terms still determine the actual cost; request your remaining allowance before paying.",
    whatMakesThemDifferent: "Halifax lets borrowers choose a sub-account in online or mobile banking. Without an instruction, it normally spreads an extra payment across parts in the same proportions as the monthly payment. Those parts may have different rates, repayment methods or charges, which a one-loan estimate cannot represent.",
    bestFor: "Existing Halifax repayment borrowers checking how an extra payment could affect one loan before confirming the allowance and any sub-account allocation with Halifax.",
    typicalProducts: ["Repayment mortgage", "Interest-only mortgage", "Split sub-accounts"],
    overpaymentSource: "https://www.halifax.co.uk/mortgages/existing-customers/set-up-a-regular-overpayment.html",
    additionalSource: { label: "Halifax's annual payment recalculation guidance", url: "https://www.halifax.co.uk/mortgages/existing-customers/annual-recalculation.html" },
    sourceChecked: "15 December 2026",
    overpaymentQuestions: [
      { question: "How much of the calendar-year allowance might remain?", answer: "If your 1 January balance was £180,000, 10% is £18,000. Twelve extra payments of £250 total £3,000; a further £5,000 lump sum would bring the illustrative total to £8,000. That leaves £10,000 only if the standard allowance applies and there were no other extras. Ask Halifax for the actual remainder." },
      { question: "Which part of a split mortgage will receive my overpayment?", answer: "Halifax says you can select a sub-account. Otherwise it normally allocates the money across parts in proportion to their monthly payments. Check each part's rate, ERC and repayment method; the calculator's single balance cannot show the combined result." },
      { question: "Will my Halifax mortgage end on the earlier date shown here?", answer: "Not automatically. The model keeps your scheduled payment steady; Halifax may recalculate a monthly payment, and a contractual term change may require a separate request. Check the account after paying rather than treating the modelled payoff date as a promise." }
    ]
  },
  "lloyds-bank": {
    overview: "Lloyds Bank distinguishes the interest saving from an overpayment and what happens to your contractual monthly payment. Paying extra reduces the balance, but Lloyds may recalculate the payment rather than shorten the term. Use this calculator to test a steady-payment scenario, then confirm the treatment on your own account.",
    keyFeatures: [
      "Lloyds says the usual charge-free limit is up to 10% of the year-start balance, subject to the deal",
      "Tracker and standard variable-rate products may allow more without an ERC",
      "Interest is calculated daily, so payment timing can affect actual interest",
      "Interest-only borrowers still need a plan to repay the remaining capital"
    ],
    overpaymentPolicy: "Lloyds says borrowers can usually overpay up to 10% of their year-start balance before an early repayment charge may apply. A tracker or standard variable-rate deal may have no such charge, but the offer controls. Ask Lloyds for your remaining allowance and the charge on any proposed excess or full repayment; the calculator does not apply either.",
    whatMakesThemDifferent: "Lloyds explains that daily interest can make the date of a payment matter, while a later payment recalculation can lower the monthly bill instead of bringing forward the payoff date. The calculator uses monthly steps and holds the original repayment steady, so its interest and term figures are illustrations.",
    bestFor: "Existing Lloyds repayment borrowers comparing an extra payment with keeping cash available, after checking the deal's charge-free allowance and how Lloyds will set future payments.",
    typicalProducts: ["Repayment mortgage", "Interest-only mortgage", "Tracker", "Standard variable rate"],
    overpaymentSource: "https://www.lloydsbank.com/mortgages/help-and-guidance/should-i-overpay-my-mortgage.html",
    sourceChecked: "15 December 2026",
    overpaymentQuestions: [
      { question: "Is 10% of today's Lloyds balance my allowance?", answer: "Usually not. Lloyds describes a limit of up to 10% of the year-start balance, subject to your deal. If that balance was £150,000, 10% is £15,000; £200 extra each month totals £2,400 over a full year. The illustrative £12,600 remainder assumes no earlier extras and the standard limit. Check your account before paying more." },
      { question: "Does an overpayment guarantee an earlier payoff?", answer: "No. Lloyds says it may work payments out again so they are lower, which does not automatically shorten the mortgage term. This model holds the scheduled payment constant. Confirm whether you want a lower payment or a shorter term and what Lloyds can arrange." },
      { question: "Can an interest-only borrower use this saving figure?", answer: "No. On an interest-only loan, normal monthly payments do not repay capital. A capital overpayment can reduce the balance and interest, but this page models a repayment loan and cannot replace the plan to clear the remaining capital at term end." }
    ]
  },
  "santander": {
    overview: "Santander's overpayment rules turn on whether each loan part is fixed-rate. A fixed-rate allowance runs from January to December and does not restart if you switch deals during the year. This independent calculator models one repayment balance at a constant rate; it cannot read your Santander account or decide whether an extra payment will incur a charge.",
    keyFeatures: [
      "Santander publishes a charge-free allowance of up to 10% of each fixed-rate loan in a calendar year",
      "Unused allowance does not carry forward, and changing deals during the year does not reset it",
      "Santander says non-fixed-rate loans have no overpayment limit or early repayment charge for overpayments",
      "Its app and online banking show the remaining allowance and any early repayment charge"
    ],
    overpaymentPolicy: "Santander says you can overpay up to 10% of each fixed-rate loan between January and December without an early repayment charge. The unused part expires at year end and switching deals does not restart the allowance. This 10% allowance cannot be used when repaying the mortgage in full or making another change that triggers an early repayment charge. On a non-fixed-rate loan Santander says overpayments have no limit or early repayment charge. Check the remaining allowance and any charge in your account, offer or annual statement before paying.",
    whatMakesThemDifferent: "Santander lets borrowers choose to shorten the term or lower the monthly payment after a single overpayment; regular Direct Debit overpayments reduce the term. RepayWise holds the scheduled payment steady and shows only the shorter-term scenario. It does not model the lower-payment choice, multiple loan parts or a changing rate.",
    bestFor: "Existing Santander repayment borrowers testing how monthly extras and a lump sum might change interest before choosing a payment option and checking their account's remaining allowance.",
    typicalProducts: ["Fixed rate", "Non-fixed rate"],
    overpaymentSource: "https://www.santander.co.uk/personal/mortgages/existing-customers/mortgage-overpayments",
    additionalSource: { label: "Santander's own overpayment calculator and assumptions", url: "https://www.santander.co.uk/personal/mortgages/mortgage-calculators/overpayment-calculator" },
    sourceChecked: "16 December 2026",
    overpaymentQuestions: [
      { question: "Does my allowance reset when I switch Santander deals?", answer: "No. Santander says changing deals during the calendar year does not reset a fixed-rate loan's 10% allowance. Unused allowance also cannot be carried into the next year. Check your remaining amount in the app or online banking." },
      { question: "Can I use the 10% allowance when paying off my mortgage in full?", answer: "No. Santander says the fixed-rate overpayment allowance cannot be used for full repayment or another change that triggers an early repayment charge. Request a transaction-specific redemption figure before committing to pay off or switch the loan." },
      { question: "What if I pay £200 extra each month and add a £5,000 lump sum?", answer: "Twelve £200 payments total £2,400; with the lump sum, the extra payments total £7,400 over those 12 months. The calculator can model the possible interest saving, but it cannot decide whether £7,400 falls within your charge-free calendar-year allowance. The payment dates, earlier extras and each fixed-rate loan's remaining allowance matter." }
    ]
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
    overview: "Danske Bank offers mortgages for properties in Northern Ireland. For an existing mortgage, the overpayment rule depends on whether the deal is fixed or variable and, for a fixed rate, the date of the mortgage illustration. This independent calculator models one repayment balance; it cannot read the terms of your account.",
    keyFeatures: [
      "Fixed-rate charge-free allowance is one qualifying lump sum per calendar year",
      "The published fixed-rate ceiling is 10% of the outstanding balance for qualifying offers",
      "Danske's variable-rate guidance has no overpayment limit or early repayment charge",
      "Older fixed-rate mortgage illustrations may have an early repayment charge on overpayments"
    ],
    overpaymentPolicy: "Danske Bank's published fixed-rate rule permits one charge-free lump sum of up to 10% of the outstanding loan balance once between 1 January and 31 December, during the fixed period. Its glossary says this applies to illustrations dated 4 February 2019 or later; earlier fixed-rate illustrations incur an early repayment charge on overpayments while that fixed deal applies. Its variable-rate guidance permits overpayments without an amount or frequency limit or early repayment charge. Your offer sets the terms for your own account.",
    whatMakesThemDifferent: "Danske asks fixed-rate borrowers to arrange an overpayment through secure message or its mortgage customer line. Its variable-rate guidance also allows a direct transfer through eBanking or mobile banking. This calculator only estimates a repayment path; it cannot arrange a payment or show how Danske will apply it to your account.",
    bestFor: "People with a Danske Bank mortgage on a Northern Ireland property who have their balance, current rate and mortgage offer available to check an overpayment scenario.",
    typicalProducts: ["Fixed rate", "Tracker Home Loan", "Standard Variable Rate"],
    overpaymentSource: "https://danskebank.co.uk/personal/products/mortgages/overpayments",
    additionalSource: { label: "Danske's explanation of older mortgage illustrations", url: "https://danskebank.co.uk/personal/help/glossary-terms" },
    sourceChecked: "18 December 2026",
    overpaymentQuestions: [
      { question: "Is Danske's fixed-rate 10% allowance for regular monthly payments?", answer: "No. Danske's published charge-free fixed-rate rule describes one lump sum, once in a calendar year. The monthly field above models interest savings only; check your own offer before setting up recurring payments." },
      { question: "What would 10% mean on a £200,000 outstanding balance?", answer: "Ten per cent of £200,000 is £20,000. That is only an arithmetic illustration of the published ceiling, not your available allowance: the relevant balance, illustration date and offer terms still need checking." },
      { question: "Does the fixed-rate allowance reset on my mortgage anniversary?", answer: "Danske describes a calendar year from 1 January to 31 December, rather than a mortgage anniversary. Check whether your offer has a different condition before timing a payment." }
    ]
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
    overview: "NatWest's current customer guidance distinguishes fixed and tracker mortgages from Standard Variable Rate and Lifetime Tracker mortgages when explaining overpayment limits. Your offer and the allowance shown in Manage your Mortgage determine what applies to your account. RepayWise models one capital-and-interest loan at a constant rate; it does not calculate an early repayment charge or combine sub-accounts.",
    keyFeatures: [
      "NatWest says fixed and tracker products, except Lifetime Tracker, usually allow up to 20% annual overpayments without an early repayment charge",
      "Standard Variable Rate and Lifetime Tracker mortgages have no overpayment limit or charge in NatWest's guidance",
      "The allowance applies to each mortgage sub-account; check the amount and period in your offer",
      "A one-off extra payment may reduce your term or your contractual monthly payment"
    ],
    overpaymentPolicy: "NatWest says fixed and tracker borrowers, excluding Lifetime Tracker, can usually overpay up to 20% of the outstanding balance on each sub-account each year without an early repayment charge. Its intermediary criteria say the year runs from the mortgage or current product date, rather than automatically from 1 January. Standard Variable Rate and Lifetime Tracker borrowers can overpay without a limit or charge under NatWest's published guidance. Check your offer and the allowance or charge shown in Manage your Mortgage before paying; the calculator cannot enforce either.",
    whatMakesThemDifferent: "NatWest's published allowance is 20% for eligible fixed and tracker products, and it is specific to each sub-account. A one-off payment always reduces the balance; eligible borrowers may choose a shorter term or lower contractual payment. RepayWise shows the shorter-payoff scenario with the scheduled payment held steady, so it cannot predict NatWest's account-level recalculation.",
    bestFor: "Existing NatWest repayment borrowers who want to test extra payments against their own balance and rate, then confirm the allowance and payment choice in their account.",
    typicalProducts: ["Fixed rate", "Tracker", "Lifetime Tracker", "Standard Variable Rate"],
    overpaymentSource: "https://www.natwest.com/mortgages/mortgage-calculators/mortgage-overpayment-tool.html",
    repaymentSource: "https://www.natwest.com/mortgages/mortgage-calculators/interest-rate-calculator.html",
    additionalSource: { label: "NatWest's intermediary criteria on allowance periods and sub-accounts", url: "https://www.intermediary.natwest.com/lending-criteria.html" },
    sourceChecked: "17 December 2026",
    overpaymentQuestions: [
      { question: "Is NatWest's overpayment allowance 10%?", answer: "NatWest currently says eligible fixed and tracker mortgages, excluding Lifetime Tracker, usually allow up to 20% of the outstanding balance on each sub-account each year without an early repayment charge. The allowance in your own offer and online account controls; this calculator does not check it." },
      { question: "Does NatWest's allowance reset on 1 January?", answer: "Do not assume a calendar-year reset. NatWest's intermediary criteria say the year runs from the mortgage or current product date. Check the dates and prior payments for each sub-account in Manage your Mortgage." },
      { question: "What if my NatWest mortgage has two parts?", answer: "For illustration, 20% of £120,000 is £24,000 and 20% of £80,000 is £16,000. Those are separate arithmetic examples, not a £40,000 allowance that can be spent on either part. Confirm each part's actual balance, previous extras, product terms and remaining allowance with NatWest." }
    ],
    repaymentQuestions: [
      { question: "Does this calculator use a live NatWest mortgage rate?", answer: "No. The prefilled rate is an editable example. Enter the rate, balance and remaining term from your NatWest illustration or statement. NatWest's rate-change calculator can help compare a different rate; this independent page models repayments using the rate you enter." },
      { question: "Can I use this monthly payment for an interest-only NatWest mortgage?", answer: "No. This page models capital and interest repaid every month. NatWest explains that an interest-only payment covers interest while the capital remains due at the end, so use the repayment type in your offer and NatWest's own tools for that case." },
      { question: "What if my NatWest rate changes before the term ends?", answer: "The model holds one rate for the full term. NatWest says payments may change when a deal ends or a variable rate moves. Enter a second rate to compare scenarios, then check the actual payment and fees in your new offer." }
    ]
  },
  "coventry": {
    overview: "Coventry Building Society distinguishes a smaller overpayment from a larger capital repayment. That distinction affects whether it recalculates the monthly payment or changes the term. Check how Coventry will classify the amount you plan to send before treating this calculator's earlier payoff date as an account outcome.",
    keyFeatures: [
      "Coventry asks borrowers to contact it before making extra payments",
      "The threshold for a capital repayment depends on three times the contractual monthly payment, with a £1,000 floor",
      "An ordinary overpayment does not automatically trigger a payment recalculation",
      "Early repayment charges depend on the actual mortgage terms"
    ],
    overpaymentPolicy: "Coventry's customer guidance treats an extra payment as a capital repayment when it is at least three times the contractual monthly payment, provided that amount is £1,000 or more; where three times the payment is below £1,000, the capital-repayment threshold is £1,000. Smaller extras are overpayments. Coventry says the account's terms may include an early repayment charge, so confirm the charge-free amount and how an extra payment will be applied before acting.",
    whatMakesThemDifferent: "For daily-interest accounts, Coventry says an overpayment is credited immediately but does not automatically recalculate monthly payments. Annual or half-yearly interest accounts can follow a different interest-recalculation timetable. A single monthly-step model cannot reproduce those account rules.",
    bestFor: "Existing Coventry repayment borrowers deciding whether to make smaller regular extras or a larger capital repayment, after asking Coventry how the payment and any ERC will be handled.",
    typicalProducts: ["Repayment mortgage", "Interest-only mortgage", "Daily-interest account", "Annual-interest account"],
    overpaymentSource: "https://www.coventrybuildingsociety.co.uk/member/help/mortgages/paying-more.html",
    additionalSource: { label: "Coventry's early-repayment charge guidance", url: "https://www.coventrybuildingsociety.co.uk/member/help/mortgages/charges-repaying-early.html" },
    sourceChecked: "15 December 2026",
    overpaymentQuestions: [
      { question: "How could Coventry classify a £2,500 extra payment?", answer: "If the contractual payment is £800, three times that is £2,400, so Coventry's published rule would treat £2,500 as a capital repayment. A £2,000 extra would be an overpayment under that threshold. Ask Coventry before paying: previous instructions and account terms can affect processing." },
      { question: "Will a smaller extra payment reduce next month's bill?", answer: "Not automatically on Coventry's daily-interest scheme. Coventry says an ordinary overpayment is credited to the account but it does not recalculate the contractual payment unless you request a capital repayment and the terms allow it. This model assumes the payment remains steady." },
      { question: "What if my mortgage uses annual or half-yearly interest?", answer: "Coventry says the balance falls when it receives an overpayment, but interest may not be recalculated until the next applicable 1 January or 1 July. This calculator cannot reproduce that timing; ask Coventry for the actual interest effect and any charge." }
    ]
  },

  "accord": {
    overview: "Accord accepts new mortgage business through brokers, but existing borrowers deal with Accord when checking payments on their account. Its published overpayment guidance does not give one allowance for every mortgage: your illustration and offer set the limit and any early repayment charge. This independent calculator cannot read those terms.",
    keyFeatures: [
      "Regular and one-off extra payments reduce the mortgage balance and interest charged",
      "Many products limit overpayments during their early repayment charge period",
      "Accord may adjust future payments at annual review rather than shorten the mortgage term",
      "Accord says an agreed payment holiday is unavailable to buy-to-let customers"
    ],
    overpaymentPolicy: "Accord says many products have a yearly overpayment limit while an early repayment charge applies. The allowance and charge period vary by deal and are set out in your mortgage illustration and offer; do not assume that every fixed-rate mortgage has a 10% limit or that a tracker has no limit. Accord says both regular and occasional extra payments reduce the balance and interest charged. Paying above your own allowance, repaying in full or changing product during a charge period may trigger a charge, so confirm the amount remaining before paying.",
    whatMakesThemDifferent: "Accord says it normally adjusts payments at annual review after overpayments rather than automatically reducing the mortgage term. If your aim is an earlier payoff, contact Accord about keeping your payment level. The calculator models that fixed-payment scenario; it does not predict the payment Accord will set at review. Accord notes a different annual-review process for some buy-to-let accounts, so those borrowers need account-specific guidance.",
    bestFor: "Existing Accord repayment borrowers with their current balance, rate, mortgage offer and overpayment history who want to compare regular extras with a lump sum before asking Accord about charges and payment treatment.",
    typicalProducts: ["Residential repayment mortgage", "Buy-to-let mortgage"],
    overpaymentSource: "https://www.ybs.co.uk/web/accord/existing-customers/help/paying-your-mortgage/overpayments",
    additionalSource: { label: "Accord's explanation of deal-specific overpayment allowances", url: "https://www.accordmortgages.com/mortgages/mortgage-glossary" },
    sourceChecked: "21 December 2026",
    overpaymentQuestions: [
      { question: "Is every Accord overpayment allowance 10%?", answer: "No. Accord says the amount varies between mortgage deals. Check the allowance, charge period and any earlier extra payments in your own offer or with Accord; a percentage shown for another borrower or a current product is not your limit." },
      { question: "What if I pay monthly extras and then add a lump sum?", answer: "Accord says both regular and occasional extras reduce the balance and interest charged. As an illustration only, if your offer allows £12,000 extra in a year and you have already paid £3,000, £9,000 remains before any other extras. Check the actual allowance period and remaining amount with Accord before sending the lump sum." },
      { question: "Will overpaying automatically shorten my Accord mortgage?", answer: "Not necessarily. Accord says it normally adjusts the monthly payment at annual review; contact it if you want to pay the mortgage off faster. This calculator holds the scheduled payment steady, so its earlier payoff date depends on continuing that outlay." },
      { question: "Can earlier overpayments fund a payment break?", answer: "Accord says underpayments or a payment holiday must be agreed with it and cannot exceed previous overpayments. Interest continues during a break, and Accord says it does not currently offer this option to buy-to-let customers. Do not stop a payment based on the calculator's balance." }
    ]
  },
  "leeds": {
    overview: "Leeds Building Society says the effect of an extra payment depends in part on whether the mortgage uses daily or annual interest. For an annual-interest account, a payment below £1,000 does not reduce the balance on which interest is charged immediately. Use this calculator as a scenario and check your statement and offer before expecting the modelled saving.",
    keyFeatures: [
      "Leeds says the fee-free annual allowance depends on the mortgage product; 10% is usual, not universal",
      "A daily-interest account reduces the interest-bearing balance when an overpayment is credited",
      "On an annual-interest account, an overpayment must be at least £1,000 for an immediate interest-bearing balance reduction",
      "An early repayment charge or exit fee may apply under the offer"
    ],
    overpaymentPolicy: "Leeds' mortgage-statement guidance says some products allow overpayments without fees up to a product-specific yearly limit, usually 10% of the balance. It does not promise that every tracker or variable-rate borrower has an unlimited allowance. Check the mortgage offer or ask Leeds for your remaining limit and any early repayment charge or exit fee before an extra payment or full redemption.",
    whatMakesThemDifferent: "Leeds distinguishes daily interest from annual interest. A qualifying overpayment on a daily-interest mortgage reduces the balance on which interest is charged straight away; on an annual-interest account, Leeds says the overpayment must be at least £1,000 for that immediate effect. The calculator does not identify your interest scheme.",
    bestFor: "Existing Leeds repayment borrowers comparing a lump sum with smaller regular extras, after identifying the interest scheme and checking the offer's allowance and charges.",
    typicalProducts: ["Daily-interest mortgage", "Annual-interest mortgage", "Repayment mortgage", "Interest-only mortgage"],
    overpaymentSource: "https://www.leedsbuildingsociety.co.uk/mortgages/mortgage-statement/",
    additionalSource: { label: "Leeds' tariff of mortgage charges", url: "https://www.leedsbuildingsociety.co.uk/mortgages/tariff-of-mortgage-charges/" },
    sourceChecked: "15 December 2026",
    overpaymentQuestions: [
      { question: "Does a £600 extra payment reduce interest immediately?", answer: "On Leeds' daily-interest scheme, the credited payment reduces the interest-bearing balance straight away. On its annual-interest scheme, Leeds says an overpayment must be at least £1,000 for that immediate effect. Ask which scheme your mortgage uses; the calculator applies one simplified monthly schedule." },
      { question: "Is my charge-free allowance always 10%?", answer: "No. Leeds describes 10% as usual, with the amount depending on the product. If a £160,000 balance were subject to a 10% limit, £16,000 would be a simple annual illustration, not a confirmed allowance. Check the offer and previous overpayments with Leeds." },
      { question: "Should I use the modelled saving as my net benefit?", answer: "No. This estimate assumes extra payments are accepted without a fee and the scheduled repayment stays steady. Leeds says an ERC or mortgage exit fee may apply; compare those actual costs and the account's interest timing before deciding." }
    ]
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
    overview: "Cumberland's mortgage tariff makes early repayment charges product-specific. It does not establish a single charge-free overpayment percentage for every borrower. If you hold a Cumberland mortgage, use this calculator to test a payment plan, then compare it with the allowance and charge period in your own illustration and offer.",
    keyFeatures: [
      "The current tariff says an overpayment above your mortgage terms may trigger an early repayment charge",
      "Charges vary with the product rather than one society-wide limit",
      "The illustration and offer are needed to establish your actual allowance",
      "Full repayment can involve a separate product-specific charge or exit fee"
    ],
    overpaymentPolicy: "Cumberland's tariff, effective 1 July 2026, says you may be charged if you overpay more than your mortgage terms permit, or switch product or lender during a special-rate period. It directs borrowers to their mortgage illustration for the applicable allowance. Do not assume a universal 10% limit or that a tracker has unlimited charge-free overpayments.",
    whatMakesThemDifferent: "For this lender, the useful check is your own product paperwork: the tariff confirms that both the allowance and charge can vary. The model estimates interest and time saved, but does not subtract an early repayment charge or exit fee.",
    bestFor: "Existing Cumberland borrowers who can compare a planned extra payment with their mortgage illustration and any outstanding early repayment charge period.",
    typicalProducts: ["Existing residential mortgage", "Fixed-rate product", "Tracker product"],
    overpaymentSource: "https://www.cumberland.co.uk/mortgages/rates-and-charges",
    sourceChecked: "10 December 2026",
    overpaymentQuestions: [
      { question: "Is 10% automatically free of charge on my Cumberland mortgage?", answer: "No society-wide 10% allowance is stated in Cumberland's current tariff. Find the overpayment provision in your illustration or offer before relying on any percentage. A £200 monthly extra totals £2,400 over a full year, but whether it fits your allowance depends on your actual product." },
      { question: "Does the estimate include the cost of leaving my mortgage early?", answer: "No. Cumberland lists a product-specific early repayment charge for some full redemptions and a possible redemption administration fee. Ask for a redemption statement if you plan to pay off or switch the loan, and compare those costs with any estimated interest saving." },
      { question: "What should I confirm before sending a lump sum?", answer: "Check your remaining charge-free allowance, how the lender will apply the payment and whether you want your monthly payment or term changed. This calculator keeps the scheduled payment steady and cannot read your Cumberland account instructions." }
    ]
  },
  "metro-bank": {
    overview: "Metro Bank's published overpayment rules distinguish residential mortgages from buy-to-let loans and measure the allowance against the original advance, not today's balance. Some Metro Bank residential mortgages transferred to NatWest in May 2025. Check who now services your account before applying Metro's guidance to a payment.",
    keyFeatures: [
      "Published annual allowance: 20% of original advance for residential mortgages",
      "Published annual allowance: 10% of original advance for buy-to-let mortgages",
      "Allowance resets on the anniversary of the mortgage start date",
      "Payments below £500 may sit as a credit until the total credit reaches £500"
    ],
    overpaymentPolicy: "For mortgages still serviced by Metro Bank, its existing-customer guidance says the charge-free annual overpayment allowance is up to 20% of the original advance for residential mortgages and 10% for buy-to-let. The allowance resets on the mortgage anniversary; an excess can attract an early repayment charge under the offer. Metro says a payment below £500 remains a credit until total credit reaches £500, when it reduces the balance and recalculates monthly payments. This calculator assumes each entered extra immediately reduces the balance and holds the scheduled payment steady, so its result may differ from Metro's treatment.",
    whatMakesThemDifferent: "The original loan amount and anniversary date matter more here than a percentage of today's balance. Metro's £500 credit threshold also changes when a small extra payment begins reducing the interest-bearing debt.",
    bestFor: "Metro Bank borrowers with their original advance, start date and offer available, after confirming their mortgage did not transfer to NatWest.",
    typicalProducts: ["Existing residential mortgage", "Existing buy-to-let mortgage", "Product transfer"],
    overpaymentSource: "https://www.metrobankonline.co.uk/mortgages/products/existing-mortgage-customers/",
    sourceChecked: "10 December 2026",
    additionalSource: { label: "Metro Bank's notice about mortgages transferred to NatWest", url: "https://www.metrobankonline.co.uk/mortgages/i-want-some-information-about/the-transfer-of-metro-bank-mortgages-to-natwest/" },
    overpaymentQuestions: [
      { question: "Is my Metro Bank allowance based on today's balance?", answer: "Metro's published rule uses the original advance. For a residential mortgage originally advanced at £180,000, 20% is £36,000 for an anniversary year; the published buy-to-let percentage would instead give £18,000. These are illustrations, not your remaining allowance. Subtract earlier overpayments and check your offer." },
      { question: "Why might a £200 payment save less than this model shows?", answer: "Metro says a payment below £500 is kept as a credit until your total credit reaches £500. The model applies £200 immediately and therefore may overstate early interest saving. Ask Metro how your planned payment will be credited and when your contractual payment will change." },
      { question: "What if my Metro mortgage moved to NatWest?", answer: "Metro says some residential accounts transferred to NatWest on 12 May 2025 and that affected borrowers were contacted. If yours transferred, use your current servicer's documents and ask NatWest about your allowance; do not apply the Metro figures here automatically." }
    ]
  },
  "principality": {
    overview: "Principality's published mortgage support guidance explains how to work out an overpayment allowance using a fixed reference date. The amount is based on what was owed on 1 January, or when a new mortgage began later in the year, rather than simply on the balance shown today. Your own mortgage terms remain the final check.",
    keyFeatures: [
      "Published annual allowance: 10% of the reference balance",
      "Reference balance: 1 January, or mortgage start date if later",
      "Rules are applied separately to each mortgage account",
      "Monthly payments normally stay the same unless you ask to change them"
    ],
    overpaymentPolicy: "Principality says borrowers can generally repay an extra 10% of the balance owed on 1 January each year, or the balance at mortgage start for a loan begun after 1 January. Payments above that limit during an early repayment charge period attract a charge; the rule applies to each mortgage account individually. Principality recalculates balance and interest immediately, while the contractual monthly payment remains unchanged unless you request a change. Check your own product terms before paying.",
    whatMakesThemDifferent: "A January reference date and separate account limits can make a quick 10% calculation on today's combined balance misleading. This model keeps the scheduled payment unchanged, which is consistent with Principality's default payment treatment but cannot calculate an account-specific charge.",
    bestFor: "Existing Principality borrowers who know their 1 January balance, any separate account balances and overpayments already made this year.",
    typicalProducts: ["Existing residential mortgage", "Buy-to-let mortgage", "Product transfer"],
    overpaymentSource: "https://www.principality.co.uk/home/contact-us/help-and-support/mortgage-support",
    sourceChecked: "10 December 2026",
    overpaymentQuestions: [
      { question: "Which balance sets my Principality overpayment allowance?", answer: "Use the amount owed on 1 January for an existing mortgage, or at the start date if it began later this year. If the relevant balance was £140,000, 10% is £14,000 for that year. That is an illustration; your earlier overpayments and product terms determine what remains." },
      { question: "Can I combine allowances across two mortgage accounts?", answer: "Principality says its rules apply to each mortgage individually. Work out the allowance and payments to date for each account before deciding where to send an extra payment. The single-loan calculator does not model two mortgage parts separately." },
      { question: "Will an extra payment lower my direct debit?", answer: "Principality says the interest and balance are recalculated immediately but the monthly mortgage payment stays the same unless you ask for a change. A £300 extra every month totals £3,600 over a full year; check it against your remaining allowance and confirm any payment instruction with the society." }
    ]
  },
  "suffolk": {
    overview: "Suffolk Building Society says overpayment allowances depend on the chosen mortgage product. Its published criteria do not support treating 10% as a universal charge-free limit. An existing borrower should compare the calculator's extra-payment plan with the percentage and early repayment charge in their own offer.",
    keyFeatures: [
      "The charge-free allowance, if any, is product-specific",
      "The relevant base is the balance at completion or when the product takes effect",
      "A lump sum of £2,000 or more can give a term-versus-payment choice",
      "Interest is calculated daily and the debt reduces when an overpayment is applied"
    ],
    overpaymentPolicy: "Suffolk says any charge-free allowance depends on the product and is based on the balance at mortgage completion or when a new product becomes effective. An overpayment above the allowance may trigger an early repayment charge; full repayment during the product period can trigger the full charge. For a lump sum of at least £2,000, borrowers can choose to reduce the term or monthly payment. Smaller lump sums generally do not adjust the monthly payment until a later product change or variation, except on the standard variable rate. Check the offer for the exact allowance and payment treatment.",
    whatMakesThemDifferent: "The £2,000 lump-sum threshold is a decision point this calculator cannot apply automatically. The model keeps the scheduled payment level and estimates interest on a simplified monthly basis; Suffolk says its actual interest is calculated daily.",
    bestFor: "Existing Suffolk borrowers comparing a lump sum with a regular overpayment, with their mortgage offer and product start balance to hand.",
    typicalProducts: ["Existing repayment mortgage", "Fixed-rate product", "Standard variable rate"],
    overpaymentSource: "https://www.suffolkbuildingsociety.co.uk/mortgages/mortgage-information/general-mortgage-criteria/",
    sourceChecked: "10 December 2026",
    overpaymentQuestions: [
      { question: "Can I assume Suffolk allows 10% each year without a charge?", answer: "No universal percentage is stated in Suffolk's public criteria. Read the allowance in your own offer and identify the balance it uses at completion or product start. A £250 extra each month adds up to £3,000 over twelve months, but that alone does not establish whether it is charge-free." },
      { question: "What is different about a £2,000 lump sum?", answer: "Suffolk says a lump sum of £2,000 or more lets you choose a shorter term or a lower monthly payment. Below £2,000, the payment generally stays unchanged until a product change or variation, apart from borrowers on its standard variable rate. Ask which option will be applied before comparing it with this model." },
      { question: "Would I still save interest if the monthly payment stays the same?", answer: "Suffolk says the overpayment reduces the debt and daily interest immediately. The size of the saving depends on your rate, timing and remaining term. This model is an estimate and does not include an early repayment charge if your extra payment exceeds your offer's allowance." }
    ]
  },
  "clydesdale": {
    overview: "A Clydesdale-branded mortgage may still carry that name, but Virgin Money says its mortgage business legally transferred to Nationwide on 2 April 2026. The transfer did not itself change how an existing mortgage operates. To plan an overpayment, use your original Clydesdale or Virgin Money product terms and any subsequent notices, rather than assuming the rules for a new Nationwide deal apply.",
    keyFeatures: [
      "Existing Clydesdale-branded accounts transferred legally to Nationwide in April 2026",
      "The transfer itself did not change existing mortgage operation",
      "Everyday and Fully Flexible products have different overpayment terms",
      "The original offer and any later product-switch notice control the account"
    ],
    overpaymentPolicy: "Virgin Money's existing-customer guidance says its Everyday products allow up to 10% of the mortgage balance per calendar year without an early repayment charge during the initial product period; Fully Flexible products can permit unlimited overpayments without a charge provided the loan is not fully redeemed. Those descriptions must not be applied to every legacy Clydesdale account. Check your own mortgage offer, product type and any subsequent switch terms. The April 2026 legal transfer to Nationwide did not itself change the account's operation.",
    whatMakesThemDifferent: "The lender name on the account does not identify its overpayment facility. The published Everyday and Fully Flexible rules differ, and a later product switch can alter the terms. This calculator cannot determine which contract you hold or include an early repayment charge.",
    bestFor: "Existing Clydesdale-branded mortgage borrowers checking their own offer and servicing notices before making a regular or one-off overpayment.",
    typicalProducts: ["Existing Clydesdale-branded mortgage", "Everyday product where applicable", "Fully Flexible product where applicable"],
    overpaymentSource: "https://uk.virginmoney.com/mortgages/existing-customers/our-mortgage-features/",
    sourceChecked: "10 December 2026",
    additionalSource: { label: "Virgin Money's Nationwide mortgage-transfer notice", url: "https://uk.virginmoney.com/nationwide-transfer/mortgages/" },
    overpaymentQuestions: [
      { question: "Did the Nationwide transfer reset my Clydesdale overpayment allowance?", answer: "Virgin Money says the 2 April 2026 transfer changed the legal counterparty but did not change how an existing mortgage operates. That does not tell you your allowance or reset date. Check your account's offer and later notices, and ask the servicing team if the position is unclear." },
      { question: "Can I use the published 10% Everyday limit?", answer: "Only if your own mortgage terms place you in that product range with that facility. The public Virgin Money page also describes a different Fully Flexible product. For illustration, £200 extra each month is £2,400 over a year; neither product label nor a charge-free allowance can be inferred from that amount alone." },
      { question: "Will a lump sum shorten my term automatically?", answer: "Do not assume so. The way an extra payment affects the contractual monthly payment can depend on the account and product. This model keeps the scheduled payment level, so ask the servicing team what will happen after your lump sum before relying on its projected payoff date." }
    ]
  },

  "west-one": {
    overview: "West One offers several kinds of secured borrowing, including first-charge residential mortgages, second-charge loans and bridging finance. This monthly repayment model is for an amortising residential loan; it does not model a bridging loan, an interest-only arrangement or two loans secured on the same property.",
    keyFeatures: [
      "West One publishes a separate first-charge residential range",
      "Its second-charge range can sit alongside an existing first mortgage",
      "The product type and repayment method determine whether this model fits",
      "The rate, fees and term must come from the individual mortgage illustration"
    ],
    overpaymentPolicy: "Do not infer a charge-free overpayment allowance from the West One name. First-charge, second-charge and bridging products have different contracts. Check the relevant offer and ask the lender about early repayment charges before paying extra.",
    whatMakesThemDifferent: "A second charge adds a separate secured debt rather than replacing the first mortgage. If you have both, model each amortising balance separately and include both payments in your budget. This single-loan calculator cannot combine them or model retained-interest bridging finance.",
    bestFor: "Borrowers with a West One first-charge residential repayment illustration who want to test the quoted loan amount, rate and term; use separate calculations for any second charge.",
    typicalProducts: ["First-charge residential", "Second-charge mortgage", "Bridging finance"],
    repaymentSource: "https://www.westoneloans.co.uk/residential-mortgages",
    sourceChecked: "11 December 2026",
    repaymentQuestions: [
      { question: "Which West One product does this repayment estimate fit?", answer: "Use it for a first-charge residential capital-and-interest mortgage with the loan, rate and term from your illustration. West One also offers second-charge and bridging products. A bridging or interest-only deal can follow a different payment pattern, so this result is not its quoted monthly cost." },
      { question: "What if I am keeping my current mortgage and adding a second charge?", answer: "This tool shows one loan at a time. For example, a £160,000 existing balance and a £30,000 second charge are two separate debts, not one £190,000 mortgage at a blended rate. Model each relevant repayment loan separately, then add their payments and any fees to assess your total commitment." },
      { question: "Does the estimate tell me whether West One will lend?", answer: "No. West One describes an individual underwriting approach, but only its own assessment and offer can establish eligibility, product fees and actual repayments. The editable rate here is an example, not a current West One quotation." }
    ]
  },
  "habito": {
    overview: "Habito is a mortgage broker, not the lender that sets your mortgage rate. It became part of Monzo in April 2026, but Habito says existing customers' mortgage lender, rate and repayments did not change because of that acquisition. Use the lender named in your offer when entering details into this independent model.",
    keyFeatures: [
      "Habito compares mortgages from multiple lenders",
      "The chosen lender, not Habito, sets the loan's contractual payment",
      "The April 2026 Monzo acquisition did not itself change existing mortgages",
      "A broker recommendation must still be checked against the lender's illustration"
    ],
    overpaymentPolicy: "Habito does not set one overpayment allowance across the mortgages it brokers. Your actual lender's offer determines any charge-free amount, reset date and early repayment charge. Identify that lender before using the overpayment view.",
    whatMakesThemDifferent: "The useful comparison is between lender offers obtained through a broker, including their rates, fees and terms. A number entered here cannot represent a universal Habito product or predict which lender Habito will recommend.",
    bestFor: "People comparing repayment scenarios for mortgage offers found through Habito, once they know the actual lender and its terms.",
    typicalProducts: ["Brokered purchase mortgage", "Brokered remortgage", "Lender-specific product"],
    repaymentSource: "https://www.habito.com/blog/habito-joins-monzo",
    sourceChecked: "12 December 2026",
    repaymentQuestions: [
      { question: "Is Habito the lender behind this monthly payment?", answer: "No. Habito says it compares deals from many lenders and is paid by a lender if a mortgage completes. Enter the actual lender's loan amount, rate and term from your illustration; the prefilled rate here is only an example." },
      { question: "Did Habito joining Monzo change my existing mortgage?", answer: "Habito says its April 2026 acquisition by Monzo did not change existing customers' lender, rate or repayments. If you need your current balance or payment, use your lender's statement rather than assuming a new Monzo mortgage has replaced it." },
      { question: "How should I compare two recommendations?", answer: "Run each lender offer using the same loan amount and term, then check any product fee, other upfront costs, initial-rate end date and subsequent rate separately. This calculator estimates payments and interest; it does not rank Habito's recommendations or include every fee." }
    ],
    overpaymentQuestions: [
      { question: "Who decides how much I can overpay?", answer: "The lender named in your mortgage offer sets the allowance and any early repayment charge. Habito arranges mortgages from multiple lenders, so there is no single Habito allowance for every deal. Check your offer and current lender statement before entering an extra payment." },
      { question: "Did the Monzo acquisition change my overpayment terms?", answer: "Habito says the acquisition did not change existing customers' mortgage lender, rate or repayments. It does not replace the overpayment clause in your lender's offer. If you are moving to a new deal, compare its allowance and charges with your existing one separately." },
      { question: "What does this overpayment result leave out?", answer: "It models one repayment mortgage at a constant rate. It does not enforce your lender's allowance, calculate an early repayment charge or change the rate when a deal ends. Check those terms before treating the projected interest saving as achievable." }
    ],
    borrowingQuestions: [
      { question: "Can Habito approve the amount shown here?", answer: "No. Habito compares mortgages from lenders; the lender you apply to assesses income, spending, credit, deposit and its own product rules. This page applies a simplified 4.5x income cap and budget check, not Habito's lender matching or an approval decision." },
      { question: "How should I compare Habito recommendations?", answer: "Use the lender's illustration for each proposed loan and compare borrowing amount, deposit needed, payment, fees and deal end date. A higher modelled limit does not mean that a particular lender will offer it or that borrowing the maximum is comfortable." },
      { question: "Does the Monzo link mean Monzo will lend?", answer: "No. Habito says Monzo is not launching mortgage products as part of the acquisition. The lender named in a recommendation or mortgage offer is the one whose criteria and terms you need to check." }
    ]
  },
  "tembo": {
    overview: "Tembo describes itself as a specialist mortgage broker that compares lenders and schemes. Its Deposit Boost arrangement can involve a separate mortgage for a family supporter. This calculator models only one amortising loan, so it cannot show the full cost or obligations of a two-mortgage arrangement.",
    keyFeatures: [
      "Tembo brokers mortgages rather than setting one Tembo-wide rate",
      "Deposit Boost can involve a separate supporter's mortgage",
      "The chosen lender makes the final affordability and product decision",
      "A single-loan repayment estimate does not include a supporter's debt"
    ],
    overpaymentPolicy: "There is no single Tembo overpayment rule for all the mortgages it brokers. Check each actual lender's offer, especially where a family-support arrangement involves more than one mortgage. This independent tool does not assess early repayment charges.",
    whatMakesThemDifferent: "Tembo may help borrowers explore family-assisted routes such as Deposit Boost. A larger buying budget is not the same as a lower monthly payment; any supporter's separate borrowing and costs require their own assessment.",
    bestFor: "Borrowers comparing the payment on a specific lender offer found through Tembo, while reviewing any family support commitment separately.",
    typicalProducts: ["Brokered mortgage", "Deposit Boost arrangement", "Income Boost arrangement"],
    repaymentSource: "https://www.tembomoney.com/mortgages/deposit-boost",
    sourceChecked: "12 December 2026",
    repaymentQuestions: [
      { question: "Is the rate shown a Tembo mortgage rate?", answer: "No. Tembo is a broker and says it works with multiple lenders. Enter the rate and fees from the lender's actual illustration. A result from the prefilled example is not a Tembo offer or an affordability decision." },
      { question: "Can this model show both parts of Deposit Boost?", answer: "No. Tembo explains that Deposit Boost can involve two separate mortgages, including one for the supporter. For illustration, a £200,000 buyer loan and a separate £25,000 supporter's loan should be assessed as two debts. This page models one repayment loan and excludes the supporter's payment and fees." },
      { question: "What else matters before using family support?", answer: "Ask Tembo and the chosen lender to explain each person's borrowing, repayment obligation, fees and what happens if the family member needs to end their support. A single projected monthly payment cannot establish that the full arrangement is affordable for both households." }
    ],
    overpaymentQuestions: [
      { question: "Which mortgage should I enter for Deposit Boost?", answer: "Tembo describes Deposit Boost as involving a buyer mortgage and a separate mortgage secured on a supporter's home. Run each repayment loan separately with its own lender, balance, rate and term. One result here does not include the other loan or show the family's combined saving." },
      { question: "Is there a Tembo-wide overpayment allowance?", answer: "No single allowance can be inferred from the broker's name. Check the offer for each lender and any early repayment charge or payment limit. The supporter's loan could have different terms from the buyer's mortgage." },
      { question: "Will the displayed saving include fees or charges?", answer: "No. The model assumes a constant rate and applies the extra payments entered, but it does not apply either lender's allowance or an early repayment charge. Compare the projected saving against the actual costs and terms for each mortgage." }
    ],
    borrowingQuestions: [
      { question: "Does this result include a Deposit Boost?", answer: "No. Tembo says Deposit Boost can use a separate mortgage on a supporter's home to provide a gifted deposit. Entering a larger deposit changes this one-loan illustration, but it does not assess the supporter's borrowing, payments or risk to their home." },
      { question: "Can the displayed limit predict Tembo's recommendation?", answer: "No. Tembo compares lenders and specialist arrangements. This model uses a simplified income cap and budget check; each lender decides what it can lend after reviewing its own criteria and your circumstances." },
      { question: "What should the buyer and supporter compare?", answer: "Ask for separate illustrations and a clear account of who owes each debt, the repayments, fees and security over each property. A higher purchase budget alone cannot show whether both households can afford the arrangement." }
    ]
  },
  "mojo": {
    overview: "Mojo Mortgages is a broker, not the lender that advances your mortgage. Its current service description says its advice covers first-charge mortgages from lenders it can access, and excludes deals available only by applying directly to a lender. Use the actual lender's illustration when testing a repayment or borrowing scenario here.",
    keyFeatures: [
      "Mojo recommends first-charge mortgage products from its accessible lender panel",
      "Its advice does not compare direct-only lender deals",
      "The chosen lender sets the rate, payment, overpayment terms and lending decision",
      "This independent calculator models one capital-and-interest loan, not a recommendation"
    ],
    overpaymentPolicy: "Mojo cannot set one overpayment allowance across the mortgages it brokers. The actual lender's offer determines any charge-free amount, reset date and early repayment charge. If you are considering a new deal through Mojo, check both the cost of leaving your current mortgage and the terms of the proposed lender's product.",
    whatMakesThemDifferent: "Mojo's published service scope is first-charge mortgage advice across lenders it can access. That panel does not include deals available only direct from a lender, and Mojo says it does not compare the merits of further advances, separate second charges or unsecured loans when making its mortgage recommendation.",
    bestFor: "Borrowers comparing a first-charge lender offer found through Mojo with their current deal or another quoted offer, while checking fees and eligibility separately.",
    typicalProducts: ["Brokered first-charge purchase", "Brokered first-charge remortgage", "Lender-specific offer"],
    repaymentSource: "https://mojomortgages.com/how-we-help-you",
    additionalSource: { label: "Mojo's broker-versus-lender explanation", url: "https://mojomortgages.com/broker-guides/mortgage-broker-vs-lender" },
    sourceChecked: "13 December 2026",
    repaymentQuestions: [
      { question: "Is the prefilled rate a Mojo mortgage rate?", answer: "No. Mojo is a broker and the lender named in its illustration sets the loan rate and payment. Replace the example rate, amount and term with that lender's figures. This tool models a single capital-and-interest loan; it does not include a product fee or a later rate change." },
      { question: "Can I compare a direct-only deal here?", answer: "Yes, if you have that lender's quote: enter the same loan amount and term as a Mojo recommendation, then compare payments and total costs. Mojo says its advice does not include deals available only by applying directly to a lender. The calculator does not search or rank either set of offers for you." },
      { question: "What if I am adding borrowing to my existing mortgage?", answer: "Mojo's service document says it does not compare the merits of a further advance, a separate second charge or an unsecured loan when recommending a first-charge product. This page models one repayment loan only, so assess any existing debt, extra loan, fees and security separately before deciding." }
    ],
    overpaymentQuestions: [
      { question: "Which overpayment allowance applies after using Mojo?", answer: "The allowance in the offer from the lender you actually choose, not a Mojo-wide rule. Check the lender's statement or offer for the relevant balance, allowance period and any early repayment charge before entering an extra payment." },
      { question: "Should I overpay my current loan or switch to a Mojo-recommended deal?", answer: "Model the current loan with its own rate and allowance, then model the proposed lender's loan separately. Compare the projected interest with any exit charge, new product fee and rate after the initial deal. This calculator does not combine those costs or decide which path is cheaper." },
      { question: "What if I make a lump sum near a remortgage?", answer: "A lump sum may use part of your current lender's charge-free allowance or trigger a charge, depending on your contract. Ask that lender for the payoff and charge position on your intended date. The model assumes extra payments are accepted without a charge and keeps the scheduled payment unchanged." }
    ],
    borrowingQuestions: [
      { question: "Can Mojo approve the borrowing limit shown here?", answer: "No. This result uses RepayWise's simplified income cap and budget check. Mojo can recommend lenders from its accessible panel, but the chosen lender assesses eligibility and sets its own maximum after reviewing the application." },
      { question: "Does the estimate cover every lender Mojo could approach?", answer: "No. It does not search Mojo's panel at all. Mojo also says its advice excludes deals available only direct from a lender. Use an actual lender's illustration and compare the deposit, rate, fees and loan amount rather than treating this modelled limit as an offer." },
      { question: "Should I borrow the highest amount displayed?", answer: "The highest modelled amount is a scenario, not a target. Try a lower loan or a higher illustrative rate to see the payment change, then allow for tax, fees and spending the model does not assess fully. A lender and your own budget determine whether a proposed payment is workable." }
    ]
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

  "bm-solutions": {
    overview: "BM Solutions is a buy-to-let and let-to-buy lender. If you already have a BM mortgage, the date of your 1 January balance matters when you plan an extra payment during an early repayment charge period. This independent calculator assumes a capital-and-interest mortgage; it cannot model an interest-only rental loan's repayment strategy.",
    keyFeatures: [
      "BM's published charge-free allowance during an ERC period uses the balance on 1 January",
      "One-off and regular overpayments can both use that allowance",
      "The mortgage offer and servicing team can confirm charges for your account",
      "An interest-only loan needs a separate plan to repay its capital"
    ],
    overpaymentPolicy: "BM's intermediary criteria say that, where an early repayment charge applies, up to 10% of the amount outstanding can be repaid without that charge. BM calculates the limit from the balance on 1 January of the current calendar year and says it may change or withdraw the concession. Amounts above the limit may incur a charge, including around a product transfer or further advance. Check the offer, earlier overpayments and remaining allowance with BM before sending money.",
    whatMakesThemDifferent: "The 1 January reference balance may be different from today's balance. If you plan to switch products, BM says the concession on charges near the end of an ERC period does not excuse overpayments above the 10% allowance. The calculator does not test either condition.",
    bestFor: "Existing BM capital-and-interest borrowers comparing a planned extra payment with their remaining calendar-year allowance. Interest-only landlords should use a model suited to their repayment method and check their capital repayment plan.",
    typicalProducts: ["Buy-to-let", "Let-to-buy", "Product transfer"],
    overpaymentSource: "https://www.bmsolutions.co.uk/personal-criteria",
    additionalSource: { label: "BM's product-transfer process", url: "https://www.bmsolutions.co.uk/placing-business/product-transfers" },
    sourceChecked: "14 December 2026",
    overpaymentQuestions: [
      { question: "How do I estimate the annual allowance?", answer: "If the balance on 1 January was £180,000, 10% is £18,000. Twelve extra payments of £500 total £6,000, leaving £12,000 in this simple illustration before any other overpayments. Your actual offer, account history and BM's confirmed allowance control." },
      { question: "Does a product transfer reset or remove the charge?", answer: "Do not assume so. BM says overpayments above the 10% limit can still attract an ERC when a product transfer or further advance is involved, even close to the ERC expiry. Ask BM for the amount and timing before combining a lump sum with a switch." },
      { question: "Can I use the interest saving shown for an interest-only mortgage?", answer: "No. This calculator keeps a scheduled capital-and-interest payment in place and estimates an earlier payoff. An interest-only mortgage pays interest differently and requires a way to repay the principal; use your actual loan terms and ask BM how a capital payment changes the balance and future interest." }
    ]
  },
  "tmw": {
    overview: "The Mortgage Works (TMW) provides buy-to-let mortgages and lets borrowers make regular or one-off overpayments. The charge-free limit depends on the mortgage product. This calculator illustrates a capital-and-interest loan only; it does not reproduce an interest-only landlord's payment schedule.",
    keyFeatures: [
      "Managed Rate and Variable Rate mortgages allow unlimited overpayments without an ERC under TMW's current guidance",
      "Fixed and Lifetime Variable mortgages usually have a 10% annual allowance, subject to the offer",
      "TMW normally allocates an overpayment to interest-only parts first",
      "Borrowers can ask TMW to apply an overpayment differently"
    ],
    overpaymentPolicy: "TMW says Managed Rate and Variable Rate mortgages can be overpaid without an early repayment charge. Fixed and Lifetime Variable mortgages usually permit 10% a year without a charge, although some products differ. Check the mortgage offer or latest annual statement for your own allowance; the calculator does not know the relevant balance, reset date, earlier payments or ERC.",
    whatMakesThemDifferent: "TMW's published allocation order matters for mortgages with several parts: unless instructed otherwise, it applies extra money to interest-only parts first, then the highest-rate part and then the highest balance. A single-loan calculator cannot predict the saving across those parts.",
    bestFor: "TMW capital-and-interest borrowers testing an extra payment against the terms in their offer or annual statement. Landlords with interest-only or split mortgages should check TMW's allocation and calculate each part separately.",
    typicalProducts: ["Buy-to-let fixed rate", "Lifetime Variable", "Managed Rate", "Variable Rate"],
    overpaymentSource: "https://www.themortgageworks.co.uk/manage-your-mortgage/overpayments",
    sourceChecked: "14 December 2026",
    overpaymentQuestions: [
      { question: "Is every TMW mortgage limited to 10%?", answer: "No. TMW's guidance says Managed Rate and Variable Rate products have no charge-free overpayment limit, while fixed and Lifetime Variable products usually allow 10% annually. Some deals differ. Use your offer or annual statement, not a generic 10% assumption." },
      { question: "What does a regular extra payment add up to?", answer: "An extra £250 each month totals £3,000 over 12 months. That is arithmetic, not a confirmed TMW allowance. Include lump sums and previous extras, and ask TMW for the remaining charge-free amount before making a payment." },
      { question: "What if my mortgage has an interest-only part?", answer: "TMW says it normally allocates overpayments to interest-only parts first unless you request otherwise. This model assumes one capital-and-interest balance and cannot show that allocation or an interest-only repayment plan. Ask TMW how it will apply the money and what future payment changes to expect." }
    ]
  },
  "progressive": {
    overview: "Progressive Building Society serves mortgage borrowers in Northern Ireland. Its overpayment FAQ sets a minimum capital payment and describes an annual charge-free allowance tied to the start of the mortgage or latest rate deal. The calculator below estimates a capital-and-interest scenario, not Progressive's account-specific charge or payment recalculation.",
    keyFeatures: [
      "Progressive's published minimum overpayment is £500",
      "Its FAQ describes up to 10% of the relevant outstanding balance each allowance year without an ERC",
      "The allowance year begins at mortgage completion or the latest rate deal's start date",
      "An overpayment reduces the balance and interest from the date it is credited"
    ],
    overpaymentPolicy: "Progressive's FAQ says up to 10% of the balance outstanding can be overpaid each year without an early repayment charge, with the year beginning at original completion or the start of the latest interest-rate deal. It also states a £500 minimum capital overpayment. Paying above the limit or repaying in full may incur an ERC; check the offer and ask Progressive for your current allowance and charge before paying.",
    whatMakesThemDifferent: "The £500 minimum means a small monthly-extra scenario in this calculator may not be a payment Progressive will accept as a capital overpayment. The allowance period may also start on a deal anniversary rather than 1 January. Progressive's own account records determine both points.",
    bestFor: "Progressive borrowers testing a qualifying lump-sum or regular capital payment after checking their deal anniversary, earlier overpayments and current balance with the Society.",
    typicalProducts: ["Residential fixed rate", "Discounted rate", "Existing mortgage"],
    overpaymentSource: "https://theprogressive.com/faqs?page=7",
    additionalSource: { label: "Progressive's mortgage tariff of charges", url: "https://theprogressive.com/support/mortgage-support/mortgage-tariff-of-charges" },
    sourceChecked: "14 December 2026",
    overpaymentQuestions: [
      { question: "Will Progressive accept £200 extra each month?", answer: "Its published minimum capital overpayment is £500, so do not treat a £200 monthly setting here as an available payment method. Ask the Society whether you can save toward a qualifying lump sum and how it should be marked as a capital payment." },
      { question: "Which year does the 10% allowance use?", answer: "Progressive says it starts at original mortgage completion or the start of your latest rate deal. For illustration, 10% of a £150,000 balance at the relevant start date is £15,000, but only Progressive can confirm your applicable balance, year and amount remaining after earlier extras." },
      { question: "Does the displayed saving include an early repayment charge?", answer: "No. Progressive's tariff says a charge can apply if you exceed the mortgage's allowed overpayment or leave during a special-rate period. The model assumes extra payments are accepted without a fee and keeps the scheduled repayment unchanged; compare its result with Progressive's account-specific charge and payment treatment." }
    ]
  },
  "gen-h": {
    overview: "Generation Home (Gen H) bases its fixed-rate overpayment allowance on the loan balance when your current fixed rate began. That may differ from today's balance. This calculator can model the effect of extra payments on one capital-repayment loan, but it cannot check the allowance or instructions on your Gen H account.",
    keyFeatures: [
      "Gen H says the charge-free annual allowance is up to 10% of the balance when the current fixed rate began",
      "One-off and recurring extras can be arranged from the Gen H dashboard",
      "For a repayment mortgage, Gen H normally applies extras to shorten the term unless you ask otherwise",
      "Interest savings begin when Gen H receives the payment; account payment or term changes follow its review milestones"
    ],
    overpaymentPolicy: "Gen H says you may overpay up to 10% of the loan balance at the start of your current fixed initial interest rate in each year without an early repayment charge. An excess may attract a charge under your offer. Gen H asks for eight working days' notice before your mortgage anniversary if you want an overpayment to use the current year's allowance. Check the opening balance, previous extras, allowance year and any charge with Gen H before sending a lump sum.",
    whatMakesThemDifferent: "Gen H normally uses an overpayment on a capital-repayment mortgage to shorten the term, but you can ask it to reduce the monthly payment instead. It says interest savings start once it receives the money, while a formal term or payment change occurs at a loan anniversary or after another 5% of the balance has been repaid. The model keeps your scheduled payment fixed and shows a smooth monthly path, so its payoff date is an illustration rather than your account schedule.",
    bestFor: "Existing Gen H capital-repayment borrowers comparing a regular extra payment with a lump sum, with their fixed-rate start balance, anniversary date, offer and overpayment history to hand.",
    typicalProducts: ["Residential capital-repayment mortgage", "Residential interest-only mortgage", "Part-and-part mortgage"],
    overpaymentSource: "https://www.generationhome.com/help/managing-your-mortgage/how-do-i-make-a-mortgage-overpayment",
    additionalSource: { label: "Gen H on when savings and payment changes take effect", url: "https://www.generationhome.com/help/managing-your-mortgage/what-is-an-overpayment-and-what-are-the-benefits" },
    sourceChecked: "27 December 2026",
    overpaymentQuestions: [
      { question: "Which balance sets my Gen H overpayment limit?", answer: "Gen H uses the loan balance when your current fixed initial rate began, not the balance on the payment date. For illustration, 10% of a £200,000 start balance is £20,000 for the year; twelve £500 extras total £6,000, leaving £14,000 before any other extras. Confirm your actual opening balance and remaining allowance with Gen H." },
      { question: "Will Gen H reduce my payment or shorten my term?", answer: "On a capital-repayment mortgage, Gen H normally applies overpayments to shorten the term unless you ask it to lower the monthly payment. It says the formal change happens at a loan anniversary or after another 5% of the balance has been repaid. This calculator assumes you keep paying the scheduled amount." },
      { question: "Can I make a lump sum just before my mortgage anniversary?", answer: "Gen H asks for eight working days' notice before the anniversary for an overpayment to count against the current year's allowance. Check the deadline and available allowance in your dashboard or with its servicing team before timing the payment." },
      { question: "Does this calculator fit an interest-only or part-and-part Gen H loan?", answer: "No. Gen H says an interest-only overpayment normally lowers the monthly interest payment without shortening the term; a part-and-part borrower must choose which portion receives the money. This model assumes one capital-repayment balance, so ask Gen H for the effect on each part instead." },
      { question: "Can I take an overpayment back if my budget changes?", answer: "Gen H says an overpayment cannot be refunded or used to cover a later missed contractual payment. Keep cash you may need before paying extra; the model does not assess your emergency reserve." }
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
