import Link from "next/link";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { StatusBadge, TypeBadge } from "@/components/ui/Badge";
import { formatDate } from "@/lib/utils";
import { createClient } from "@/lib/supabase/server";
import type { Opportunity } from "@/types/database.types";

export const metadata: Metadata = {
  title: "Applications",
  description: "Track your CareerNest applications.",
};

export default async function ApplicationsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/auth/login?next=/applications");

  const { data } = await supabase
    .from("applications")
    .select("*, opportunities(*)")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-forest">
          Applications
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink">
          Your CareerNest applications
        </h1>
        <p className="mt-2 text-muted">Follow status updates without leaving the nest.</p>
      </div>

      {(data ?? []).length === 0 ? (
        <div className="rounded-3xl border border-dashed border-line bg-white/50 p-10 text-center text-sm text-muted">
          No applications yet.{" "}
          <Link href="/opportunities" className="font-semibold text-forest hover:underline">
            Find a role
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {(data ?? []).map((application) => {
            const opportunity = application.opportunities as unknown as Opportunity | null;
            return (
              <Link
                key={application.id}
                href={opportunity ? `/opportunities/${opportunity.id}` : "/opportunities"}
                className="block rounded-3xl border border-line bg-white/75 p-5 transition hover:border-mint"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      {opportunity ? <TypeBadge type={opportunity.type} /> : null}
                      <StatusBadge status={application.status} />
                    </div>
                    <h2 className="mt-3 text-lg font-semibold text-ink">
                      {opportunity?.title ?? "Opportunity"}
                    </h2>
                    <p className="text-sm text-muted">{opportunity?.company}</p>
                  </div>
                  <p className="text-xs text-muted">Applied {formatDate(application.created_at)}</p>
                </div>
                {application.cover_letter ? (
                  <p className="mt-3 line-clamp-2 text-sm text-muted">{application.cover_letter}</p>
                ) : null}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
