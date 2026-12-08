import { Link } from "react-router-dom";

const sources = [
  {
    label: "MoneyHelper: mortgage repayment calculator",
    href: "https://www.moneyhelper.org.uk/en/homes/buying-a-home/mortgage-repayment-calculator",
  },
  {
    label: "MoneyHelper: interest-only and repayment mortgages",
    href: "https://www.moneyhelper.org.uk/en/homes/buying-a-home/mortgage-repayment-options",
  },
];

export const RepaymentGuideContent = () => (
  <section className="mt-12 pt-10 border-t border-border space-y-8 text-sm text-muted-foreground leading-relaxed">
    <div>
      <h2 className="text-xl font-bold tracking-tight text-foreground mb-3">How to use your mortgage repayment estimate</h2>
      <p>
        Enter the amount you would borrow, a mortgage term and the annual interest rate you want to model. The result is an
        illustration for a <strong>capital repayment mortgage</strong>: each monthly payment pays interest and reduces the balance.
        It assumes the same rate throughout the whole term and equal monthly payments. It does not predict the rate you will
        receive or include product fees, insurance, an early repayment charge, or a change of deal. For an actual offer, compare
        your lender's mortgage illustration and confirmed payment schedule. MoneyHelper also describes its calculator results
        as estimates, with the lender confirming the actual amount and payment date.
      </p>
    </div>

    <div>
      <h2 className="text-lg font-bold tracking-tight text-foreground mb-3">A worked example: payment versus total interest</h2>
      <p>
        As at 8 December 2026, take a hypothetical £250,000 loan at an illustrative 4.75% annual rate. With a 25-year term
        and that rate held for every month, the model gives <strong>£1,425.29 per month</strong> and <strong>£177,588.02 total
        interest</strong>. Stretching the same loan and rate to 30 years lowers the modelled payment to £1,304.12 per month,
        but raises total interest to £219,482.60. That is roughly £121 less each month and £41,895 more interest over the
        full term. These figures are calculated with the standard monthly amortisation formula before lender-specific rounding;
        4.75% is an example, not a current mortgage offer or a forecast.
      </p>
      <p className="mt-3">
        At 5.75% for the <em>entire</em> 25-year term, the same model produces £1,572.77 per month and £221,829.80 total
        interest. This comparison changes the assumed rate from month one. If your fixed deal ends later, calculate the
        new payment using the balance and remaining term <em>at that point</em>; do not treat the comparison as a forecast of
        the payment after a future rate change.
      </p>
    </div>

    <div>
      <h2 className="text-lg font-bold tracking-tight text-foreground mb-3">Which number should guide your decision?</h2>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>Monthly payment:</strong> check it against your budget, allowing for housing costs and other commitments beyond the mortgage.</li>
        <li><strong>Total interest:</strong> use it to compare term or rate scenarios only when their assumptions are the same. A short fixed deal does not lock in the illustrated rate for 25 or 30 years.</li>
        <li><strong>Higher-rate scenario:</strong> see what starting a new loan one percentage point higher would do. It is a sensitivity check, not a lender affordability assessment or a prediction.</li>
        <li><strong>Lender illustration:</strong> check the actual rate, deal length, fees, possible early repayment charge and what happens after the initial deal ends.</li>
      </ul>
      <p className="mt-3">
        For the next decision, see our <Link className="text-accent underline" to="/guides/fixed-rate-ending">fixed-rate ending guide</Link>,
        <Link className="text-accent underline ml-1" to="/guides/mortgage-overpayment-guide">overpayment guide</Link>, and
        <Link className="text-accent underline ml-1" to="/guides/interest-only-vs-repayment-mortgage">repayment versus interest-only guide</Link>.
        If you plan to make extra payments, check your mortgage's own overpayment terms first.
      </p>
    </div>

    <div>
      <h2 className="text-lg font-bold tracking-tight text-foreground mb-3">Sources and method</h2>
      <p>
        Our worked figures use M = P × r ÷ (1 − (1 + r)<sup>−n</sup>), where P is £250,000, r is the annual rate divided
        by 12 and n is the term in months. Total interest is the unrounded monthly payment multiplied by n, minus P;
        displayed figures are rounded to pennies. For guidance on the limits of repayment estimates and the difference
        between repayment and interest-only mortgages, see:
      </p>
      <ul className="list-disc pl-5 mt-2 space-y-1">
        {sources.map((source) => (
          <li key={source.href}><a className="text-accent underline" href={source.href} target="_blank" rel="noopener noreferrer">{source.label}</a></li>
        ))}
      </ul>
    </div>
  </section>
);
