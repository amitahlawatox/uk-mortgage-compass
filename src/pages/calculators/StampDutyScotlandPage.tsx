/**
 * Scotland LBTT (Land and Buildings Transaction Tax) Calculator
 * Scotland-specific residential LBTT calculator.
 */
import { useMemo, useState } from "react";
import { CalculatorShell } from "@/components/calculators/CalculatorShell";
import { SEO } from "@/components/SEO";
import { CurrencyInput } from "@/components/ui/CurrencyInput";
import { SiteShell } from "@/components/layout/SiteShell";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { calculateStampDuty } from "@/lib/finance/stampDuty";
import { PropertyTaxVerificationNotice } from "@/components/calculators/PropertyTaxVerificationNotice";
import { formatGBP } from "@/lib/finance/decimal";

const LBTT_BANDS = [
  { band: "Up to £145,000", rate: "0%", note: "Nil rate" },
  { band: "£145,001 – £250,000", rate: "2%", note: "" },
  { band: "£250,001 – £325,000", rate: "5%", note: "" },
  { band: "£325,001 – £750,000", rate: "10%", note: "" },
  { band: "Over £750,000", rate: "12%", note: "" },
];

const FAQ_ITEMS = [
  {
    question: "What is LBTT in Scotland?",
    answer:
      "Land and Buildings Transaction Tax (LBTT) is the Scottish equivalent of Stamp Duty Land Tax (SDLT). It applies to property purchases in Scotland and is administered by Revenue Scotland, not HMRC. The rates and thresholds differ from SDLT in England.",
  },
  {
    question: "Do first-time buyers get LBTT relief in Scotland?",
    answer:
      "Eligible first-time buyers in Scotland may receive LBTT relief on the first £175,000. England and Northern Ireland have different SDLT rules; check HMRC for current eligibility and thresholds.",
  },
  {
    question: "What is the Additional Dwelling Supplement (ADS)?",
    answer:
      "The Additional Dwelling Supplement can add 8% of the whole price for a qualifying additional dwelling costing £40,000 or more. Replacing a main residence and other exceptions need a transaction-specific check.",
  },
  {
    question: "When do I pay LBTT?",
    answer:
      "LBTT must be paid within 30 days of the effective date of a property transaction in Scotland — typically the date of settlement (completion). Your solicitor will normally handle the LBTT return and payment on your behalf.",
  },
  {
    question: "Is LBTT the same as stamp duty?",
    answer:
      "No. Scotland replaced Stamp Duty Land Tax with LBTT in 2015. While both are property transaction taxes, they have different rates, bands, and reliefs. LBTT in Scotland is managed by Revenue Scotland, whereas SDLT in England is managed by HMRC.",
  },
];

