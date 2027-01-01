import { Link } from "react-router-dom";
import { ArrowRight, ArrowLeftRight, Calculator, TrendingDown, Wallet, LineChart, Home as HomeIcon, Building2, Scale, PoundSterling, Hammer } from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { SEO } from "@/components/SEO";
import { trackIntentClick } from "@/lib/analytics";

const calculators = [
  {
    to: "/calculators/repayment",
    title: "Repayment",
    blurb: "Estimate monthly payments and total interest from a loan amount, rate and term. Compare the lender illustration before committing.",
    icon: LineChart,
    accent: "none" as const,
  },
  {
    to: "/calculators/stamp-duty",
    title: "Stamp Duty",
    blurb: "SDLT, LBTT & LTT — covers England, Scotland, Wales. First-time buyer relief and second-home surcharges.",
    icon: Calculator,
    accent: "cyan" as const,
  },
  {
    to: "/calculators/overpayment",
    title: "Overpayment",
    blurb: "Model how extra payments could change interest and the repayment date. Check your deal rules first.",
    icon: TrendingDown,
    accent: "lime" as const,
  },
  {
    to: "/calculators/max-borrowing",
    title: "Borrowing Estimate",
    blurb: "Explore an illustrative borrowing range using income and commitments; a lender makes the actual affordability decision.",
    icon: Wallet,
    accent: "none" as const,
  },
  {
    to: "/calculators/affordability",
    title: "Total Cost to Buy",
    blurb: "Bring together your deposit, property tax, buying costs and an estimated mortgage payment in one plan.",
    icon: Calculator,
    accent: "lime" as const,
  },
  {
    to: "/calculators/remortgage",
    title: "Remortgage",
    blurb: "Compare your current deal with a new one over the same period, including fees and the balance left to repay.",
    icon: ArrowLeftRight,
    accent: "cyan" as const,
  },
  {
    to: "/calculators/rate-compare",
    title: "Compare Rates",
    blurb: "Compare mortgage deal examples side by side using rates, fees and the same loan assumptions.",
    icon: Scale,
    accent: "none" as const,
  },
  {
    to: "/calculators/fix-or-track",
    title: "Fix or Track?",
    blurb: "Test fixed and tracker mortgage costs under different rate paths. Scenarios are not forecasts.",
    icon: LineChart,
    accent: "lime" as const,
  },
  {
    to: "/calculators/salary-to-mortgage",
    title: "Salary to Mortgage",
    blurb: "Explore illustrative income multiples and payments, then check what a lender would assess separately.",
    icon: PoundSterling,
    accent: "cyan" as const,
  },
  {
    to: "/calculators/home-improvement",
    title: "Home Improvement",
    blurb: "Compare a personal loan with adding the project cost to your mortgage under stated assumptions.",
    icon: Hammer,
    accent: "none" as const,
  },
  {
    to: "/calculators/equity",
    title: "Home Equity",
    blurb: "How much of your home do you actually own? See your equity, the bank's claim and net cash if you sold today.",
    icon: HomeIcon,
    accent: "cyan" as const,
  },
  {
    to: "/calculators/buy-to-let",
    title: "Buy-to-Let",
    blurb: "BTL purchase modeller: 25% deposit default, interest-only or repayment, stamp duty surcharge, rental yield and ICR.",
    icon: Building2,
    accent: "lime" as const,
  },
  {
    to: "/calculators/compare",
    title: "Compare Mortgages",
    blurb: "Put two scenarios side by side, including rate, term and fees, then check what each lender illustration includes.",
    icon: Scale,
    accent: "cyan" as const,
  },
];

