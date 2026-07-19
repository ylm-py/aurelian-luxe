import type { Review } from "@/types";

export const REVIEWS: Review[] = [
  {
    id: "rev_1",
    productId: "prod_elara_solitaire",
    author: "Sarah L.",
    isVerifiedPurchase: true,
    rating: 5,
    title: "A masterpiece of light.",
    body: "The quality of the diamond is beyond what I imagined. The setting is so delicate it feels like the stone is floating on my finger. Customer service made the sizing process seamless.",
    createdAt: "2026-03-14",
  },
  {
    id: "rev_2",
    productId: "prod_elara_solitaire",
    author: "James W.",
    isVerifiedPurchase: true,
    rating: 5,
    title: "Exceeded expectations.",
    body: "The packaging alone is worth noting. The ring itself is flawless. I spent months researching and Aurelian's craftsmanship is truly in a league of its own.",
    createdAt: "2026-02-02",
  },
  {
    id: "rev_3",
    productId: "prod_elara_solitaire",
    author: "Priya K.",
    isVerifiedPurchase: true,
    rating: 5,
    title: "Worth every appointment.",
    body: "Booked a private viewing before purchasing and it made all the difference. The team walked us through certification and the ring arrived exactly as promised.",
    createdAt: "2025-12-20",
  },
];
