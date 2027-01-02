import { Link } from "react-router-dom";
import { lenders } from "@/lib/uk/lenders";

interface FAQItemProps {
  question: string;
  answer: string;
}

const FAQItem = ({ question, answer }: FAQItemProps) => (
  <details className="group border-b border-border last:border-0">
    <summary className="flex items-center justify-between py-4 cursor-pointer text-sm font-semibold hover:text-accent transition-colors">
      {question}
      <span className="text-muted-foreground group-open:rotate-45 transition-transform text-lg">+</span>
    </summary>
    <p className="pb-4 text-sm text-muted-foreground leading-relaxed">{answer}</p>
  </details>
);

interface LenderLinkGridProps {
  calculatorType: string;
  title: string;
  description: string;
}

const topLenders = ["barclays","nationwide","hsbc","halifax","lloyds-bank","santander","danske","virgin-money","natwest","coventry","accord","leeds","precise","cumberland","metro-bank","principality","suffolk","clydesdale"];

export const LenderLinkGrid = ({ calculatorType, title, description }: LenderLinkGridProps) => {
  const routeType = calculatorType === "affordability" ? "max-borrowing" : calculatorType;
  const featured = topLenders
    .map((slug) => lenders.find((l) => l.slug === slug))
    .filter(Boolean);

  return (
    <section className="mt-10 pt-8 border-t border-border">
      <h2 className="text-lg font-bold tracking-tight mb-1">{title}</h2>
      <p className="text-sm text-muted-foreground mb-4">{description}</p>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
        {featured.map((l) => (
          <Link
            key={l!.slug}
            to={`/calculators/${routeType}/${l!.slug}`}
            className="text-xs font-medium px-3 py-2 rounded-lg border border-border hover:border-accent hover:text-accent transition-colors text-center"
          >
            {l!.name}
          </Link>
        ))}
      </div>
    </section>
  );
};

export const BuyToLetSEOContent = () => (
  <section className="mt-12 pt-10 border-t border-border space-y-8">
    <div>
      <h2 className="text-xl font-bold tracking-tight mb-3">How Buy-to-Let Mortgages Work in the UK</h2>
      <div className="text-sm text-muted-foreground space-y-3 leading-relaxed">
        <p>Buy-to-let (BTL) mortgages are for property you intend to rent out rather than live in. They are assessed differently from residential mortgages: lenders focus less on your personal income and more on the rent the property is expected to generate.</p>
        <p>Most BTL lenders require a deposit of at least 25% and apply an interest coverage ratio (ICR) — the rent must typically cover 125–145% of the mortgage interest, stress-tested at a notional rate (often around 5.5% or higher). Many BTL mortgages are interest-only, keeping monthly payments lower, with the capital repaid when the property is sold or refinanced.</p>
        <p>Our buy-to-let calculator estimates your rental yield, monthly cash flow and whether the rent meets typical ICR requirements. Enter the purchase price, deposit, rate and expected rent above.</p>
      </div>
    </div>
    <div>
      <h2 className="text-lg font-bold tracking-tight mb-3">Key Numbers Every Landlord Should Check</h2>
      <div className="text-sm text-muted-foreground space-y-2 leading-relaxed">
        <ul className="list-disc list-inside space-y-1.5">
          <li><strong>Rental yield</strong> — annual rent as a percentage of the property price; gross yield ignores costs, net yield includes them.</li>
          <li><strong>Interest coverage ratio (ICR)</strong> — how far the rent exceeds the stressed mortgage interest; central to BTL approval.</li>
          <li><strong>Stamp duty surcharge</strong> — second properties carry an additional SDLT surcharge in England and Northern Ireland.</li>
          <li><strong>Tax on rental income</strong> — mortgage interest relief is now a 20% tax credit, not a deduction; factor this into net returns.</li>
          <li><strong>Void periods and costs</strong> — budget for empty months, maintenance, letting fees and insurance.</li>
        </ul>
      </div>
    </div>
    <div>
      <h2 className="text-lg font-bold tracking-tight mb-3">Frequently Asked Questions</h2>
      <div className="rounded-2xl border border-border p-4">
        <FAQItem question="How much deposit do I need for a buy-to-let mortgage?" answer="Most buy-to-let lenders require at least 25% of the property value, though the best rates often need 40% or more. A larger deposit improves your interest coverage ratio and widens the deals available." />
        <FAQItem question="What is a good rental yield in the UK?" answer="Gross rental yields of around 5–8% are generally considered healthy, though this varies widely by region. Northern cities often offer higher yields than the South East. Always compare net yield after costs, not just gross." />
        <FAQItem question="What is the interest coverage ratio (ICR)?" answer="ICR is the ratio of expected rent to the mortgage interest, stress-tested by the lender. Many require rent to cover 125–145% of interest at a notional rate. If the rent falls short, you may need a larger deposit or a lower loan." />
        <FAQItem question="Do I pay extra stamp duty on a buy-to-let?" answer="Additional-property rules may apply. England and Northern Ireland, Scotland and Wales each have different rules. Check the relevant official property tax calculator for your purchase before relying on an estimate." />
        <FAQItem question="Are buy-to-let mortgages usually interest-only?" answer="Many are. Interest-only keeps monthly payments lower and improves cash flow, but you still owe the full loan at the end of the term and need a plan to repay it — usually by selling or refinancing the property." />
      </div>
    </div>
  </section>
);

