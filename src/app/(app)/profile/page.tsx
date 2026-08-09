import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { ProfileForm } from "@/components/profile/ProfileForm";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Profile",
  description: "Manage your CareerNest student profile, skills, and resume.",
};

export default async function ProfilePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/auth/login?next=/profile");

  let { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .maybeSingle();

  if (!profile) {
    const { data: created } = await supabase
      .from("profiles")
      .upsert({
        id: user.id,
        email: user.email ?? "",
        full_name: (user.user_metadata?.full_name as string | undefined) ?? null,
        role: "student",
      })
      .select("*")
      .single();
    profile = created;
  }

  if (!profile) {
    return (
      <div className="rounded-3xl border border-line bg-white/70 p-8 text-sm text-clay">
        Unable to load your CareerNest profile. Confirm the database migration is applied.
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-forest">Profile</p>
        <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink">
          Your CareerNest profile
        </h1>
        <p className="mt-2 text-muted">
          Keep your skills, links, and resume ready for applications.
        </p>
      </div>
      <div className="rounded-[2rem] border border-line bg-white/75 p-6 sm:p-8">
        <ProfileForm profile={profile} />
      </div>
    </div>
  );
}
