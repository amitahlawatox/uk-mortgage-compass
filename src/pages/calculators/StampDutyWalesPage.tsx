/**
 * Wales LTT (Land Transaction Tax) Calculator
 * Wales-specific residential LTT calculator.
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

const LTT_BANDS = [
  { band: "Up to £225,000", rate: "0%", note: "Nil rate" },
  { band: "£225,001 – £400,000", rate: "6%", note: "" },
  { band: "£400,001 – £750,000", rate: "7.5%", note: "" },
  { band: "£750,001 – £1,500,000", rate: "10%", note: "" },
  { band: "Over £1,500,000", rate: "12%", note: "" },
];

const FAQ_ITEMS = [
  {
    question: "What is LTT in Wales?",
    answer:
      "Land Transaction Tax (LTT) replaced SDLT in Wales in April 2018. The Welsh Revenue Authority administers it. This calculator models residential purchases; other transaction types need a separate check.",
  },
  {
    question: "Do first-time buyers get LTT relief in Wales?",
    answer:
      "Wales has no separate first-time buyer LTT relief. An ordinary first purchase normally uses the main residential bands, subject to the buyer's actual circumstances and other reliefs.",
  },
  {
    question: "What higher rates apply to second homes in Wales?",
    answer:
      "Wales has a separate set of higher residential LTT bands for many additional property purchases. The rates do not work as a flat 5% surcharge on the standard bands. Check the Welsh Revenue Authority calculator for your circumstances.",
  },
  {
    question: "When do I pay LTT?",
    answer:
      "LTT must be paid within 30 days of completion of the property purchase in Wales. Your solicitor or conveyancer will typically file the LTT return and pay the tax on your behalf as part of the conveyancing process.",
  },
  {
    question: "Is LTT higher or lower than SDLT in England?",
    answer:
      "It depends on the purchase price and buyer circumstances. Wales and England use different bands and reliefs. Check the official LTT and SDLT calculators for a transaction-specific comparison.",
  },
];

const StampDutyWalesPage = () => {
  const [price, setPrice] = useState(200_000);
  const [additional, setAdditional] = useState(false);

  const result = useMemo(
    () => calculateStampDuty({ price, region: "wales", firstTimeBuyer: false, additionalProperty: additional }),
    [price, additional],
  );

  return (
    <SiteShell>
      <SEO
        title="Stamp Duty Calculator Wales 2026 — LTT | RepayWise"
        description="Explore a Welsh Land Transaction Tax estimate, including higher residential rates. Verify the result with the Welsh Revenue Authority before buying."
        path="/calculators/stamp-duty/wales"
        faqItems={FAQ_ITEMS}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "Wales LTT Calculator",
          url: "https://repaywise.co.uk/calculators/stamp-duty/wales",
          applicationCategory: "FinanceApplication",
          description: "Welsh LTT estimator for property purchases, including a higher residential rates option. Verify the result with the Welsh Revenue Authority.",
          offers: { "@type": "Offer", price: "0", priceCurrency: "GBP" },
        }}
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", href: "/" },
          { name: "Calculators", href: "/calculators/stamp-duty" },
          { name: "Wales LTT Calculator", href: "/calculators/stamp-duty/wales" },
        ]}
      />

      <CalculatorShell
        eyebrow="Wales Property Tax"
        title="Wales Stamp Duty (LTT) Calculator"
        intro="Explore a Welsh Land Transaction Tax estimate, including higher residential rates for some additional properties. Verify the result with the Welsh Revenue Authority before buying."
        leadCalculator="stamp_duty_wales"
      >
        <PropertyTaxVerificationNotice region="wales" />

        <div className="space-y-5">
          <CurrencyInput label="Property price" value={price} onChange={setPrice} min={0} max={10_000_000} />
          <button
            type="button"
            onClick={() => setAdditional((v) => !v)}
            className={`w-full rounded-xl border px-4 py-3 text-sm font-semibold transition-colors text-left ${
              additional
                ? "border-accent bg-accent/10 text-accent"
                : "border-border bg-card text-muted-foreground hover:border-accent/50"
            }`}
          >
            {additional ? "✓ " : ""}Additional property / buy-to-let (higher residential rates)
          </button>
        </div>

        <div className="mt-8 rounded-2xl border border-border bg-card p-6 text-center">
          <p className="text-sm text-muted-foreground mb-1">LTT due</p>
          <p className="text-5xl font-bold text-accent">{formatGBP(result.total)}</p>
          <p className="text-sm text-muted-foreground mt-2">Effective rate: {result.effectiveRate.toFixed(2)}%</p>
          {result.notes.length > 0 && (
            <div className="mt-3 space-y-1">
              {result.notes.map((n, i) => <p key={i} className="text-xs text-muted-foreground">{n}</p>)}
            </div>
          )}
        </div>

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
                      <span className="ml-2 text-muted-foreground">@ {(row.rate * 100).toFixed(1)}%</span>
                    </td>
                    <td className="px-4 py-3 text-right text-muted-foreground">{formatGBP(row.taxable)}</td>
                    <td className="px-4 py-3 text-right font-semibold">{formatGBP(row.tax)}</td>
                  </tr>
                ))}
                <tr className="border-t-2 border-accent/30 bg-accent/5">
                  <td className="px-4 py-3 font-bold">Total LTT</td>
                  <td className="px-4 py-3 text-right text-muted-foreground">{formatGBP(price)}</td>
                  <td className="px-4 py-3 text-right font-bold text-accent">{formatGBP(result.total)}</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </CalculatorShell>

      <article className="max-w-3xl mx-auto px-4 pb-20 mt-4 space-y-10 text-sm sm:text-base leading-relaxed text-muted-foreground">
        <section>
          <h2 className="text-xl font-bold text-foreground mb-3">LTT rates in Wales 2026</h2>
          <p className="mb-4">
            Land Transaction Tax (LTT) replaced SDLT in Wales in April 2018. This page models ordinary residential purchases using the Welsh Government&apos;s main and higher rate tables. Wales does not offer a separate first-time buyer relief, but buyer status can still affect whether higher residential rates apply.
          </p>
          <div className="rounded-2xl border border-border overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-muted/30">
                <tr>
                  <th className="text-left px-4 py-3 font-semibold text-foreground">Purchase price</th>
                  <th className="text-right px-4 py-3 font-semibold text-foreground">LTT rate</th>
                </tr>
              </thead>
              <tbody>
                {LTT_BANDS.map((b, i) => (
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
          <h2 className="text-xl font-bold text-foreground mb-3">No first-time buyer relief in Wales</h2>
          <p>
            Unlike England and Northern Ireland, Wales does not offer a separate first-time buyer relief on LTT. The standard residential rates may apply to a first purchase, subject to your circumstances. Check the Welsh Revenue Authority calculator before buying.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-foreground mb-3">Higher Residential Rates in Wales</h2>
          <p>
            An additional residential purchase costing £40,000 or more may attract higher LTT.
            Wales uses separate bands, not a flat surcharge on the main bands. At a hypothetical
            £260,000 purchase, main residential LTT is £2,100; higher residential LTT is £15,950:
            5% on the first £180,000, 8.5% on the next £70,000 and 10% on the final £10,000.
            The higher amount matches the <a className="text-accent underline" href="https://www.gov.wales/land-transaction-tax-rates-and-bands" target="_blank" rel="noopener noreferrer">Welsh Government&apos;s worked example</a>.
            Check <a className="text-accent underline" href="https://www.gov.wales/higher-rates-land-transaction-tax-overview" target="_blank" rel="noopener noreferrer">whether higher rates apply</a>, especially if you are replacing your main residence.
          </p>
        </section>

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
          Residential rates checked 9 December 2026; the worked £260,000 amounts were independently recalculated.
          This is an estimate, not a transaction-specific tax assessment. Confirm the amount with the
          <a className="text-accent underline" href="https://www.gov.wales/land-transaction-tax-calculator" target="_blank" rel="noopener noreferrer">official Welsh LTT calculator</a> and your conveyancer.
          RepayWise is independent of the Welsh Revenue Authority and lenders.
        </p>
      </article>
    </SiteShell>
  );
};

export default StampDutyWalesPage;
