import Section from "@/components/layout/section";
import Button from "@/components/ui/button";
import { Heading, Subtitle } from "@/components/ui/typography";
import { PricingInclusions, PricingScopeNote, QuoteCards } from "@/components/pricing/quote-options";

export default function Pricing() {
  return (
    <Section id="pricing" space="lg">
      <div className="mx-auto mb-6 max-w-[44rem] text-center sm:mb-9">
        <Heading level={2} className="text-pretty">Project options and pricing</Heading>
        <Subtitle className="mt-4">Choose the kind of project you need. We prepare a written quote around its actual scope.</Subtitle>
      </div>
      <QuoteCards />
      <PricingInclusions />
      <PricingScopeNote />
      <Button href="/pricing" variant="outline" size="lg" className="mt-7">How project quotes work</Button>
    </Section>
  );
}
