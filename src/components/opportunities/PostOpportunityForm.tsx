"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Input, Label, Select, Textarea } from "@/components/ui/Input";
import { createClient } from "@/lib/supabase/client";
import type { LocationType, OpportunityType } from "@/types/database.types";

export function PostOpportunityForm({ userId }: { userId: string }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);

    startTransition(async () => {
      setError(null);
      const supabase = createClient();
      const skills = String(form.get("skills") || "")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);

      const salaryMin = form.get("salary_min") ? Number(form.get("salary_min")) : null;
      const salaryMax = form.get("salary_max") ? Number(form.get("salary_max")) : null;

      const { data, error: insertError } = await supabase
        .from("opportunities")
        .insert({
          title: String(form.get("title")),
          company: String(form.get("company")),
          description: String(form.get("description")),
          type: String(form.get("type")) as OpportunityType,
          location: String(form.get("location") || "") || null,
          location_type: String(form.get("location_type")) as LocationType,
          salary_min: salaryMin,
          salary_max: salaryMax,
          currency: String(form.get("currency") || "USD"),
          skills,
          application_url: String(form.get("application_url") || "") || null,
          application_deadline: String(form.get("application_deadline") || "") || null,
          starts_at: String(form.get("starts_at") || "") || null,
          ends_at: String(form.get("ends_at") || "") || null,
          posted_by: userId,
          is_active: true,
        })
        .select("id")
        .single();

      if (insertError || !data) {
        setError(insertError?.message ?? "Unable to create opportunity.");
        return;
      }

      router.push(`/opportunities/${data.id}`);
      router.refresh();
    });
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="title">Title</Label>
          <Input id="title" name="title" required placeholder="Software Engineering Intern" />
        </div>
        <div>
          <Label htmlFor="company">Company</Label>
          <Input id="company" name="company" required placeholder="CareerNest Labs" />
        </div>
      </div>

      <div>
        <Label htmlFor="description">Description</Label>
        <Textarea id="description" name="description" required minLength={40} />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <Label htmlFor="type">Type</Label>
          <Select id="type" name="type" defaultValue="internship" required>
            <option value="internship">Internship</option>
            <option value="full-time">Full-time</option>
            <option value="freelance">Freelance</option>
            <option value="hackathon">Hackathon</option>
          </Select>
        </div>
        <div>
          <Label htmlFor="location_type">Location type</Label>
          <Select id="location_type" name="location_type" defaultValue="remote" required>
            <option value="remote">Remote</option>
            <option value="hybrid">Hybrid</option>
            <option value="onsite">On-site</option>
          </Select>
        </div>
        <div>
          <Label htmlFor="location">Location</Label>
          <Input id="location" name="location" placeholder="Remote / City" />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <Label htmlFor="salary_min">Comp min</Label>
          <Input id="salary_min" name="salary_min" type="number" min={0} />
        </div>
        <div>
          <Label htmlFor="salary_max">Comp max</Label>
          <Input id="salary_max" name="salary_max" type="number" min={0} />
        </div>
        <div>
          <Label htmlFor="currency">Currency</Label>
          <Input id="currency" name="currency" defaultValue="USD" />
        </div>
      </div>

      <div>
        <Label htmlFor="skills">Skills (comma separated)</Label>
        <Input id="skills" name="skills" placeholder="React, TypeScript, SQL" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="application_deadline">Application deadline</Label>
          <Input id="application_deadline" name="application_deadline" type="datetime-local" />
        </div>
        <div>
          <Label htmlFor="application_url">External apply URL</Label>
          <Input id="application_url" name="application_url" type="url" placeholder="https://" />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="starts_at">Starts (hackathons)</Label>
          <Input id="starts_at" name="starts_at" type="datetime-local" />
        </div>
        <div>
          <Label htmlFor="ends_at">Ends (hackathons)</Label>
          <Input id="ends_at" name="ends_at" type="datetime-local" />
        </div>
      </div>

      {error ? <p className="text-sm text-clay">{error}</p> : null}

      <Button type="submit" disabled={pending}>
        {pending ? "Publishing..." : "Publish on CareerNest"}
      </Button>
    </form>
  );
}
