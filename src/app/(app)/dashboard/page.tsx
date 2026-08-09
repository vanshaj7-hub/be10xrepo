import Link from "next/link";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { OpportunityCard } from "@/components/opportunities/OpportunityCard";
import { ButtonLink } from "@/components/ui/Button";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Your CareerNest dashboard for opportunities, saves, and applications.",
};

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/auth/login?next=/dashboard");

  const [{ data: profile }, { count: savedCount }, { count: applicationCount }, { data: featured }] =
    await Promise.all([
      supabase.from("profiles").select("*").eq("id", user.id).maybeSingle(),
      supabase
        .from("saved_opportunities")
        .select("*", { count: "exact", head: true })
        .eq("user_id", user.id),
      supabase
        .from("applications")
        .select("*", { count: "exact", head: true })
        .eq("user_id", user.id),
      supabase
        .from("opportunities")
        .select("*")
        .eq("is_active", true)
        .order("created_at", { ascending: false })
        .limit(4),
    ]);

  const name = profile?.full_name || "there";

  return (
    <div className="space-y-10">
      <section className="rounded-[2rem] border border-line bg-white/70 p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-forest">
          CareerNest Dashboard
        </p>
        <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          Welcome back, {name}.
        </h1>
        <p className="mt-2 max-w-2xl text-muted">
          Keep exploring internships, full-time roles, freelance projects, and hackathons — all
          nested in one place.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <ButtonLink href="/opportunities">Browse opportunities</ButtonLink>
          <ButtonLink href="/profile" variant="secondary">
            Complete profile
          </ButtonLink>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        {[
          { label: "Saved", value: savedCount ?? 0, href: "/saved" },
          { label: "Applications", value: applicationCount ?? 0, href: "/applications" },
          { label: "Open roles", value: featured?.length ?? 0, href: "/opportunities" },
        ].map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="rounded-3xl border border-line bg-white/70 p-5 transition hover:border-mint"
          >
            <p className="text-sm text-muted">{stat.label}</p>
            <p className="mt-2 font-display text-4xl font-semibold text-ink">{stat.value}</p>
          </Link>
        ))}
      </section>

      <section>
        <div className="mb-4 flex items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
              Fresh on CareerNest
            </h2>
            <p className="text-sm text-muted">Recently posted opportunities for students.</p>
          </div>
          <Link href="/opportunities" className="text-sm font-semibold text-forest hover:underline">
            View all
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {(featured ?? []).map((opportunity) => (
            <OpportunityCard key={opportunity.id} opportunity={opportunity} />
          ))}
        </div>
      </section>
    </div>
  );
}
