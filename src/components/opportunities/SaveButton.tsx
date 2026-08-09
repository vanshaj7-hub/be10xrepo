"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { createClient } from "@/lib/supabase/client";

export function SaveButton({
  opportunityId,
  initiallySaved,
  userId,
}: {
  opportunityId: string;
  initiallySaved: boolean;
  userId: string | null;
}) {
  const router = useRouter();
  const [saved, setSaved] = useState(initiallySaved);
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function toggle() {
    if (!userId) {
      router.push(`/auth/login?next=/opportunities/${opportunityId}`);
      return;
    }

    startTransition(async () => {
      setError(null);
      const supabase = createClient();
      if (saved) {
        const { error: delError } = await supabase
          .from("saved_opportunities")
          .delete()
          .eq("user_id", userId)
          .eq("opportunity_id", opportunityId);
        if (delError) {
          setError(delError.message);
          return;
        }
        setSaved(false);
      } else {
        const { error: insertError } = await supabase.from("saved_opportunities").insert({
          user_id: userId,
          opportunity_id: opportunityId,
        });
        if (insertError) {
          setError(insertError.message);
          return;
        }
        setSaved(true);
      }
      router.refresh();
    });
  }

  return (
    <div>
      <Button
        type="button"
        variant={saved ? "secondary" : "primary"}
        onClick={toggle}
        disabled={pending}
      >
        {saved ? "Saved" : "Save"}
      </Button>
      {error ? <p className="mt-2 text-sm text-clay">{error}</p> : null}
    </div>
  );
}
