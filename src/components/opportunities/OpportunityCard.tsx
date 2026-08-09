import Link from "next/link";
import { TypeBadge } from "@/components/ui/Badge";
import {
  daysUntil,
  formatCompensation,
  formatDate,
  LOCATION_LABELS,
} from "@/lib/utils";
import type { Opportunity } from "@/types/database.types";

export function OpportunityCard({
  opportunity,
  saved,
}: {
  opportunity: Opportunity;
  saved?: boolean;
}) {
  const deadlineDays = daysUntil(opportunity.application_deadline);

  return (
    <Link
      href={`/opportunities/${opportunity.id}`}
      className="group block rounded-3xl border border-line bg-white/75 p-5 transition hover:-translate-y-0.5 hover:border-mint hover:shadow-[0_18px_36px_rgba(22,51,46,0.08)]"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <TypeBadge type={opportunity.type} />
          <h3 className="mt-3 text-lg font-semibold tracking-tight text-ink group-hover:text-forest">
            {opportunity.title}
          </h3>
          <p className="mt-1 text-sm text-muted">{opportunity.company}</p>
        </div>
        {saved ? (
          <span className="rounded-lg bg-foam px-2 py-1 text-xs font-semibold text-forest">
            Saved
          </span>
        ) : null}
      </div>

      <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted">
        {opportunity.description}
      </p>

      <div className="mt-4 flex flex-wrap gap-2 text-xs text-muted">
        <span className="rounded-lg bg-mist px-2.5 py-1">
          {LOCATION_LABELS[opportunity.location_type]}
          {opportunity.location ? ` · ${opportunity.location}` : ""}
        </span>
        <span className="rounded-lg bg-mist px-2.5 py-1">
          {formatCompensation(
            opportunity.salary_min,
            opportunity.salary_max,
            opportunity.currency,
            opportunity.type,
          )}
        </span>
        {opportunity.application_deadline ? (
          <span className="rounded-lg bg-mist px-2.5 py-1">
            Due {formatDate(opportunity.application_deadline)}
            {deadlineDays != null && deadlineDays >= 0 ? ` · ${deadlineDays}d` : ""}
          </span>
        ) : null}
      </div>

      {opportunity.skills?.length ? (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {opportunity.skills.slice(0, 4).map((skill) => (
            <span
              key={skill}
              className="rounded-md border border-line px-2 py-0.5 text-[11px] font-medium text-ink-soft"
            >
              {skill}
            </span>
          ))}
        </div>
      ) : null}
    </Link>
  );
}
