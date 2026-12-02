import { Suspense, useEffect, useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Outlet, useLocation, type RouteObject } from "react-router-dom";

import { ANALYTICS_CONSENT_EVENT, syncAnalyticsConsent, trackPageView } from "@/lib/analytics";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { FCABanner } from "@/components/FCABanner";
import { ThemeProvider } from "@/components/ThemeProvider";
import { cities } from "@/lib/uk/cities";
import { lenders } from "@/lib/uk/lenders";

// Extended route shape: vite-react-ssg-specific fields (`entry`, `getStaticPaths`)
// are accepted but ignored by react-router in SPA mode, so we keep them as
// optional metadata so the file stays SSG-migration-ready.
type RouteRecord = RouteObject & {
  entry?: string;
  getStaticPaths?: () => string[];
  children?: RouteRecord[];
};

const RouteFallback = () => <div className="min-h-screen bg-background" aria-hidden="true" />;

const page = <T extends { default: React.ComponentType }>(importer: () => Promise<T>) =>
  async () => {
    const module = await importer();
    return { Component: module.default };
  };

const AnalyticsRouteTracker = () => {
  const location = useLocation();

  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    const timer = window.setTimeout(() => {
      trackPageView(location.pathname);
    }, 0);

    return () => {
      window.clearTimeout(timer);
    };
  }, [location.pathname]);

  return null;
};

const AppLayout = () => {
  const [queryClient] = useState(() => new QueryClient());

  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    syncAnalyticsConsent();

    const handleConsentChange = () => {
      syncAnalyticsConsent();
      trackPageView();
    };

    window.addEventListener(ANALYTICS_CONSENT_EVENT, handleConsentChange as EventListener);

    return () => {
      window.removeEventListener(ANALYTICS_CONSENT_EVENT, handleConsentChange as EventListener);
    };
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <AnalyticsRouteTracker />
          <Suspense fallback={<RouteFallback />}>
            <Outlet />
          </Suspense>
          {/* FCA regulatory warning rendered in the initial HTML */}
          <FCABanner />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
};

const KEEP_LENDERS = ["barclays","nationwide","hsbc","halifax","lloyds-bank","santander","danske","virgin-money","natwest","coventry","accord","leeds","precise","cumberland","metro-bank","principality","suffolk","clydesdale"];

