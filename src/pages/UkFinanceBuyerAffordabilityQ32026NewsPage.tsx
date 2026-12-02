import { Link } from "react-router-dom";
import { SiteShell } from "@/components/layout/SiteShell";
import { SEO } from "@/components/SEO";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";

const release =
  "https://www.ukfinance.org.uk/news-and-insight/press-release/mortgage-lending-slows-while-households-continue-build-savings";
const review = "https://www.ukfinance.org.uk/data-and-research/data/household-finance-review";
const path = "/news/uk-finance-mortgage-lending-affordability-q3-2026";

const UkFinanceBuyerAffordabilityQ32026NewsPage = () => (
  <SiteShell>
    <SEO
      title="UK mortgage lending slowed: test your buying budget | RepayWise"
      description="UK Finance's Q3 2026 review reports slower house-purchase lending and tighter first-time buyer affordability. See what its September figures mean for your own deposit and payment plan."
      path={path}
      jsonLd={{
        "@context": "https://schema.org",
        "@type": "Article",
        headline: "UK mortgage lending slowed in Q3 2026: what buyers should test",
        description:
          "A buyer-focused explanation of UK Finance's Q3 2026 lending and affordability figures, with a hypothetical repayment comparison.",
        url: `https://repaywise.co.uk${path}`,
        datePublished: "2026-12-02",
        dateModified: "2026-12-02",
        author: { "@type": "Organization", name: "RepayWise", url: "https://repaywise.co.uk" },
        publisher: { "@type": "Organization", name: "RepayWise", url: "https://repaywise.co.uk" },
      }}
    />
    <BreadcrumbJsonLd
      items={[
        { name: "Home", href: "/" },
        { name: "Guides and news", href: "/guides" },
        { name: "Q3 2026 buyer affordability", href: path },
      ]}
    />

    <article className="px-4 pt-16 pb-20 sm:pt-24">
      <div className="max-w-3xl mx-auto space-y-8 leading-relaxed">
        <header>
          <p className="text-xs font-semibold uppercase tracking-widest text-accent">Mortgage news · UK</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
            UK mortgage lending slowed. What should a buyer test before choosing a budget?
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            UK Finance&apos;s latest Household Finance Review shows weaker house-purchase borrowing
            through Q3 2026 and a higher share of income needed for a typical first-time buyer&apos;s
            mortgage payment. These are market measures, not a lending decision for you. Your
            useful next step is to compare the mortgage payment with the cash you need to keep.
          </p>
          <p className="mt-4 text-sm text-muted-foreground">
            Published 2 December 2026 · Based on UK Finance&apos;s 1 December 2026 release,
            describing lending through September 2026
          </p>
        </header>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold">What the September figures actually show</h2>
          <p>
            In its <a className="text-accent underline" href={release} target="_blank" rel="noopener noreferrer">1 December release</a>,
            UK Finance reports that the value of house-purchase lending in September was 2%
            lower than a year earlier. First-time buyer loan numbers were down 1.8%, and home
            mover loan numbers were down 4.8% in September. These comparisons describe lending
            activity, not a change in house prices or the probability that an individual
            application will be approved.
          </p>
          <p>
            UK Finance also says the average first-time buyer needed just over 23% of gross
            income for mortgage payments by September. That is an aggregate measure of the
            people who borrowed; it is <strong>not</strong> a safe personal spending limit,
            lender affordability rule, or share of take-home pay. The review draws on data from
            UK Finance members, which account for the vast majority of UK residential and
            buy-to-let mortgage lending, rather than a census of every UK mortgage.
          </p>
          <p>
            The reported 3% year-on-year fall in refinancing loan numbers is a separate trend.
            It does not tell a buyer whether a new mortgage or a homeowner&apos;s replacement
            deal will be cheaper. If you are renewing an existing deal, use our{" "}
            <Link className="text-accent underline" to="/guides/fixed-rate-ending">fixed-rate ending guide</Link>{" "}
            instead of treating purchase-lending data as a rate forecast.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold">A payment comparison you can change</h2>
          <p>
            Imagine a £250,000 purchase with a £25,000 deposit: the repayment mortgage would be
            £225,000 before any fees added to the loan. Over 30 years, at a <em>hypothetical</em>
            4.5% annual rate held constant, the level monthly payment is about £1,140.04. At a
            hypothetical 5.5% on the same balance and term, it is about £1,277.53 — £137.49
            more each month. The figures use monthly interest and 360 equal payments. Neither
            rate is a current product quote, and a real mortgage rate may change during the term.
          </p>
          <p>
            Put your own purchase price, cash deposit, proposed rate and term into the{" "}
            <Link className="text-accent underline" to="/calculators/repayment">repayment calculator</Link>.
            Compare more than one plausible rate. Then check the cash left for tax where
            applicable, legal and moving costs, immediate repairs and an emergency reserve.
            Our <Link className="text-accent underline" to="/guides/mortgage-deposit-vs-cash-reserve">deposit versus cash reserve guide</Link>{" "}
            shows how a larger deposit changes both the loan and the cash remaining. Actual
            lender offers, fees, insurance, tax and household costs are outside this simple
            payment comparison.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold">Three questions before setting a maximum price</h2>
          <ol className="list-decimal pl-6 space-y-3">
            <li>
              <strong>What payment fits your whole budget?</strong> Work from take-home pay and
              essential spending, not the national 23% gross-income statistic. Include regular
              savings and a margin for costs that can rise.
            </li>
            <li>
              <strong>How much cash will remain on completion?</strong> A bigger deposit may
              lower the borrowing needed, but using every pound of savings can leave no room
              for purchase costs or unexpected repairs. Check the actual tax rules for the UK
              nation in which you are buying.
            </li>
            <li>
              <strong>How would a different rate or term change the decision?</strong> Model the
              offered payment and a higher-rate scenario using the same loan amount. A longer
              repayment term can reduce the monthly bill while increasing total interest if
              the rate stays the same. Compare the full written mortgage illustrations and
              eligibility criteria before committing.
            </li>
          </ol>
          <p>
            A weaker national lending month does not guarantee a better deal or a fall in
            prices. The answer for a particular household depends on its income, commitments,
            deposit, property and lender assessment.
          </p>
        </section>

        <footer className="rounded-2xl border p-5 text-sm text-muted-foreground space-y-2">
          <p>
            <strong>Primary sources:</strong>{" "}
            <a className="text-accent underline" href={release} target="_blank" rel="noopener noreferrer">
              UK Finance, mortgage lending and affordability release, 1 December 2026
            </a>{" "}
            and{" "}
            <a className="text-accent underline" href={review} target="_blank" rel="noopener noreferrer">
              UK Finance Household Finance Review, Q3 2026 (scope and report)
            </a>.
          </p>
          <p>
            General UK information, not personal mortgage advice. The worked example is
            illustrative and independently recalculated; it excludes fees, tax, insurance and
            changes in rate or circumstances. A lender&apos;s offer and assessment govern your
            actual borrowing and repayment.
          </p>
        </footer>
      </div>
    </article>
  </SiteShell>
);

export default UkFinanceBuyerAffordabilityQ32026NewsPage;
