import { Link } from "react-router-dom";

const linkClass = "text-accent underline underline-offset-2";

export const BuyingCostGuideContent = () => (
  <article className="mt-12 space-y-8 border-t border-border pt-10 text-sm leading-relaxed text-muted-foreground">
    <header>
      <p className="text-xs font-semibold uppercase tracking-wider text-accent">Buying-cost guide · checked 9 December 2026</p>
      <h2 className="mt-2 text-2xl font-semibold text-foreground">A mortgage deposit is only one part of the cash you need</h2>
      <p className="mt-3">
        Start with the property price and the deposit you expect to use. This planner then shows
        the remaining mortgage, a constant-rate payment estimate and the cash needed for the
        deposit, residential property tax and any fees you choose to include. It is a planning
        view, not a mortgage offer or a complete conveyancing quote.
      </p>
    </header>

    <section className="space-y-3">
      <h3 className="text-lg font-semibold text-foreground">What changes when the price moves?</h3>
      <p>
        Consider a hypothetical first-time buyer in England purchasing a £400,000 main home with
        a 10% deposit. The deposit is £40,000. Under current first-time buyer SDLT bands, tax is
        £5,000, bringing the deposit-plus-tax amount to £45,000 before legal work, survey, mortgage
        fees, moving or insurance. A buyer who does not qualify for the relief would instead pay
        £10,000 standard SDLT on that price. Your actual buyer status and completion date matter;
        check <Link className={linkClass} to="/guides/first-time-buyer-stamp-duty">the relief conditions</Link> and
        the <Link className={linkClass} to="/calculators/stamp-duty">tax-band breakdown</Link> before setting a budget.
      </p>
    </section>

    <section className="space-y-3">
      <h3 className="text-lg font-semibold text-foreground">Replace the sample fees with your own quotes</h3>
      <p>
        Legal, survey, lender, broker and moving charges vary by transaction. The optional fee
        fields above are editable planning amounts, not a claim about what your purchase will cost.
        Ask each provider which charges are payable before completion and whether any mortgage
        fee is added to the loan, because borrowing a fee can increase interest over time.
        <a className={linkClass} href="https://www.moneyhelper.org.uk/en/homes/buying-a-home/estimate-your-overall-buying-and-moving-costs.html" target="_blank" rel="noopener noreferrer"> MoneyHelper&apos;s buying-cost checklist</a> covers expenses that a deposit-and-tax sum can miss.
      </p>
    </section>

    <section className="space-y-3">
      <h3 className="text-lg font-semibold text-foreground">Keep the tax and mortgage decisions separate</h3>
      <p>
        Property tax is based on the property and transaction, not the lender you choose. The
        tax model uses current residential bands checked on 9 December 2026, but it cannot
        establish every relief, exemption or surcharge. Confirm the tax with your conveyancer and
        the relevant official calculator. Then compare mortgage offers using their quoted rate,
        term and fees. A lower estimated monthly payment can still mean more interest over a
        longer term. See the <Link className={linkClass} to="/guides/mortgage-deposit-vs-cash-reserve">deposit and cash-reserve guide</Link> before using all available savings upfront.
      </p>
      <p className="text-xs">
        Sources: <a className={linkClass} href="https://www.gov.uk/stamp-duty-land-tax/residential-property-rates" target="_blank" rel="noopener noreferrer">HMRC residential SDLT rates</a> and{" "}
        <a className={linkClass} href="https://www.moneyhelper.org.uk/en/homes/buying-a-home/estimate-your-overall-buying-and-moving-costs.html" target="_blank" rel="noopener noreferrer">MoneyHelper buying and moving costs</a>.
        Worked tax amounts were independently recalculated from the HMRC bands.
      </p>
    </section>
  </article>
);