export const InterestOnlySEOContent = () => (
  <section className="mt-12 pt-10 border-t border-border space-y-8">
    <div>
      <h2 className="text-xl font-bold tracking-tight mb-3">How Interest-Only Mortgages Work</h2>
      <div className="text-sm text-muted-foreground space-y-3 leading-relaxed">
        <p>On an interest-only mortgage your monthly payment covers just the interest, not the capital. Payments are lower than a repayment mortgage, but the full loan amount is still owed at the end of the term — so you need a credible plan to repay it, such as savings, investments, or selling the property.</p>
        <p>On a £250,000 loan at 5%, interest-only costs around £1,042 a month, compared with roughly £1,461 on a repayment basis. The difference is that with repayment you own the home outright at the end; with interest-only you still owe £250,000. Lenders apply stricter criteria to interest-only deals and usually want evidence of your repayment strategy.</p>
        <p>Use the calculator above to compare interest-only and repayment side by side and see the long-term cost of each.</p>
      </div>
    </div>
    <div>
      <h2 className="text-lg font-bold tracking-tight mb-3">Frequently Asked Questions</h2>
      <div className="rounded-2xl border border-border p-4">
        <FAQItem question="Is an interest-only mortgage cheaper?" answer="The monthly payment is lower because you only pay interest. But you still owe the full loan at the end of the term, so the total cost of owning the home outright is usually higher unless your repayment plan performs well." />
        <FAQItem question="How do I repay an interest-only mortgage?" answer="Common strategies include savings and ISAs, investments, pensions, or selling the property. Lenders will want to see a credible plan before approving an interest-only mortgage and may review it during the term." />
        <FAQItem question="Can I switch from interest-only to repayment?" answer="Usually yes, subject to affordability. Switching to repayment increases your monthly payment but steadily clears the balance. Some borrowers switch part of the loan to repayment to reduce the amount owed at the end." />
        <FAQItem question="Who are interest-only mortgages suitable for?" answer="They can suit landlords, higher earners with irregular income, or those with a clear repayment vehicle. They carry more risk than repayment mortgages because the capital does not reduce automatically." />
      </div>
    </div>
  </section>
);

