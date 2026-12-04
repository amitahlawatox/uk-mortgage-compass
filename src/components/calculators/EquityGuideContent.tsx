import { Link } from "react-router-dom";

const remortgageGuidance =
  "https://www.moneyhelper.org.uk/en/homes/buying-a-home/remortgaging-to-cut-costs.html";
const secondChargeGuidance =
  "https://www.moneyhelper.org.uk/en/homes/buying-a-home/second-charge-or-second-mortgages";
const sellingGuidance =
  "https://www.moneyhelper.org.uk/en/homes/buying-a-home/selling-your-house-or-flat-england-wales-northern-ireland";

export const EquityGuideContent = () => (
  <section className="mt-12 border-t border-border pt-10 text-sm leading-relaxed space-y-9">
    <header className="space-y-3">
      <h2 className="text-2xl font-bold tracking-tight">Use equity and LTV to test a remortgage decision</h2>
      <p className="text-muted-foreground">
        Home equity is the property value left after subtracting what you owe on mortgages
        secured against it. Loan-to-value (LTV) is the outstanding mortgage balance divided by
        the property value, expressed as a percentage. They are useful starting points, but
        neither is a cash amount a lender has agreed to release. MoneyHelper explains that a
        lender&apos;s valuation can differ from your estimate and affect the mortgage products
        available to you.
      </p>
      <p className="text-muted-foreground">
        This calculator estimates today&apos;s mortgage balance from the original loan, rate,
        term and elapsed years you enter. It assumes that rate has stayed the same and that
        the modelled payment schedule matches your mortgage. Rate switches, payment changes,
        fees and lender-specific interest methods can make your actual balance different.
        Before acting, get the current balance or a redemption figure from your lender.
      </p>
    </header>

    <section className="space-y-3">
      <h3 className="text-xl font-semibold">An example: the valuation changes the LTV</h3>
      <p className="text-muted-foreground">
        Suppose the actual outstanding mortgage is £200,000. If the home is worth £350,000,
        estimated equity is £150,000 and LTV is 57.1% (£200,000 ÷ £350,000). If a lender
        values it at £320,000 instead, equity is £120,000 and LTV is 62.5%. This is a
        hypothetical comparison, not a prediction of a property valuation or a rate offer.
      </p>
      <div className="overflow-x-auto rounded-2xl border">
        <table className="w-full text-left">
          <thead className="bg-secondary/50">
            <tr>
              <th className="px-4 py-3">Valuation used</th>
              <th className="px-4 py-3">Mortgage balance</th>
              <th className="px-4 py-3">Estimated equity</th>
              <th className="px-4 py-3">LTV</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            <tr>
              <td className="px-4 py-3">£350,000</td><td className="px-4 py-3">£200,000</td>
              <td className="px-4 py-3">£150,000</td><td className="px-4 py-3">57.1%</td>
            </tr>
            <tr>
              <td className="px-4 py-3">£320,000</td><td className="px-4 py-3">£200,000</td>
              <td className="px-4 py-3">£120,000</td><td className="px-4 py-3">62.5%</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-muted-foreground">
        The practical question is which valuation, maximum LTV, affordability assessment,
        fees and early repayment charges apply to the written offers you can obtain. There
        is no universal equity percentage that guarantees a remortgage or a lower rate. Our{" "}
        <Link className="text-accent underline" to="/guides/fixed-rate-ending">fixed-rate ending guide</Link>{" "}
        explains how to compare the full cost of a product transfer and a new lender.
      </p>
    </section>

    <section className="space-y-3">
      <h3 className="text-xl font-semibold">Equity is not the same as available borrowing</h3>
      <p className="text-muted-foreground">
        If the borrower in the example seeks another £30,000 against the property, the new
        total mortgage balance would be £230,000 before fees. That is 65.7% LTV at a £350,000
        valuation, or 71.9% LTV at a £320,000 valuation. It does not mean a lender will approve
        the extra £30,000. Income, commitments, property, credit record, product limits and the
        new payment all matter. Check the full written terms of a further advance, remortgage
        or second charge loan; each can change total cost and the risk to your home.
      </p>
      <p className="text-muted-foreground">
        Use the <Link className="text-accent underline" to="/calculators/repayment">repayment calculator</Link>{" "}
        to model a proposed balance, rate and term, then compare fees and remaining debt in the{" "}
        <Link className="text-accent underline" to="/calculators/remortgage">remortgage comparison</Link>.
        The <Link className="text-accent underline" to="/guides/borrow-for-home-improvements">home improvement borrowing guide</Link>{" "}
        covers these routes in more detail. MoneyHelper&apos;s second charge guidance explains
        why borrowing against a home needs an affordability assessment.
      </p>
    </section>

    <section className="space-y-3">
      <h3 className="text-xl font-semibold">If you plan to sell</h3>
      <p className="text-muted-foreground">
        A sale estimate starts with the achievable sale price, subtracts the lender&apos;s
        redemption amount and then deducts actual agent, legal and other transaction costs.
        This calculator&apos;s selling cost percentage is an editable illustration, not a fee
        quote. It does not add any early repayment charge to the redemption amount. Ask your
        lender for a statement dated for completion and obtain quotes from the professionals
        you would use. MoneyHelper describes how these amounts appear in the completion
        account for sales in England, Wales and Northern Ireland; the legal process differs
        in Scotland.
      </p>
      <p className="text-muted-foreground">
        If the amount owed is greater than the property value, the calculator displays £0
        equity and £0 net cash rather than a negative result. That does <strong>not</strong>
        erase the potential shortfall on a real sale. Speak to your lender and conveyancer
        before relying on the figure.
      </p>
    </section>

    <footer className="rounded-2xl border p-5 text-muted-foreground space-y-2">
      <p>
        <strong>Sources checked 4 December 2026:</strong>{" "}
        <a className="text-accent underline" href={remortgageGuidance} target="_blank" rel="noopener noreferrer">MoneyHelper on remortgaging, LTV and valuation</a>,{" "}
        <a className="text-accent underline" href={secondChargeGuidance} target="_blank" rel="noopener noreferrer">MoneyHelper on second charge borrowing</a>{" "}
        and{" "}
        <a className="text-accent underline" href={sellingGuidance} target="_blank" rel="noopener noreferrer">MoneyHelper on selling costs and redemption</a>.
      </p>
      <p>
        UK general information, not personal mortgage advice. The numerical examples are
        arithmetic illustrations and assume no fees. Your lender&apos;s current balance,
        valuation, product criteria and written offer govern the actual result.
      </p>
    </footer>
  </section>
);
