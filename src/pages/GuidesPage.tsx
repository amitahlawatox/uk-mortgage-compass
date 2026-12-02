import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Home, PoundSterling, Wallet } from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { SEO } from "@/components/SEO";
import { trackIntentClick } from "@/lib/analytics";
import { buildLenderGuidePath, lenders } from "@/lib/uk/lenders";

const guides = [
  {
    slug: "help-to-buy-repayment",
    title: "Help to Buy Equity Loan Repayment Calculator",
    summary:
      "Calculate what you owe on your Help to Buy equity loan, including the escalating annual fees from year 6 and the repayment amount based on your home's current market value.",
    to: "/guides/help-to-buy-repayment",
    cta: "Open calculator",
    icon: Home,
  },
  {
    slug: "mortgage-overpayment-guide",
    title: "Mortgage Overpayment Guide",
    summary:
      "Model overpayment savings, check your lender's charges, and compare paying down the mortgage with keeping cash in an ISA.",
    to: "/guides/mortgage-overpayment-guide",
    cta: "Read guide",
    icon: PoundSterling,
  },
  {
    slug: "fixed-rate-ending",
    title: "What to Do When Your Fixed Mortgage Ends",
    summary:
      "A practical timeline for comparing a product transfer with remortgaging, checking fees, and modelling the next monthly payment before a fixed deal ends.",
    to: "/guides/fixed-rate-ending",
    cta: "Read guide",
    icon: BookOpen,
  },
  {
    slug: "mortgage-deposit-vs-cash-reserve",
    title: "How Much Mortgage Deposit Should You Put Down?",
    summary:
      "Compare a 5%, 10% or 20% deposit with the mortgage payment and cash left for buying costs and emergencies.",
    to: "/guides/mortgage-deposit-vs-cash-reserve",
    cta: "Read guide",
    icon: Wallet,
  },
  {
    slug: "first-time-buyer-stamp-duty",
    title: "First-time buyer stamp duty: check the tax before setting your budget",
    summary:
      "Understand the England and Northern Ireland relief, the £500,000 price limit, and cash-budget examples; find the official calculators for Scotland and Wales.",
    to: "/guides/first-time-buyer-stamp-duty",
    cta: "Read guide",
    icon: Home,
  },
  {
    slug: "interest-only-vs-repayment-mortgage",
    title: "Interest-only or repayment mortgage: what will you still owe?",
    summary:
      "Compare the monthly payment, the capital left after five years and the plan needed to clear an interest-only loan.",
    to: "/guides/interest-only-vs-repayment-mortgage",
    cta: "Read guide",
    icon: BookOpen,
  },
  {
    slug: "borrow-for-home-improvements",
    title: "Borrowing for home improvements: compare the cost and risk",
    summary:
      "Compare a further advance, remortgage, second charge and personal loan. Model the effect of a longer term before deciding how much to borrow.",
    to: "/guides/borrow-for-home-improvements",
    cta: "Read guide",
    icon: Home,
  },
];

