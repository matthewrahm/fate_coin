"use client";

import { motion, useReducedMotion } from "framer-motion";

interface SectionDividerProps {
  rune: string;
  label: string;
}

export function SectionDivider({ rune, label }: SectionDividerProps) {
  const rm = useReducedMotion();

  return (
    <motion.div
      initial={rm ? false : { opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="section-divider"
      aria-hidden="true"
    >
      <span>
        {rune} &middot; {label}
      </span>
    </motion.div>
  );
}
