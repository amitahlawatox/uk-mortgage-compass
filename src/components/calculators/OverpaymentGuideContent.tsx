import { Link } from "react-router-dom";

const moneyHelper = "https://www.moneyhelper.org.uk/en/homes/buying-a-home/should-you-pay-off-your-mortgage-early";

export const OverpaymentGuideContent = () => (
  <section className="mt-12 space-y-7 border-t border-border pt-10 text-sm leading-relaxed text-muted-foreground">
    <div>
      <h2 className="mb-3 text-xl font-bold tracking-tight text-foreground">What a mortgage overpayment changes</h2>
      <p>
        An overpayment reduces the balance on which future interest is charged. This calculator compares a repayment
        mortgage with no extra payments against the same mortgage with the monthly, quarterly, annual or one-off payments
        you enter. It keeps the interest rate and scheduled monthly payment unchanged. The resulting time and interest
        saving is a model, not a promise about how your lender will recalculate your account.
      </p>
    </div>

    <div>
      <h2 className="mb-3 text-lg font-bold tracking-tight text-foreground">A worked £150-a-month example</h2>
      <p>
        With a hypothetical £250,000 balance, 25 years left and a 5% annual rate held for the entire period, the scheduled
        payment is about <strong>£1,461.48 a month</strong>. Under this calculator's monthly-interest and unchanged-payment
        assumptions, adding £150 each month cuts modelled interest from about £188,441 to £152,908 and clears the loan
        about <strong>four years and one month earlier</strong>. That is roughly £35,533 less interest before any charge.
        The 5% rate is illustrative, not a live mortgage rate. A rate change, lender rounding, a payment recalculation or
        an early repayment charge would change the result.
      </p>
    </div>

    <div>
      <h2 className="mb-3 text-lg font-bold tracking-tight text-foreground">Three checks before you overpay</h2>
      <ol className="list-decimal space-y-2 pl-5">
        <li><strong>Your deal:</strong> find the allowance period, how the lender measures it and any early repayment charge in your mortgage documents. MoneyHelper says many lenders permit up to 10% a year without a penalty; that is not a rule for every product.</li>
        <li><strong>Your cash:</strong> keep money available for emergencies and near-term costs. Once paid into a mortgage, an overpayment may be difficult to access again.</li>
        <li><strong>Your lender's treatment:</strong> ask whether extra payments shorten the term, reduce future payments or are held until a recalculation date. The calculator models a fixed scheduled payment and a shorter term.</li>
      </ol>
      <p className="mt-3">
        For the broader choice between overpaying and retaining savings, read our <Link className="text-accent underline" to="/guides/mortgage-overpayment-guide">mortgage overpayment guide</Link>.
        If your deal ends soon, see the <Link className="text-accent underline" to="/guides/fixed-rate-ending">fixed-rate ending guide</Link> before assuming today's rate continues.
      </p>
    </div>

    <p className="border-t border-border pt-4 text-xs">
      Figures independently recalculated on 8 December 2026 with monthly interest, a £1,461.48 scheduled payment and
      £150 extra every month; totals are rounded to pounds. Source for overpayment allowances, charges and keeping cash
      available: <a className="text-accent underline" href={moneyHelper} target="_blank" rel="noopener noreferrer">MoneyHelper, Should you pay off your mortgage early?</a>
    </p>
  </section>
);
