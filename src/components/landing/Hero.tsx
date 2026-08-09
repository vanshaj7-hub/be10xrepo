"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ButtonLink } from "@/components/ui/Button";
import { HERO_IMAGE, SITE } from "@/lib/constants";

export function Hero() {
  return (
    <section className="relative min-h-[100svh] overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={HERO_IMAGE}
          alt="Students collaborating in a bright workspace"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/88 via-ink/70 to-ink/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-ink/20" />
      </div>

      <div className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-4 pb-20 pt-28 sm:px-6 md:justify-center md:pb-24">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl md:text-6xl"
        >
          {SITE.name}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08 }}
          className="mt-4 max-w-2xl text-balance text-2xl font-medium tracking-tight text-white/95 sm:text-3xl md:text-4xl"
        >
          {SITE.tagline}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.16 }}
          className="mt-4 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg"
        >
          Discover internships, full-time jobs, freelance gigs, and hackathons — curated for
          students who want momentum without the noise.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.24 }}
          className="mt-8 flex flex-wrap gap-3"
        >
          <ButtonLink
            href="/auth/signup"
            size="lg"
            variant="secondary"
            className="border-transparent bg-white text-ink shadow-[0_10px_30px_rgba(0,0,0,0.2)] hover:bg-foam hover:border-transparent"
          >
            Start exploring
          </ButtonLink>
          <ButtonLink
            href="/opportunities"
            size="lg"
            variant="ghost"
            className="border border-white/35 bg-white/10 text-white hover:bg-white/20 hover:text-white"
          >
            Browse opportunities
          </ButtonLink>
        </motion.div>
      </div>
    </section>
  );
}
