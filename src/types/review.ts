export interface Review {
  id: string;
  productId: string;
  author: string;
  isVerifiedPurchase: boolean;
  rating: number;
  title: string;
  body: string;
  createdAt: string;
}
