import { LENDER_CONTENT, getGenericContent, type LenderContent } from "@/lib/uk/lenderContent";
import { isBrokerSlug } from "@/lib/uk/lenders";

interface Props {
  slug: string;
  name: string;
  maxLtv: number;
  svr: number;
  showOverpaymentQuestions?: boolean;
  showRepaymentQuestions?: boolean;
  showBorrowingQuestions?: boolean;
}

export function LenderInsight({ slug, name, maxLtv, svr, showOverpaymentQuestions = false, showRepaymentQuestions = false, showBorrowingQuestions = false }: Props) {
  const content: LenderContent = LENDER_CONTENT[slug] ?? getGenericContent(name, maxLtv, svr);
  const isBroker = isBrokerSlug(slug);

  return (
    <section className="mt-8 space-y-6">
      {/* Unique lender overview */}
      <div className="rounded-xl border border-border bg-card p-6">
        <h2 className="text-lg font-semibold mb-3">About {name}{isBroker ? " as a mortgage broker" : name.toLowerCase().endsWith("mortgages") ? "" : " mortgages"}</h2>
        <p className="text-sm text-muted-foreground leading-relaxed">{content.overview}</p>
        {content.repaymentSource && !showRepaymentQuestions && (
          <p className="mt-3 text-xs text-muted-foreground">
            Context checked {content.sourceChecked}. <a className="text-accent underline" href={content.repaymentSource} target="_blank" rel="noopener noreferrer">Read the {isBroker ? "broker's" : "lender's"} explanation</a> and your mortgage offer.
          </p>
        )}
      </div>

      {/* Key features */}
      {!(["barclays", "danske", "accord", "gen-h"].includes(slug) && showOverpaymentQuestions) && (
        <div className="rounded-xl border border-border bg-card p-6">
          <h3 className="text-base font-semibold mb-3">{name} Key Features</h3>
          <ul className="space-y-2">
            {content.keyFeatures.map((feature, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                <span className="mt-1 size-1.5 rounded-full bg-accent shrink-0" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Overpayment policy + best for — side by side on desktop */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-border bg-card p-6">
          <h3 className="text-base font-semibold mb-3">{isBroker ? `Who sets overpayment terms for ${name} customers?` : `${name} Overpayment Rules`}</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">{content.overpaymentPolicy}</p>
          {content.overpaymentSource && (
            <p className="mt-3 text-xs text-muted-foreground">
              Guidance checked {content.sourceChecked}. Read the{" "}
              <a className="text-accent underline" href={content.overpaymentSource} target="_blank" rel="noopener noreferrer">
                lender&apos;s current overpayment terms
              </a>{" "}
              and your own mortgage offer before acting.
            </p>
          )}
        </div>
        <div className="rounded-xl border border-border bg-card p-6">
          <h3 className="text-base font-semibold mb-3">Best For</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">{content.bestFor}</p>
        </div>
      </div>

      {/* What makes them different */}
      <div className="rounded-xl border border-border bg-card p-6">
        <h3 className="text-base font-semibold mb-3">What Makes {name} Different</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">{content.whatMakesThemDifferent}</p>
      </div>

      {/* Typical products */}
      <div className="flex flex-wrap gap-2 px-1">
        {content.typicalProducts.map((product, i) => (
          <span key={i} className="text-xs px-3 py-1.5 rounded-full bg-secondary text-muted-foreground border border-border">
            {product}
          </span>
        ))}
      </div>

      {showRepaymentQuestions && content.repaymentQuestions && content.repaymentSource && (
        <section className="rounded-xl border border-border bg-card p-6" aria-label={`${name} repayment decisions`}>
          <h2 className="text-lg font-semibold mb-4">Checking a mortgage {isBroker ? "found through" : "from"} {name}</h2>
          <div className="space-y-5">
            {content.repaymentQuestions.map(({ question, answer }) => (
              <div key={question}>
                <h3 className="font-semibold text-sm mb-1">{question}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{answer}</p>
              </div>
            ))}
          </div>
          <p className="mt-5 text-xs text-muted-foreground">
            Guidance checked {content.sourceChecked}. Read the{" "}
            <a className="text-accent underline" href={content.repaymentSource} target="_blank" rel="noopener noreferrer">
              {isBroker ? "broker's explanation" : "lender's residential mortgage information"}
            </a>{" "}
            and the offer from the lender before making a decision.
          </p>
        </section>
      )}

      {showOverpaymentQuestions && content.overpaymentQuestions && (
        <section className="rounded-xl border border-border bg-card p-6" aria-label={`${name} overpayment decisions`}>
          <h2 className="text-lg font-semibold mb-4">{isBroker ? `Planning overpayments on a mortgage found through ${name}` : `Planning overpayments with ${name}`}</h2>
          <div className="space-y-5">
            {content.overpaymentQuestions.map(({ question, answer }) => (
              <div key={question}>
                <h3 className="font-semibold text-sm mb-1">{question}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{answer}</p>
              </div>
            ))}
          </div>
          {content.additionalSource && (
            <p className="mt-5 text-xs text-muted-foreground">
              Further reading: <a className="text-accent underline" href={content.additionalSource.url} target="_blank" rel="noopener noreferrer">{content.additionalSource.label}</a>.
            </p>
          )}
          {isBroker && content.repaymentSource && (
            <p className="mt-5 text-xs text-muted-foreground">
              Broker information checked {content.sourceChecked}. Read <a className="text-accent underline" href={content.repaymentSource} target="_blank" rel="noopener noreferrer">{name}&apos;s explanation</a> and the actual lender&apos;s offer.
            </p>
          )}
        </section>
      )}

      {showBorrowingQuestions && content.borrowingQuestions && (
        <section className="rounded-xl border border-border bg-card p-6" aria-label={`${name} borrowing decisions`}>
          <h2 className="text-lg font-semibold mb-4">Assessing a mortgage found through {name}</h2>
          <div className="space-y-5">
            {content.borrowingQuestions.map(({ question, answer }) => (
              <div key={question}>
                <h3 className="font-semibold text-sm mb-1">{question}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{answer}</p>
              </div>
            ))}
          </div>
          {content.repaymentSource && (
            <p className="mt-5 text-xs text-muted-foreground">
              Broker information checked {content.sourceChecked}. Read <a className="text-accent underline" href={content.repaymentSource} target="_blank" rel="noopener noreferrer">{name}&apos;s explanation</a> and the actual lender&apos;s illustration.
            </p>
          )}
        </section>
      )}

      {/* Independence disclaimer — required for legal protection */}
      <p className="text-xs text-muted-foreground/60 px-1 leading-relaxed">
        RepayWise is an independent third-party calculator. We are not affiliated with, endorsed by, or
        partnered with {name}. All calculations use standard UK amortisation mathematics and publicly
        available data. Always verify rates and terms with {isBroker ? "the lender named in your offer" : name} before making financial decisions.
      </p>
    </section>
  );
}
