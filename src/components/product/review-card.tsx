import { StarRating } from "@/components/common/star-rating";
import { formatDate } from "@/lib/format";
import type { Review } from "@/types";

export function ReviewCard({ review }: { review: Review }) {
  return (
    <article className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-on-surface text-sm font-semibold">{review.author}</p>
          {review.isVerifiedPurchase && (
            <p className="text-on-surface-variant text-xs">Verified Purchase</p>
          )}
        </div>
        <time className="text-on-surface-variant text-xs" dateTime={review.createdAt}>
          {formatDate(review.createdAt)}
        </time>
      </div>
      <StarRating rating={review.rating} />
      <p className="font-display text-on-surface text-lg italic">&ldquo;{review.title}&rdquo;</p>
      <p className="text-on-surface-variant text-sm leading-relaxed">{review.body}</p>
    </article>
  );
}
