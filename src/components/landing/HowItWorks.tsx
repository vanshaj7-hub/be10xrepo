"use client";

import { motion } from "framer-motion";

const steps = [
  {
    title: "Create your nest",
    copy: "Sign up, add skills, upload a resume, and set the kind of work you want.",
  },
  {
    title: "Browse with focus",
    copy: "Filter by internships, jobs, freelance, or hackathons — save what resonates.",
  },
  {
    title: "Apply in one flow",
    copy: "Track applications, deadlines, and next steps without spreadsheet chaos.",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="border-y border-line/80 bg-white/45 py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-forest">
            How it works
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Simple by design.
          </h2>
          <p className="mt-3 text-muted">
            CareerNest is built for students who want clarity — not another crowded job board.
          </p>
        </div>

        <ol className="mt-12 grid gap-8 md:grid-cols-3">
          {steps.map((step, index) => (
            <motion.li
              key={step.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="relative"
            >
              <span className="font-display text-5xl font-semibold text-forest/20">
                0{index + 1}
              </span>
              <h3 className="mt-2 text-xl font-semibold tracking-tight text-ink">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{step.copy}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