const Index = () => {
  return (
  <SiteShell>
    <SEO
      title="UK Mortgage Calculator | Stamp Duty, Repayment & Affordability — RepayWise"
      description="Free UK mortgage calculators for repayments, overpayments, property tax and borrowing scenarios. See assumptions and practical guides before comparing lender offers."
      path="/"
      jsonLd={{
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: "RepayWise",
        url: "https://repaywise.co.uk",
        applicationCategory: "FinanceApplication",
        operatingSystem: "Web",
        offers: { "@type": "Offer", price: "0", priceCurrency: "GBP" },
      }}
    />

    <section className="px-4 pt-16 pb-20 sm:pt-24">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 border border-accent/30 mb-6 animate-fade-up">
          <span className="size-2 rounded-full bg-accent animate-pulse" />
          <span className="text-[11px] font-bold tracking-wider uppercase text-accent">
            Free mortgage tools · No account or contact details needed
          </span>
        </div>
        <h1 className="text-5xl sm:text-7xl font-bold tracking-tight leading-[0.95] mb-6 animate-fade-up">
          UK mortgage
          <br />
          <span className="text-gradient-velocity">calculators.</span>
        </h1>
        <p className="text-lg sm:text-xl text-muted-foreground max-w-[52ch] mx-auto animate-fade-up">
          Explore repayments, overpayments, affordability and property tax estimates in one place.
          Enter your own figures to compare possible costs before you decide.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3 animate-fade-up">
          <Link
            to="/calculators/repayment"
            onClick={() => trackIntentClick("homepage_hero", "/calculators/repayment", "Calculate my mortgage")}
            className="bg-primary text-primary-foreground px-6 py-3 rounded-xl text-sm font-semibold hover:ring-2 ring-accent ring-offset-2 ring-offset-background transition-all inline-flex items-center gap-2"
          >
            Calculate my mortgage <ArrowRight className="size-4" />
          </Link>
          <Link
            to="/calculators/affordability"
            onClick={() => trackIntentClick("homepage_hero", "/calculators/affordability", "Total cost to buy")}
            className="bg-secondary text-secondary-foreground px-6 py-3 rounded-xl text-sm font-semibold hover:bg-secondary/70 transition-all"
          >
            Total cost to buy
          </Link>
        </div>

        {/* Trust strip */}
        <div className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-3 text-xs text-muted-foreground animate-fade-up">
          <span className="flex items-center gap-1.5 font-medium">
            <svg className="size-3.5 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/></svg>
            No account needed
          </span>
          <span className="flex items-center gap-1.5 font-medium">
            <svg className="size-3.5 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
            No email or phone required
          </span>
          <span className="flex items-center gap-1.5 font-medium">
            <svg className="size-3.5 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
            Free to use
          </span>
          <span className="flex items-center gap-1.5 font-medium">
            <svg className="size-3.5 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z"/></svg>
            Independent — not affiliated with any bank
          </span>
          <span className="flex items-center gap-1.5 font-medium">
            <svg className="size-3.5 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            No credit check
          </span>
        </div>
      </div>
    </section>

    <section className="px-4 pb-10">
      <div className="max-w-6xl mx-auto">
        <Link
          to="/calculators/affordability"
          onClick={() => trackIntentClick("homepage_featured", "/calculators/affordability", "Open planner")}
          className="group block rounded-3xl bg-primary text-primary-foreground p-8 sm:p-10 shadow-glow-cyan hover:shadow-glow-lime transition-all border border-primary"
        >
          <div className="grid sm:grid-cols-[auto_1fr_auto] gap-6 sm:gap-8 items-center">
            <div className="size-14 rounded-2xl bg-primary-foreground/10 flex items-center justify-center shrink-0">
              <Wallet className="size-7 text-accent" />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-widest text-accent mb-2">
                ★ Featured · All-in-one planner
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-2">
                Total Cost to Buy a Home
              </h2>
              <p className="text-sm sm:text-base text-primary-foreground/70 max-w-[60ch] leading-relaxed">
                Put your deposit, property tax and selected buying costs alongside an estimated mortgage payment.
                Check the assumptions against your actual quotes.
              </p>
            </div>
            <span className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-5 py-3 rounded-xl text-sm font-semibold group-hover:gap-3 transition-all shrink-0">
              Open planner <ArrowRight className="size-4" />
            </span>
          </div>
        </Link>
      </div>
    </section>

    <section className="px-4 pb-16">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold tracking-tight mb-6">Explore all mortgage tools</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {calculators.map(c => {
          const Icon = c.icon;
          const glow =
            c.accent === "cyan"
              ? "hover:shadow-glow-cyan hover:border-accent"
              : c.accent === "lime"
                ? "hover:shadow-glow-lime hover:border-accent-secondary"
                : "";
          const iconColor =
            c.accent === "cyan"
              ? "text-accent"
              : c.accent === "lime"
                ? "text-accent-secondary"
                : "text-foreground";
          return (
            <Link
              to={c.to}
              key={c.to}
              onClick={() => trackIntentClick("homepage_calculator_grid", c.to, c.title)}
              className={`group p-6 rounded-3xl border glass-card hover:border-foreground transition-all duration-300 ${glow}`}
            >
              <div className="size-10 rounded-xl flex items-center justify-center mb-6 bg-secondary">
                <Icon className={`size-5 ${iconColor}`} />
              </div>
              <h3 className="text-lg font-semibold mb-2">{c.title}</h3>
              <p className="text-sm mb-6 leading-relaxed text-muted-foreground">{c.blurb}</p>
              <span className="inline-flex items-center gap-1 font-semibold text-sm group-hover:gap-2 transition-all">
                Open tool <ArrowRight className="size-4" />
              </span>
            </Link>
          );
        })}
        </div>
      </div>
    </section>

    <section className="px-4 pb-24">
      <div className="max-w-6xl mx-auto border-t border-border pt-12">
        <h2 className="text-2xl font-bold tracking-tight">Start with the decision you need to make</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          <div className="rounded-2xl border p-5">
            <h3 className="font-semibold">Buying a home?</h3>
            <p className="mt-2 text-sm text-muted-foreground">Estimate the cash needed before completion, then test a monthly payment you could live with. A borrowing estimate is not a lender offer.</p>
            <Link className="mt-3 inline-block text-sm font-semibold text-accent underline" to="/calculators/affordability">Plan the purchase costs</Link>
          </div>
          <div className="rounded-2xl border p-5">
            <h3 className="font-semibold">Your deal is ending?</h3>
            <p className="mt-2 text-sm text-muted-foreground">Compare your current lender's new deal with changing lender, including fees, the remaining balance and the date each rate ends.</p>
            <Link className="mt-3 inline-block text-sm font-semibold text-accent underline" to="/guides/fixed-rate-ending">Read the fixed-rate ending guide</Link>
          </div>
          <div className="rounded-2xl border p-5">
            <h3 className="font-semibold">Have cash to spare?</h3>
            <p className="mt-2 text-sm text-muted-foreground">See what an overpayment could change, then check your mortgage allowance and what savings you need to keep accessible.</p>
            <Link className="mt-3 inline-block text-sm font-semibold text-accent underline" to="/guides/mortgage-overpayment-guide">Review the overpayment decision</Link>
          </div>
        </div>
        <p className="mt-6 text-sm text-muted-foreground">Our calculators model your inputs in your browser. Results are estimates, not advice or a promise of approval. Read <Link className="text-accent underline" to="/methodology">how the calculations work</Link> and confirm rates, fees and property taxes with the relevant lender or authority.</p>
      </div>
    </section>
  </SiteShell>
  );
};

export default Index;
