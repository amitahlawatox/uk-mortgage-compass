import { Link } from "react-router-dom";

const moneyHelper = "https://www.moneyhelper.org.uk/en/homes/buying-a-home/remortgaging-to-cut-costs.html";

export const RemortgageGuideContent = () => (
  <section className="mt-12 space-y-7 border-t border-border pt-10 text-sm leading-relaxed text-muted-foreground">
    <div>
      <h2 className="mb-3 text-xl font-bold tracking-tight text-foreground">How to compare remortgage costs fairly</h2>
      <p>
        A lower monthly payment does not settle the decision. Compare both options from the same starting balance and over
        the same future period. This calculator shows interest paid, upfront switching costs, payments made and the balance
        still owed at the end. Its headline cost difference is <strong>interest plus entered upfront costs</strong>; principal
        repaid is not counted as a cost twice. A longer new term can lower the monthly payment while leaving more capital
        outstanding. Check that both quoted rates last for the period you select.
      </p>
    </div>

    <div>
      <h2 className="mb-3 text-lg font-bold tracking-tight text-foreground">Worked two-year comparison</h2>
      <p>
        Suppose the balance is £200,000 with 20 years remaining. At an illustrative 5.5% rate for staying, the modelled
        payment is £1,375.77 a month and two years of interest is about £21,399. At 4.2% on a new 20-year mortgage,
        the modelled payment is £1,233.14 and two years of interest is about £16,272. If changing lender costs £1,500
        upfront, the new option's <strong>interest-plus-fee cost is about £3,628 lower</strong> over those two years.
        Both rates are hypothetical and assumed unchanged for the full two years; the figures are not current offers.
        The comparison omits other legal, valuation and exit costs, cashback and a fee added to the loan.
      </p>
    </div>

    <div>
      <h2 className="mb-3 text-lg font-bold tracking-tight text-foreground">Before deciding to switch</h2>
      <ol className="list-decimal space-y-2 pl-5">
        <li>Ask your current lender for a product transfer illustration as well as obtaining a remortgage illustration. A product transfer changes the deal with your existing lender; a remortgage moves the loan to another lender.</li>
        <li>Check when your current deal ends and whether leaving early triggers an early repayment charge. Enter that charge and any upfront product fee here.</li>
        <li>Compare the actual illustrations for any fees financed into the mortgage, a different loan term, later rates and the balance at the comparison date. This tool does not assess eligibility.</li>
      </ol>
      <p className="mt-3">
        Our <Link className="text-accent underline" to="/guides/fixed-rate-ending">fixed-rate ending guide</Link> covers the timing and paperwork; the calculator above focuses on the numbers.
      </p>
    </div>

    <p className="border-t border-border pt-4 text-xs">
      Example recalculated 8 December 2026 using monthly amortisation and the same two-year window; amounts above are rounded
      for readability. Source for product transfers, remortgaging and switching costs: <a className="text-accent underline" href={moneyHelper} target="_blank" rel="noopener noreferrer">MoneyHelper, Remortgaging to get the best deal</a>.
    </p>
  </section>
);
