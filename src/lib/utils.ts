import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { OpportunityType, LocationType, ApplicationStatus } from "@/types/database.types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const OPPORTUNITY_TYPES: { value: OpportunityType | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "internship", label: "Internships" },
  { value: "full-time", label: "Full-time" },
  { value: "freelance", label: "Freelance" },
  { value: "hackathon", label: "Hackathons" },
];

export const TYPE_LABELS: Record<OpportunityType, string> = {
  internship: "Internship",
  "full-time": "Full-time",
  freelance: "Freelance",
  hackathon: "Hackathon",
};

export const LOCATION_LABELS: Record<LocationType, string> = {
  remote: "Remote",
  onsite: "On-site",
  hybrid: "Hybrid",
};

export const STATUS_LABELS: Record<ApplicationStatus, string> = {
  pending: "Pending",
  reviewed: "Reviewed",
  accepted: "Accepted",
  rejected: "Rejected",
  withdrawn: "Withdrawn",
};

export function formatCompensation(
  min: number | null,
  max: number | null,
  currency: string | null,
  type: OpportunityType,
) {
  if (min == null && max == null) return type === "hackathon" ? "Prize pool TBA" : "Not specified";
  const cur = currency || "USD";
  const isSalary = type === "full-time";
  const fmt = (n: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: cur,
      maximumFractionDigits: 0,
    }).format(n);

  if (min != null && max != null) {
    return isSalary ? `${fmt(min)} – ${fmt(max)}` : `${fmt(min)} – ${fmt(max)}/hr`;
  }
  const value = min ?? max!;
  return isSalary ? fmt(value) : `${fmt(value)}/hr`;
}

export function formatDate(value: string | null) {
  if (!value) return "—";
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(value));
}

export function daysUntil(value: string | null) {
  if (!value) return null;
  const diff = Math.ceil((new Date(value).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
  return diff;
}
