"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const categories = [
  {
    href: "/opportunities?type=internship",
    title: "Internships",
    copy: "Hands-on roles that turn coursework into real product experience.",
    accent: "from-forest to-mint",
  },
  {
    href: "/opportunities?type=full-time",
    title: "Full-time Jobs",
    copy: "Early-career roles with mentorship, ownership, and room to grow.",
    accent: "from-[#274a7a] to-[#5b84b8]",
  },
  {
    href: "/opportunities?type=freelance",
    title: "Freelance",
    copy: "Project-based work that builds portfolio proof and income.",
    accent: "from-[#8a4f2a] to-[#c46b4a]",
  },
  {
    href: "/opportunities?type=hackathon",
    title: "Hackathons",
    copy: "Build fast, meet mentors, and get noticed by hiring teams.",
    accent: "from-[#5b3d7a] to-[#8b6bb0]",
  },
];

export function Discover() {
  return (
    <section id="discover" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-forest">Discover</p>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          Four paths. One nest.
        </h2>
        <p className="mt-3 text-muted">
          CareerNest keeps every opportunity type in one place so you can focus on fit, not
          tabs.
        </p>
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-2">
        {categories.map((item, index) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: index * 0.06 }}
          >
            <Link
              href={item.href}
              className="group block overflow-hidden rounded-3xl border border-line bg-white/70 p-6 transition hover:-translate-y-0.5 hover:border-mint hover:shadow-[0_20px_40px_rgba(22,51,46,0.08)]"
            >
              <div className={`mb-5 h-1.5 w-16 rounded-full bg-gradient-to-r ${item.accent}`} />
              <h3 className="text-xl font-semibold tracking-tight text-ink group-hover:text-forest">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.copy}</p>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
