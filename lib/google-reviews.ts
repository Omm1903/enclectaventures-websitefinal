/** Manually maintained Google reviews. Add only reviews supplied by Enclecta. */
export type GoogleReview = {
  id: string;
  name: string;
  initials: string;
  rating: 1 | 2 | 3 | 4 | 5;
  /** Review date in YYYY-MM-DD format, when known. */
  date?: string;
  /** Original review text, without editing its meaning. */
  text: string;
  /** Link to the reviewer's Google contributor profile, when supplied. */
  contributorUrl?: string;
};

export const googleReviewsProfileUrl = "https://share.google/7xf9mBoUJHffwrQza";

export const googleReviews: readonly GoogleReview[] = [
  {
    id: "kanushree-wooden-art",
    name: "kanushree_wooden_art",
    initials: "KW",
    rating: 5,
    text: "Great team to work with. Very happy with their Service and Support.\nHighly recommended!",
    contributorUrl: "https://www.google.com/maps/contrib/111203307840396082374/reviews?hl=en-GB",
  },
];