export const SalaryToMortgageSEOContent = () => (
  <section className="mt-12 pt-10 border-t border-border space-y-8 text-sm text-muted-foreground leading-relaxed">
    <div className="space-y-3">
      <h2 className="text-xl font-bold tracking-tight text-foreground">How much mortgage could your salary support?</h2>
      <p>Use an income multiple as a starting comparison, not a promise of borrowing. For a £45,000 gross salary, 4 times income is £180,000, 4.5 times is £202,500 and 5 times is £225,000. The calculator shows what those loan sizes and your chosen deposit imply; a lender may offer less, more or nothing after assessing your application.</p>
      <p><a className="text-accent underline" href="https://www.bankofengland.co.uk/prudential-regulation/publication/2026/october/high-loan-to-income-lending-policy-statement" target="_blank" rel="noopener noreferrer">The Bank of England classifies mortgages at or above 4.5 times income as high loan-to-income lending</a>. That is a market-level regulatory measure, not a universal borrower limit or lender offer. Our three multiples are examples for comparison, not lender product criteria.</p>
    </div>
    <div className="space-y-3">
      <h2 className="text-xl font-bold tracking-tight text-foreground">What is the difference between a loan estimate and a house budget?</h2>
      <p>The displayed property figure simply adds your entered deposit to a modelled loan. It does not check whether a lender accepts that loan-to-value ratio, property or deposit source, and it leaves out stamp duty, legal fees and other moving costs. Try the <Link className="text-accent underline" to="/calculators/stamp-duty">property-tax calculator</Link> for the relevant nation and compare the <Link className="text-accent underline" to="/calculators/repayment">repayment at a loan size you could sustain</Link>.</p>
    </div>
    <div className="space-y-3">
      <h2 className="text-xl font-bold tracking-tight text-foreground">Can this calculator decide whether you will pass affordability?</h2>
      <p>No. It subtracts only the debt commitments you enter from a simplified take-home-pay estimate, and it shows a hypothetical payment if the interest rate were three percentage points higher. It does not assess childcare, food, household bills, dependants, credit history, future changes or a lender&apos;s own criteria. A zero &ldquo;remaining&rdquo; figure may also conceal a shortfall because this display does not show negative cash.</p>
      <p><a className="text-accent underline" href="https://www.fca.org.uk/consumers/financial-impact-rising-costs-living/support-mortgages-interest-rates" target="_blank" rel="noopener noreferrer">The FCA explains</a> how lenders assess income, expenditure and, where required, potential rate rises. For a fuller planning exercise, use our <Link className="text-accent underline" to="/calculators/max-borrowing">borrowing estimate with expenditure inputs</Link>, then obtain a lender-specific illustration before making an offer.</p>
    </div>
    <div className="space-y-3">
      <h2 className="text-xl font-bold tracking-tight text-foreground">How is the take-home-pay estimate calculated?</h2>
      <p>For each salary up to £100,000, it applies the standard 2026/27 employment income-tax bands and employee Class 1 National Insurance rates for England, Wales and Northern Ireland. Net pay and the budget comparison are hidden above that per-person limit because the existing model does not reliably handle the Personal Allowance taper. It also does not model Scottish income-tax bands, personal tax codes, student-loan repayments, pensions, salary sacrifice or non-employment income. Check your payslip for an amount you can actually budget with.</p>
      <p>Sources checked 28 December 2026: <a className="text-accent underline" href="https://www.gov.uk/government/publications/rates-and-allowances-income-tax/income-tax-rates-and-allowances-current-and-past" target="_blank" rel="noopener noreferrer">HMRC income-tax rates and allowances</a> and <a className="text-accent underline" href="https://www.gov.uk/guidance/rates-and-thresholds-for-employers-2026-to-2027" target="_blank" rel="noopener noreferrer">2026/27 payroll and National Insurance thresholds</a>.</p>
    </div>
    <div>
      <h2 className="text-lg font-bold tracking-tight text-foreground mb-3">Other questions</h2>
      <div className="rounded-2xl border border-border p-4">
        <FAQItem question="Can I add my partner's salary?" answer="Yes, for an arithmetic joint-income scenario. Enter each gross salary separately so the take-home-pay illustration applies tax bands to each person. A lender will still assess both applicants' circumstances and may not use the same income multiple." />
        <FAQItem question="Will a lender count my overtime or bonus?" answer="It depends on the lender, the type and history of the income, and the evidence it asks for. Do not assume that irregular pay counts in full; ask the lender or adviser which amount it will assess." />
        <FAQItem question="Can I use the net-pay estimate if I pay Scottish income tax?" answer="No. Scotland has different employment income-tax bands, which this model does not calculate. Use your actual payslip for budgeting and treat the loan-multiple examples separately from the net-pay display." />
      </div>
    </div>
  </section>
);

export const FixOrTrackSEOContent = () => (
  <section className="mt-12 pt-10 border-t border-border space-y-8">
    <div>
      <h2 className="text-xl font-bold tracking-tight mb-3">Fixed vs Tracker Mortgages: Which Is Right for You?</h2>
      <div className="text-sm text-muted-foreground space-y-3 leading-relaxed">
        <p>A fixed-rate mortgage keeps your interest rate — and monthly payment — the same for a set period, usually 2 or 5 years. A tracker follows the Bank of England base rate plus a set margin, so your payment moves up or down as the base rate changes.</p>
        <p>Fixed rates give certainty and protect you if rates rise, but you may pay more if rates fall and there are usually early repayment charges. Trackers can be cheaper when rates are stable or falling, but your payments can increase. The right choice depends on your budget's sensitivity to change and your view on where rates are heading. The calculator above models different base-rate scenarios so you can compare.</p>
      </div>
    </div>
    <div>
      <h2 className="text-lg font-bold tracking-tight mb-3">Frequently Asked Questions</h2>
      <div className="rounded-2xl border border-border p-4">
        <FAQItem question="Should I fix my mortgage or go with a tracker?" answer="Fix if you value certainty and want protection from rate rises; choose a tracker if you can absorb payment changes and expect rates to stay flat or fall. Consider how tight your budget is and how long you want the deal for." />
        <FAQItem question="What happens to a tracker if the base rate rises?" answer="Your rate and monthly payment rise by the same amount as the base rate, because a tracker is base rate plus a fixed margin. If the base rate falls, your payment falls too." />
        <FAQItem question="Can I switch from a tracker to a fixed rate later?" answer="Often yes. Some trackers have no early repayment charges, letting you switch to a fix if rates start rising. Check your deal's terms, as some trackers do carry ERCs." />
        <FAQItem question="Are 2-year or 5-year fixes better?" answer="A 2-year fix offers flexibility to remortgage sooner; a 5-year fix gives longer certainty and usually lower fees per year, but locks you in for longer with potential ERCs. It depends on your plans and rate outlook." />
      </div>
    </div>
  </section>
);

