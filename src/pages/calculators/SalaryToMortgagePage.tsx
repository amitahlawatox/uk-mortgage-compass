import { useMemo, useState } from "react";
import { SalaryToMortgageSEOContent } from "@/components/calculators/SEOContent";
import { CalculatorShell } from "@/components/calculators/CalculatorShell";
import { SEO } from "@/components/SEO";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { RelatedCalculators } from "@/components/calculators/RelatedCalculators";
import { LastUpdated } from "@/components/calculators/LastUpdated";
import { formatGBP } from "@/lib/finance/decimal";
import { calculateRepayment } from "@/lib/finance/repayment";
import { SliderField, BigStat } from "@/pages/calculators/RepaymentPage";
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from "recharts";
import { Briefcase, Home, PoundSterling } from "lucide-react";

// Simplified 2026/27 PAYE illustration for England, Wales and Northern Ireland.
// The current model does not calculate Scottish income tax or individual deductions.
function calculateNetMonthly(grossAnnual: number): number {
  const personalAllowance = 12_570;
  const basicRateLimit = 50_270;
  const higherRateLimit = 125_140;

  // Calculate adjusted personal allowance (tapered above £100k)
  const adjustedPA = grossAnnual > 100_000
    ? Math.max(0, personalAllowance - (grossAnnual - 100_000) / 2)
    : personalAllowance;

  const taxableIncome = Math.max(0, grossAnnual - adjustedPA);

  let tax = 0;

  // Basic rate (20%) — from £0 to (basicRateLimit - adjustedPA)
  const basicBand = Math.min(taxableIncome, basicRateLimit - adjustedPA);
  tax += basicBand * 0.2;

  // Higher rate (40%)
  if (taxableIncome > basicRateLimit - adjustedPA) {
    const higherBand = Math.min(taxableIncome - (basicRateLimit - adjustedPA), higherRateLimit - basicRateLimit);
    tax += higherBand * 0.4;
  }

  // Additional rate (45%)
  if (taxableIncome > higherRateLimit - adjustedPA) {
    const additionalBand = taxableIncome - (higherRateLimit - adjustedPA);
    tax += additionalBand * 0.45;
  }

  // National Insurance (simplified — Class 1, 2024/25)
  let ni = 0;
  const niThreshold = 12_570;
  const niUpperLimit = 50_270;
  if (grossAnnual > niThreshold) {
    const niBasic = Math.min(grossAnnual - niThreshold, niUpperLimit - niThreshold) * 0.08;
    const niHigher = Math.max(0, grossAnnual - niUpperLimit) * 0.02;
    ni = niBasic + niHigher;
  }

  const netAnnual = grossAnnual - tax - ni;
  return netAnnual / 12;
}