const StampDutyScotlandPage = () => {
  const [price, setPrice] = useState(200_000);
  const [ftb, setFtb] = useState(false);
  const [additional, setAdditional] = useState(false);

  const result = useMemo(
    () => calculateStampDuty({ price, region: "scotland", firstTimeBuyer: ftb, additionalProperty: additional }),
    [price, ftb, additional],
  );

  return (
    <SiteShell>
      <SEO
        title="Stamp Duty Calculator Scotland 2026 — LBTT | RepayWise"
        description="Estimate residential LBTT in Scotland, including first-time buyer relief and the Additional Dwelling Supplement. Check eligibility with Revenue Scotland."
        path="/calculators/stamp-duty/scotland"
        faqItems={FAQ_ITEMS}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "Scotland LBTT Calculator",
          url: "https://repaywise.co.uk/calculators/stamp-duty/scotland",
          applicationCategory: "FinanceApplication",
          description: "Free LBTT calculator for Scotland property purchases. Covers first-time buyer relief and Additional Dwelling Supplement.",
          offers: { "@type": "Offer", price: "0", priceCurrency: "GBP" },
        }}
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", href: "/" },
          { name: "Calculators", href: "/calculators/stamp-duty" },
          { name: "Scotland LBTT Calculator", href: "/calculators/stamp-duty/scotland" },
        ]}
      />

      <CalculatorShell
        eyebrow="Scotland Property Tax"
        title="Scotland Stamp Duty (LBTT) Calculator"
        intro="Estimate residential LBTT in Scotland with first-time buyer relief or the Additional Dwelling Supplement. Confirm your transaction with Revenue Scotland."
        leadCalculator="stamp_duty_scotland"
      >
        <PropertyTaxVerificationNotice region="scotland" />

        {/* INPUTS */}
        <div className="space-y-5">
          <CurrencyInput
            label="Property price"
            value={price}
            onChange={setPrice}
            min={0}
            max={10_000_000}
          />

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => { setFtb((v) => !v); if (!ftb) setAdditional(false); }}
              className={`rounded-xl border px-4 py-3 text-sm font-semibold transition-colors ${
                ftb
                  ? "border-accent bg-accent/10 text-accent"
                  : "border-border bg-card text-muted-foreground hover:border-accent/50"
              }`}
            >
              {ftb ? "✓ " : ""}First-time buyer
            </button>
            <button
              type="button"
              onClick={() => { setAdditional((v) => !v); if (!additional) setFtb(false); }}
              className={`rounded-xl border px-4 py-3 text-sm font-semibold transition-colors ${
                additional
                  ? "border-accent bg-accent/10 text-accent"
                  : "border-border bg-card text-muted-foreground hover:border-accent/50"
              }`}
            >
              {additional ? "✓ " : ""}Additional property
            </button>
          </div>
        </div>

        {/* RESULT */}
        <div className="mt-8 rounded-2xl border border-border bg-card p-6 text-center">
          <p className="text-sm text-muted-foreground mb-1">LBTT due</p>
          <p className="text-5xl font-bold text-accent">{formatGBP(result.total)}</p>
          <p className="text-sm text-muted-foreground mt-2">
            Effective rate: {result.effectiveRate.toFixed(2)}%
          </p>
          {result.notes.length > 0 && (
            <div className="mt-3 space-y-1">
              {result.notes.map((n, i) => (
                <p key={i} className="text-xs text-muted-foreground">{n}</p>
              ))}
            </div>
          )}
        </div>

        {/* BREAKDOWN */}
        {result.breakdown.length > 0 && (
          <div className="mt-6 rounded-2xl border border-border overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-muted/30">
                <tr>
                  <th className="text-left px-4 py-3 text-muted-foreground font-semibold">Band</th>
                  <th className="text-right px-4 py-3 text-muted-foreground font-semibold">Taxable</th>
                  <th className="text-right px-4 py-3 text-muted-foreground font-semibold">Tax</th>
                </tr>
              </thead>
              <tbody>
                {result.breakdown.map((row, i) => (
                  <tr key={i} className="border-t border-border">
                    <td className="px-4 py-3">
                      <span className="font-medium">{row.band}</span>
                      <span className="ml-2 text-muted-foreground">@ {(row.rate * 100).toFixed(0)}%</span>
                    </td>
                    <td className="px-4 py-3 text-right text-muted-foreground">{formatGBP(row.taxable)}</td>
                    <td className="px-4 py-3 text-right font-semibold">{formatGBP(row.tax)}</td>
                  </tr>
                ))}
                <tr className="border-t-2 border-accent/30 bg-accent/5">
                  <td className="px-4 py-3 font-bold">Total LBTT</td>
                  <td className="px-4 py-3 text-right text-muted-foreground">{formatGBP(price)}</td>
                  <td className="px-4 py-3 text-right font-bold text-accent">{formatGBP(result.total)}</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </CalculatorShell>

      {/* CONTENT SECTION */}
      <article className="max-w-3xl mx-auto px-4 pb-20 mt-4 space-y-10 text-sm sm:text-base leading-relaxed text-muted-foreground">

        <section>
          <h2 className="text-xl font-bold text-foreground mb-3">LBTT rates in Scotland 2026</h2>
          <p className="mb-4">
            Land and Buildings Transaction Tax (LBTT) replaced SDLT in Scotland in April 2015. This calculator models ordinary residential purchases using Revenue Scotland&apos;s current bands. Commercial property, leases, linked purchases and other reliefs need a separate check.
          </p>
          <div className="rounded-2xl border border-border overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-muted/30">
                <tr>
                  <th className="text-left px-4 py-3 font-semibold text-foreground">Purchase price</th>
                  <th className="text-right px-4 py-3 font-semibold text-foreground">LBTT rate</th>
                </tr>
              </thead>
              <tbody>
                {LBTT_BANDS.map((b, i) => (
                  <tr key={i} className="border-t border-border">
                    <td className="px-4 py-3">{b.band}</td>
                    <td className="px-4 py-3 text-right font-semibold text-accent">{b.rate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold text-foreground mb-3">First-time buyer relief in Scotland</h2>
          <p>
            Eligible first-time buyers in Scotland benefit from an enhanced nil-rate threshold of <strong className="text-foreground">£175,000</strong>. Above this threshold, standard LBTT rates apply. England and Northern Ireland use different SDLT relief rules; check HMRC for the current thresholds.
          </p>
          <p className="mt-3">
            The relief can still reduce tax on a higher-priced home. At a hypothetical £250,000 price,
            standard LBTT is £2,100 and an eligible first-time buyer&apos;s LBTT is £1,500: a £600 saving.
            The calculator assumes you qualify; <a className="text-accent underline" href="https://revenue.scot/taxes/land-buildings-transaction-tax/lbtt-legislation-guidance/lbtt3001-exemptions-reliefs/lbtt3010-tax-reliefs/lbtt3048-first-time-buyer-relief" target="_blank" rel="noopener noreferrer">Revenue Scotland explains the conditions</a>.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-foreground mb-3">Additional Dwelling Supplement (ADS)</h2>
          <p>
            A qualifying additional dwelling costing at least £40,000 can attract an <strong className="text-foreground">8%</strong> ADS charge on the whole price in addition to standard LBTT. At £250,000, that would add £20,000 to the standard £2,100 LBTT. Whether ADS applies, or can later be reclaimed, depends on the transaction. See <a className="text-accent underline" href="https://revenue.scot/taxes/land-buildings-transaction-tax/additional-dwelling-supplement-ads" target="_blank" rel="noopener noreferrer">Revenue Scotland&apos;s ADS guidance</a>.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-foreground mb-3">How LBTT differs from SDLT</h2>
          <p>
            Scotland&apos;s ordinary residential nil band ends at £145,000; England and Northern Ireland now use £125,000 for standard SDLT. Comparing one price across nations is only illustrative because relief and additional-property rules differ. Use the <a className="text-accent underline" href="https://revenue.scot/taxes/land-buildings-transaction-tax/residential-property" target="_blank" rel="noopener noreferrer">Revenue Scotland residential rate table</a> for LBTT and the <a className="text-accent underline" href="https://www.gov.uk/stamp-duty-land-tax/residential-property-rates" target="_blank" rel="noopener noreferrer">HMRC table</a> for SDLT.
          </p>
        </section>

        {/* FAQ */}
        <section>
          <h2 className="text-xl font-bold text-foreground mb-6">Frequently asked questions</h2>
          <div className="space-y-5">
            {FAQ_ITEMS.map((f, i) => (
              <div key={i} className="rounded-2xl border border-border bg-card p-5">
                <h3 className="font-semibold text-foreground mb-2">{f.question}</h3>
                <p>{f.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <p className="text-xs text-muted-foreground border-t border-border pt-6">
          Residential rate and relief sources checked 9 December 2026; worked amounts independently recalculated. This is an estimate, not a transaction-specific tax assessment. Confirm the tax with the <a className="text-accent underline" href="https://revenue.scot/calculate-tax/calculate-property-transactions" target="_blank" rel="noopener noreferrer">official LBTT calculator</a> and your conveyancer. RepayWise is independent of Revenue Scotland and lenders.
        </p>
      </article>
    </SiteShell>
  );
};

export default StampDutyScotlandPage;
