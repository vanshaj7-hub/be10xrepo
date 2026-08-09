"use client";

import { motion } from "framer-motion";
import { ButtonLink } from "@/components/ui/Button";

export function CtaBand() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden rounded-[2rem] bg-ink px-8 py-14 text-white sm:px-12"
      >
        <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-mint/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 left-10 h-56 w-56 rounded-full bg-clay/25 blur-3xl" />
        <div className="relative max-w-xl">
          <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Ready to nest your next opportunity?
          </h2>
          <p className="mt-3 text-white/75">
            Join CareerNest and keep internships, jobs, freelance work, and hackathons in one
            premium workspace.
          </p>
          <div className="mt-8">
            <ButtonLink href="/auth/signup" size="lg" className="bg-white text-ink hover:bg-foam">
              Create free account
            </ButtonLink>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
