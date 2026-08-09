import Link from "next/link";
import { Logo } from "@/components/layout/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { createClient } from "@/lib/supabase/server";

const publicLinks = [
  { href: "/#discover", label: "Discover" },
  { href: "/opportunities", label: "Opportunities" },
  { href: "/#how", label: "How it works" },
];

const appLinks = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/opportunities", label: "Browse" },
  { href: "/saved", label: "Saved" },
  { href: "/applications", label: "Applications" },
  { href: "/profile", label: "Profile" },
];

export async function Navbar() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const links = user ? appLinks : publicLinks;

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-mist/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Logo />
        <nav className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted transition hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          {user ? (
            <>
              <ButtonLink href="/opportunities/new" variant="secondary" size="sm" className="hidden sm:inline-flex">
                Post
              </ButtonLink>
              <ButtonLink href="/dashboard" size="sm">
                Open app
              </ButtonLink>
            </>
          ) : (
            <>
              <ButtonLink href="/auth/login" variant="ghost" size="sm">
                Log in
              </ButtonLink>
              <ButtonLink href="/auth/signup" size="sm">
                Get started
              </ButtonLink>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
