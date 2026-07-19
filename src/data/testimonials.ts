export interface Testimonial {
  id: string;
  quote: string;
  author: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test_1",
    quote:
      "The craftsmanship is beyond compare. My engagement ring from Aurelian is not just a piece of jewelry, it's a masterpiece that captures our story perfectly. The experience was as exquisite as the ring itself.",
    author: "Alexandra R., Paris",
  },
  {
    id: "test_2",
    quote:
      "From the private consultation to the final fitting, every step felt considered. Aurelian treats each commission like a piece of family history in the making.",
    author: "Marcus D., London",
  },
  {
    id: "test_3",
    quote:
      "I have owned fine jewelry from several maisons, and Aurelian's attention to setting and light performance is simply unmatched.",
    author: "Ines V., Milan",
  },
];
