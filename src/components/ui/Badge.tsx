import { cn } from "@/lib/utils";
import type { OpportunityType, ApplicationStatus } from "@/types/database.types";

const typeStyles: Record<OpportunityType, string> = {
  internship: "bg-foam text-forest",
  "full-time": "bg-[#e8eef8] text-[#274a7a]",
  freelance: "bg-[#f8efe6] text-[#8a4f2a]",
  hackathon: "bg-[#efe8f6] text-[#5b3d7a]",
};

const statusStyles: Record<ApplicationStatus, string> = {
  pending: "bg-foam text-forest",
  reviewed: "bg-[#e8eef8] text-[#274a7a]",
  accepted: "bg-[#e7f6ea] text-[#1f6b3a]",
  rejected: "bg-[#f8e8e6] text-[#8a3a2a]",
  withdrawn: "bg-[#f0f0f0] text-[#555]",
};

export function Badge({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-lg px-2.5 py-1 text-xs font-semibold tracking-wide",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function TypeBadge({ type }: { type: OpportunityType }) {
  return <Badge className={typeStyles[type]}>{type.replace("-", " ")}</Badge>;
}

export function StatusBadge({ status }: { status: ApplicationStatus }) {
  return <Badge className={statusStyles[status]}>{status}</Badge>;
}
