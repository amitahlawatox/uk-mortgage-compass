import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import type { ReactNode } from "react";
import SalaryToMortgagePage from "@/pages/calculators/SalaryToMortgagePage";

vi.stubGlobal("ResizeObserver", class {
  observe() {}
  unobserve() {}
  disconnect() {}
});

vi.mock("@/components/calculators/CalculatorShell", () => ({
  CalculatorShell: ({ children }: { children: ReactNode }) => <main>{children}</main>,
}));
vi.mock("@/components/SEO", () => ({ SEO: () => null }));
vi.mock("@/components/seo/BreadcrumbJsonLd", () => ({ BreadcrumbJsonLd: () => null }));
vi.mock("@/components/calculators/RelatedCalculators", () => ({ RelatedCalculators: () => null }));
vi.mock("@/components/calculators/LastUpdated", () => ({ LastUpdated: () => null }));

describe("salary calculator net-pay display", () => {
  it("withholds net-pay-derived results when one salary enters the unsupported taper range", () => {
    render(<MemoryRouter><SalaryToMortgagePage /></MemoryRouter>);

    expect(screen.getByText("Estimated monthly pay (England, Wales and NI)")).toBeInTheDocument();
    const salaryInput = screen.getByText("Your gross salary").parentElement?.querySelector<HTMLInputElement>('input[type="text"]');
    if (!salaryInput) throw new Error("Salary input was not found");

    fireEvent.change(salaryInput, { target: { value: "110000" } });

    expect(screen.queryByText("Estimated monthly pay (England, Wales and NI)")).not.toBeInTheDocument();
    expect(screen.queryByText("Payment share of estimated net pay")).not.toBeInTheDocument();
    expect(screen.queryByText("Monthly budget split")).not.toBeInTheDocument();
    expect(screen.getByText(/Net pay is not shown when either salary exceeds £100,000/)).toBeInTheDocument();
    expect(screen.getByText("Payment if rate were 3 points higher")).toBeInTheDocument();
  });
});
