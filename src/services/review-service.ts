import { REVIEWS } from "@/data/reviews";
import type { Review } from "@/types";

export async function getReviewsForProduct(productId: string): Promise<Review[]> {
  return REVIEWS.filter((review) => review.productId === productId);
}

export function getAverageRating(reviews: Review[]): number {
  if (reviews.length === 0) return 0;
  const total = reviews.reduce((sum, review) => sum + review.rating, 0);
  return Math.round((total / reviews.length) * 10) / 10;
}