export const routes: RouteRecord[] = [
  {
    path: "/",
    element: <AppLayout />,
    entry: "src/App.tsx",
    children: [
      {
        index: true,
        lazy: page(() => import("./pages/Index.tsx")),
      },
      {
        path: "calculators/stamp-duty",
        lazy: page(() => import("./pages/calculators/StampDutyPage")),
      },
      {
        path: "calculators/repayment",
        lazy: page(() => import("./pages/calculators/RepaymentPage")),
      },
            {
        path: "calculators/overpayment",
        lazy: page(() => import("./pages/calculators/OverpaymentPage")),
      },
      {
        path: "calculators/overpayment/:slug",
        lazy: page(() => import("./pages/calculators/OverpaymentPage")),
        getStaticPaths: () => lenders.map((l) => `calculators/overpayment/${l.slug}`),
      },
      {
        path: "calculators/repayment/:slug",
        lazy: page(() => import("./pages/calculators/RepaymentPage")),
        getStaticPaths: () => lenders.map((l) => `calculators/repayment/${l.slug}`),
      },
      {
        path: "calculators/max-borrowing/:slug",
        lazy: page(() => import("./pages/calculators/MaxBorrowingPage")),
        getStaticPaths: () => lenders.map((l) => `calculators/max-borrowing/${l.slug}`),
      },
      {
        path: "guides/lenders/:slug",
        lazy: page(() => import("./pages/guides/LenderGuidePage")),
        getStaticPaths: () => lenders.map((l) => `guides/lenders/${l.slug}`),
      },
      {
        path: "uk/:slug",
        lazy: page(() => import("./pages/regional/RegionalPage")),
        getStaticPaths: () => cities.map((c) => `uk/${c.slug}`),
      },
      {
        path: "calculators/affordability",
        lazy: page(() => import("./pages/calculators/AffordabilityPage")),
      },
      {
        path: "calculators/max-borrowing",
        lazy: page(() => import("./pages/calculators/MaxBorrowingPage")),
      },
                                          {
        path: "calculators/equity",
        lazy: page(() => import("./pages/calculators/EquityPage")),
      },
      {
        path: "calculators/buy-to-let",
        lazy: page(() => import("./pages/calculators/BuyToLetPage")),
      },
      {
        path: "calculators/compare",
        lazy: page(() => import("./pages/calculators/ComparePage")),
      },
      {
        path: "calculators/remortgage",
        lazy: page(() => import("./pages/calculators/RemortgagePage")),
      },
      {
        path: "calculators/home-improvement",
        lazy: page(() => import("./pages/calculators/HomeImprovementPage")),
      },
      {
        path: "calculators/rate-compare",
        lazy: page(() => import("./pages/calculators/RateComparePage")),
      },
      {
        path: "calculators/fix-or-track",
        lazy: page(() => import("./pages/calculators/FixOrTrackPage")),
      },
      {
        path: "calculators/salary-to-mortgage",
        lazy: page(() => import("./pages/calculators/SalaryToMortgagePage")),
      },
      {
        path: "calculators/interest-only",
        lazy: page(() => import("./pages/calculators/InterestOnlyPage")),
      },
            {
        path: "calculators/stamp-duty/scotland",
        lazy: page(() => import("./pages/calculators/StampDutyScotlandPage")),
      },
      {
        path: "calculators/stamp-duty/wales",
        lazy: page(() => import("./pages/calculators/StampDutyWalesPage")),
      },
      {
        path: "for-brokers",
        lazy: page(() => import("./pages/ForBrokersPage")),
      },
      {
        path: "guides",
        lazy: page(() => import("./pages/GuidesPage")),
      },
      {
        path: "guides/help-to-buy-repayment",
        lazy: page(() => import("./pages/guides/HelpToBuyRepaymentPage")),
      },
      {
        path: "guides/mortgage-overpayment-guide",
        lazy: page(() => import("./pages/guides/MortgageOverpaymentGuidePage")),
      },
      {
        path: "guides/fixed-rate-ending",
        lazy: page(() => import("./pages/guides/FixedRateEndingGuidePage")),
      },
      {
        path: "guides/mortgage-deposit-vs-cash-reserve",
        lazy: page(() => import("./pages/guides/MortgageDepositCashReserveGuidePage")),
      },
      {
        path: "guides/first-time-buyer-stamp-duty",
        lazy: page(() => import("./pages/guides/FirstTimeBuyerStampDutyGuidePage")),
      },
      {
        path: "guides/interest-only-vs-repayment-mortgage",
        lazy: page(() => import("./pages/guides/InterestOnlyVsRepaymentGuidePage")),
      },
      {
        path: "guides/borrow-for-home-improvements",
        lazy: page(() => import("./pages/guides/HomeImprovementBorrowingGuidePage")),
      },
      {
        path: "news/your-first-home-equity-loan-2026",
        lazy: page(() => import("./pages/YourFirstHomeNewsPage")),
      },
      {
        path: "news/lifetime-isa-withdrawal-charge-2026",
        lazy: page(() => import("./pages/LifetimeIsaNewsPage")),
      },
      {
        path: "news/property-income-tax-landlords-2027",
        lazy: page(() => import("./pages/PropertyIncomeTaxNewsPage")),
      },
      {
        path: "news/bank-rate-november-2026-mortgages",
        lazy: page(() => import("./pages/BankRateNovember2026NewsPage")),
      },
      {
        path: "news/ons-rents-house-prices-november-2026",
        lazy: page(() => import("./pages/OnsRentsHousePricesNovember2026NewsPage")),
      },
      {
        path: "news/mortgage-arrears-q3-2026-borrower-support",
        lazy: page(() => import("./pages/MortgageArrearsQ32026NewsPage")),
      },
      {
        path: "news/mortgage-renewals-financial-stability-november-2026",
        lazy: page(() => import("./pages/FinancialStabilityMortgagesNovember2026NewsPage")),
      },
      {
        path: "news/uk-finance-mortgage-lending-affordability-q3-2026",
        lazy: page(() => import("./pages/UkFinanceBuyerAffordabilityQ32026NewsPage")),
      },
            {
        path: "about",
        lazy: page(() => import("./pages/AboutPage")),
      },
      {
        path: "contact",
        lazy: page(() => import("./pages/ContactPage")),
      },
      {
        path: "methodology",
          lazy: page(() => import("./pages/legal/Methodology")),
        },
        {
          path: "privacy-policy",
        lazy: page(() => import("./pages/legal/PrivacyPolicy")),
      },
      {
        path: "cookie-policy",
        lazy: page(() => import("./pages/legal/CookiePolicy")),
      },
      {
        path: "terms-of-service",
        lazy: page(() => import("./pages/legal/TermsOfService")),
      },
            {
        path: "*",
        lazy: page(() => import("./pages/NotFound.tsx")),
      },
    ],
  },
];

export default routes;
