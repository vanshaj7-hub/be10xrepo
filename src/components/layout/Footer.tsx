import Link from "next/link";
import { Logo } from "@/components/layout/Logo";

export function Footer() {
  return (
    <footer className="border-t border-line/80 bg-white/50">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 sm:px-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-md space-y-3">
          <Logo />
          <p className="text-sm leading-relaxed text-muted">
            CareerNest is the calm home for student careers — internships, full-time roles,
            freelance work, and hackathons in one nest.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
          <Link href="/opportunities" className="hover:text-ink">
            Opportunities
          </Link>
          <Link href="/auth/signup" className="hover:text-ink">
            Create account
          </Link>
          <Link href="/auth/login" className="hover:text-ink">
            Log in
          </Link>
        </div>
      </div>
      <div className="border-t border-line/70 py-4 text-center text-xs text-muted">
        © {new Date().getFullYear()} CareerNest. Built for students.
      </div>
    </footer>
  );
}
