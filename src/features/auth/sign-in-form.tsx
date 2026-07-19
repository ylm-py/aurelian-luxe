"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { FormField } from "@/components/forms/form-field";

/** Presentational sign-in form. Not wired to a real auth provider yet;
 * structured so that swapping in NextAuth, Clerk, or a custom API only
 * requires changing `handleSubmit`. */
export function SignInForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <p className="text-on-surface-variant mt-8 text-center text-sm">
        Account sign-in isn&apos;t connected yet in this preview. Check back soon.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
      <FormField
        id="email"
        label="Email"
        type="email"
        required
        autoComplete="email"
        placeholder="you@example.com"
      />
      <FormField
        id="password"
        label="Password"
        type="password"
        required
        autoComplete="current-password"
        placeholder="••••••••"
      />
      <Button type="submit" size="lg" className="mt-2">
        Sign In
      </Button>
    </form>
  );
}
