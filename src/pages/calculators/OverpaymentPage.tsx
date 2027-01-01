import { useEffect, useMemo, useState } from "react";
import { OverpaymentGuideContent } from "@/components/calculators/OverpaymentGuideContent";
import { CurrencyInput } from "@/components/ui/CurrencyInput";
import { Link, Navigate, useParams } from "react-router-dom";
import { Area, AreaChart, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { CalculatorShell } from "@/components/calculators/CalculatorShell";
import { DepositField } from "@/components/calculators/DepositField";
import { LenderContextCard } from "@/components/lenders/LenderContextCard";
import { SEO } from "@/components/SEO";
import { LenderTrustBadge, CityTrustBadge } from "@/components/LenderTrustBadge";
import { ShareCalculation } from "@/components/calculators/ShareCalculation";
import { formatGBP } from "@/lib/finance/decimal";
import { buildSchedule, calculateRepayment } from "@/lib/finance/repayment";
import { buildLenderGuidePath, buildLenderPath, getLenderBySlug, isBrokerSlug } from "@/lib/uk/lenders";
import { getCityBySlug } from "@/lib/uk/cities";
import { BigStat, SliderField } from "./RepaymentPage";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { RelatedCalculators } from "@/components/calculators/RelatedCalculators";
import { LastUpdated } from "@/components/calculators/LastUpdated";
import { UNIQUE_CONTENT_LENDERS } from "@/lib/uk/uniqueLenders";
import { LenderInsight } from "@/components/lenders/LenderInsight";

const OverpaymentPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const lender = slug ? getLenderBySlug(slug) : undefined;
  const city = slug && !lender ? getCityBySlug(slug) : undefined;
  const isBroker = isBrokerSlug(lender?.slug);
  const isHalifax = lender?.slug === "halifax";
  const isSantander = lender?.slug === "santander";
  const isNatWest = lender?.slug === "natwest";
  const isBarclays = lender?.slug === "barclays";
  const isDanske = lender?.slug === "danske";
  const isAccord = lender?.slug === "accord";
  const isGenH = lender?.slug === "gen-h";
  const leadWithCalculator = isHalifax || isSantander || isNatWest || isBarclays || isDanske || isAccord || isGenH;

  const [propertyPrice, setPropertyPrice] = useState(312_500);
  const [deposit, setDeposit] = useState(62_500);
  const [principal, setPrincipal] = useState(250_000);
  const [rate, setRate] = useState(4.5);
  const [term, setTerm] = useState(25);
  const [monthlyOver, setMonthlyOver] = useState(200);
  const [quarterlyOver, setQuarterlyOver] = useState(0);
  const [annualOver, setAnnualOver] = useState(0);
  const [lumpSum, setLumpSum] = useState(0);
  const [lumpMonth, setLumpMonth] = useState(12);

  useEffect(() => {
    if (lender) {
      setRate(lender.estimatedSvr);
    }
  }, [lender]);

  const handlePropertyChange = (value: number) => {
    setPropertyPrice(value);
    const newDeposit = Math.min(deposit, value);
    if (newDeposit !== deposit) setDeposit(newDeposit);
    setPrincipal(Math.max(0, value - newDeposit));
  };

  const handleDepositChange = (value: number) => {
    const clamped = Math.min(value, propertyPrice);
    setDeposit(clamped);
    setPrincipal(Math.max(0, propertyPrice - clamped));
  };

  const baseEmi = useMemo(
    () => calculateRepayment({ principal, annualRate: rate, termYears: term }).monthlyPayment,
    [principal, rate, term],
  );

  const baseline = useMemo(
    () => buildSchedule({ principal, annualRate: rate, termYears: term }),
    [principal, rate, term],
  );

  const accelerated = useMemo(
    () =>
      buildSchedule({
        principal,
        annualRate: rate,
        termYears: term,
        monthlyOverpayment: monthlyOver,
        quarterlyOverpayment: quarterlyOver,
        annualOverpayment: annualOver,
        lumpSum: lumpSum > 0 ? lumpSum : undefined,
        lumpSumMonth: lumpSum > 0 ? lumpMonth : undefined,
      }),
    [principal, rate, term, monthlyOver, quarterlyOver, annualOver, lumpSum, lumpMonth],
  );

  const monthsSaved = baseline.monthsTaken - accelerated.monthsTaken;
  const interestSaved = baseline.totalInterest - accelerated.totalInterest;
  const effectiveMonthly =
    baseEmi +
    monthlyOver +
    quarterlyOver / 3 +
    annualOver / 12 +
    (lumpSum > 0 ? lumpSum / Math.max(1, accelerated.monthsTaken) : 0);

  const chart = useMemo(() => {
    const map = new Map<number, { year: number; baseline: number; accelerated: number }>();
    const stride = 12;

    baseline.schedule.forEach((row, index) => {
      if ((index + 1) % stride === 0) {
        const year = (index + 1) / 12;
        map.set(year, { year, baseline: row.balance, accelerated: 0 });
      }
    });

    accelerated.schedule.forEach((row, index) => {
      if ((index + 1) % stride === 0) {
        const year = (index + 1) / 12;
        const existing = map.get(year);
        if (existing) {
          existing.accelerated = row.balance;
        } else {
          map.set(year, { year, baseline: 0, accelerated: row.balance });
        }
      }
    });

    return [...map.values()].sort((a, b) => a.year - b.year);
  }, [accelerated, baseline]);

  if (slug && !lender && !city) {
    return <Navigate to="/calculators/overpayment" replace />;
  }

  const title = isHalifax
    ? "Halifax Mortgage Overpayment Calculator"
    : isSantander
    ? "Santander Mortgage Overpayment Calculator"
    : isNatWest
    ? "NatWest Mortgage Overpayment Calculator"
    : isBarclays
    ? "Barclays Mortgage Overpayment Calculator"
    : isDanske
    ? "Danske Bank Mortgage Overpayment Calculator"
    : isAccord
    ? "Accord Mortgage Overpayment Calculator"
    : isGenH
    ? "Generation Home Mortgage Overpayment Calculator"
    : isBroker
    ? `Plan overpayments on a mortgage found through ${lender.name}`
    : lender
    ? `Calculate Interest Savings for ${lender.name} Mortgages`
    : "Mortgage Overpayment Calculator";
  const intro = isHalifax
    ? "Enter your balance, rate and extra payment to estimate interest saved and a possible earlier payoff. Where an early repayment charge applies, Halifax's published allowance is up to 10% of the amount owed on 1 January. Check your remaining allowance and mortgage parts before paying."
    : isSantander
    ? "Use your mortgage balance, rate and extra payment to estimate interest saved and a possible earlier payoff. Santander says fixed-rate borrowers can overpay up to 10% of each fixed-rate loan per calendar year without an early repayment charge. Check the allowance remaining on your own account before paying."
    : isNatWest
    ? "Enter your balance, rate and extra payment to estimate interest saved and a possible earlier payoff. NatWest says eligible fixed and tracker mortgages usually allow up to 20% annual overpayments on each sub-account without an early repayment charge. Check your own offer and remaining allowance before paying."
    : isBarclays
    ? "Use your balance, mortgage rate and extra payment to estimate interest saved and a possible earlier payoff. Barclays publishes different charge-free overpayment limits by deal. Enter the rate from your own offer; the prefilled rate is only an example."
    : isDanske
    ? "Estimate how a lump sum or regular extra payment could change your mortgage interest and payoff date. Danske Bank's charge-free fixed-rate allowance is a single lump sum once per calendar year, subject to your offer. The prefilled rate and monthly overpayment are examples, not your account terms."
    : isAccord
    ? "Estimate the effect of regular or one-off extras on an Accord mortgage. The prefilled rate is an editable example, not your account rate. Your offer sets the charge-free allowance, and Accord may adjust your payment at annual review; ask how to keep payments level if you want a shorter term."
    : isGenH
    ? "Model regular or one-off overpayments on a Generation Home repayment mortgage. Gen H bases its fixed-rate allowance on the balance when your current deal began, and its account updates follow review milestones. Enter your own rate; the prefilled rate is only an example."
    : isBroker
    ? `${lender.name} is a broker, not your mortgage lender. Use the balance and rate from the actual lender's statement, then check that lender's overpayment allowance and charges. The prefilled rate is only an editable example.`
    : lender
    ? `Model how regular overpayments or a one-off lump sum could affect a ${lender.name} mortgage. The prefilled rate is an editable example, not ${lender.name}'s current SVR. Use the rate from your own mortgage statement or quote and check your overpayment allowance.`
    : "Use your current mortgage balance, rate and remaining term to estimate how extra payments could reduce interest and shorten a repayment mortgage. Check your lender's allowance and charges before paying extra.";
  const pagePath = city ? `calculators/overpayment/${city.slug}` : lender ? `calculators/overpayment/${lender.slug}` : "calculators/overpayment";
  const canonicalUrl = `https://repaywise.co.uk/${pagePath}`;
  // Keep titles concise and descriptive; Google may truncate them to fit a device.
  // Abbreviate "Building Society" in generic lender titles only.
  const titleName = lender
    ? lender.name.replace(/ Building Society$/, " BS").replace(/ Bank$/, "")
    : "";
  const seoTitle = city
    ? `${city.name} Mortgage Overpayment Calculator | RepayWise`
    : isHalifax
    ? "Halifax Mortgage Overpayment Calculator | RepayWise"
    : isSantander
    ? "Santander Mortgage Overpayment Calculator | RepayWise"
    : isNatWest
    ? "NatWest Mortgage Overpayment Calculator | RepayWise"
    : isBarclays
    ? "Barclays Mortgage Overpayment Calculator | RepayWise"
    : isDanske
    ? "Danske Bank Mortgage Overpayment Calculator | RepayWise"
    : isAccord
    ? "Accord Mortgage Overpayment Calculator | RepayWise"
    : isGenH
    ? "Generation Home Overpayment Calculator | RepayWise"
    : isBroker
    ? `${lender.name} Mortgage Overpayment Planner | RepayWise`
    : lender
    ? `${titleName} Overpayment Calculator 2026 | RepayWise`
    : "Mortgage Overpayment Calculator UK — See How Much You Save";
  const seoDescription = city
    ? `Model mortgage overpayments in ${city.name} using your own loan balance, rate and lender terms. Check your overpayment allowance before paying extra.`
    : isHalifax
    ? "Estimate interest and time saved on a Halifax mortgage. Check its 1 January allowance and split-account rules before paying extra."
    : isSantander
    ? "Model Santander mortgage overpayments and interest saved. Check the fixed-rate calendar-year allowance and your account before paying extra."
    : isNatWest
    ? "Estimate NatWest mortgage overpayment savings. Check the 20% rule for eligible deals, each sub-account and your remaining allowance before paying."
    : isBarclays
    ? "Estimate interest and time saved on a Barclays mortgage. Compare published 10% and 25% overpayment limits, then check your own offer and charges."
    : isDanske
    ? "Model Danske Bank mortgage overpayments. Check the single fixed-rate lump sum rule, calendar-year limit and your offer before paying extra."
    : isAccord
    ? "Model Accord mortgage overpayments, then check your deal's allowance and whether Accord will reduce your payment or shorten your term."
    : isGenH
    ? "Estimate Generation Home repayment overpayments. Check Gen H's fixed-rate allowance, anniversary notice and how it applies extra payments."
    : isBroker
    ? `Plan overpayments for a mortgage arranged through ${lender.name}. The actual lender's offer sets allowances and charges; this model shows one loan.`
    : lender
    ? `Estimate how extra payments could change interest and your repayment date on a ${lender.name} mortgage. Check your own deal's allowance and charges.`
    : "Model how monthly or one-off mortgage overpayments could affect interest and the repayment date. Check your lender's allowance and charges.";

  return (
    <CalculatorShell
      eyebrow="Pay off faster"
      title={title}
      intro={intro}
      leadCalculator="overpayment"
      leadContext={{
        principal,
        rate,
        term,
        monthlyOver,
        lumpSum,
        lumpMonth,
        interestSaved,
        monthsSaved,
        lender: lender?.slug,
      }}
    >
      
      {lender && !leadWithCalculator && (
        <LenderInsight slug={lender.slug} name={lender.name} maxLtv={lender.maxLtv} svr={lender.estimatedSvr} showOverpaymentQuestions />
      )}

<SEO
        title={seoTitle}
        description={seoDescription}
        path={pagePath}
        noIndex={!!city}
        lender={lender && !isBroker ? { name: lender.name, maxLtv: lender.maxLtv, estimatedSvr: lender.estimatedSvr, description: lender.description, trustRating: lender.trustRating } : undefined}
        calculatorType="Mortgage Overpayment Calculator"
      />

      <BreadcrumbJsonLd
        items={[
          { name: "Home", href: "/" },
          { name: "Calculators", href: "/" },
          { name: city ? `${city.name} Overpayment Calculator` : lender ? `${lender.name} Overpayment Calculator` : "Mortgage Overpayment Calculator", href: pagePath },
        ]}
      />

      {lender && !leadWithCalculator ? (
        <LenderContextCard
          lender={lender}
          title={`${lender.name} overpayment planning`}
          body={isBroker
            ? `Enter the rate, remaining balance and term from the lender that actually holds your mortgage. ${lender.name} does not set a single overpayment allowance across the deals it arranges. Confirm your lender's allowance and any early repayment charge before acting.`
            : `Enter your actual ${lender.name} rate, remaining balance and term to explore overpayment scenarios. Confirm your product's overpayment allowance and any early repayment charge before acting.`}
          eyebrow={isBroker ? "Broker context" : "Lender context"}
          note={isBroker ? "This one-loan model cannot calculate charges or combine separate mortgages. Check each lender's offer and statement before paying extra." : undefined}
          links={[
            { to: buildLenderGuidePath(lender.slug), label: `${lender.name} ${isBroker ? "broker" : "lender"} guide` },
            { to: buildLenderPath("repayment", lender.slug), label: `${lender.name} repayment view` },
            { to: buildLenderPath("max-borrowing", lender.slug), label: `${lender.name} borrowing view` },
          ]}
          className="mb-6"
        />
      ) : null}

      {isHalifax && (
        <p className="mb-5 text-sm text-muted-foreground">
          This tool estimates savings, not your remaining charge-free allowance. Check your offer and{" "}
          <a className="text-accent underline" href="https://www.halifax.co.uk/mortgages/existing-customers/set-up-a-regular-overpayment.html" target="_blank" rel="noopener noreferrer">
            Halifax&apos;s current overpayment guidance
          </a>{" "}
          before sending money.
        </p>
      )}

      {isSantander && (
        <p className="mb-5 text-sm text-muted-foreground">
          This one-loan model estimates interest and time saved; it does not check your remaining allowance, calculate an early repayment charge or model a lower monthly payment. Santander says regular overpayments reduce the term, while a one-off overpayment can reduce the term or monthly payment. Check{" "}
          <a className="text-accent underline" href="https://www.santander.co.uk/personal/mortgages/existing-customers/mortgage-overpayments" target="_blank" rel="noopener noreferrer">
            Santander&apos;s overpayment guidance
          </a>{" "}
          and your account before acting.
        </p>
      )}

      {isNatWest && (
        <p className="mb-5 text-sm text-muted-foreground">
          NatWest&apos;s published 20% allowance does not automatically reset on 1 January or apply as one pot across every loan part. This model shows one repayment balance with its scheduled payment held steady; it does not check your allowance, calculate a charge or model a lower monthly payment. Read{" "}
          <a className="text-accent underline" href="https://www.natwest.com/mortgages/mortgage-calculators/mortgage-overpayment-tool.html" target="_blank" rel="noopener noreferrer">
            NatWest&apos;s overpayment guidance
          </a>{" "}
          and the terms in your own account.
        </p>
      )}

      {isBarclays && (
        <section className="mb-6 rounded-2xl border border-border p-5 text-sm" aria-labelledby="barclays-allowances">
          <h2 id="barclays-allowances" className="text-lg font-semibold">Which Barclays allowance should you check?</h2>
          <p className="mt-2 text-muted-foreground">
            Barclays&apos; customer rate sheet gives these charge-free overpayment limits during an early repayment charge period. Your mortgage offer sets the terms for your account.
          </p>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-left">
              <thead><tr className="border-b border-border"><th className="py-2 pr-4 font-semibold">Product in the rate sheet</th><th className="py-2 font-semibold">Published annual limit</th></tr></thead>
              <tbody>
                <tr className="border-b border-border"><td className="py-2 pr-4">Standard fixed rate</td><td className="py-2">Up to 10% of outstanding balance</td></tr>
                <tr className="border-b border-border"><td className="py-2 pr-4">Premier Exclusive fixed rate</td><td className="py-2">Up to 25%</td></tr>
                <tr><td className="py-2 pr-4">Tracker with an early repayment charge</td><td className="py-2">Up to 25%</td></tr>
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-muted-foreground">
            This calculator estimates savings, not your remaining allowance or charge. Read the{" "}
            <a className="text-accent underline" href="https://www.barclays.co.uk/content/dam/documents/personal/mortgages/CoreRangeCustomerRateSheet.pdf" target="_blank" rel="noopener noreferrer">Barclays customer rate sheet</a>{" "}
            and your mortgage information sheet before acting.
          </p>
        </section>
      )}

      {isDanske && (
        <section className="mb-6 rounded-2xl border border-border p-5 text-sm" aria-labelledby="danske-allowances">
          <h2 id="danske-allowances" className="text-lg font-semibold">What does Danske Bank allow you to overpay?</h2>
          <p className="mt-2 text-muted-foreground">
            Danske Bank distinguishes fixed and variable rate mortgages. Check your mortgage illustration and offer before using an estimate to plan a payment.
          </p>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-left">
              <thead><tr className="border-b border-border"><th className="py-2 pr-4 font-semibold">Mortgage type</th><th className="py-2 font-semibold">Published overpayment rule</th></tr></thead>
              <tbody>
                <tr className="border-b border-border"><td className="py-2 pr-4">Fixed rate, illustration dated 4 February 2019 or later</td><td className="py-2">One lump sum up to 10% of the outstanding balance, once per calendar year during the fixed period, without an early repayment charge</td></tr>
                <tr className="border-b border-border"><td className="py-2 pr-4">Fixed-rate illustration before 4 February 2019</td><td className="py-2">Danske says overpayments incur a charge while that fixed-rate period applies</td></tr>
                <tr><td className="py-2 pr-4">Variable rate</td><td className="py-2">No limit on amount or frequency and no early repayment charge under its current guidance</td></tr>
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-muted-foreground">
            The monthly and quarterly fields model savings; they do not mean regular payments are charge-free on a fixed deal. This tool cannot calculate an allowance or charge. See Danske Bank&apos;s{" "}
            <a className="text-accent underline" href="https://danskebank.co.uk/personal/products/mortgages/overpayments" target="_blank" rel="noopener noreferrer">overpayment guidance</a>{" "}
            and <a className="text-accent underline" href="https://danskebank.co.uk/personal/help/glossary-terms" target="_blank" rel="noopener noreferrer">older-offer explanation</a>.
          </p>
        </section>
      )}

      {!lender && !city && (
        <p className="mb-5 text-sm text-muted-foreground">
          Start with the outstanding balance on your latest mortgage statement, not the original loan or your home's value.
          The figures below are editable examples. This tool models one repayment loan with a constant rate and scheduled
          payment; it does not check overpayment limits, calculate charges or predict a lender's payment recalculation.
        </p>
      )}

      <div className="grid lg:grid-cols-5 gap-6">
        <div className="lg:col-span-2 glass-card rounded-2xl p-6 space-y-5">
          <p className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">{!lender && !city ? "Your current mortgage" : "Property and loan"}</p>
          {(lender || city) && (
            <>
              <SliderField label="Property price" prefix="£" value={propertyPrice} min={50_000} max={2_500_000} step={5_000} onChange={handlePropertyChange} />
              <DepositField value={deposit} onChange={handleDepositChange} referencePrice={propertyPrice} />
            </>
          )}
          <SliderField label={!lender && !city ? "Outstanding mortgage balance" : "Loan amount (override)"} prefix="£" value={principal} min={0} max={2_500_000} step={5_000} onChange={setPrincipal} />
          {(lender || city) && <p className="text-[10px] text-muted-foreground -mt-3">Auto-calculated from property minus deposit. Edit to override.</p>}
          <SliderField label="Interest rate" suffix="%" value={rate} min={0.5} max={12} step={0.05} decimals={2} onChange={setRate} />
          <SliderField label={!lender && !city ? "Remaining term (years)" : "Term (years)"} value={term} min={5} max={40} step={1} onChange={setTerm} />
      {lender && !isBroker && <LenderTrustBadge lenderName={lender.name} />}
      {city && <CityTrustBadge cityName={city.name} />}
      
          <div className="h-px bg-border" />
          <p className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">Extra payments</p>
          <SliderField label="Monthly overpayment" prefix="£" value={monthlyOver} min={0} max={2000} step={25} onChange={setMonthlyOver} />
          <SliderField label="Quarterly overpayment" prefix="£" value={quarterlyOver} min={0} max={6000} step={50} onChange={setQuarterlyOver} />
          <SliderField label="Annual overpayment" prefix="£" value={annualOver} min={0} max={25_000} step={100} onChange={setAnnualOver} />
          <SliderField label="One-off lump sum" prefix="£" value={lumpSum} min={0} max={100_000} step={500} onChange={setLumpSum} />
          {lumpSum > 0 && (
            <SliderField label="Apply lump sum at month" value={lumpMonth} min={1} max={term * 12} step={1} onChange={setLumpMonth} />
          )}
        </div>

        <div className="lg:col-span-3 space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="glass-card rounded-2xl p-5">
              <p className="text-[10px] uppercase tracking-widest font-semibold text-muted-foreground mb-2">Modelled standard monthly payment</p>
              <p className="text-2xl sm:text-3xl font-bold tabular-nums tracking-tight">{formatGBP(baseEmi, { decimals: 2 })}</p>
              <p className="text-[11px] text-muted-foreground mt-1">Calculated from the balance, rate and term you enter; your lender's payment may differ</p>
            </div>
            <div className="rounded-2xl p-5 bg-primary text-primary-foreground shadow-glow-cyan">
              <p className="text-[10px] uppercase tracking-widest font-semibold text-primary-foreground/60 mb-2">Average monthly outlay in this model</p>
              <p className="text-2xl sm:text-3xl font-bold tabular-nums tracking-tight">{formatGBP(effectiveMonthly, { decimals: 2 })}</p>
              <p className="text-[11px] text-primary-foreground/60 mt-1">Scheduled payment plus extras averaged across the modelled term; actual payment dates differ</p>
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            <BigStat label="Interest saved" value={formatGBP(Math.max(0, interestSaved))} highlight />
            <BigStat label="Time saved" value={`${Math.floor(monthsSaved / 12)}y ${monthsSaved % 12}m`} />
            <BigStat label="New term" value={`${Math.floor(accelerated.monthsTaken / 12)}y ${accelerated.monthsTaken % 12}m`} />
          </div>

          <div className="glass-card rounded-2xl p-5">
            <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">
              Balance: baseline vs accelerated
            </p>
            <div className="h-72">
              <ResponsiveContainer>
                <AreaChart data={chart} margin={{ top: 5, right: 8, left: -8, bottom: 0 }}>
                  <defs>
                    <linearGradient id="baseGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="hsl(var(--muted-foreground))" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="hsl(var(--muted-foreground))" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="accelGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="hsl(var(--accent-secondary))" stopOpacity={0.5} />
                      <stop offset="100%" stopColor="hsl(var(--accent-secondary))" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="year" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} />
                  <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} tickFormatter={(value) => `£${(value / 1000).toFixed(0)}k`} />
                  <Tooltip
                    contentStyle={{ background: "hsl(var(--popover))", border: "1px solid hsl(var(--border))", borderRadius: 12, fontSize: 12 }}
                    formatter={(value: number, name) => [formatGBP(value), name === "baseline" ? "Baseline" : "With overpayments"]}
                    labelFormatter={(year) => `Year ${year}`}
                  />
                  <Legend wrapperStyle={{ fontSize: 11 }} formatter={(value) => (value === "baseline" ? "Baseline" : "With overpayments")} />
                  <Area type="monotone" dataKey="baseline" stroke="hsl(var(--muted-foreground))" strokeWidth={1.5} fill="url(#baseGrad)" />
                  <Area type="monotone" dataKey="accelerated" stroke="hsl(var(--accent-secondary))" strokeWidth={2.5} fill="url(#accelGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {monthlyOver > 0 || quarterlyOver > 0 || annualOver > 0 || lumpSum > 0 ? (
            <div className="rounded-2xl bg-primary text-primary-foreground p-5 sm:p-6 shadow-glow-cyan">
              <p className="text-[10px] uppercase tracking-widest font-semibold text-primary-foreground/60 mb-1">
                Your overpayment breakdown
              </p>
              <p className="text-2xl sm:text-3xl font-bold tabular-nums tracking-tight">
                Modelled interest saving: {formatGBP(Math.max(0, interestSaved))}
              </p>
              <div className="mt-4 grid sm:grid-cols-3 gap-4 text-xs">
                <div>
                  <p className="text-primary-foreground/60 uppercase tracking-widest font-semibold">Baseline interest</p>
                  <p className="font-bold tabular-nums text-base mt-1">{formatGBP(baseline.totalInterest)}</p>
                </div>
                <div>
                  <p className="text-primary-foreground/60 uppercase tracking-widest font-semibold">With overpayments</p>
                  <p className="font-bold tabular-nums text-base mt-1">{formatGBP(accelerated.totalInterest)}</p>
                </div>
                <div>
                  <p className="text-primary-foreground/60 uppercase tracking-widest font-semibold">Mortgage-free</p>
                  <p className="font-bold tabular-nums text-base mt-1">
                    {Math.floor(monthsSaved / 12)}y {monthsSaved % 12}m sooner
                  </p>
                </div>
              </div>
              <p className="mt-4 text-[11px] text-primary-foreground/60 leading-relaxed">
                This assumes the rate stays at {rate.toFixed(2)}%, the scheduled payment stays unchanged and your lender accepts the extra payments without a charge.
              </p>
            </div>
          ) : null}

          <ShareCalculation
            title="Mortgage Overpayment Plan"
            calculator="overpayment"
            intro={`Loan ${formatGBP(principal)} · ${rate.toFixed(2)}% · ${term} years`}
            summary={[
              { label: "Loan amount", value: formatGBP(principal) },
              { label: "Rate · Term", value: `${rate.toFixed(2)}% · ${term} years` },
              { label: "Scheduled monthly payment", value: formatGBP(baseEmi, { decimals: 2 }) },
              { label: "Average monthly outlay in model", value: formatGBP(effectiveMonthly, { decimals: 2 }) },
              ...(monthlyOver > 0 ? [{ label: "Monthly overpayment", value: formatGBP(monthlyOver) }] : []),
              ...(quarterlyOver > 0 ? [{ label: "Quarterly overpayment", value: formatGBP(quarterlyOver) }] : []),
              ...(annualOver > 0 ? [{ label: "Annual overpayment", value: formatGBP(annualOver) }] : []),
              ...(lumpSum > 0 ? [{ label: `Lump sum (month ${lumpMonth})`, value: formatGBP(lumpSum) }] : []),
              { label: "Interest saved", value: formatGBP(Math.max(0, interestSaved)) },
              { label: "Time saved", value: `${Math.floor(monthsSaved / 12)}y ${monthsSaved % 12}m` },
              { label: "New term", value: `${Math.floor(accelerated.monthsTaken / 12)}y ${accelerated.monthsTaken % 12}m` },
            ]}
          />
        </div>
      </div>

      {leadWithCalculator && lender && (
        <LenderInsight slug={lender.slug} name={lender.name} maxLtv={lender.maxLtv} svr={lender.estimatedSvr} showOverpaymentQuestions />
      )}

      {!lender && !city && <LastUpdated date="1 January 2027" />}
      <section className="mt-8 rounded-2xl border border-border p-5 text-sm">
        <h2 className="text-lg font-semibold">Check the rules before overpaying</h2>
        <p className="mt-2 text-muted-foreground">
          Your mortgage may limit overpayments or charge you for paying extra. Check your
          product terms, then use our{" "}
          <Link className="text-accent underline" to="/guides/mortgage-overpayment-guide">mortgage overpayment guide</Link>{" "}
          to compare the interest saving with keeping cash available.
        </p>
      </section>
      <RelatedCalculators currentPath={pagePath} lenderSlug={lender?.slug} lenderName={lender?.name} citySlug={city?.slug} cityName={city?.name} />
          {!lender && !city && <OverpaymentGuideContent />}
    </CalculatorShell>
  );
};

export default OverpaymentPage;
