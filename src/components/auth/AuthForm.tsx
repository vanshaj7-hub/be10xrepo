"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, useTransition } from "react";
import { Button } from "@/components/ui/Button";
import { Input, Label } from "@/components/ui/Input";
import { createClient } from "@/lib/supabase/client";

type Mode = "login" | "signup" | "forgot";

export function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = searchParams.get("next") || "/dashboard";
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email") || "").trim();
    const password = String(form.get("password") || "");
    const fullName = String(form.get("full_name") || "").trim();

    startTransition(async () => {
      setError(null);
      setInfo(null);
      const supabase = createClient();

      if (mode === "forgot") {
        const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/auth/callback?next=/profile`,
        });
        if (resetError) {
          setError(resetError.message);
          return;
        }
        setInfo("Check your email for a CareerNest password reset link.");
        return;
      }

      if (mode === "signup") {
        const { error: signUpError } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { full_name: fullName, role: "student" },
            emailRedirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`,
          },
        });
        if (signUpError) {
          setError(signUpError.message);
          return;
        }
        setInfo("Account created. Check your email to confirm, or continue if confirmation is disabled.");
        router.push(next);
        router.refresh();
        return;
      }

      const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
      if (signInError) {
        setError(signInError.message);
        return;
      }
      router.push(next);
      router.refresh();
    });
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      {mode === "signup" ? (
        <div>
          <Label htmlFor="full_name">Full name</Label>
          <Input id="full_name" name="full_name" required placeholder="Alex Rivera" />
        </div>
      ) : null}

      <div>
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" type="email" required placeholder="you@university.edu" />
      </div>

      {mode !== "forgot" ? (
        <div>
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            name="password"
            type="password"
            required
            minLength={6}
            placeholder="At least 6 characters"
          />
        </div>
      ) : null}

      {error ? <p className="text-sm text-clay">{error}</p> : null}
      {info ? <p className="text-sm text-forest">{info}</p> : null}

      <Button type="submit" className="w-full" disabled={pending}>
        {pending
          ? "Please wait..."
          : mode === "login"
            ? "Log in to CareerNest"
            : mode === "signup"
              ? "Create CareerNest account"
              : "Send reset link"}
      </Button>

      <div className="space-y-1 text-center text-sm text-muted">
        {mode === "login" ? (
          <>
            <p>
              New here?{" "}
              <Link href="/auth/signup" className="font-semibold text-forest hover:underline">
                Create an account
              </Link>
            </p>
            <p>
              <Link href="/auth/forgot-password" className="hover:text-ink">
                Forgot password?
              </Link>
            </p>
          </>
        ) : null}
        {mode === "signup" ? (
          <p>
            Already have an account?{" "}
            <Link href="/auth/login" className="font-semibold text-forest hover:underline">
              Log in
            </Link>
          </p>
        ) : null}
        {mode === "forgot" ? (
          <p>
            <Link href="/auth/login" className="font-semibold text-forest hover:underline">
              Back to login
            </Link>
          </p>
        ) : null}
      </div>
    </form>
  );
}
