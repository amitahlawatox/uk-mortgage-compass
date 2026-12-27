import { Link } from "react-router-dom";
import { SiteShell } from "@/components/layout/SiteShell";
import { SEO } from "@/components/SEO";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";

const source = "https://www.gov.uk/government/publications/your-first-home/your-first-home";
const capsSource = "https://www.gov.uk/government/publications/your-first-home/your-first-home-local-authority-property-price-caps";
const registrationSource = "https://www.gov.uk/guidance/pre-register-your-interest-in-your-first-home";

const YourFirstHomeNewsPage = () => (
  <SiteShell>
    <SEO
      title="Your First Home: pre-registration and equity loan | RepayWise"
      description="Your First Home pre-registration is open in England. Check the deposit, equity loan, income and local price-cap rules with a worked mortgage example."
      path="/news/your-first-home-equity-loan-2026"
    />
    <BreadcrumbJsonLd
      items={[
        { name: "Home", href: "/" },
        { name: "Guides and news", href: "/guides" },
        { name: "Your First Home", href: "/news/your-first-home-equity-loan-2026" },
      ]}
    />

    <article className="px-4 pt-16 pb-20 sm:pt-24">
      <div className="max-w-3xl mx-auto space-y-8 leading-relaxed">
        <header>
          <p className="text-xs font-semibold uppercase tracking-widest text-accent">Mortgage news - England</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
            Your First Home: pre-registration is open
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            First-time buyers can now pre-register for Your First Home in England, but formal applications
            are expected to open in February 2027. The scheme combines a participating lender&apos;s
            repayment mortgage with a government equity loan for an eligible new-build home.
          </p>
          <p className="mt-4 text-sm text-muted-foreground">Checked 27 December 2026 against GOV.UK guidance updated 22 December 2026.</p>
        </header>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold">What has been announced?</h2>
          <p>
            Eligible first-time buyers in England could buy a participating new-build home with a deposit
            of 2.5% to 15%, a repayment mortgage from a participating lender, and a government equity
            loan worth 10%, 15% or 20% of the purchase price. The equity loan is interest-free for five years. It is
            a loan linked to the home&apos;s value, not a grant or a discount on the purchase price.
          </p>
          <p>
            The government opened pre-registration on 22 December and published
            <a className="text-accent underline" href={capsSource} target="_blank" rel="noopener noreferrer"> local property price caps</a>.
            Pre-registering signs you up for an email when applications open; it does not establish
            eligibility or reserve a home. Participating lenders will still carry out affordability and
            credit checks. Full eligibility and application rules are still to come.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold">Who may qualify?</h2>
          <p>
            The published outline is for first-time buyers using the new-build property as their main
            home. Household income must normally be no more than £110,000 outside London or £140,000
            in London. The home must fall within its
            <a className="text-accent underline" href={capsSource} target="_blank" rel="noopener noreferrer"> local authority price cap</a>, and the buyer must obtain a
            mortgage from a participating lender. Check the final rules when applications open before
            making a purchase decision.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold">An illustrative £250,000 purchase</h2>
          <p>
            Assume a £250,000 new-build home is below its local cap, the buyer meets the eventual rules,
            and the equity-loan share is 20%. A 2.5% deposit is £6,250; the equity loan is £50,000;
            the remaining repayment mortgage is £193,750. Enter £193,750, 5% and 30 years in the
            <Link className="text-accent underline" to="/calculators/repayment"> repayment calculator</Link>:
            the model gives about £1,040.09 a month. The 5% rate is an illustration, not a current offer or forecast.
          </p>
          <p>
            On an unchanged £50,000 equity-loan amount, the published interest schedule would add
            £62.50 a month in year six at 1.5%, and £125 a month from year seven at 3%. These
            interest payments do not reduce the equity loan owed. The calculator models the mortgage
            only: add the separate equity-loan cost and allow for mortgage fees, insurance, service
            charges and other housing costs when comparing options.
          </p>
          <p>
            The amount needed to repay the equity loan can change with the home&apos;s value. If a
            £250,000 home later sold for £275,000 and the 20% share had not been repaid, that share
            would be £55,000, subject to the scheme&apos;s final terms and valuation process.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold">When can buyers apply?</h2>
          <p>
            <a className="text-accent underline" href={registrationSource} target="_blank" rel="noopener noreferrer">Pre-registration is open on GOV.UK</a>.
            It is an email sign-up, not a mortgage or scheme application. The government expects full
            applications to open in February 2027 and the first purchases in April 2027. Those later
            dates are plans; check the official guidance before making commitments.
          </p>
        </section>

        <footer className="rounded-2xl border p-5 text-sm text-muted-foreground space-y-2">
          <p>
            <strong>Primary source:</strong>{" "}
            <a className="text-accent underline" href={source} rel="noopener noreferrer" target="_blank">
              GOV.UK Your First Home guidance, updated 22 December 2026
            </a>.
          </p>
          <p>
            RepayWise is an independent calculator site. This article is general information, not a
            scheme eligibility decision, mortgage offer or personal financial advice.
          </p>
        </footer>
      </div>
    </article>
  </SiteShell>
);

export default YourFirstHomeNewsPage;
