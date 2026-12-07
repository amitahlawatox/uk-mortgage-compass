import { Link } from "react-router-dom";

const moneyHelperAffordability =
  "https://www.moneyhelper.org.uk/en/homes/buying-a-home/how-much-can-you-afford-to-borrow-for-a-mortgage";
const fcaRules = "https://handbook.fca.org.uk/handbook/mcob11";
const fcaStressTest = "https://www.fca.org.uk/firms/interest-rate-stress-test-rule";
const bankOfEnglandLti =
  "https://www.bankofengland.co.uk/prudential-regulation/key-initiatives/high-loan-to-income-lending";

export const BorrowingGuideContent = () => (
  <section className="mt-12 border-t border-border pt-10 text-sm leading-relaxed space-y-9">
    <header className="space-y-3">
      <h2 className="text-2xl font-bold tracking-tight">Turn a borrowing estimate into a safer home budget</h2>
      <p className="text-muted-foreground">
        A borrowing calculator can help you compare scenarios before you speak to a lender. It
        cannot decide whether a mortgage is affordable for you or predict an offer. MoneyHelper
        explains that lenders consider income, outgoings and employment circumstances, and that
        most people may be offered less than a simple income multiple suggests.
      </p>
      <p className="text-muted-foreground">
        This tool uses the lower of two <strong>illustrative</strong> limits: 4.5 times the gross
        annual income you enter, or the loan whose modelled monthly payment fits within 45% of
        gross monthly income after the committed outgoings you enter. That 45% is our modelling
        assumption. It is <strong>not</strong> take-home pay, an FCA rule or a lender threshold.
        The tool does not calculate income tax or National Insurance, or gather all essential
        household spending. It also does not apply a particular lender&apos;s credit, property,
        loan-to-value or product rules.
      </p>
    </header>

    <section className="space-y-3">
      <h3 className="text-xl font-semibold">Example: an income cap is not an offer</h3>
      <p className="text-muted-foreground">
        At the model&apos;s 4.5 times cap, an illustrative £55,000 single income gives a £247,500
        cap. Adding an illustrative £35,000 partner income makes combined gross income £90,000
        and the cap £405,000. The budget check can produce a lower figure, and a lender can
        assess either application differently. These are arithmetic illustrations, not amounts
        that either household is eligible to borrow.
      </p>
      <p className="text-muted-foreground">
        The Bank of England monitors lending at or above 4.5 times income through an
        <em> aggregate</em> high loan-to-income flow measure. It is not a universal legal
        maximum for an individual applicant. MoneyHelper describes 4.5 times as a common
        planning limit, while warning that actual offers depend on a fuller assessment.
      </p>
    </section>

    <section className="space-y-3">
      <h3 className="text-xl font-semibold">Test the payment, not just the headline loan</h3>
      <p className="text-muted-foreground">
        For a hypothetical £250,000 repayment mortgage over 30 years, a constant 4.75% annual
        rate gives a monthly payment of about £1,304.12. At 7.75%, the same loan and term give
        about £1,791.03 per month: £486.91 more. The rates are scenario inputs, not current
        product quotes or forecasts; the illustration excludes fees and later rate changes.
      </p>
      <div className="overflow-x-auto rounded-2xl border">
        <table className="w-full text-left">
          <thead className="bg-secondary/50">
            <tr>
              <th className="px-4 py-3">Illustrative rate</th>
              <th className="px-4 py-3">Loan and term</th>
              <th className="px-4 py-3">Modelled monthly payment</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            <tr><td className="px-4 py-3">4.75%</td><td className="px-4 py-3">£250,000 / 30 years</td><td className="px-4 py-3">£1,304.12</td></tr>
            <tr><td className="px-4 py-3">7.75%</td><td className="px-4 py-3">£250,000 / 30 years</td><td className="px-4 py-3">£1,791.03</td></tr>
          </tbody>
        </table>
      </div>
      <p className="text-muted-foreground">
        The calculator&apos;s +3 percentage point display is a sensitivity check using its
        simplified budget. It is not a lender stress-test result. The FCA says firms set their
        own basis for testing likely future interest rate rises within its rules, and some
        mortgages fixed for at least the first five years do not require that stress test.
        Use the <Link className="text-accent underline" to="/calculators/repayment">repayment calculator</Link>{" "}
        to compare a quoted loan, rate and term.
      </p>
    </section>

    <section className="space-y-3">
      <h3 className="text-xl font-semibold">Build the budget a lender will actually examine</h3>
      <p className="text-muted-foreground">
        FCA responsible-lending rules require lenders to take account of income net of tax and
        National Insurance, committed expenditure, and basic essential and quality-of-living
        costs. They cannot base affordability on expected house-price growth. Your own budget
        should also allow for costs this simplified tool does not ask you to enter. Gather
        evidence of income, debts and regular household bills before seeking a decision in
        principle or a full mortgage offer.
      </p>
      <p className="text-muted-foreground">
        Add the deposit to a loan estimate only as a <em>before-cost</em> property-price
        illustration. It does not reserve money for tax, legal fees, moving costs or repairs,
        and a lender&apos;s loan-to-value limits may reduce what you can buy. Our{" "}
        <Link className="text-accent underline" to="/guides/mortgage-deposit-vs-cash-reserve">deposit and cash reserve guide</Link>{" "}
        helps separate the money going into the purchase from the cash you keep available.
        If a fixed deal is ending, the{" "}
        <Link className="text-accent underline" to="/guides/fixed-rate-ending">fixed-rate ending guide</Link>{" "}
        explains how to compare the whole cost of real offers.
      </p>
    </section>

    <footer className="rounded-2xl border p-5 text-muted-foreground space-y-2">
      <p>
        <strong>Sources checked 7 December 2026:</strong>{" "}
        <a className="text-accent underline" href={moneyHelperAffordability} target="_blank" rel="noopener noreferrer">MoneyHelper on mortgage affordability</a>,{" "}
        <a className="text-accent underline" href={fcaRules} target="_blank" rel="noopener noreferrer">FCA responsible-lending rules</a>,{" "}
        <a className="text-accent underline" href={fcaStressTest} target="_blank" rel="noopener noreferrer">FCA stress-test guidance</a>{" "}
        and <a className="text-accent underline" href={bankOfEnglandLti} target="_blank" rel="noopener noreferrer">Bank of England high-LTI monitoring</a>.
      </p>
      <p>
        General UK information, not personal mortgage advice. Check the loan, monthly payment,
        fees, term, property and eligibility with a lender or qualified adviser before making
        a decision. The examples above use standard level-payment arithmetic and assume no fees.
      </p>
    </footer>
  </section>
);
