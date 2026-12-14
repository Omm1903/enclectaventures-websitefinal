"use client";

import { useId, useState } from "react";
import type { GoogleReview } from "@/lib/google-reviews";

const PREVIEW_LENGTH = 280;

function previewOf(text: string) {
  if (text.length <= PREVIEW_LENGTH) return text;
  const end = text.lastIndexOf(" ", PREVIEW_LENGTH);
  return `${text.slice(0, end > 0 ? end : PREVIEW_LENGTH).trimEnd()}…`;
}

export default function ReviewCard({ review }: { review: GoogleReview }) {
  const [expanded, setExpanded] = useState(false);
  const textId = useId();
  const isLong = review.text.length > PREVIEW_LENGTH;
  const formattedDate = review.date && new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${review.date}T00:00:00Z`));

  return (
    <article className="flex h-full min-w-0 flex-col rounded-[1.5rem] border border-[color:var(--border)] bg-surface p-6 shadow-sm sm:p-7">
      <div className="flex items-center gap-3">
        <span aria-hidden="true" className="heading-font grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand-orange/10 text-sm font-semibold text-brand-orange">
          {review.initials}
        </span>
        <h3 className="heading-font min-w-0 break-words text-lg font-semibold leading-snug text-foreground">
          {review.contributorUrl ? (
            <a href={review.contributorUrl} aria-label={`${review.name}'s Google contributor profile`} className="rounded-sm underline-offset-4 hover:text-brand-orange hover:underline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-brand-orange">
              {review.name}
            </a>
          ) : review.name}
        </h3>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1">
        <span role="img" aria-label={`${review.rating} out of 5 stars`} className="flex gap-0.5 text-brand-amber">
          {([1, 2, 3, 4, 5] as const).map((star) => (
            <svg key={star} aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill={star <= review.rating ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5">
              <path d="m12 2.5 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9L12 2.5Z" />
            </svg>
          ))}
        </span>
        {review.date && <time dateTime={review.date} className="body-font text-sm text-foreground-muted">{formattedDate}</time>}
      </div>

      <p id={textId} className="body-font mt-5 whitespace-pre-line break-words text-[length:var(--text-body)] leading-relaxed text-foreground-muted">
        {isLong && !expanded ? previewOf(review.text) : review.text}
      </p>
      {isLong && (
        <button
          type="button"
          aria-controls={textId}
          aria-expanded={expanded}
          aria-label={`${expanded ? "Read less of" : "Read more of"} ${review.name}'s review`}
          onClick={() => setExpanded((value) => !value)}
          className="body-font mt-2 w-fit rounded-sm text-sm font-semibold text-brand-orange underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-brand-orange"
        >
          {expanded ? "Read less" : "Read more"}
        </button>
      )}
    </article>
  );
}
