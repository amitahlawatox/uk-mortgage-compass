import { describe, expect, it } from "vitest";
import { buildSchedule, calculateRepayment } from "@/lib/finance/repayment";
import { calculateRemortgageComparison } from "@/lib/finance/remortgage";

describe("published mortgage illustrations", () => {
  it("overpayment example keeps its interest and term claims aligned with the model", () => {
    const input = { principal: 250_000, annualRate: 5, termYears: 25 };
    const baseline = buildSchedule(input);
    const extra = buildSchedule({ ...input, monthlyOverpayment: 150 });
    expect(calculateRepayment(input).monthlyPayment).toBe(1461.48);
    expect(Math.round(baseline.totalInterest)).toBe(188_441);
    expect(Math.round(extra.totalInterest)).toBe(152_908);
    expect(Math.round(baseline.totalInterest - extra.totalInterest)).toBe(35_533);
    expect(baseline.monthsTaken - extra.monthsTaken).toBe(49);
  });

  it("remortgage example compares interest and fees over the same two years", () => {
    const result = calculateRemortgageComparison({
      balance: 200_000, rateIfStaying: 5.5, remainingTermYears: 20,
      newRate: 4.2, newTermYears: 20, productFee: 1_500,
      earlyRepaymentCharge: 0, comparisonYears: 2,
    });
    expect(result.current.monthlyPayment).toBe(1375.77);
    expect(result.proposed.monthlyPayment).toBe(1233.14);
    expect(Math.round(result.current.interestOverPeriod)).toBe(21_399);
    expect(Math.round(result.proposed.interestOverPeriod)).toBe(16_272);
    expect(Math.round(result.costDifference)).toBe(3_628);
  });

  it("home-improvement example distinguishes monthly payment from full-term interest", () => {
    const loan = calculateRepayment({ principal: 30_000, annualRate: 7.9, termYears: 5 });
    const mortgageExtra = calculateRepayment({ principal: 30_000, annualRate: 4.5, termYears: 22 });
    expect(loan.monthlyPayment).toBe(606.86);
    expect(Math.round(loan.totalInterest)).toBe(6_411);
    expect(mortgageExtra.monthlyPayment).toBe(179.22);
    expect(Math.round(mortgageExtra.totalInterest)).toBe(17_313);
  });

  it("part-and-part example retains capital due at the end of the term", () => {
    const repaymentPart = calculateRepayment({ principal: 150_000, annualRate: 4.5, termYears: 25 });
    const interestOnlyPart = calculateRepayment({ principal: 100_000, annualRate: 4.5, termYears: 25, interestOnly: true });
    expect(repaymentPart.monthlyPayment).toBe(833.75);
    expect(interestOnlyPart.monthlyPayment).toBe(375);
    expect(repaymentPart.monthlyPayment + interestOnlyPart.monthlyPayment).toBe(1208.75);
    expect(interestOnlyPart.totalPaid - interestOnlyPart.totalInterest).toBe(100_000);
  });
});