export const RateCompareSEOContent = () => (
  <section className="mt-12 pt-10 border-t border-border space-y-8">
    <div>
      <h2 className="text-xl font-bold tracking-tight mb-3">What does this mortgage rate comparison show?</h2>
      <div className="text-sm text-muted-foreground space-y-3 leading-relaxed">
        <p>Enter the same loan and term for each scenario, then change the interest rate and product fee. The table shows estimated monthly repayments, interest and total payments if each rate stayed unchanged for the whole term. Every entered product fee is added to the loan, so the model also charges interest on it.</p>
        <p>For example, if you enter a £250,000 loan and a £1,000 fee, the repayment is modelled on £251,000. This is an illustration of how a financed fee affects repayments; it does not mean a lender will offer that rate or allow that fee to be added.</p>
      </div>
    </div>
    <div>
      <h2 className="text-lg font-bold tracking-tight mb-3">Can the lowest modelled total identify the best mortgage deal?</h2>
      <div className="text-sm text-muted-foreground space-y-3 leading-relaxed">
        <p>No. Real mortgage deals can have an introductory rate followed by another rate, as well as other fees, cashback, early repayment charges and lending criteria. This calculator does not model those features, so its full-term ranking may differ from the cost of real offers over the period you intend to keep them.</p>
        <p>Compare each lender's mortgage illustration, including its APRC, charges and what happens when an introductory period ends. If you are comparing a remortgage over a particular period, use the <a className="text-accent underline" href="/calculators/remortgage">remortgage comparison calculator</a> to examine payments and remaining balances over that period. Use the <a className="text-accent underline" href="/calculators/compare">mortgage scenario calculator</a> if you want to vary the loan size or term instead.</p>
        <p>Source checked 2 January 2027: <a className="text-accent underline" href="https://www.moneyhelper.org.uk/en/homes/buying-a-home/mortgage-interest-rate-options">MoneyHelper's guide to mortgage rates and comparing deals</a> explains APRC, fees and early exit costs; its <a className="text-accent underline" href="https://www.moneyhelper.org.uk/en/homes/buying-a-home/choosing-a-mortgage-shop-around-or-get-advice.html">mortgage advice guide</a> explains the information in a lender's mortgage illustration.</p>
      </div>
    </div>
  </section>
);

export const CompareSEOContent = () => (
  <section className="mt-12 pt-10 border-t border-border space-y-8">
    <div>
      <h2 className="text-xl font-bold tracking-tight mb-3">Comparing Mortgage Scenarios Side by Side</h2>
      <div className="text-sm text-muted-foreground space-y-3 leading-relaxed">
        <p>Small differences in rate, term or deposit can add up to tens of thousands of pounds over the life of a mortgage. Comparing scenarios side by side makes those trade-offs visible: a shorter term raises the monthly payment but slashes total interest; a larger deposit lowers your loan-to-value and can unlock a cheaper rate.</p>
        <p>Use the comparison above to test different combinations — for example a 25-year versus a 30-year term, or a 4.5% versus a 5% rate — and see the impact on both your monthly payment and the total cost of borrowing before you commit.</p>
      </div>
    </div>
    <div>
      <h2 className="text-lg font-bold tracking-tight mb-3">Frequently Asked Questions</h2>
      <div className="rounded-2xl border border-border p-4">
        <FAQItem question="Does a shorter mortgage term save money?" answer="Yes. A shorter term means higher monthly payments but far less total interest, because you clear the balance faster. Comparing a 25-year and a 30-year term on the same loan often shows a difference of tens of thousands in interest." />
        <FAQItem question="How much difference does the interest rate make?" answer="A large one. On a £250,000 mortgage, a 0.5% lower rate can save roughly £18,000 in interest over 25 years. Even small rate differences are worth comparing over the full term." />
        <FAQItem question="Is it better to increase my deposit or my term?" answer="A bigger deposit lowers your loan-to-value and can unlock cheaper rates, reducing cost. A longer term lowers monthly payments but increases total interest. Compare both against your budget and goals." />
      </div>
    </div>
  </section>
);
