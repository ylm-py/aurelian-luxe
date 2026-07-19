"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

/** Newsletter signup form shown in the homepage "Inner Circle" section and
 * the footer. Purely client-side for now; wire up to an email service
 * later without touching any parent component. */
export function NewsletterForm({ className }: { className?: string }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitted">("idle");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email) return;
    setStatus("submitted");
  }

  if (status === "submitted") {
    return <p className={className}>Thank you — you&apos;re on the list.</p>;
  }

  return (
    <form onSubmit={handleSubmit} className={className}>
      <div className="border-outline-variant focus-within:border-primary flex items-center border-b">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <Input
          id="newsletter-email"
          type="email"
          required
          placeholder="Email address"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="h-11 border-none px-0 focus-visible:border-none"
        />
        <Button type="submit" variant="ghost" size="icon" aria-label="Subscribe">
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </form>
  );
}
