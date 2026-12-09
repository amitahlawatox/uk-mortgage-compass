/**
 * For Mortgage Brokers - Calculator Link Landing Page
 * Links are offered while the site-wide X-Frame-Options header blocks iframes.
 * Target: independent mortgage brokers wanting a free calculator tool.
 */
import { Link } from "react-router-dom";
import {
  Calculator, Shield, Users, Code2, CheckCircle,
  ArrowRight, Building2, Lock, Zap, Globe
} from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { SEO } from "@/components/SEO";
import { distinctLenderCount } from "@/lib/uk/lenders";

const BENEFITS = [
  {
    icon: Calculator,
    title: `${distinctLenderCount} lender calculator views`,
    text: "Clients can model repayments and overpayments using their own quoted terms. Lender views do not apply each lender's current products or eligibility rules.",
  },
  {
    icon: Lock,
    title: "Private calculator use",
    text: "Clients can explore calculator estimates without a credit check. Review our privacy policy for how optional contact forms and consent-based analytics work.",
  },
  {
    icon: Shield,
    title: "Clear calculator limitations",
    text: "RepayWise provides general planning estimates, not a lender offer or personal financial advice. Clients should confirm product terms and tax amounts with the relevant provider or professional.",
  },
  {
    icon: Zap,
    title: "Simple calculator link",
    text: "Copy the sample link code into your site, then check its wording and placement against your own website requirements.",
  },
  {
    icon: Globe,
    title: "Verify changing rates",
    text: "Property tax rules and mortgage products change. Clients should check the official tax calculator and confirm lender terms before relying on an amount.",
  },
  {
    icon: Users,
    title: "Free to use",
    text: "The calculators are free to use without an account. Your own website remains responsible for its disclosures and any client communications.",
  },
];

const CALCULATORS = [
  { name: "Mortgage Overpayment Calculator", desc: "Shows interest saved and years removed", path: "/calculators/overpayment", hot: true },
  { name: "Mortgage Repayment Calculator", desc: "Monthly payment breakdown by lender", path: "/calculators/repayment", hot: false },
  { name: "Stamp Duty Calculator", desc: "SDLT, LBTT (Scotland) and LTT (Wales)", path: "/calculators/stamp-duty", hot: false },
  { name: "Affordability Calculator", desc: "Income multiples and stress test", path: "/calculators/affordability", hot: false },
  { name: "How Much Can I Borrow?", desc: "Maximum borrowing by lender", path: "/calculators/max-borrowing", hot: false },
  { name: "Interest-Only Calculator", desc: "IO vs repayment cost comparison", path: "/calculators/interest-only", hot: true },
  { name: "Buy-to-Let Calculator", desc: "Rental yield and BTL repayments", path: "/calculators/buy-to-let", hot: false },
  { name: "Remortgage Calculator", desc: "Compare current deal vs new rate", path: "/calculators/remortgage", hot: false },
];

const LINK_CODE = `<a href="https://repaywise.co.uk/calculators/overpayment"
   target="_blank" rel="noopener noreferrer">
  Open the RepayWise mortgage overpayment calculator
</a>`;

