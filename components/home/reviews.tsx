import Section from "@/components/layout/section";
import Button from "@/components/ui/button";
import { Heading } from "@/components/ui/typography";
import { googleReviews, googleReviewsProfileUrl } from "@/lib/google-reviews";
import ReviewCard from "./review-card";

export default function Reviews() {
  if (googleReviews.length === 0) return null;

  return (
    <Section id="reviews" space="md" width="wide">
      <div className="mx-auto mb-9 max-w-[44rem] text-center">
        <p className="subtitle-font mb-3 text-[length:var(--text-label)] font-medium tracking-[0.2em] text-brand-orange">
          Google Review
        </p>
        <Heading level={2}>Client Feedback</Heading>
      </div>

      <div className="mx-auto max-w-[42rem]" data-reveal-children>
        {googleReviews.map((review) => <ReviewCard key={review.id} review={review} />)}
      </div>

      <div className="mt-9 text-center">
        <Button href={googleReviewsProfileUrl} variant="outline" size="lg">
          View Reviews on Google
        </Button>
      </div>
    </Section>
  );
}
