"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Input, Label, Textarea } from "@/components/ui/Input";
import { createClient } from "@/lib/supabase/client";
import type { Profile } from "@/types/database.types";

export function ProfileForm({ profile }: { profile: Profile }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [resumeUrl, setResumeUrl] = useState(profile.resume_url);
  const [avatarUrl, setAvatarUrl] = useState(profile.avatar_url);

  async function uploadFile(file: File, bucket: "avatars" | "resumes") {
    const supabase = createClient();
    const ext = file.name.split(".").pop();
    const path = `${profile.id}/${Date.now()}.${ext}`;
    const { error: uploadError } = await supabase.storage.from(bucket).upload(path, file, {
      upsert: true,
    });
    if (uploadError) throw uploadError;

    if (bucket === "avatars") {
      const { data } = supabase.storage.from(bucket).getPublicUrl(path);
      return data.publicUrl;
    }

    const { data, error: signedError } = await supabase.storage
      .from(bucket)
      .createSignedUrl(path, 60 * 60 * 24 * 365);
    if (signedError || !data) throw signedError ?? new Error("Unable to create resume URL");
    return data.signedUrl;
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);

    startTransition(async () => {
      setError(null);
      setMessage(null);
      try {
        const supabase = createClient();
        const avatarFile = form.get("avatar") as File | null;
        const resumeFile = form.get("resume") as File | null;
        let nextAvatar = avatarUrl;
        let nextResume = resumeUrl;

        if (avatarFile && avatarFile.size > 0) {
          nextAvatar = await uploadFile(avatarFile, "avatars");
          setAvatarUrl(nextAvatar);
        }
        if (resumeFile && resumeFile.size > 0) {
          nextResume = await uploadFile(resumeFile, "resumes");
          setResumeUrl(nextResume);
        }

        const skills = String(form.get("skills") || "")
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean);

        const { error: updateError } = await supabase
          .from("profiles")
          .update({
            full_name: String(form.get("full_name") || "") || null,
            headline: String(form.get("headline") || "") || null,
            bio: String(form.get("bio") || "") || null,
            location: String(form.get("location") || "") || null,
            university: String(form.get("university") || "") || null,
            graduation_year: form.get("graduation_year")
              ? Number(form.get("graduation_year"))
              : null,
            linkedin_url: String(form.get("linkedin_url") || "") || null,
            github_url: String(form.get("github_url") || "") || null,
            portfolio_url: String(form.get("portfolio_url") || "") || null,
            skills,
            avatar_url: nextAvatar,
            resume_url: nextResume,
          })
          .eq("id", profile.id);

        if (updateError) {
          setError(updateError.message);
          return;
        }

        setMessage("CareerNest profile updated.");
        router.refresh();
      } catch (err) {
        setError(err instanceof Error ? err.message : "Update failed");
      }
    });
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="full_name">Full name</Label>
          <Input id="full_name" name="full_name" defaultValue={profile.full_name ?? ""} />
        </div>
        <div>
          <Label htmlFor="headline">Headline</Label>
          <Input
            id="headline"
            name="headline"
            defaultValue={profile.headline ?? ""}
            placeholder="CS student · aspiring product engineer"
          />
        </div>
      </div>

      <div>
        <Label htmlFor="bio">Bio</Label>
        <Textarea id="bio" name="bio" defaultValue={profile.bio ?? ""} />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <Label htmlFor="university">University</Label>
          <Input id="university" name="university" defaultValue={profile.university ?? ""} />
        </div>
        <div>
          <Label htmlFor="graduation_year">Graduation year</Label>
          <Input
            id="graduation_year"
            name="graduation_year"
            type="number"
            defaultValue={profile.graduation_year ?? ""}
          />
        </div>
        <div>
          <Label htmlFor="location">Location</Label>
          <Input id="location" name="location" defaultValue={profile.location ?? ""} />
        </div>
      </div>

      <div>
        <Label htmlFor="skills">Skills (comma separated)</Label>
        <Input id="skills" name="skills" defaultValue={(profile.skills || []).join(", ")} />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <Label htmlFor="linkedin_url">LinkedIn</Label>
          <Input id="linkedin_url" name="linkedin_url" defaultValue={profile.linkedin_url ?? ""} />
        </div>
        <div>
          <Label htmlFor="github_url">GitHub</Label>
          <Input id="github_url" name="github_url" defaultValue={profile.github_url ?? ""} />
        </div>
        <div>
          <Label htmlFor="portfolio_url">Portfolio</Label>
          <Input id="portfolio_url" name="portfolio_url" defaultValue={profile.portfolio_url ?? ""} />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="avatar">Avatar image</Label>
          <Input id="avatar" name="avatar" type="file" accept="image/*" />
        </div>
        <div>
          <Label htmlFor="resume">Resume (PDF)</Label>
          <Input id="resume" name="resume" type="file" accept=".pdf,.doc,.docx" />
          {resumeUrl ? (
            <a href={resumeUrl} target="_blank" rel="noreferrer" className="mt-1 block text-xs text-forest">
              Current resume
            </a>
          ) : null}
        </div>
      </div>

      {error ? <p className="text-sm text-clay">{error}</p> : null}
      {message ? <p className="text-sm text-forest">{message}</p> : null}

      <Button type="submit" disabled={pending}>
        {pending ? "Saving..." : "Save CareerNest profile"}
      </Button>
    </form>
  );
}
