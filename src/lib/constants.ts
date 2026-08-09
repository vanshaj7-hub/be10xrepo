export const SITE = {
  name: "CareerNest",
  tagline: "Find work that fits your next chapter.",
  description:
    "CareerNest helps students discover internships, full-time roles, freelance gigs, and hackathons in one calm, focused place.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
} as const;

export const HERO_IMAGE =
  "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=2400&q=80";