const GuidesPage = () => (
  <SiteShell>
    <SEO
      title="Mortgage Guides & Homebuying Strategy - RepayWise"
      description="RepayWise editorial hub for UK mortgage strategy, stamp duty planning, overpayments, and first-time buyer decision guides."
      path="/guides"
      jsonLd={{
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "RepayWise Guides",
        url: "https://repaywise.co.uk/guides",
        description: "Editorial hub for UK mortgage guides, homebuying strategy, and calculator-led decision support.",
      }}
    />

    <section className="px-4 pt-16 pb-8 sm:pt-24">
      <div className="max-w-5xl mx-auto">
        <p className="text-[11px] font-bold uppercase tracking-widest text-accent mb-3">
          Editorial Hub
        </p>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-tight mb-4">
          Mortgage guides built around real decisions
        </h1>
        <p className="text-base sm:text-lg text-muted-foreground max-w-[64ch]">
          Explore practical UK mortgage decisions, with worked examples and calculators to
          test how the choices could affect your own payments.
        </p>
      </div>
    </section>

    <section className="px-4 pb-12">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-5">Latest mortgage news</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <article className="rounded-3xl border glass-card p-6">
            <p className="text-xs text-muted-foreground">2 December 2026 · UK</p>
            <h3 className="mt-2 text-xl font-semibold">Mortgage lending and buyer affordability in Q3 2026</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              What UK Finance&apos;s latest figures show, and how to test a deposit, payment and cash reserve before choosing a budget.
            </p>
            <Link className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent" to="/news/uk-finance-mortgage-lending-affordability-q3-2026">
              Read the update <ArrowRight className="size-4" />
            </Link>
          </article>
          <article className="rounded-3xl border glass-card p-6">
            <p className="text-xs text-muted-foreground">27 November 2026 · UK</p>
            <h3 className="mt-2 text-xl font-semibold">What the Bank's mortgage renewal outlook means</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              The Bank of England expects more borrowers to face higher payments when fixed deals end. Test your own balance and term with a worked example.
            </p>
            <Link className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent" to="/news/mortgage-renewals-financial-stability-november-2026">
              Read the update <ArrowRight className="size-4" />
            </Link>
          </article>
          <article className="rounded-3xl border glass-card p-6">
            <p className="text-xs text-muted-foreground">20 November 2026 · UK</p>
            <h3 className="mt-2 text-xl font-semibold">Rents, house prices and your buying budget</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Use the latest ONS figures to test a deposit and mortgage scenario without treating national averages as a personal budget.
            </p>
            <Link className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent" to="/news/ons-rents-house-prices-november-2026">
              Read the update <ArrowRight className="size-4" />
            </Link>
          </article>
          <article className="rounded-3xl border glass-card p-6">
            <p className="text-xs text-muted-foreground">12 November 2026 · UK</p>
            <h3 className="mt-2 text-xl font-semibold">Mortgage arrears fell in Q3 2026</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              What the latest figures mean, and practical questions to ask your lender if a payment is becoming difficult.
            </p>
            <Link className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent" to="/news/mortgage-arrears-q3-2026-borrower-support">
              Read the update <ArrowRight className="size-4" />
            </Link>
          </article>
          <article className="rounded-3xl border glass-card p-6">
            <p className="text-xs text-muted-foreground">10 November 2026 · UK</p>
            <h3 className="mt-2 text-xl font-semibold">Bank Rate rises to 4%</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              What the November decision could mean for tracker, variable and fixed-rate borrowers.
            </p>
            <Link className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent" to="/news/bank-rate-november-2026-mortgages">
              Read the update <ArrowRight className="size-4" />
            </Link>
          </article>
          <article className="rounded-3xl border glass-card p-6">
            <p className="text-xs text-muted-foreground">4 November 2026 · England, Wales and Northern Ireland</p>
            <h3 className="mt-2 text-xl font-semibold">Property income tax proposal for landlords</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              What the planned April 2027 rate changes could mean for buy-to-let cash flow.
            </p>
            <Link className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent" to="/news/property-income-tax-landlords-2027">
              Read the update <ArrowRight className="size-4" />
            </Link>
          </article>
          <article className="rounded-3xl border glass-card p-6">
            <p className="text-xs text-muted-foreground">30 October 2026 · England</p>
            <h3 className="mt-2 text-xl font-semibold">Your First Home equity loan</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              What the new first-time-buyer scheme could cost and when applications are expected to open.
            </p>
            <Link className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent" to="/news/your-first-home-equity-loan-2026">
              Read the update <ArrowRight className="size-4" />
            </Link>
          </article>
          <article className="rounded-3xl border glass-card p-6">
            <p className="text-xs text-muted-foreground">30 October 2026 · UK</p>
            <h3 className="mt-2 text-xl font-semibold">Lifetime ISA house-price cap change</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              The new withdrawal charge for above-cap purchases and the planned First Time Buyer ISA.
            </p>
            <Link className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent" to="/news/lifetime-isa-withdrawal-charge-2026">
              Read the update <ArrowRight className="size-4" />
            </Link>
          </article>
        </div>
      </div>
    </section>

    <section className="px-4 pb-16">
      <div className="max-w-5xl mx-auto grid gap-5">
        {guides.map((guide) => {
          const Icon = guide.icon;
          return (
            <article key={guide.slug} className="rounded-3xl border glass-card p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <div className="size-11 rounded-2xl bg-secondary flex items-center justify-center shrink-0">
                  <Icon className="size-5 text-accent" />
                </div>
                <div className="min-w-0">
                  <h2 className="text-2xl font-bold tracking-tight">{guide.title}</h2>
                  <p className="mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed max-w-[62ch]">
                    {guide.summary}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <Link
                      to={guide.to}
                      onClick={() => trackIntentClick("guides_hub", guide.to, guide.cta)}
                      className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:ring-2 ring-accent ring-offset-2 ring-offset-background transition-all"
                    >
                      {guide.cta} <ArrowRight className="size-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>

    <section className="px-4 pb-16">
      <div className="max-w-5xl mx-auto">
        <div className="mb-6">
          <p className="text-[11px] font-bold uppercase tracking-widest text-accent mb-2">
            Programmatic lender guides
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Compare mortgage scenarios by lender
          </h2>
          <p className="mt-3 text-sm sm:text-base text-muted-foreground max-w-[62ch] leading-relaxed">
            Each lender guide connects repayment, overpayment and borrowing calculators. Enter the rate and
            terms from your own quote to compare scenarios before you decide.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {lenders.slice(0, 12).map((lender) => (
            <Link
              key={lender.slug}
              to={buildLenderGuidePath(lender.slug)}
              onClick={() => trackIntentClick("guides_lender_grid", buildLenderGuidePath(lender.slug), lender.name)}
              className="rounded-2xl border glass-card p-5 hover:border-foreground transition-colors"
            >
              <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-2">
                {lender.category}
              </p>
              <h3 className="text-lg font-semibold tracking-tight">{lender.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                Compare repayments, overpayments and borrowing scenarios using your own quoted terms.
              </p>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold">
                Open lender guide <ArrowRight className="size-4" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>

  </SiteShell>
);

export default GuidesPage;
