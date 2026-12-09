import { describe, it, expect } from "vitest";
import { calculateStampDuty } from "@/lib/finance/stampDuty";
import { calculateRepayment, buildSchedule } from "@/lib/finance/repayment";
import { calculateAffordability } from "@/lib/finance/affordability";

describe("Stamp Duty - England and Northern Ireland (SDLT, current rates)", () => {
  it("standard purchase is nil at £125k and £2,500 at £250k", () => {
    expect(calculateStampDuty({ price: 125_000, region: "england", firstTimeBuyer: false, additionalProperty: false }).total).toBe(0);
    const r = calculateStampDuty({ price: 250_000, region: "england", firstTimeBuyer: false, additionalProperty: false });
    expect(r.total).toBe(2_500);
  });
  it("£500k standard purchase = £15,000", () => {
    const r = calculateStampDuty({ price: 500_000, region: "england", firstTimeBuyer: false, additionalProperty: false });
    expect(r.total).toBe(15_000); // £2,500 + 5% of (500k - 250k)
  });
  it("£925k standard = £36,250", () => {
    const r = calculateStampDuty({ price: 925_000, region: "england", firstTimeBuyer: false, additionalProperty: false });
    expect(r.total).toBe(36_250); // £2,500 + 5% of £675k
  });
  it("eligible first purchase is nil at £300k and £10,000 at £500k", () => {
    expect(calculateStampDuty({ price: 300_000, region: "england", firstTimeBuyer: true, additionalProperty: false }).total).toBe(0);
    const r = calculateStampDuty({ price: 500_000, region: "england", firstTimeBuyer: true, additionalProperty: false });
    expect(r.total).toBe(10_000); // 5% of (500k - 300k)
  });
  it("a purchase above £500k loses first-time buyer relief", () => {
    const r = calculateStampDuty({ price: 700_000, region: "england", firstTimeBuyer: true, additionalProperty: false });
    expect(r.total).toBe(25_000); // standard SDLT on the full £700k
  });
  it("£500k additional property applies 5% on top of standard SDLT", () => {
    const r = calculateStampDuty({ price: 500_000, region: "england", firstTimeBuyer: false, additionalProperty: true });
    expect(r.total).toBe(40_000); // £15,000 standard + £25,000 additional
  });
  it("Northern Ireland uses the same residential bands", () => {
    const r = calculateStampDuty({ price: 500_000, region: "northern_ireland", firstTimeBuyer: false, additionalProperty: false });
    expect(r.total).toBe(15_000);
  });
  it("additional-property rates start at a £40k purchase", () => {
    const input = { region: "england" as const, firstTimeBuyer: false, additionalProperty: true };
    expect(calculateStampDuty({ ...input, price: 39_999 }).total).toBe(0);
    expect(calculateStampDuty({ ...input, price: 40_000 }).total).toBe(2_000);
  });
});

describe("Stamp Duty — Scotland (LBTT)", () => {
  it("£250k standard = £2,100", () => {
    const r = calculateStampDuty({ price: 250_000, region: "scotland", firstTimeBuyer: false, additionalProperty: false });
    // 0 on 145k + 2% on 105k = 2,100
    expect(r.total).toBe(2_100);
  });
  it("£175k FTB = £0", () => {
    const r = calculateStampDuty({ price: 175_000, region: "scotland", firstTimeBuyer: true, additionalProperty: false });
    expect(r.total).toBe(0);
  });
  it("first-time buyer relief saves at most £600 above £175k", () => {
    const r = calculateStampDuty({ price: 250_000, region: "scotland", firstTimeBuyer: true, additionalProperty: false });
    expect(r.total).toBe(1_500);
  });
  it("ADS applies from £40k, not below it", () => {
    const input = { region: "scotland" as const, firstTimeBuyer: false, additionalProperty: true };
    expect(calculateStampDuty({ ...input, price: 39_999 }).total).toBe(0);
    expect(calculateStampDuty({ ...input, price: 40_000 }).total).toBe(3_200);
  });
});

describe("Stamp Duty — Wales (LTT)", () => {
  it("£225k = £0", () => {
    const r = calculateStampDuty({ price: 225_000, region: "wales", firstTimeBuyer: false, additionalProperty: false });
    expect(r.total).toBe(0);
  });
  it("£400k = £10,500", () => {
    const r = calculateStampDuty({ price: 400_000, region: "wales", firstTimeBuyer: false, additionalProperty: false });
    expect(r.total).toBe(10_500); // 6% of 175k
  });
  it("£260k higher residential purchase uses Welsh bands, not a flat surcharge", () => {
    const r = calculateStampDuty({ price: 260_000, region: "wales", firstTimeBuyer: false, additionalProperty: true });
    expect(r.total).toBe(15_950); // Welsh Government worked example
    expect(r.breakdown.map(row => row.rate)).toEqual([0.05, 0.085, 0.1]);
  });
  it("Welsh higher residential band boundaries are marginal", () => {
    const input = { region: "wales" as const, firstTimeBuyer: false, additionalProperty: true };
    expect(calculateStampDuty({ ...input, price: 180_000 }).total).toBe(9_000);
    expect(calculateStampDuty({ ...input, price: 250_000 }).total).toBe(14_950);
    expect(calculateStampDuty({ ...input, price: 400_000 }).total).toBe(29_950);
    expect(calculateStampDuty({ ...input, price: 39_999 }).total).toBe(0);
    expect(calculateStampDuty({ ...input, price: 40_000 }).total).toBe(2_000);
  });
});

describe("Repayment", () => {
  it("£200k @ 5% over 25y ≈ £1,169.18/mo", () => {
    const r = calculateRepayment({ principal: 200_000, annualRate: 5, termYears: 25 });
    expect(r.monthlyPayment).toBeCloseTo(1169.18, 1);
  });
  it("interest-only: £200k @ 5% = £833.33/mo", () => {
    const r = calculateRepayment({ principal: 200_000, annualRate: 5, termYears: 25, interestOnly: true });
    expect(r.monthlyPayment).toBeCloseTo(833.33, 1);
  });
  it("0% rate divides evenly", () => {
    const r = calculateRepayment({ principal: 120_000, annualRate: 0, termYears: 10 });
    expect(r.monthlyPayment).toBe(1000);
  });
});

describe("Overpayment schedule", () => {
  it("£200/mo overpayment shortens 25y term materially", () => {
    const baseline = buildSchedule({ principal: 200_000, annualRate: 5, termYears: 25 });
    const withOverpay = buildSchedule({ principal: 200_000, annualRate: 5, termYears: 25, monthlyOverpayment: 200 });
    expect(withOverpay.monthsTaken).toBeLessThan(baseline.monthsTaken);
    expect(withOverpay.totalInterest).toBeLessThan(baseline.totalInterest);
  });
});

describe("Affordability", () => {
  it("£60k income capped by 4.5x multiplier", () => {
    const r = calculateAffordability({
      grossAnnualIncome: 60_000,
      monthlyExpenditure: 200,
      deposit: 30_000,
      termYears: 30,
      productRate: 4.5,
    });
    expect(r.maxBorrowing).toBeLessThanOrEqual(60_000 * 4.5);
  });
});
