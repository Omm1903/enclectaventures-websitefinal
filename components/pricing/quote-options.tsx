import Button from "@/components/ui/button";
import { PRICING_OPTIONS, SHARED_INCLUSIONS, pricingEnquiryHref } from "@/components/home/pricing-data";

export const Check = () => (
  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange" aria-hidden="true">
    <path d="m4 10 4 4 8-8" />
  </svg>
);

export function QuoteCards() {
  return (
    <>
      <p className="body-font mb-2 text-sm text-foreground-muted md:hidden">Swipe to compare all project options →</p>
      <div className="quote-cards grid gap-5 md:grid-cols-2 xl:grid-cols-3" role="region" aria-label="Project options. Swipe or scroll to compare on a phone." tabIndex={0}>
        {PRICING_OPTIONS.map((option) => (
          <article key={option.name} className="flex h-full flex-col rounded-[1.5rem] border border-[color:var(--border)] bg-surface p-6 text-foreground shadow-sm sm:p-7">
            <h3 className="heading-font text-[1.3rem] font-semibold leading-snug">{option.name}</h3>
            <p className="body-font mt-3 leading-relaxed text-foreground-muted">{option.description}</p>
            <ul className="my-6 grid gap-3" aria-label={`${option.name} features`}>
              {option.features.map((feature) => (
                <li key={feature} className="body-font flex items-start gap-2.5 text-[0.94rem] leading-relaxed">
                  <Check />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <Button href={pricingEnquiryHref(option.serviceSlug)} variant="primary" size="lg" fullWidth className="mt-auto" aria-label={`Request a Quote for ${option.name}`}>
              Request a Quote
            </Button>
          </article>
        ))}
      </div>
    </>
  );
}

export function PricingInclusions() {
  return (
    <div className="mt-6 rounded-[1.5rem] border border-[color:var(--border)] bg-surface p-5 text-foreground sm:mt-10 sm:p-8">
      <h3 className="heading-font text-[1.4rem] font-semibold">Included with every project</h3>
      <ul className="mt-4 grid gap-3 sm:mt-5 sm:gap-4 md:grid-cols-2">
        {SHARED_INCLUSIONS.map((item) => (
          <li key={item} className="body-font flex items-start gap-2.5 leading-relaxed">
            <Check />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function PricingScopeNote() {
  return (
    <p className="body-font mt-6 max-w-[75ch] leading-relaxed text-foreground-muted">
      Final pricing depends on scope, features and complexity. Hosting, domain registration and applicable third-party costs are separate.
    </p>
  );
}
