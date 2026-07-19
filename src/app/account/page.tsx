import type { Metadata } from "next";

import { SignInForm } from "@/features/auth/sign-in-form";

export const metadata: Metadata = {
  title: "Sign In",
};

export default function AccountPage() {
  return (
    <div className="container-luxe section-stack flex justify-center">
      <div className="w-full max-w-sm">
        <h1 className="font-display text-on-surface text-center text-3xl">Welcome Back</h1>
        <p className="text-on-surface-variant mt-2 text-center text-sm">
          Sign in to view your orders, saved pieces, and bespoke appointments.
        </p>
        <SignInForm />
      </div>
    </div>
  );
}
