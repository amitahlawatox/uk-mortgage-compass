import { Link } from "react-router-dom";

const furtherAdvance = "https://www.moneyhelper.org.uk/en/homes/buying-a-home/increasing-your-mortgage-getting-a-further-advance";
const secondCharge = "https://www.moneyhelper.org.uk/en/homes/buying-a-home/second-charge-or-second-mortgages";

export const HomeImprovementGuideContent = () => (
  <section className="mt-12 space-y-7 border-t border-border pt-10 text-sm leading-relaxed text-muted-foreground">
    <div>
      <h2 className="mb-3 text-xl font-bold tracking-tight text-foreground">Borrowing for home improvements: read the terms behind the total</h2>
      <p>
        This tool compares two simplified ways to fund a project: a separate personal loan and adding the same amount
        to your current mortgage balance. It assumes the extra mortgage borrowing gets the <em>same</em> rate and remaining
        term as your existing loan. A real further advance may have its own rate and term; a full remortgage may change
        the rate on your entire balance. Fees, early repayment charges and changes to the property's value are excluded.
        The result therefore cannot identify the cheapest available product for you.
      </p>
    </div>

    <div>
      <h2 className="mb-3 text-lg font-bold tracking-tight text-foreground">Why the smaller payment may cost more</h2>
      <p>
        For a hypothetical £30,000 project, a 7.9% annual interest rate over five years gives a personal-loan payment
        of about <strong>£606.86 a month</strong> and £6,411 interest in this model. At 4.5% over 22 years, spreading the
        same £30,000 across a mortgage adds only about <strong>£179.22 a month</strong>, but about £17,313 interest over
        the full 22 years. The lower rate does not compensate for the much longer term in this example. These are
        illustrative constant rates, not current quotes. The two totals cover different lengths of time, so also compare
        how much you would still owe at the date you expect to move or change deals.
      </p>
    </div>

    <div>
      <h2 className="mb-3 text-lg font-bold tracking-tight text-foreground">Which borrowing route are you actually offered?</h2>
      <ul className="list-disc space-y-2 pl-5">
        <li><strong>Personal loan:</strong> ask for your personalised interest rate, term and total repayable. The calculator uses an annual interest rate, not an APR including fees.</li>
        <li><strong>Further advance:</strong> ask your existing lender whether the new borrowing has a separate rate or term, and whether the amount is secured on your home.</li>
        <li><strong>Full remortgage or second charge:</strong> compare the effect on your existing mortgage, all charges and the risk of securing more debt on your home. These products are outside this two-option model.</li>
      </ul>
      <p className="mt-3">
        Read our <Link className="text-accent underline" to="/guides/borrow-for-home-improvements">home-improvement borrowing guide</Link> for a fuller route comparison, then take personalised written figures from each lender.
      </p>
    </div>

    <p className="border-t border-border pt-4 text-xs">
      Example independently recalculated 8 December 2026 with monthly amortisation; amounts are rounded to the nearest
      pound or penny as shown. Sources: <a className="text-accent underline" href={furtherAdvance} target="_blank" rel="noopener noreferrer">MoneyHelper on further advances</a> and <a className="text-accent underline" href={secondCharge} target="_blank" rel="noopener noreferrer">MoneyHelper on second-charge mortgages</a>.
    </p>
  </section>
);