const ForBrokersPage = () => (
  <SiteShell>
    <SEO
      title="Free Mortgage Calculator for Mortgage Brokers | RepayWise"
      description={`Link to free UK mortgage calculators with ${distinctLenderCount} lender views. Calculator inputs stay in the browser.`}
      path="/for-brokers"
      jsonLd={{
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Free Mortgage Calculator for Mortgage Brokers",
        url: "https://repaywise.co.uk/for-brokers",
        description: `Free UK mortgage calculators with ${distinctLenderCount} lender views and clear model limitations.`,
      }}
    />

    <article className="px-4 pt-16 pb-24">
      <div className="max-w-4xl mx-auto">

        {/* HERO */}
        <div className="mb-16">
          <p className="text-[11px] font-bold uppercase tracking-widest text-accent mb-3">For Independent Mortgage Brokers</p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.1] mb-6">
            A free mortgage calculator<br />
            <span className="text-gradient-velocity">your clients will actually use</span>
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground max-w-[60ch] leading-relaxed mb-8">
            RepayWise offers {distinctLenderCount} lender calculator views. Link clients to the overpayment tool and check any result against their own mortgage terms.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#link"
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-bold text-accent-foreground hover:bg-accent/90 transition-colors"
            >
              Get the link code <ArrowRight className="size-4" />
            </a>
            <Link
              to="/calculators/overpayment"
              className="inline-flex items-center gap-2 rounded-xl border border-border px-6 py-3 text-sm font-semibold text-foreground hover:border-accent/50 transition-colors"
            >
              See the calculator <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-16">
          {[
            { value: String(distinctLenderCount), label: "lender views" },
            { value: "8", label: "Calculator types" },
            { value: "Local", label: "calculator inputs" },
            { value: "Free", label: "to use" },
          ].map((s) => (
            <div key={s.label} className="rounded-2xl border border-border bg-card p-5 text-center">
              <p className="text-3xl font-bold text-accent">{s.value}</p>
              <p className="text-xs text-muted-foreground mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        {/* BENEFITS */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-8">How brokers can use RepayWise</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {BENEFITS.map((b) => (
              <div key={b.title} className="rounded-2xl border border-border bg-card p-6">
                <div className="size-9 rounded-xl bg-accent/10 flex items-center justify-center mb-3">
                  <b.icon className="size-4 text-accent" />
                </div>
                <h3 className="font-bold text-sm mb-2">{b.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{b.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CALCULATORS LIST */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-4">Explore the calculators</h2>
          <p className="text-muted-foreground text-sm mb-8">The sample code below links to the overpayment calculator. These other tools open separately; use your client's actual terms when modelling a lender scenario.</p>
          <div className="grid sm:grid-cols-2 gap-3">
            {CALCULATORS.map((c) => (
              <Link
                key={c.name}
                to={c.path}
                className="flex items-center justify-between rounded-xl border border-border bg-card p-4 hover:border-accent/50 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <Calculator className="size-4 text-accent flex-shrink-0" />
                  <div>
                    <p className="text-sm font-semibold flex items-center gap-2">
                      {c.name}
                      {c.hot && <span className="text-[10px] font-bold bg-accent/10 text-accent px-1.5 py-0.5 rounded-full">Popular</span>}
                    </p>
                    <p className="text-xs text-muted-foreground">{c.desc}</p>
                  </div>
                </div>
                <ArrowRight className="size-3 text-muted-foreground group-hover:text-accent transition-colors" />
              </Link>
            ))}
          </div>
        </section>

        {/* LINK SECTION */}
        <section id="link" className="mb-16 scroll-mt-24">
          <h2 className="text-2xl font-bold mb-2">Link from your website</h2>
          <p className="text-muted-foreground text-sm mb-8">Add a normal link to a RepayWise calculator if it helps your clients. Check the wording and placement against your own website requirements.</p>

          <div className="rounded-2xl border border-border bg-card overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-muted/30">
              <Code2 className="size-4 text-muted-foreground" />
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Link code - overpayment calculator</span>
            </div>
            <pre className="p-5 text-xs text-accent overflow-x-auto leading-relaxed">
              <code>{LINK_CODE}</code>
            </pre>
          </div>

          <div className="mt-4 grid sm:grid-cols-3 gap-3">
            {[
              { label: "Repayment", url: "https://repaywise.co.uk/calculators/repayment" },
              { label: "Stamp Duty", url: "https://repaywise.co.uk/calculators/stamp-duty" },
              { label: "Affordability", url: "https://repaywise.co.uk/calculators/affordability" },
            ].map((c) => (
              <div key={c.label} className="rounded-xl border border-border bg-card p-3 text-xs">
                <p className="font-semibold text-foreground mb-1">{c.label} calculator</p>
                <p className="text-muted-foreground break-all">{c.url}</p>
              </div>
            ))}
          </div>

          <p className="mt-4 text-xs text-muted-foreground">
            Swap the <code className="text-accent bg-accent/10 px-1 rounded">href</code> URL for another RepayWise calculator. You can also link to a lender view, such as <code className="text-accent bg-accent/10 px-1 rounded">/calculators/overpayment/nationwide</code>.
          </p>
        </section>

        {/* BROKER NOTE */}
        <section className="mb-16 rounded-2xl border border-border bg-card p-6">
          <div className="flex gap-3">
            <Building2 className="size-5 text-accent mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="font-bold text-sm mb-2">Check your own website obligations</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                RepayWise provides planning estimates, not regulated mortgage advice. We are not FCA-authorised. A link to our calculators does not replace the disclosures and checks required on your own website.
              </p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="rounded-2xl border border-accent/30 bg-accent/5 p-8 text-center">
          <h2 className="text-2xl font-bold mb-3">Ready to add it to your site?</h2>
          <p className="text-muted-foreground text-sm mb-6 max-w-[50ch] mx-auto">
            Link to a calculator that helps your clients. If you have a question about using RepayWise, get in touch.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="#link"
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-bold text-accent-foreground"
            >
              Get link code <ArrowRight className="size-4" />
            </a>
            <a
              href="mailto:hello@repaywise.co.uk?subject=Broker calculator enquiry"
              className="inline-flex items-center gap-2 rounded-xl border border-border px-6 py-3 text-sm font-semibold"
            >
              Email us
            </a>
          </div>
          <p className="text-xs text-muted-foreground mt-4">No contract. No account. No cost.</p>
        </section>

        {/* TRUST */}
        <div className="mt-8 flex flex-wrap gap-6 justify-center text-xs text-muted-foreground">
          {["No email required", "No phone number", "Calculator inputs stay in browser", "Not affiliated with any bank", "Free to use"].map((t) => (
            <span key={t} className="flex items-center gap-1.5">
              <CheckCircle className="size-3 text-accent" /> {t}
            </span>
          ))}
        </div>

      </div>
    </article>
  </SiteShell>
);

export default ForBrokersPage;
