import { Button } from "@/components/ui/button";
import { ReviewCard } from "@/components/product/review-card";
import { StarRating } from "@/components/common/star-rating";
import type { Review } from "@/types";

interface ReviewListProps {
  reviews: Review[];
  rating: number;
  reviewCount: number;
}

export function ReviewList({ reviews, rating, reviewCount }: ReviewListProps) {
  return (
    <section aria-labelledby="reviews-heading" className="section-stack">
      <div className="container-luxe">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 id="reviews-heading" className="font-display text-on-surface text-2xl">
              Customer Reflections
            </h2>
            <div className="mt-2">
              <StarRating rating={rating} reviewCount={reviewCount} />
            </div>
          </div>
          <Button variant="secondary">Write a Review</Button>
        </div>

        {reviews.length === 0 ? (
          <p className="text-on-surface-variant text-sm">
            Be the first to share your experience with this piece.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
            {reviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
