import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { OpportunityCard } from "@/components/opportunities/OpportunityCard";
import { createClient } from "@/lib/supabase/server";
import type { Opportunity } from "@/types/database.types";

export const metadata: Metadata = {
  title: "Saved",
  description: "Your saved CareerNest opportunities.",
};

export default async function SavedPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/auth/login?next=/saved");

  const { data } = await supabase
    .from("saved_opportunities")
    .select("id, opportunities(*)")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  const items = (data ?? [])
    .map((row) => row.opportunities as unknown as Opportunity | null)
    .filter((item): item is Opportunity => Boolean(item));

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-forest">Saved</p>
        <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink">
          Saved on CareerNest
        </h1>
        <p className="mt-2 text-muted">Roles and events you want to revisit.</p>
      </div>

      {items.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-line bg-white/50 p-10 text-center text-sm text-muted">
          Nothing saved yet. Browse opportunities and tap Save.
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {items.map((opportunity) => (
            <OpportunityCard key={opportunity.id} opportunity={opportunity} saved />
          ))}
        </div>
      )}
    </div>
  );
}
