"use client";

import { motion, useReducedMotion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

const TENETS = [
  "We trust the path we cannot see.",
  "Diamond hands are written in the stars.",
  "We gather the lost and light their way.",
  "The cosmos rewards those who endure.",
  "No traveler walks this road alone.",
];

function AnimatedCreedNumber({ value, delay }: { value: number; delay: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const timeout = setTimeout(() => {
      const duration = 800;
      const start = performance.now();
      const step = (now: number) => {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplay(Math.round(eased * value));
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, delay * 1000);
    return () => clearTimeout(timeout);
  }, [inView, value, delay]);

  return (
    <span ref={ref} className="font-display text-5xl sm:text-6xl text-ethereal/30 leading-none select-none block mb-4 tabular-nums">
      {String(display).padStart(2, "0")}
    </span>
  );
}

export function TheCreed() {
  const rm = useReducedMotion();

  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8 md:gap-12 py-16 sm:py-24 px-4">
      {TENETS.map((tenet, i) => (
        <motion.div
          key={i}
          initial={rm ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: i * 0.06 }}
        >
          <AnimatedCreedNumber value={i + 1} delay={i * 0.1} />
          <p className="font-body italic text-base sm:text-lg text-text-primary">
            {tenet}
          </p>
        </motion.div>
      ))}
    </section>
  );
}
