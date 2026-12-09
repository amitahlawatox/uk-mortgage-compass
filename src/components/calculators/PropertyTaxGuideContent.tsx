import { Link } from "react-router-dom";

const sourceClass = "text-accent underline underline-offset-2";

export const PropertyTaxGuideContent = () => (
  <article className="mt-12 space-y-8 border-t border-border pt-10 text-sm leading-relaxed text-muted-foreground">
    <header>
      <p className="text-xs font-semibold uppercase tracking-wider text-accent">Rates checked 9 December 2026</p>
      <h2 className="mt-2 text-2xl font-semibold text-foreground">Which UK property tax applies to your purchase?</h2>
      <p className="mt-3">
        Choose the nation where the property is located, then enter the price and the buyer status that
        fits your transaction. The calculator applies marginal residential bands: only the portion
        inside each band is taxed at that band&apos;s rate. It models a current purchase, so use the
        official national calculator for a past or future completion date.
      </p>
    </header>

    <section className="space-y-3">
      <h3 className="text-lg font-semibold text-foreground">England and Northern Ireland: check the £500,000 relief limit</h3>
      <p>
        For an ordinary £400,000 purchase, standard SDLT is £10,000: £2,500 on the portion from
        £125,000 to £250,000, then £7,500 on the portion from £250,000 to £400,000. If every buyer
        qualifies for first-time buyer relief and the home will be their main residence, SDLT is
        £5,000 instead. The relief ends entirely above a £500,000 purchase price; it is not a
        discount on just the excess. See our <Link className={sourceClass} to="/guides/first-time-buyer-stamp-duty">first-time buyer SDLT guide</Link> for
        a cash-budget comparison. HMRC publishes the <a className={sourceClass} href="https://www.gov.uk/stamp-duty-land-tax/residential-property-rates" target="_blank" rel="noopener noreferrer">current SDLT bands and relief limit</a>.
      </p>
    </section>

    <section className="space-y-3">
      <h3 className="text-lg font-semibold text-foreground">Scotland and Wales use different rules</h3>
      <p>
        Scotland charges LBTT. Its first-time buyer relief raises the nil-rate threshold from
        £145,000 to £175,000, saving up to £600 where the buyer qualifies. Wales charges LTT and
        has no separate first-time buyer relief. For some additional purchases, Wales uses its
        own higher residential bands rather than adding a flat percentage to standard LTT.
        Compare the <Link className={sourceClass} to="/calculators/stamp-duty/scotland">Scottish LBTT calculator</Link> and
        <Link className={sourceClass} to="/calculators/stamp-duty/wales"> Welsh LTT calculator</Link> only for a home in the relevant nation.
      </p>
    </section>

    <section className="space-y-3">
      <h3 className="text-lg font-semibold text-foreground">Before you use the result in a budget</h3>
      <p>
        The additional-property switch is a simplified assumption. Selling and replacing a main
        home, joint buyers, non-UK residence, shared ownership, leases, linked transactions and
        company purchases can change the outcome. Use the official calculator for the nation and
        ask your conveyancer to confirm the liability and effective date. Add the confirmed tax
        to your deposit and other costs in our <Link className={sourceClass} to="/calculators/affordability">buying-cost planner</Link>.
      </p>
      <p className="text-xs">
        Sources: <a className={sourceClass} href="https://www.gov.uk/stamp-duty-land-tax/residential-property-rates" target="_blank" rel="noopener noreferrer">HMRC residential SDLT rates</a>,{" "}
        <a className={sourceClass} href="https://revenue.scot/taxes/land-buildings-transaction-tax/residential-property" target="_blank" rel="noopener noreferrer">Revenue Scotland LBTT rates</a> and{" "}
        <a className={sourceClass} href="https://www.gov.wales/land-transaction-tax-rates-and-bands" target="_blank" rel="noopener noreferrer">Welsh Government LTT rates</a>.
        Worked SDLT amounts were independently recalculated from the published bands.
      </p>
    </section>
  </article>
);
