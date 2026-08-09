"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";
import { OPPORTUNITY_TYPES } from "@/lib/utils";
import { Input, Select } from "@/components/ui/Input";
import { cn } from "@/lib/utils";

export function OpportunityFilters() {
  const router = useRouter();
  const params = useSearchParams();
  const [pending, startTransition] = useTransition();

  const type = params.get("type") ?? "all";
  const q = params.get("q") ?? "";
  const locationType = params.get("location") ?? "all";

  function update(next: Record<string, string>) {
    const sp = new URLSearchParams(params.toString());
    Object.entries(next).forEach(([key, value]) => {
      if (!value || value === "all") sp.delete(key);
      else sp.set(key, value);
    });
    startTransition(() => {
      router.push(`/opportunities?${sp.toString()}`);
    });
  }

  return (
    <div className={cn("space-y-4", pending && "opacity-80")}>
      <div className="flex flex-wrap gap-2">
        {OPPORTUNITY_TYPES.map((item) => (
          <button
            key={item.value}
            type="button"
            onClick={() => update({ type: item.value })}
            className={cn(
              "rounded-xl px-3.5 py-2 text-sm font-semibold transition",
              type === item.value
                ? "bg-forest text-white"
                : "bg-white/80 text-muted border border-line hover:text-ink",
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-[1fr_200px]">
        <Input
          defaultValue={q}
          placeholder="Search title, company, or skill"
          onChange={(e) => {
            const value = e.target.value;
            window.clearTimeout((window as unknown as { __cnTimer?: number }).__cnTimer);
            (window as unknown as { __cnTimer?: number }).__cnTimer = window.setTimeout(() => {
              update({ q: value });
            }, 300);
          }}
        />
        <Select
          value={locationType}
          onChange={(e) => update({ location: e.target.value })}
        >
          <option value="all">Any location type</option>
          <option value="remote">Remote</option>
          <option value="hybrid">Hybrid</option>
          <option value="onsite">On-site</option>
        </Select>
      </div>
    </div>
  );
}
