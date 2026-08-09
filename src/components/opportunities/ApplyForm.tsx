"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Label, Textarea } from "@/components/ui/Input";
import { createClient } from "@/lib/supabase/client";

export function ApplyForm({
  opportunityId,
  userId,
  alreadyApplied,
  resumeUrl,
}: {
  opportunityId: string;
  userId: string | null;
  alreadyApplied: boolean;
  resumeUrl: string | null;
}) {
  const router = useRouter();
  const [coverLetter, setCoverLetter] = useState("");
  const [message, setMessage] = useState<string | null>(
    alreadyApplied ? "You have already applied to this opportunity." : null,
  );
  const [pending, startTransition] = useTransition();

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!userId) {
      router.push(`/auth/login?next=/opportunities/${opportunityId}`);
      return;
    }

    startTransition(async () => {
      const supabase = createClient();
      const { error } = await supabase.from("applications").insert({
        user_id: userId,
        opportunity_id: opportunityId,
        cover_letter: coverLetter.trim() || null,
        resume_url: resumeUrl,
        status: "pending",
      });

      if (error) {
        setMessage(error.message.includes("duplicate")
          ? "You have already applied to this opportunity."
          : error.message);
        return;
      }

      setMessage("Application submitted to CareerNest.");
      router.refresh();
    });
  }

  if (alreadyApplied) {
    return (
      <div className="rounded-2xl border border-line bg-foam/60 p-4 text-sm text-forest">
        {message}
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div>
        <Label htmlFor="cover">Cover note</Label>
        <Textarea
          id="cover"
          value={coverLetter}
          onChange={(e) => setCoverLetter(e.target.value)}
          placeholder="Share why you are a strong fit..."
          required
          minLength={20}
        />
      </div>
      <p className="text-xs text-muted">
        {resumeUrl
          ? "Your profile resume will be attached."
          : "Tip: upload a resume on your profile before applying."}
      </p>
      <Button type="submit" disabled={pending} className="w-full sm:w-auto">
        {pending ? "Submitting..." : "Apply with CareerNest"}
      </Button>
      {message ? <p className="text-sm text-forest">{message}</p> : null}
    </form>
  );
}
