import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ApplyForm } from "@/components/opportunities/ApplyForm";
import { SaveButton } from "@/components/opportunities/SaveButton";
import { TypeBadge } from "@/components/ui/Badge";
import {
  formatCompensation,
  formatDate,
  LOCATION_LABELS,
  TYPE_LABELS,
} from "@/lib/utils";
import { createClient } from "@/lib/supabase/server";

type Params = Promise<{ id: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { id } = await params;
  const supabase = await createClient();
  const { data } = await supabase.from("opportunities").select("title, company").eq("id", id).maybeSingle();
  if (!data) return { title: "Opportunity" };
  return {
    title: `${data.title} at ${data.company}`,
    description: `View ${data.title} on CareerNest.`,
  };
}

export default async function OpportunityDetailPage({ params }: { params: Params }) {
  const { id } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: opportunity } = await supabase
    .from("opportunities")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (!opportunity) notFound();

  let saved = false;
  let applied = false;
  let resumeUrl: string | null = null;

  if (user) {
    const [{ data: savedRow }, { data: application }, { data: profile }] = await Promise.all([
      supabase
        .from("saved_opportunities")
        .select("id")
        .eq("user_id", user.id)
        .eq("opportunity_id", id)
        .maybeSingle(),
      supabase
        .from("applications")
        .select("id")
        .eq("user_id", user.id)
        .eq("opportunity_id", id)
        .maybeSingle(),
      supabase.from("profiles").select("resume_url").eq("id", user.id).maybeSingle(),
    ]);
    saved = Boolean(savedRow);
    applied = Boolean(application);
    resumeUrl = profile?.resume_url ?? null;
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.4fr_0.8fr]">
      <article className="rounded-[2rem] border border-line bg-white/75 p-8">
        <TypeBadge type={opportunity.type} />
        <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          {opportunity.title}
        </h1>
        <p className="mt-2 text-lg text-muted">{opportunity.company}</p>

        <div className="mt-6 flex flex-wrap gap-2 text-sm text-muted">
          <span className="rounded-lg bg-mist px-3 py-1.5">
            {TYPE_LABELS[opportunity.type]}
          </span>
          <span className="rounded-lg bg-mist px-3 py-1.5">
            {LOCATION_LABELS[opportunity.location_type]}
            {opportunity.location ? ` · ${opportunity.location}` : ""}
          </span>
          <span className="rounded-lg bg-mist px-3 py-1.5">
            {formatCompensation(
              opportunity.salary_min,
              opportunity.salary_max,
              opportunity.currency,
              opportunity.type,
            )}
          </span>
          {opportunity.application_deadline ? (
            <span className="rounded-lg bg-mist px-3 py-1.5">
              Deadline {formatDate(opportunity.application_deadline)}
            </span>
          ) : null}
        </div>

        <div className="prose prose-neutral mt-8 max-w-none">
          <h2 className="text-xl font-semibold text-ink">About the opportunity</h2>
          <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-muted">
            {opportunity.description}
          </p>
        </div>

        {opportunity.skills?.length ? (
          <div className="mt-8">
            <h2 className="text-xl font-semibold text-ink">Skills</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {opportunity.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg border border-line px-3 py-1 text-sm font-medium text-ink-soft"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ) : null}

        {opportunity.type === "hackathon" ? (
          <div className="mt-8 rounded-2xl bg-foam/70 p-4 text-sm text-ink-soft">
            <p>
              <span className="font-semibold">Starts:</span> {formatDate(opportunity.starts_at)}
            </p>
            <p className="mt-1">
              <span className="font-semibold">Ends:</span> {formatDate(opportunity.ends_at)}
            </p>
          </div>
        ) : null}
      </article>

      <aside className="space-y-4">
        <div className="rounded-[2rem] border border-line bg-white/80 p-6">
          <h2 className="text-lg font-semibold text-ink">Take action</h2>
          <p className="mt-1 text-sm text-muted">Save or apply through CareerNest.</p>
          <div className="mt-4">
            <SaveButton
              opportunityId={opportunity.id}
              initiallySaved={saved}
              userId={user?.id ?? null}
            />
          </div>
          {opportunity.application_url ? (
            <a
              href={opportunity.application_url}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex text-sm font-semibold text-forest hover:underline"
            >
              Open external listing
            </a>
          ) : null}
        </div>

        <div className="rounded-[2rem] border border-line bg-white/80 p-6">
          <h2 className="text-lg font-semibold text-ink">Apply</h2>
          <div className="mt-4">
            <ApplyForm
              opportunityId={opportunity.id}
              userId={user?.id ?? null}
              alreadyApplied={applied}
              resumeUrl={resumeUrl}
            />
          </div>
        </div>
      </aside>
    </div>
  );
}
