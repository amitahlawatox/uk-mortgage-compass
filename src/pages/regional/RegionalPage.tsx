import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowRight, MapPin } from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { SEO } from "@/components/SEO";
import { getCityBySlug, type SDLTRegion } from "@/lib/uk/cities";

const officialTaxCalculators: Record<SDLTRegion, { name: string; url: string }> = {
  england: {
    name: "HMRC Stamp Duty Land Tax calculator",
    url: "https://www.tax.service.gov.uk/calculate-stamp-duty-land-tax/",
  },
  northern_ireland: {
    name: "HMRC Stamp Duty Land Tax calculator",
    url: "https://www.tax.service.gov.uk/calculate-stamp-duty-land-tax/",
  },
  scotland: {
    name: "Revenue Scotland Land and Buildings Transaction Tax calculator",
    url: "https://revenue.scot/calculate-tax/calculate-property-transactions",
  },
  wales: {
    name: "Welsh Government Land Transaction Tax calculator",
    url: "https://www.gov.wales/land-transaction-tax-calculator",
  },
};

const RegionalPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const city = slug ? getCityBySlug(slug) : undefined;

  if (!city) return <Navigate to="/" replace />;

  const officialTaxCalculator = officialTaxCalculators[city.sdltRegion];

  return (
    <SiteShell>
      <SEO
        title={`Plan a home purchase in ${city.name} | RepayWise`}
        description={`Use your own property price, deposit and mortgage rate to plan a purchase in ${city.name}. Check ${city.taxName} with the official calculator.`}
        path={`/uk/${city.slug}`}
        noIndex
      />

      <article className="px-4 pt-12 pb-20">
        <div className="max-w-3xl mx-auto">
          <Link to="/" className="text-sm font-semibold text-muted-foreground hover:text-foreground">
            Back home
          </Link>

          <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-3 py-1">
            <MapPin className="size-3 text-accent" />
            <span className="text-xs font-semibold">{city.name} · {city.taxName}</span>
          </div>

          <h1 className="mt-5 text-4xl sm:text-5xl font-bold tracking-tight">
            Plan a home purchase in {city.name}
          </h1>
          <p className="mt-5 text-base text-muted-foreground leading-relaxed">
            Compare a property using its current asking price, your deposit and the rate and term
            available to you. The figures on a listing or mortgage offer are more useful for your
            decision than an unverified city average.
          </p>

          <section className="mt-10 grid gap-4 sm:grid-cols-2" aria-label="Planning tools">
            <Link to="/calculators/repayment" className="glass-card rounded-2xl p-6 hover:border-foreground transition-colors">
              <h2 className="text-lg font-semibold">Estimate mortgage payments</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Enter the property price, deposit, mortgage rate and term you are considering.
              </p>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold">
                Repayment calculator <ArrowRight className="size-4" />
              </span>
            </Link>
            <Link to="/calculators/stamp-duty" className="glass-card rounded-2xl p-6 hover:border-foreground transition-colors">
              <h2 className="text-lg font-semibold">Explore property tax</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Choose the right UK tax jurisdiction and buyer circumstances, then verify the result.
              </p>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold">
                Property tax calculator <ArrowRight className="size-4" />
              </span>
            </Link>
          </section>

          <aside className="mt-8 rounded-2xl border border-amber-500/50 bg-amber-500/10 p-5">
            <h2 className="font-semibold">Check the tax before making a decision</h2>
            <p className="mt-2 text-sm leading-relaxed">
              Some RepayWise SDLT and Welsh LTT estimates use outdated rates. Check your transaction
              with the{" "}
              <a href={officialTaxCalculator.url} target="_blank" rel="noopener noreferrer" className="font-semibold underline">
                {officialTaxCalculator.name}
              </a>{" "}
              and confirm the amount with your conveyancer.
            </p>
          </aside>
        </div>
      </article>
    </SiteShell>
  );
};

export default RegionalPage;
