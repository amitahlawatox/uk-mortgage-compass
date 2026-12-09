/**
 * UK Stamp Duty engine — SDLT (England & NI), LBTT (Scotland), LTT (Wales).
 * Decimal.js precision throughout. Current-date residential bands checked
 * 9 December 2026 against HMRC, Revenue Scotland and Welsh Government.
 * Historical transactions and special reliefs need an official calculator.
 */
import Decimal from "decimal.js";
import { D } from "./decimal";

export type Region = "england" | "scotland" | "wales" | "northern_ireland";

export interface StampDutyInput {
  price: number;          // GBP
  region: Region;
  firstTimeBuyer: boolean;
  additionalProperty: boolean; // 2nd home / BTL surcharge
}

export interface StampDutyBand {
  /** Upper bound of the band in GBP. Use Infinity for the top band. */
  upTo: number;
  /** Marginal rate, e.g. 0.05 for 5%. */
  rate: number;
}

export interface StampDutyBreakdownRow {
  band: string;
  rate: number;
  taxable: number;
  tax: number;
}

export interface StampDutyResult {
  region: Region;
  taxName: "SDLT" | "LBTT" | "LTT";
  total: number;
  effectiveRate: number; // %
  breakdown: StampDutyBreakdownRow[];
  notes: string[];
}

// --- Current residential band tables (9 December 2026) -------------------
// https://www.gov.uk/stamp-duty-land-tax/residential-property-rates

const SDLT_STANDARD: StampDutyBand[] = [
  { upTo: 125_000, rate: 0 },
  { upTo: 250_000, rate: 0.02 },
  { upTo: 925_000, rate: 0.05 },
  { upTo: 1_500_000, rate: 0.10 },
  { upTo: Infinity, rate: 0.12 },
];

const SDLT_FTB: StampDutyBand[] = [
  // Eligible first purchase of £500,000 or less; otherwise standard rates.
  { upTo: 300_000, rate: 0 },
  { upTo: 500_000, rate: 0.05 },
];

const LBTT_STANDARD: StampDutyBand[] = [
  { upTo: 145_000, rate: 0 },
  { upTo: 250_000, rate: 0.02 },
  { upTo: 325_000, rate: 0.05 },
  { upTo: 750_000, rate: 0.10 },
  { upTo: Infinity, rate: 0.12 },
];
const LBTT_FTB_THRESHOLD = 175_000;

// https://www.gov.wales/land-transaction-tax-rates-and-bands
const LTT_STANDARD: StampDutyBand[] = [
  { upTo: 225_000, rate: 0 },
  { upTo: 400_000, rate: 0.06 },
  { upTo: 750_000, rate: 0.075 },
  { upTo: 1_500_000, rate: 0.10 },
  { upTo: Infinity, rate: 0.12 },
];

const LTT_HIGHER: StampDutyBand[] = [
  { upTo: 180_000, rate: 0.05 },
  { upTo: 250_000, rate: 0.085 },
  { upTo: 400_000, rate: 0.10 },
  { upTo: 750_000, rate: 0.125 },
  { upTo: 1_500_000, rate: 0.15 },
  { upTo: Infinity, rate: 0.17 },
];

// England/NI SDLT surcharge and Scotland ADS are additive. Wales instead
// has a separate higher-residential band table.
const SURCHARGE: Record<Region, number> = {
  england: 0.05,    // SDLT higher rate (Oct 2024 increase)
  scotland: 0.08,   // LBTT ADS (Dec 2024)
  wales: 0,
  northern_ireland: 0.05, // SDLT applies in NI same as England
};

// --------------------------------------------------------------------------

function computeBands(
  price: Decimal,
  bands: StampDutyBand[] | undefined | null,
  surcharge: Decimal,
): { rows: StampDutyBreakdownRow[]; total: Decimal } {
  if (!bands || !Array.isArray(bands)) return { rows: [], total: new Decimal(0) };
  let lower = D(0);
  let total = D(0);
  const rows: StampDutyBreakdownRow[] = [];

  for (const band of bands) {
    if (price.lte(lower)) break;
    const upper = isFinite(band.upTo) ? D(band.upTo) : price;
    const taxable = Decimal.min(price, upper).minus(lower);
    if (taxable.lte(0)) {
      lower = upper;
      continue;
    }
    const effectiveRate = D(band.rate).plus(surcharge);
    const tax = taxable.times(effectiveRate);
    rows.push({
      band: `${formatBand(lower)} – ${isFinite(band.upTo) ? formatBand(upper) : "above"}`,
      rate: effectiveRate.toNumber(),
      taxable: taxable.toNumber(),
      tax: tax.toDecimalPlaces(2).toNumber(),
    });
    total = total.plus(tax);
    lower = upper;
    if (!isFinite(band.upTo)) break;
  }

  return { rows, total };
}

const formatBand = (v: Decimal) =>
  `£${v.toNumber().toLocaleString("en-GB")}`;

export function calculateStampDuty(input: StampDutyInput): StampDutyResult {
  const price = D(Math.max(0, input.price));
  const surchargeApplies = input.additionalProperty && price.gte(40_000);
  const surcharge = surchargeApplies
    ? D(SURCHARGE[input.region])
    : D(0);

  let bands: StampDutyBand[];
  let taxName: StampDutyResult["taxName"];
  const notes: string[] = [];

  switch (input.region) {
    case "england":
    case "northern_ireland":
      taxName = "SDLT";
      if (input.firstTimeBuyer && !input.additionalProperty && price.lte(500_000)) {
        bands = SDLT_FTB;
        notes.push("First-time buyer relief applied (purchase £500,000 or less).");
      } else {
        bands = SDLT_STANDARD;
        if (input.firstTimeBuyer && price.gt(500_000)) {
          notes.push("First-time buyer relief unavailable: purchase exceeds £500,000.");
        }
      }
      break;

    case "scotland":
      taxName = "LBTT";
      bands = LBTT_STANDARD;
      // FTB in Scotland: nil-rate threshold raised to £175k (relief = 0% on first 175k).
      if (input.firstTimeBuyer && !input.additionalProperty) {
        bands = [
          { upTo: LBTT_FTB_THRESHOLD, rate: 0 },
          ...LBTT_STANDARD.filter(b => b.upTo > LBTT_FTB_THRESHOLD),
        ];
        notes.push("First-time buyer relief: nil-rate threshold raised to £175,000.");
      }
      break;

    case "wales":
      taxName = "LTT";
      bands = surchargeApplies ? LTT_HIGHER : LTT_STANDARD;
      if (input.firstTimeBuyer) {
        notes.push("Wales LTT has no first-time buyer relief.");
      }
      break;
  }

  if (input.region === "wales" && surchargeApplies) {
    notes.push("Separate Welsh higher residential rates applied; eligibility and exceptions need a transaction-specific check.");
  } else if (surchargeApplies) {
    notes.push(
      `Additional-property surcharge of ${(SURCHARGE[input.region] * 100).toFixed(0)}% applied on top of every band.`,
    );
  } else if (input.additionalProperty) {
    notes.push("Additional-property rates generally apply only from a £40,000 purchase price.");
  }

  const { rows, total } = computeBands(price, bands, surcharge);
  const effective = price.gt(0) ? total.div(price).times(100).toDecimalPlaces(3).toNumber() : 0;

  return {
    region: input.region,
    taxName,
    total: total.toDecimalPlaces(2).toNumber(),
    effectiveRate: effective,
    breakdown: rows,
    notes,
  };
}
