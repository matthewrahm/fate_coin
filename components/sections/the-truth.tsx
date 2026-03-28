"use client";

import { motion, useReducedMotion } from "framer-motion";

const LINES = [
  "You survived the rugs.",
  "You held through the silence.",
  "You were forged in the dark.",
];

export function TheTruth() {
  const rm = useReducedMotion();

  return (
    <section className="py-16 sm:py-24 px-4">
      <div className="max-w-3xl mx-auto space-y-12">
        {/* Opening */}
        <motion.p
          initial={rm ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-body italic text-xl sm:text-2xl md:text-3xl text-text-primary leading-relaxed"
        >
          Every memecoin tells you to believe. To hope. To imagine a future that
          probably won&rsquo;t come.
        </motion.p>

        <motion.p
          initial={rm ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-body text-lg sm:text-xl text-text-secondary leading-relaxed"
        >
          But what if the future was already written? What if the coin you were
          meant to find wasn&rsquo;t the one that shouted the loudest &mdash; but
          the one that whispered to you in the dark?
        </motion.p>

        {/* The turn */}
        <motion.div
          initial={rm ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="w-16 h-px bg-gradient-to-r from-transparent via-border to-transparent mx-auto"
        />

        <motion.p
          initial={rm ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-display text-3xl sm:text-4xl md:text-5xl text-gradient uppercase tracking-tight text-center"
        >
          This is not another promise. This is a prophecy.
        </motion.p>

        {/* Staccato lines */}
        <div className="space-y-3 text-center">
          {LINES.map((line, i) => (
            <motion.p
              key={line}
              initial={rm ? false : { opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="font-body italic text-lg sm:text-xl text-text-primary"
            >
              {line}
            </motion.p>
          ))}
        </div>

        <motion.div
          initial={rm ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="w-16 h-px bg-gradient-to-r from-transparent via-border to-transparent mx-auto"
        />

        {/* Closing */}
        <motion.p
          initial={rm ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-body text-lg sm:text-xl text-text-secondary leading-relaxed text-center"
        >
          Every loss. Every betrayal. Every night you almost walked away. It was
          all preparation.
        </motion.p>

        <motion.p
          initial={rm ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-display text-2xl sm:text-3xl md:text-4xl text-gradient-gold uppercase tracking-tight text-center"
        >
          Fate does not make mistakes.
        </motion.p>
      </div>
    </section>
  );
}
