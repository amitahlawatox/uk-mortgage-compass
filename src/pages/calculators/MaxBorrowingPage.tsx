import { useEffect, useMemo, useState } from "react";
import { CurrencyInput } from "@/components/ui/CurrencyInput";
import { Navigate, useParams } from "react-router-dom";
import { AlertTriangle, Calculator, CheckCircle2, Users, Wallet } from "lucide-react";
import { CalculatorShell } from "@/components/calculators/CalculatorShell";
import { DepositField } from "@/components/calculators/DepositField";
import { LenderContextCard } from "@/components/lenders/LenderContextCard";
import { SEO } from "@/components/SEO";
import { LenderTrustBadge, CityTrustBadge } from "@/components/LenderTrustBadge";
import { ShareCalculation } from "@/components/calculators/ShareCalculation";
import { calculateAffordability } from "@/lib/finance/affordability";
import { formatGBP } from "@/lib/finance/decimal";
import { buildLenderGuidePath, buildLenderPath, getLenderBySlug, isBrokerSlug } from "@/lib/uk/lenders";
import { getCityBySlug } from "@/lib/uk/cities";
import { BigStat, SliderField } from "./RepaymentPage";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { RelatedCalculators } from "@/components/calculators/RelatedCalculators";
import { LastUpdated } from "@/components/calculators/LastUpdated";
import { UNIQUE_CONTENT_LENDERS } from "@/lib/uk/uniqueLenders";
import { LenderInsight } from "@/components/lenders/LenderInsight";
import { BorrowingGuideContent } from "@/components/calculators/BorrowingGuideContent";

const MaxBorrowingPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const lender = slug ? getLenderBySlug(slug) : undefined;
  const city = slug && !lender ? getCityBySlug(slug) : undefined;
  const isBroker = isBrokerSlug(lender?.slug);

  const [income, setIncome] = useState(55_000);
  const [partner, setPartner] = useState(0);
  const [expenditure, setExpenditure] = useState(400);
  const [deposit, setDeposit] = useState(40_000);
  const [rate, setRate] = useState(4.75);
  const [term, setTerm] = useState(30);

  useEffect(() => {
    if (lender) {
      setRate(lender.estimatedSvr);
    }
  }, [lender]);

  const result = useMemo(
    () =>
      calculateAffordability({
        grossAnnualIncome: income,
        partnerIncome: partner,
        monthlyExpenditure: expenditure,
        deposit,
        productRate: rate,
        termYears: term,
      }),
    [deposit, expenditure, income, partner, rate, term],
  );

  if (slug && !lender && !city) {
    return <Navigate to="/calculators/max-borrowing" replace />;
  }

  const totalIncome = income + partner;
  const lti = totalIncome > 0 ? result.maxBorrowing / totalIncome : 0;
  const title = isBroker
    ? `Explore borrowing before speaking to ${lender.name}`
    : lender
    ? `How much could ${lender.name} lend you?`
    : "UK Mortgage Borrowing Estimate";
  const intro = isBroker
    ? `${lender.name} is a mortgage broker. This simplified income and budget model cannot match you to its lenders or predict an offer. Use a current lender illustration to test a scenario; the prefilled rate is only an example.`
    : lender
    ? `Explore a borrowing scenario for ${lender.name} using income, outgoings and deposit size. The prefilled rate is an example, not ${lender.name}'s current rate or an eligibility decision. The estimate does not apply this lender's product-specific LTV limits.`
    : "Explore an illustrative borrowing scenario using a 4.5x gross-income cap and simplified budget check. This is not a lender affordability assessment or a mortgage offer.";
  const pagePath = city ? `calculators/max-borrowing/${city.slug}` : lender ? `calculators/max-borrowing/${lender.slug}` : "calculators/max-borrowing";
  const canonicalUrl = `https://repaywise.co.uk/${pagePath}`;
  const seoTitle = city ? `${city.name} Maximum Borrowing Calculator | RepayWise` : lender
    ? isBroker ? `${lender.name} Mortgage Borrowing Estimate | RepayWise` : `How Much Can I Borrow with ${lender.name}? — Free Calculator`
    : "How Much Can I Borrow? UK Mortgage Calculator";
  const seoDescription = city
    ? `Explore an illustrative borrowing estimate for ${city.name} using your own income, outgoings and deposit. Confirm eligibility with a lender.`
    : isBroker
    ? `Explore a borrowing scenario before speaking to ${lender.name}. This independent estimate cannot predict any lender's decision or include separate family borrowing.`
    : lender
    ? `Explore an illustrative borrowing estimate for a ${lender.name} mortgage using income, outgoings and deposit. Confirm eligibility with the lender.`
    : "Explore how income, committed outgoings, rate and deposit change a modelled borrowing limit. Learn what this simplified estimate misses before speaking to a lender.";

  return (
    <CalculatorShell
      eyebrow="How much can I borrow?"
      title={title}
      intro={intro}
      leadCalculator="affordability"
      leadContext={{ income, partner, expenditure, deposit, rate, term, maxBorrowing: result.maxBorrowing, lender: lender?.slug }}
    >
      
      {lender && (
        <LenderInsight slug={lender.slug} name={lender.name} maxLtv={lender.maxLtv} svr={lender.estimatedSvr} showBorrowingQuestions />
      )}

<SEO
        title={seoTitle}
        description={seoDescription}
        path={pagePath}
        noIndex={!!city}
        lender={lender && !isBroker ? { name: lender.name, maxLtv: lender.maxLtv, estimatedSvr: lender.estimatedSvr, description: lender.description, trustRating: lender.trustRating } : undefined}
        calculatorType="Maximum Mortgage Borrowing Calculator"
      />
      {lender && !isBroker && <LenderTrustBadge lenderName={lender.name} />}
      {city && <CityTrustBadge cityName={city.name} />}
      

      <BreadcrumbJsonLd
        items={[
          { name: "Home", href: "/" },
          { name: "Calculators", href: "/" },
          { name: city ? `${city.name} Affordability Calculator` : lender ? `${lender.name} Affordability Calculator` : "Mortgage Affordability Calculator", href: pagePath },
        ]}
      />

      {lender ? (
        <LenderContextCard
          lender={lender}
          title={isBroker ? `${lender.name} brokered borrowing scenario` : `${lender.name} borrowing signals`}
          body={isBroker
            ? lender.slug === "mojo"
              ? "This model does not search Mojo's lender panel or direct-only deals. It applies its own income cap and budget check, so compare each proposed lender's illustration, fees and criteria rather than treating the displayed limit as an offer."
              : `This model uses its own income cap and budget check, not ${lender.name}'s lender search. Enter a lender's quoted rate and assess its fees and criteria separately. For family-assisted borrowing, include every person's mortgage commitment outside this single-loan result.`
            : `The prefilled interest rate is an example, not ${lender.name}'s published rate. This estimate does not apply product-specific LTV limits, fees or underwriting criteria. Use a current quote and check eligibility with the lender.`}
          eyebrow={isBroker ? "Broker context" : "Lender context"}
          note={isBroker ? "A broker's recommendation and each lender's affordability decision are separate from this estimate. Use the actual illustrations before committing." : undefined}
          links={[
            { to: buildLenderGuidePath(lender.slug), label: `${lender.name} ${isBroker ? "broker" : "lender"} guide` },
            { to: buildLenderPath("repayment", lender.slug), label: `${lender.name} repayment view` },
            { to: buildLenderPath("overpayment", lender.slug), label: `${lender.name} overpayment view` },
          ]}
          className="mb-6"
        />
      ) : null}

      <div className="grid lg:grid-cols-5 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div className="glass-card rounded-2xl p-6 space-y-5">
            <div className="flex items-center gap-2">
              <Users className="size-4 text-accent" />
              <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">1. Your income</p>
            </div>
            <SliderField label="Your gross annual income" prefix="£" value={income} min={15_000} max={300_000} step={1_000} onChange={setIncome} />
            <SliderField label="Partner annual income" prefix="£" value={partner} min={0} max={300_000} step={1_000} onChange={setPartner} />
            <SliderField label="Monthly committed outgoings" prefix="£" value={expenditure} min={0} max={5_000} step={50} onChange={setExpenditure} />
          </div>

          <div className="glass-card rounded-2xl p-6 space-y-5">
            <div className="flex items-center gap-2">
              <Wallet className="size-4 text-accent" />
              <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">2. Your deposit</p>
            </div>
            <DepositField value={deposit} onChange={setDeposit} amountMax={500_000} label="Deposit available" />
          </div>

          <div className="glass-card rounded-2xl p-6 space-y-5">
            <div className="flex items-center gap-2">
              <Calculator className="size-4 text-accent" />
              <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">3. Mortgage assumptions</p>
            </div>
            <SliderField label="Illustrative annual mortgage rate" suffix="%" value={rate} min={0.5} max={12} step={0.05} decimals={2} onChange={setRate} />
            <SliderField label="Term (years)" value={term} min={5} max={40} step={1} onChange={setTerm} />
          </div>
        </div>

        <div className="lg:col-span-3 space-y-4">
          <div className="glass-card rounded-2xl p-6 bg-gradient-to-br from-accent/10 to-transparent border-accent/30">
            <p className="text-xs font-bold uppercase tracking-widest text-accent mb-2">Modelled borrowing limit</p>
            <p className="text-4xl sm:text-5xl font-bold tracking-tight tabular-nums">{formatGBP(result.maxBorrowing)}</p>
            <p className="text-xs text-muted-foreground mt-2">
              Before-cost property-price illustration: <span className="font-semibold text-foreground">{formatGBP(result.maxPropertyValue)}</span> · Loan-to-income {lti.toFixed(2)}x
            </p>
            <p className="text-xs text-primary-foreground/70 mt-2">This is not an offer. Tax, fees, essential household spending, credit and lender criteria are not fully assessed.</p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <BigStat label="Modelled monthly payment" value={formatGBP(result.monthlyPayment, { decimals: 2 })} highlight />
            <BigStat label={`Payment at ${(rate + 3).toFixed(2)}% scenario rate`} value={formatGBP(result.monthlyPaymentStressed, { decimals: 2 })} />
          </div>

          <div className={`glass-card rounded-2xl p-5 flex items-start gap-3 ${result.passesStressTest ? "border-success/40" : "border-destructive/40"}`}>
            {result.passesStressTest ? (
              <CheckCircle2 className="size-5 text-success shrink-0 mt-0.5" />
            ) : (
              <AlertTriangle className="size-5 text-destructive shrink-0 mt-0.5" />
            )}
            <div className="text-xs">
              <p className="font-semibold text-sm">
                {result.passesStressTest ? "Within this model's +3 point budget check" : "Above this model's +3 point budget check"}
              </p>
              <p className="text-muted-foreground mt-1">The check uses an illustrative 45% share of gross monthly income after the committed outgoings entered. Lenders use their own affordability rules; this result does not predict their decision.</p>
            </div>
          </div>

          <ShareCalculation
            title="Illustrative UK Mortgage Borrowing"
            calculator="affordability"
            intro={`Income ${formatGBP(totalIncome)} · Deposit ${formatGBP(deposit)} · Rate ${rate.toFixed(2)}%`}
            summary={[
              { label: "Combined income", value: formatGBP(totalIncome) },
              { label: "Monthly outgoings", value: formatGBP(expenditure) },
              { label: "Deposit", value: formatGBP(deposit) },
              { label: "Rate · Term", value: `${rate.toFixed(2)}% · ${term} years` },
              { label: "Modelled borrowing limit", value: formatGBP(result.maxBorrowing) },
              { label: "Before-cost property price", value: formatGBP(result.maxPropertyValue) },
              { label: "Modelled monthly payment", value: formatGBP(result.monthlyPayment, { decimals: 2 }) },
              { label: "Payment at +3 point rate scenario", value: formatGBP(result.monthlyPaymentStressed, { decimals: 2 }) },
              { label: "Loan-to-income", value: `${lti.toFixed(2)}x` },
            ]}
          />
        </div>
      </div>

      {!lender && !city && <LastUpdated date="7 December 2026" />}
      {!lender && !city && <BorrowingGuideContent />}
      <RelatedCalculators currentPath={pagePath} lenderSlug={lender?.slug} lenderName={lender?.name} citySlug={city?.slug} cityName={city?.name} />
    </CalculatorShell>
  );
};

export default MaxBorrowingPage;
