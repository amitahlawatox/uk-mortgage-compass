import { useEffect, useMemo, useState } from "react";
import { CurrencyInput } from "@/components/ui/CurrencyInput";
import { Navigate, useParams } from "react-router-dom";
import { Area, AreaChart, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { ArrowLeft, ArrowRight, Check, Home, Sparkles, TrendingUp } from "lucide-react";
import { CalculatorShell } from "@/components/calculators/CalculatorShell";
import { LenderContextCard } from "@/components/lenders/LenderContextCard";
import { SEO } from "@/components/SEO";
import { LenderTrustBadge, CityTrustBadge } from "@/components/LenderTrustBadge";
import { ShareCalculation } from "@/components/calculators/ShareCalculation";
import { trackIntentClick } from "@/lib/analytics";
import { formatGBP } from "@/lib/finance/decimal";
import { buildSchedule, calculateRepayment } from "@/lib/finance/repayment";
import { buildLenderGuidePath, buildLenderPath, getLenderBySlug, isBrokerSlug } from "@/lib/uk/lenders";
import { getCityBySlug } from "@/lib/uk/cities";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { RelatedCalculators } from "@/components/calculators/RelatedCalculators";
import { LastUpdated } from "@/components/calculators/LastUpdated";
import { UNIQUE_CONTENT_LENDERS } from "@/lib/uk/uniqueLenders";
import { LenderInsight } from "@/components/lenders/LenderInsight";
import { RepaymentGuideContent } from "@/components/calculators/RepaymentGuideContent";

type Step = 0 | 1 | 2 | 3;

const presets = [
  { label: "£250k example", icon: Home, principal: 250_000, term: 30, blurb: "30-year loan" },
  { label: "£450k example", icon: TrendingUp, principal: 450_000, term: 25, blurb: "25-year loan" },
  { label: "£750k example", icon: Home, principal: 750_000, term: 25, blurb: "25-year loan" },
];

const RepaymentPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const lender = slug ? getLenderBySlug(slug) : undefined;
  const city = slug && !lender ? getCityBySlug(slug) : undefined;
  const isBroker = isBrokerSlug(lender?.slug);
  const isNatWest = lender?.slug === "natwest";

  const [step, setStep] = useState<Step>(0);
  const [propertyPrice, setPropertyPrice] = useState(312_500);
  const [deposit, setDeposit] = useState(62_500);
  const [depositMode, setDepositMode] = useState<"amount" | "percent">("amount");
  const principal = Math.max(0, propertyPrice - deposit);
  const depositPct = propertyPrice > 0 ? (deposit / propertyPrice) * 100 : 0;
  const ltv = 100 - depositPct;
  const [term, setTerm] = useState(25);
  const [rate, setRate] = useState(4.5);

  useEffect(() => {
    if (lender) {
      setRate(lender.estimatedSvr);
    }
  }, [lender]);

  const result = useMemo(
    () => calculateRepayment({ principal, annualRate: rate, termYears: term }),
    [principal, rate, term],
  );

  const stressed = useMemo(
    () => calculateRepayment({ principal, annualRate: rate + 1, termYears: term }),
    [principal, rate, term],
  );

  const chart = useMemo(() => {
    if (step < 3) return [];
    const { schedule } = buildSchedule({ principal, annualRate: rate, termYears: term });
    return schedule
      .filter((_, index) => (index + 1) % 12 === 0)
      .map((row) => ({ year: row.month / 12, balance: row.balance }));
  }, [principal, rate, step, term]);

  const breakdown = useMemo(
    () => [
      { name: "Capital", value: principal, color: "hsl(var(--accent))" },
      { name: "Interest", value: result.totalInterest, color: "hsl(var(--accent-secondary))" },
    ],
    [principal, result.totalInterest],
  );

  const next = () => setStep((current) => Math.min(3, current + 1) as Step);
  const back = () => setStep((current) => Math.max(0, current - 1) as Step);

  useEffect(() => {
    if (step !== 0) return;
  }, [step]);

  if (slug && !lender && !city) {
    return <Navigate to="/calculators/repayment" replace />;
  }

  const title = isNatWest
    ? "NatWest Mortgage Repayment Calculator"
    : isBroker
    ? `Estimate repayments on a mortgage found through ${lender.name}`
    : lender
    ? `Calculate monthly payments for ${lender.name} mortgages`
    : "Mortgage Repayment Calculator";
  const intro = isNatWest
    ? "Estimate the monthly payment and total interest on a NatWest repayment mortgage using your loan amount, rate and term. Enter the rate from your own offer: the prefilled rate is only an example, and this model holds it constant for the full term."
    : isBroker
    ? `${lender.name} is a broker, not the lender setting your mortgage terms. Enter the loan, interest rate and term from the actual lender's illustration; the prefilled rate is only an editable example.`
    : lender
    ? `Model monthly payments for a ${lender.name} mortgage. The prefilled interest rate is an editable example, not ${lender.name}'s current standard variable rate. Enter the rate and term from your own quote to compare scenarios.`
    : "Enter a loan amount, term and illustrative rate to model monthly repayments and total interest. Results are estimates; your lender will confirm your actual payments.";
  const pagePath = city ? `calculators/repayment/${city.slug}` : lender ? `calculators/repayment/${lender.slug}` : "calculators/repayment";
  const seoTitle = city
    ? `${city.name} Mortgage Repayment Calculator | RepayWise`
    : isNatWest
    ? "NatWest Mortgage Repayment Calculator | RepayWise"
    : isBroker
    ? `${lender.name} Mortgage Repayment Estimate | RepayWise`
    : lender
    ? `${lender.name} Mortgage Calculator — Monthly Payment in Seconds`
    : "Mortgage Repayment Calculator UK — What’s My Monthly Payment?";
  const seoDescription = city
    ? `Free mortgage repayment calculator for ${city.name}. Model monthly payments and total interest using your own loan amount, rate and term.`
    : isNatWest
    ? "Model NatWest monthly mortgage repayments with your own rate and term. Compare a rate one point higher; check your offer for actual rates and fees."
    : isBroker
    ? `Estimate repayments for a mortgage found through ${lender.name}. Use the actual lender's offer; this is an independent, single-loan model.`
    : lender
    ? `Enter your ${lender.name} mortgage amount, rate and term to estimate monthly repayments and total interest. Free, no login.`
    : "Enter your mortgage amount, rate and term to estimate monthly repayments and total interest. Free UK calculator, no login needed.";

  return (
    <CalculatorShell
      eyebrow="Your monthly mortgage"
      title={title}
      intro={intro}
      leadCalculator="repayment"
      leadContext={{
        principal,
        rate,
        term,
        monthlyPayment: result.monthlyPayment,
        totalInterest: result.totalInterest,
        lender: lender?.slug,
      }}
    >
      
      {lender && !isNatWest && (
        <LenderInsight
          slug={lender.slug}
          name={lender.name}
          maxLtv={lender.maxLtv}
          svr={lender.estimatedSvr}
          showRepaymentQuestions
        />
      )}

<SEO
        title={seoTitle}
        description={seoDescription}
        path={pagePath}
        noIndex={!!city}
        lender={lender && !isBroker ? { name: lender.name, maxLtv: lender.maxLtv, estimatedSvr: lender.estimatedSvr, description: lender.description, trustRating: lender.trustRating } : undefined}
        calculatorType="Mortgage Repayment Calculator"
      />

      <BreadcrumbJsonLd
        items={[
          { name: "Home", href: "/" },
          { name: "Calculators", href: "/" },
          { name: lender ? `${lender.name} Mortgage Repayment` : "Mortgage Repayment Calculator", href: pagePath },
        ]}
      />

      {lender && !isNatWest ? (
        <LenderContextCard
          lender={lender}
          title={`${lender.name} repayment planning`}
          body={isBroker
            ? `Use the actual lender's illustration from ${lender.name} to compare monthly payments. Check the lender, product fees and term; the prefilled rate is only an example.`
            : `Use your current deal and a current ${lender.name} quote to compare monthly payments. The prefilled rate is only an example; confirm any follow-on rate and fees with the lender.`}
          eyebrow={isBroker ? "Broker context" : "Lender context"}
          links={[
            { to: buildLenderGuidePath(lender.slug), label: `${lender.name} ${isBroker ? "broker" : "lender"} guide` },
            { to: buildLenderPath("overpayment", lender.slug), label: `${lender.name} overpayment view` },
            { to: buildLenderPath("max-borrowing", lender.slug), label: `${lender.name} borrowing view` },
          ]}
          className="mb-6"
        />
      ) : null}

      {isNatWest && (
        <p className="mb-5 text-sm text-muted-foreground">
          This tool models capital-and-interest repayments, not an interest-only loan or a rate change partway through the term. For those cases, compare your offer with{" "}
          <a className="text-accent underline" href="https://www.natwest.com/mortgages/mortgage-calculators/interest-rate-calculator.html" target="_blank" rel="noopener noreferrer">
            NatWest&apos;s rate-change calculator
          </a>.
        </p>
      )}
      <Stepper step={step} />
      {lender && !isBroker && <LenderTrustBadge lenderName={lender.name} />}
      {city && <CityTrustBadge cityName={city.name} />}
      
      <div className="grid lg:grid-cols-5 gap-6 mt-8">
        <div className="lg:col-span-3 glass-card rounded-3xl p-6 sm:p-8 min-h-[460px] flex flex-col">
          {step === 0 && (
            <StepPane
              eyebrow="Step 1 of 3"
              question="Property price and deposit"
              hint="Set the property price and your deposit. We will work out the loan you need."
            >
              <div className="grid sm:grid-cols-3 gap-3 mb-6">
                {presets.map((preset) => {
                  const Icon = preset.icon;
                  const presetPrice = Math.round(preset.principal / 0.8);
                  const active = propertyPrice === presetPrice;
                  return (
                    <button
                      key={preset.label}
                      onClick={() => {
                        setPropertyPrice(presetPrice);
                        setDeposit(presetPrice - preset.principal);
                        setTerm(preset.term);
                      }}
                      className={`text-left p-4 rounded-2xl border transition-all ${
                        active
                          ? "border-accent shadow-glow-cyan bg-secondary"
                          : "border-border hover:border-foreground"
                      }`}
                    >
                      <Icon className={`size-4 mb-3 ${active ? "text-accent" : "text-muted-foreground"}`} />
                      <p className="text-sm font-semibold">{preset.label}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{preset.blurb}</p>
                      <p className="text-base font-bold tabular-nums mt-2">{formatGBP(presetPrice)}</p>
                    </button>
                  );
                })}
              </div>

              <div className="space-y-5">
                <BigSlider
                  label="Property price"
                  prefix="£"
                  value={propertyPrice}
                  min={50_000}
                  max={2_500_000}
                  step={5_000}
                  onChange={(value) => {
                    setPropertyPrice(value);
                    if (deposit > value) setDeposit(Math.round(value * 0.1));
                  }}
                />

                <div>
                  <div className="flex items-center justify-end mb-2">
                    <div className="inline-flex rounded-lg border border-border bg-background p-0.5 text-[10px] font-bold uppercase tracking-wider">
                      <button
                        type="button"
                        onClick={() => setDepositMode("amount")}
                        className={`px-2.5 py-1 rounded-md transition-colors ${depositMode === "amount" ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:text-foreground"}`}
                      >
                        £ Amount
                      </button>
                      <button
                        type="button"
                        onClick={() => setDepositMode("percent")}
                        className={`px-2.5 py-1 rounded-md transition-colors ${depositMode === "percent" ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:text-foreground"}`}
                      >
                        % Percent
                      </button>
                    </div>
                  </div>

                  {depositMode === "amount" ? (
                    <BigSlider
                      label={`Deposit (${depositPct.toFixed(1)}%)`}
                      prefix="£"
                      value={deposit}
                      min={0}
                      max={propertyPrice}
                      step={1_000}
                      onChange={(value) => setDeposit(Math.min(value, propertyPrice))}
                    />
                  ) : (
                    <BigSlider
                      label={`Deposit (${formatGBP(deposit)})`}
                      suffix="%"
                      value={depositPct}
                      min={0}
                      max={100}
                      step={0.5}
                      decimals={1}
                      onChange={(pct) => setDeposit(Math.round((pct / 100) * propertyPrice))}
                    />
                  )}
                </div>

                <div className="grid sm:grid-cols-[1fr_auto] gap-4 items-center rounded-2xl border border-border p-4 bg-secondary/40">
                  <div>
                    <p className="text-[10px] uppercase tracking-widest font-semibold text-muted-foreground">
                      Loan you need
                    </p>
                    <p className="text-3xl font-bold tabular-nums tracking-tight mt-1">{formatGBP(principal)}</p>
                    <p className="text-xs text-muted-foreground mt-1 tabular-nums">
                      LTV {ltv.toFixed(1)}% · Deposit {depositPct.toFixed(1)}%
                    </p>
                  </div>
                  <div className="h-24 w-24 mx-auto sm:mx-0">
                    <ResponsiveContainer>
                      <PieChart>
                        <Pie
                          data={[
                            { name: "Deposit", value: deposit, color: "hsl(var(--accent-secondary))" },
                            { name: "Loan", value: principal, color: "hsl(var(--accent))" },
                          ]}
                          dataKey="value"
                          innerRadius={26}
                          outerRadius={44}
                          paddingAngle={2}
                          stroke="none"
                        >
                          <Cell fill="hsl(var(--accent-secondary))" />
                          <Cell fill="hsl(var(--accent))" />
                        </Pie>
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </StepPane>
          )}

          {step === 1 && (
            <StepPane
              eyebrow="Step 2 of 3"
              question="Over how many years?"
              hint="A longer term means smaller monthly payments but more interest over time."
            >
              <div className="grid grid-cols-4 gap-2 mb-6">
                {[15, 20, 25, 30, 35, 40].map((years) => (
                  <button
                    key={years}
                    onClick={() => setTerm(years)}
                    className={`py-3 rounded-xl border text-sm font-semibold transition-all ${
                      term === years
                        ? "border-accent bg-secondary shadow-glow-cyan"
                        : "border-border hover:border-foreground"
                    }`}
                  >
                    {years}y
                  </button>
                ))}
              </div>
              <BigSlider
                label="Term (years)"
                value={term}
                min={5}
                max={40}
                step={1}
                onChange={setTerm}
                suffix=" yrs"
              />
            </StepPane>
          )}

          {step === 2 && (
            <StepPane
              eyebrow="Step 3 of 3"
              question="What annual rate do you want to model?"
              hint="Use a rate from a lender illustration if you have one. We also compare a rate one percentage point higher from the start."
            >
              <div className="grid grid-cols-4 gap-2 mb-6">
                {[3.5, 4.0, 4.5, 5.0, 5.5, 6.0].map((currentRate) => (
                  <button
                    key={currentRate}
                    onClick={() => setRate(currentRate)}
                    className={`py-3 rounded-xl border text-sm font-semibold tabular-nums transition-all ${
                      Math.abs(rate - currentRate) < 0.01
                        ? "border-accent bg-secondary shadow-glow-cyan"
                        : "border-border hover:border-foreground"
                    }`}
                  >
                    {currentRate.toFixed(1)}%
                  </button>
                ))}
              </div>
              <BigSlider
                label="Rate"
                suffix="%"
                value={rate}
                min={0.5}
                max={12}
                step={0.05}
                decimals={2}
                onChange={setRate}
              />
            </StepPane>
          )}

          {step === 3 && (
            <StepPane eyebrow="Your numbers" question="Here is what it costs">
              <div className="space-y-4">
                <div className="rounded-2xl bg-primary text-primary-foreground p-6 shadow-glow-cyan">
                  <p className="text-[10px] uppercase tracking-widest font-semibold text-primary-foreground/60">
                    Monthly payment
                  </p>
                  <p className="text-5xl sm:text-6xl font-bold tabular-nums tracking-tight mt-1">
                    {formatGBP(result.monthlyPayment, { decimals: 2 })}
                  </p>
                  <div className="mt-4 pt-4 border-t border-primary-foreground/10 flex flex-wrap gap-x-8 gap-y-2 text-xs">
                    <span className="text-primary-foreground/60">
                      At a rate 1 point higher from the start →{" "}
                      <span className="text-primary-foreground font-semibold">
                        {formatGBP(stressed.monthlyPayment, { decimals: 2 })}/mo
                      </span>
                    </span>
                    <span className="text-primary-foreground/60">
                      Total interest →{" "}
                      <span className="text-primary-foreground font-semibold">
                        {formatGBP(result.totalInterest)}
                      </span>
                    </span>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="glass-card rounded-2xl p-5">
                    <p className="text-[10px] uppercase tracking-widest font-semibold text-muted-foreground mb-3">
                      Principal vs interest
                    </p>
                    <div className="h-32 flex items-center">
                      <ResponsiveContainer>
                        <PieChart>
                          <Pie data={breakdown} dataKey="value" innerRadius={32} outerRadius={56} paddingAngle={2}>
                            {breakdown.map((slice) => (
                              <Cell key={slice.name} fill={slice.color} />
                            ))}
                          </Pie>
                          <Tooltip
                            contentStyle={{
                              background: "hsl(var(--popover))",
                              border: "1px solid hsl(var(--border))",
                              borderRadius: 12,
                              fontSize: 12,
                            }}
                            formatter={(value: number) => formatGBP(value)}
                          />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="flex flex-col gap-2 mt-2">
                      {breakdown.map((slice) => {
                        const total = principal + result.totalInterest;
                        const pct = total > 0 ? Math.round((slice.value / total) * 100) : 0;
                        return (
                          <div key={slice.name} className="flex items-center justify-between text-xs">
                            <span className="flex items-center gap-2">
                              <span className="size-2 rounded-full" style={{ background: slice.color }} />
                              {slice.name} <span className="text-muted-foreground">({pct}%)</span>
                            </span>
                            <span className="tabular-nums font-semibold">{formatGBP(slice.value)}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="glass-card rounded-2xl p-5">
                    <p className="text-[10px] uppercase tracking-widest font-semibold text-muted-foreground mb-3">
                      Balance over time
                    </p>
                    <div className="h-44">
                      <ResponsiveContainer>
                        <AreaChart data={chart} margin={{ top: 5, right: 5, left: -15, bottom: 0 }}>
                          <defs>
                            <linearGradient id="balGrad2" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="hsl(var(--accent))" stopOpacity={0.4} />
                              <stop offset="100%" stopColor="hsl(var(--accent))" stopOpacity={0} />
                            </linearGradient>
                          </defs>
                          <XAxis dataKey="year" tickLine={false} axisLine={false} tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} />
                          <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} tickFormatter={(value) => `£${(value / 1000).toFixed(0)}k`} />
                          <Tooltip
                            contentStyle={{ background: "hsl(var(--popover))", border: "1px solid hsl(var(--border))", borderRadius: 12, fontSize: 12 }}
                            formatter={(value: number) => [formatGBP(value), "Balance"]}
                            labelFormatter={(year) => `Year ${year}`}
                          />
                          <Area type="monotone" dataKey="balance" stroke="hsl(var(--accent))" strokeWidth={2} fill="url(#balGrad2)" />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>

                <ShareCalculation
                  title="Mortgage Repayment Calculation"
                  calculator="repayment"
                  intro={`Property ${formatGBP(propertyPrice)} · Deposit ${formatGBP(deposit)} (${depositPct.toFixed(1)}%)`}
                  summary={[
                    { label: "Property price", value: formatGBP(propertyPrice) },
                    { label: `Deposit (${depositPct.toFixed(1)}%)`, value: formatGBP(deposit) },
                    { label: "Loan amount", value: formatGBP(principal) },
                    { label: "Rate", value: `${rate.toFixed(2)}%` },
                    { label: "Term", value: `${term} years` },
                    { label: "Monthly payment", value: formatGBP(result.monthlyPayment, { decimals: 2 }) },
                    { label: "Total interest", value: formatGBP(result.totalInterest) },
                    { label: "Payment at rate +1 point from start", value: formatGBP(stressed.monthlyPayment, { decimals: 2 }) },
                  ]}
                />
              </div>
            </StepPane>
          )}

          <div className="flex items-center justify-between mt-auto pt-6">
            <button
              onClick={back}
              disabled={step === 0}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-muted-foreground hover:text-foreground disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              <ArrowLeft className="size-4" /> Back
            </button>
            {step < 3 ? (
              <button
                onClick={() => {
                  if (step === 2) {
                    trackIntentClick("repayment_wizard", pagePath, "See my payment");
                  }
                  next();
                }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:shadow-glow-cyan transition-all"
              >
                {step === 2 ? "See my payment" : "Next"} <ArrowRight className="size-4" />
              </button>
            ) : (
              <button
                onClick={() => setStep(0)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-secondary text-sm font-semibold hover:bg-secondary/70 transition-colors"
              >
                <Sparkles className="size-4" /> Start over
              </button>
            )}
          </div>
        </div>

        <aside className="lg:col-span-2">
          <div className="lg:sticky lg:top-24 space-y-3">
            <div className="glass-card rounded-3xl p-6">
              <p className="text-[10px] uppercase tracking-widest font-semibold text-muted-foreground mb-2">
                Live estimate
              </p>
              <p className="text-4xl sm:text-5xl font-bold tabular-nums tracking-tight">
                {formatGBP(result.monthlyPayment, { decimals: 2 })}
              </p>
              <p className="text-xs text-muted-foreground mt-1">per month</p>
              <div className="mt-5 space-y-2 text-sm">
                <SummaryRow label="Property" value={formatGBP(propertyPrice)} done />
                <SummaryRow label={`Deposit (${depositPct.toFixed(0)}%)`} value={formatGBP(deposit)} done />
                <SummaryRow label="Loan" value={formatGBP(principal)} done={step >= 1} />
                <SummaryRow label="Term" value={`${term} years`} done={step >= 2} />
                <SummaryRow label="Rate" value={`${rate.toFixed(2)}%`} done={step >= 3} />
              </div>
            </div>
            <div className="rounded-2xl bg-secondary p-4 text-xs text-muted-foreground leading-relaxed">
              <span className="font-semibold text-foreground">Rate comparison:</span> A rate one percentage point higher
              for the full term adds {formatGBP(stressed.monthlyPayment - result.monthlyPayment, { decimals: 0 })}/mo in this model.
              For a rate change later, use the remaining balance and term.
            </div>
          </div>
        </aside>
      </div>

      {isNatWest && lender && (
        <LenderInsight slug={lender.slug} name={lender.name} maxLtv={lender.maxLtv} svr={lender.estimatedSvr} showRepaymentQuestions />
      )}
      {!lender && !city && <LastUpdated date="8 December 2026" />}
      {!lender && !city && <RepaymentGuideContent />}
      <RelatedCalculators currentPath={pagePath} lenderSlug={lender?.slug} lenderName={lender?.name} citySlug={city?.slug} cityName={city?.name} />
    </CalculatorShell>
  );
};

const Stepper = ({ step }: { step: Step }) => {
  const labels = ["Amount", "Term", "Rate", "Result"];
  return (
    <div className="flex items-center gap-2 sm:gap-3">
      {labels.map((label, index) => {
        const active = index === step;
        const done = index < step;
        return (
          <div key={label} className="flex items-center gap-2 sm:gap-3 flex-1 last:flex-none">
            <div
              className={`size-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 transition-all ${
                done
                  ? "bg-accent-secondary text-accent-secondary-foreground"
                  : active
                    ? "bg-primary text-primary-foreground shadow-glow-cyan"
                    : "bg-secondary text-muted-foreground"
              }`}
            >
              {done ? <Check className="size-4" /> : index + 1}
            </div>
            <span className={`text-xs font-semibold hidden sm:inline ${active ? "text-foreground" : "text-muted-foreground"}`}>
              {label}
            </span>
            {index < labels.length - 1 && <div className="flex-1 h-px bg-border min-w-4" />}
          </div>
        );
      })}
    </div>
  );
};

const StepPane = ({
  eyebrow,
  question,
  hint,
  children,
}: {
  eyebrow: string;
  question: string;
  hint?: string;
  children: React.ReactNode;
}) => (
  <div className="animate-fade-in">
    <p className="text-[11px] font-bold uppercase tracking-widest text-accent mb-2">{eyebrow}</p>
    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-2 leading-tight">{question}</h2>
    {hint ? <p className="text-sm text-muted-foreground mb-6 max-w-[50ch]">{hint}</p> : null}
    {children}
  </div>
);

const BigSlider = ({
  label,
  value,
  min,
  max,
  step,
  onChange,
  prefix,
  suffix,
  decimals = 0,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}) => {
  const clamp = (current: number) => Math.min(max, Math.max(min, current));
  const formatted = decimals > 0 ? value.toFixed(decimals) : String(value);
  const [draft, setDraft] = useState(formatted);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    if (!focused) setDraft(formatted);
  }, [focused, formatted]);

  return (
    <div>
      <div className="flex items-baseline justify-between mb-3 gap-3">
        <label className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
          {label}
        </label>
        <div className="flex items-baseline gap-1 rounded-xl border border-border focus-within:border-accent focus-within:shadow-glow-cyan transition-all px-3 py-1.5 bg-background">
          {prefix ? <span className="text-base font-semibold text-muted-foreground">{prefix}</span> : null}
          <input
            type="text"
            inputMode="decimal"
            value={draft}
            onFocus={() => setFocused(true)}
            onChange={(event) => {
              const raw = event.target.value;
              setDraft(raw);
              if (raw === "" || raw === "-" || raw === "." || raw === "-.") {
                onChange(0);
                return;
              }
              const nextValue = Number(raw);
              if (Number.isFinite(nextValue)) onChange(nextValue);
            }}
            onBlur={(event) => {
              setFocused(false);
              const nextValue = Number(event.target.value);
              const clamped = Number.isFinite(nextValue) ? clamp(nextValue) : min;
              onChange(clamped);
              setDraft(decimals > 0 ? clamped.toFixed(decimals) : String(clamped));
            }}
            className="w-28 text-right bg-transparent text-2xl font-bold tabular-nums tracking-tight focus:outline-none"
          />
          {suffix ? <span className="text-base font-semibold text-muted-foreground">{suffix}</span> : null}
        </div>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={clamp(value)}
        onChange={(event) => {
              const raw = event.target.value.replace(/[^0-9.]/g, '');
              if (raw === '' || raw === '.') return;
              const n = parseFloat(raw);
              if (Number.isFinite(n)) onChange(Math.min(Math.max(n, min), max));
            }}
            onBlur={(event) => {
              const raw = event.target.value.replace(/[^0-9.]/g, '');
              if (raw === '' || isNaN(parseFloat(raw))) { onChange(min); event.target.value = String(min); }
            }}
        className="w-full h-2 accent-foreground cursor-pointer"
      />
      <div className="flex justify-between text-[10px] text-muted-foreground mt-1 tabular-nums">
        <span>{prefix}{min.toLocaleString("en-GB")}{suffix}</span>
        <span>{prefix}{max.toLocaleString("en-GB")}{suffix}</span>
      </div>
    </div>
  );
};

const SummaryRow = ({ label, value, done }: { label: string; value: string; done: boolean }) => (
  <div className="flex justify-between items-center py-1.5 border-b border-border last:border-0">
    <span className={`text-xs ${done ? "text-foreground" : "text-muted-foreground"}`}>{label}</span>
    <span className={`text-sm tabular-nums font-semibold ${done ? "text-foreground" : "text-muted-foreground"}`}>
      {value}
    </span>
  </div>
);

export const SliderField = ({
  label,
  value,
  min,
  max,
  step,
  onChange,
  prefix,
  suffix,
  decimals = 0,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}) => {
  const clamp = (current: number) => Math.min(max, Math.max(min, current));
  const formatted = decimals > 0 ? value.toFixed(decimals) : String(value);
  const [draft, setDraft] = useState(formatted);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    if (!focused) setDraft(formatted);
  }, [focused, formatted]);

  return (
    <div>
      <div className="flex justify-between items-baseline mb-2 gap-2">
        <label className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
          {label}
        </label>
        <div className="flex items-baseline gap-0.5 rounded-lg border border-border focus-within:border-accent transition-all px-2 py-0.5 bg-background">
          {prefix ? <span className="text-xs text-muted-foreground">{prefix}</span> : null}
          <input
            type="text"
            inputMode="decimal"
            value={draft}
            onFocus={() => setFocused(true)}
            onChange={(event) => {
              const raw = event.target.value;
              setDraft(raw);
              if (raw === "" || raw === "-" || raw === "." || raw === "-.") {
                onChange(0);
                return;
              }
              const nextValue = Number(raw);
              if (Number.isFinite(nextValue)) onChange(nextValue);
            }}
            onBlur={(event) => {
              setFocused(false);
              const nextValue = Number(event.target.value);
              const clamped = Number.isFinite(nextValue) ? clamp(nextValue) : min;
              onChange(clamped);
              setDraft(decimals > 0 ? clamped.toFixed(decimals) : String(clamped));
            }}
            className="w-24 text-right bg-transparent text-sm font-semibold tabular-nums focus:outline-none"
          />
          {suffix ? <span className="text-xs text-muted-foreground">{suffix}</span> : null}
        </div>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={clamp(value)}
        onChange={(event) => {
              const raw = event.target.value.replace(/[^0-9.]/g, '');
              if (raw === '' || raw === '.') return;
              const n = parseFloat(raw);
              if (Number.isFinite(n)) onChange(Math.min(Math.max(n, min), max));
            }}
            onBlur={(event) => {
              const raw = event.target.value.replace(/[^0-9.]/g, '');
              if (raw === '' || isNaN(parseFloat(raw))) { onChange(min); event.target.value = String(min); }
            }}
        className="w-full accent-foreground"
      />
    </div>
  );
};

export const BigStat = ({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) => (
  <div className={`rounded-2xl p-5 ${highlight ? "bg-primary text-primary-foreground shadow-glow-cyan" : "glass-card"}`}>
    <p className={`text-[10px] uppercase tracking-widest font-semibold mb-2 ${highlight ? "text-primary-foreground/60" : "text-muted-foreground"}`}>
      {label}
    </p>
    <p className="text-2xl sm:text-3xl font-bold tabular-nums tracking-tight">{value}</p>
  </div>
);

export default RepaymentPage;
