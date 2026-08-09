import { Suspense } from "react";
import type { Metadata } from "next";
import { Logo } from "@/components/layout/Logo";
import { AuthForm } from "@/components/auth/AuthForm";

export const metadata: Metadata = {
  title: "Sign up",
  description: "Create your CareerNest account and start discovering student opportunities.",
};

export default function SignupPage() {
  return (
    <div className="surface-grid flex min-h-screen items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-[1.75rem] border border-line bg-white/80 p-8 shadow-[0_24px_60px_rgba(22,51,46,0.08)]">
        <Logo className="mb-6" />
        <h1 className="font-display text-3xl font-semibold tracking-tight text-ink">
          Join CareerNest
        </h1>
        <p className="mt-2 text-sm text-muted">
          Create a free account to save roles, apply, and track your student career path.
        </p>
        <div className="mt-6">
          <Suspense fallback={<div className="text-sm text-muted">Loading...</div>}>
            <AuthForm mode="signup" />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
