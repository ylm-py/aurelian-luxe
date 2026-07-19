import { NewsletterForm } from "@/components/common/newsletter-form";

export function NewsletterSection() {
  return (
    <section className="section-stack">
      <div className="container-luxe flex flex-col items-center gap-4 text-center">
        <h2 className="font-display text-on-surface text-3xl">Join the Inner Circle</h2>
        <p className="text-on-surface-variant max-w-md text-sm">
          Be the first to discover new collections, private previews, and exclusive events from the
          world of Aurelian.
        </p>
        <NewsletterForm className="w-full max-w-sm" />
      </div>
    </section>
  );
}
