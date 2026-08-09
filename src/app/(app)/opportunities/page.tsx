import { Suspense } from "react";
import type { Metadata } from "next";
import { OpportunityCard } from "@/components/opportunities/OpportunityCard";
import { OpportunityFilters } from "@/components/opportunities/OpportunityFilters";
import { createClient } from "@/lib/supabase/server";
import type { LocationType, OpportunityType } from "@/types/database.types";

export const metadata: Metadata = {
  title: "Opportunities",
  description: "Browse internships, full-time jobs, freelance work, and hackathons on CareerNest.",
};

type SearchParams = Promise<{
  type?: string;
  q?: string;
  location?: string;
}>;

export default async function OpportunitiesPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  let query = supabase
    .from("opportunities")
    .select("*")
    .eq("is_active", true)
    .order("created_at", { ascending: false });

  if (params.type && params.type !== "all") {
    query = query.eq("type", params.type as OpportunityType);
  }

  if (params.location && params.location !== "all") {
    query = query.eq("location_type", params.location as LocationType);
  }

  if (params.q) {
    const q = params.q.trim();
    query = query.or(
      `title.ilike.%${q}%,company.ilike.%${q}%,description.ilike.%${q}%`,
    );
  }

  const { data: opportunities, error } = await query;

  let savedIds = new Set<string>();
  if (user) {
    const { data: saved } = await supabase
      .from("saved_opportunities")
      .select("opportunity_id")
      .eq("user_id", user.id);
    savedIds = new Set((saved ?? []).map((row) => row.opportunity_id));
  }

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-forest">Browse</p>
        <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          Opportunities on CareerNest
        </h1>
        <p className="mt-2 max-w-2xl text-muted">
          Filter internships, full-time jobs, freelance gigs, and hackathons that match your next
          move.
        </p>
      </div>

      <Suspense fallback={<div className="h-24 animate-pulse rounded-2xl bg-white/50" />}>
        <OpportunityFilters />
      </Suspense>

      {error ? (
        <div className="rounded-2xl border border-clay/30 bg-white/80 p-6 text-sm text-clay">
          Unable to load opportunities. Apply the CareerNest Supabase migration, then refresh.
          <pre className="mt-2 whitespace-pre-wrap text-xs text-muted">{error.message}</pre>
        </div>
      ) : null}

      <div className="grid gap-4 md:grid-cols-2">
        {(opportunities ?? []).map((opportunity) => (
          <OpportunityCard
            key={opportunity.id}
            opportunity={opportunity}
            saved={savedIds.has(opportunity.id)}
          />
        ))}
      </div>

      {!error && (opportunities ?? []).length === 0 ? (
        <div className="rounded-3xl border border-dashed border-line bg-white/50 p-10 text-center">
          <h2 className="text-lg font-semibold text-ink">No matches yet</h2>
          <p className="mt-2 text-sm text-muted">
            Try another filter, or post an opportunity for the CareerNest community.
          </p>
        </div>
      ) : null}
    </div>
  );
}