const SalaryToMortgagePage = () => {
  const [salary, setSalary] = useState(55_000);
  const [partnerSalary, setPartnerSalary] = useState(0);
  const [deposit, setDeposit] = useState(40_000);
  const [term, setTerm] = useState(30);
  const [rate, setRate] = useState(4.5);
  const [monthlyCommitments, setMonthlyCommitments] = useState(300);

  const totalGross = salary + partnerSalary;
  const netMonthly = calculateNetMonthly(salary) + calculateNetMonthly(partnerSalary);
  // Do not display net-pay-derived figures where the existing model's
  // personal-allowance taper can misstate tax.
  const netPayEstimateSupported = salary <= 100_000 && partnerSalary <= 100_000;
  const disposableMonthly = netMonthly - monthlyCommitments;

  // Standard lender multiplier: 4.5x combined income
  const maxBorrowing45 = totalGross * 4.5;
  // Conservative: 4x
  const maxBorrowing40 = totalGross * 4.0;
  // Generous: 5x (specialist lenders)
  const maxBorrowing50 = totalGross * 5.0;

  const maxPropertyPrice = maxBorrowing45 + deposit;
  const lti = totalGross > 0 ? maxBorrowing45 / totalGross : 0;

  const mortgageResult = useMemo(
    () => calculateRepayment({ principal: maxBorrowing45, annualRate: rate, termYears: term }),
    [maxBorrowing45, rate, term],
  );

  // Display-only share of the estimated take-home pay, not a lender test.
  const paymentToIncomeRatio = netMonthly > 0 ? (mortgageResult.monthlyPayment / netMonthly) * 100 : 0;

  // Illustrative payment at a rate three percentage points higher.
  const stressedResult = useMemo(
    () => calculateRepayment({ principal: maxBorrowing45, annualRate: rate + 3, termYears: term }),
    [maxBorrowing45, rate, term],
  );
  const stressedRatio = netMonthly > 0 ? (stressedResult.monthlyPayment / netMonthly) * 100 : 0;

  const budgetChart = useMemo(() => [
    { name: "Mortgage payment", value: mortgageResult.monthlyPayment, color: "hsl(var(--accent))" },
    { name: "Other commitments", value: monthlyCommitments, color: "hsl(var(--accent-secondary))" },
    { name: "Before living costs", value: Math.max(0, netMonthly - mortgageResult.monthlyPayment - monthlyCommitments), color: "hsl(var(--muted-foreground))" },
  ], [mortgageResult.monthlyPayment, monthlyCommitments, netMonthly]);

  const pagePath = "calculators/salary-to-mortgage";
  const seoTitle = "Mortgage Calculator Based on Salary | RepayWise";
  const seoDescription = "Compare 4x, 4.5x and 5x salary examples, mortgage payments and a rate-rise scenario. See what lenders assess beyond an income multiple.";

  return (
    <CalculatorShell
      eyebrow="Salary to mortgage"
      title="Mortgage Calculator Based on Salary"
      intro="Enter your gross annual salary to compare illustrative loans at 4, 4.5 and 5 times income, their payments and a higher-rate scenario. These are planning examples, not a lender's maximum or affordability decision."
      leadCalculator="salary-to-mortgage"
    >
      <SEO
        title={seoTitle}
        description={seoDescription}
        path={pagePath}
        calculatorType="Salary to Mortgage Calculator"
      />

      <BreadcrumbJsonLd
        items={[
          { name: "Home", href: "/" },
          { name: "Calculators", href: "/" },
          { name: "Salary to Mortgage", href: "/calculators/salary-to-mortgage" },
        ]}
      />

      <div className="grid lg:grid-cols-5 gap-6">
        {/* Inputs */}
        <div className="lg:col-span-2 space-y-4">
          <div className="glass-card rounded-2xl p-6 space-y-5">
            <div className="flex items-center gap-2">
              <Briefcase className="size-4 text-accent" />
              <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">1. Income</p>
            </div>
            <SliderField label="Your gross salary" prefix="£" value={salary} min={15_000} max={250_000} step={1_000} onChange={setSalary} />
            <SliderField label="Partner's salary (optional)" prefix="£" value={partnerSalary} min={0} max={250_000} step={1_000} onChange={setPartnerSalary} />
            <div className="flex items-center justify-between text-xs pt-1">
              <span className="text-muted-foreground">Combined gross</span>
              <span className="font-semibold tabular-nums">{formatGBP(totalGross)}</span>
            </div>
            {netPayEstimateSupported ? (
              <div className="flex flex-col gap-1 text-xs sm:flex-row sm:items-center sm:justify-between">
                <span className="text-muted-foreground">Estimated monthly pay (England, Wales and NI)</span>
                <span className="font-semibold tabular-nums">{formatGBP(netMonthly)}</span>
              </div>
            ) : (
              <p className="text-xs text-muted-foreground leading-relaxed">Net pay is not shown when either salary exceeds £100,000. The current estimate does not reliably model the Personal Allowance taper; use your payslip.</p>
            )}
            <p className="text-xs text-muted-foreground leading-relaxed">
              Illustrative 2026/27 income tax and employee National Insurance for standard employment.
              Excludes pension contributions, student loans and individual tax codes; Scottish income tax differs.
            </p>
          </div>

          <div className="glass-card rounded-2xl p-6 space-y-5">
            <div className="flex items-center gap-2">
              <Home className="size-4 text-accent" />
              <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">2. Mortgage details</p>
            </div>
            <SliderField label="Deposit saved" prefix="£" value={deposit} min={0} max={500_000} step={5_000} onChange={setDeposit} />
            <SliderField label="Mortgage term (years)" value={term} min={5} max={40} step={1} onChange={setTerm} />
            <SliderField label="Illustrative rate (edit to your quote)" suffix="%" value={rate} min={1} max={8} step={0.05} decimals={2} onChange={setRate} />
          </div>

          <div className="glass-card rounded-2xl p-6 space-y-5">
            <div className="flex items-center gap-2">
              <PoundSterling className="size-4 text-accent" />
              <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">3. Commitments</p>
            </div>
            <SliderField label="Monthly debt commitments" prefix="£" value={monthlyCommitments} min={0} max={3_000} step={50} onChange={setMonthlyCommitments} />
            <p className="text-xs text-muted-foreground leading-relaxed">Include regular loan and credit repayments. This input does not cover food, energy, childcare, Council Tax or other living costs.</p>
          </div>
        </div>

        {/* Results */}
        <div className="lg:col-span-3 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <BigStat label="Illustrative 4.5× loan" value={formatGBP(maxBorrowing45)} highlight />
            <BigStat label="Price plus deposit at 4.5×" value={formatGBP(maxPropertyPrice)} />
            <BigStat label="Payment at 4.5×" value={formatGBP(mortgageResult.monthlyPayment)} />
            <BigStat label="Modelled income multiple" value={`${lti.toFixed(1)}×`} />
          </div>

          {/* Multiplier breakdown */}
          <div className="glass-card rounded-2xl p-6 space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Income-multiple examples</p>
            <div className="space-y-2">
              <div className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground">4.0× scenario</span>
                <span className="font-semibold tabular-nums">{formatGBP(maxBorrowing40)} → {formatGBP(maxBorrowing40 + deposit)} property</span>
              </div>
              <div className="flex justify-between items-center text-sm font-bold">
                <span>4.5× scenario</span>
                <span className="tabular-nums">{formatGBP(maxBorrowing45)} → {formatGBP(maxPropertyPrice)} property</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground">5.0× scenario</span>
                <span className="font-semibold tabular-nums">{formatGBP(maxBorrowing50)} → {formatGBP(maxBorrowing50 + deposit)} property</span>
              </div>
            </div>
          </div>

          {/* Planning comparisons, not a lender's affordability decision. */}
          <div className="rounded-2xl p-6 border border-border bg-card">
            <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">Payment and rate scenarios</p>
            <div className="space-y-2 text-sm">
              {netPayEstimateSupported && (
                <div className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:items-center">
                  <span>Payment share of estimated net pay</span>
                  <span className="font-semibold tabular-nums">{paymentToIncomeRatio.toFixed(1)}%</span>
                </div>
              )}
              <div className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:items-center">
                <span>Payment if rate were 3 points higher</span>
                <span className="font-semibold tabular-nums">
                  {formatGBP(stressedResult.monthlyPayment)}/mo
                  {netPayEstimateSupported && ` (${stressedRatio.toFixed(1)}% of estimated net pay)`}
                </span>
              </div>
              {netPayEstimateSupported && (
                <div className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:items-center">
                  <span>After mortgage and entered debts</span>
                  <span className="font-semibold tabular-nums">{formatGBP(Math.max(0, disposableMonthly - mortgageResult.monthlyPayment))}/mo</span>
                </div>
              )}
            </div>
            <p className="mt-3 text-xs text-muted-foreground leading-relaxed">The higher-rate comparison is a what-if, not a lender stress test. When shown, remaining cash excludes living costs and can be zero even when monthly costs exceed pay.</p>
          </div>

          {/* Budget chart */}
          {netPayEstimateSupported && <div className="glass-card rounded-2xl p-6">
            <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">Monthly budget split</p>
            <div className="h-48 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={budgetChart} dataKey="value" innerRadius={50} outerRadius={80} paddingAngle={2}>
                    {budgetChart.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value: number) => formatGBP(value)} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex flex-wrap justify-center gap-4 mt-2 text-xs">
              {budgetChart.map((entry, i) => (
                <span key={i} className="flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full" style={{ backgroundColor: entry.color }} />
                  {entry.name}: {formatGBP(entry.value)}
                </span>
              ))}
            </div>
          </div>}

          <RelatedCalculators currentPath="/calculators/salary-to-mortgage" />
          <LastUpdated date="28 December 2026" />
        </div>
      </div>
          <SalaryToMortgageSEOContent />
    </CalculatorShell>
  );
};

export default SalaryToMortgagePage;
