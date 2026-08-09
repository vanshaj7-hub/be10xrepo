import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { PostOpportunityForm } from "@/components/opportunities/PostOpportunityForm";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Post opportunity",
  description: "Publish an internship, job, freelance gig, or hackathon on CareerNest.",
};

export default async function NewOpportunityPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/auth/login?next=/opportunities/new");

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-forest">Publish</p>
        <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink">
          Post on CareerNest
        </h1>
        <p className="mt-2 text-muted">
          Share an internship, full-time role, freelance project, or hackathon with students.
        </p>
      </div>
      <div className="rounded-[2rem] border border-line bg-white/75 p-6 sm:p-8">
        <PostOpportunityForm userId={user.id} />
      </div>
    </div>
  );
}
