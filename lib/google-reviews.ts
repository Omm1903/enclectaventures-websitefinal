/** Manually maintained Google reviews. Add only reviews supplied by Enclecta. */
export type GoogleReview = {
  id: string;
  name: string;
  initials: string;
  rating: 1 | 2 | 3 | 4 | 5;
  /** Review date in YYYY-MM-DD format. */
  date: string;
  /** Original review text, without editing its meaning. */
  text: string;
  /** Direct link to this review, when supplied. */
  googleUrl?: string;
};

export const googleReviewsProfileUrl = "https://share.google/7xf9mBoUJHffwrQza";

// The homepage section stays hidden while this list is empty.
export const googleReviews: readonly GoogleReview[] = [];
