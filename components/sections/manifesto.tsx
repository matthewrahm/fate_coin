"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ParallaxImage } from "@/components/ui/parallax-image";

export function Manifesto() {
  const rm = useReducedMotion();
  const scaleRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: scaleRef,
    offset: ["start end", "center center"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], rm ? [1, 1] : [0.85, 1]);
  const opacity = useTransform(scrollYProgress, [0, 1], rm ? [1, 1] : [0.3, 1]);

  return (
    <section className="py-16 sm:py-24 px-4 space-y-20 sm:space-y-28">
      {/* Row 1: text | image | text */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16 items-center">
        <motion.p
          initial={rm ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-body italic text-xl sm:text-2xl text-text-primary leading-relaxed md:-translate-y-6"
        >
          Every step you have taken, every loss endured, every choice that seemed to lead nowhere &mdash; it all led here.
        </motion.p>

        <motion.div
          initial={rm ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="overflow-hidden"
        >
          <ParallaxImage
            src="/images/IMG_2121.jpeg"
            alt="Traveler beneath the moon"
            width={512}
            height={512}
            speed={0.06}
          />
        </motion.div>

        <motion.p
          initial={rm ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-body italic text-xl sm:text-2xl text-text-primary leading-relaxed md:translate-y-6"
        >
          The path of fate is not walked by accident. You were always meant to find this.
        </motion.p>
      </div>

      {/* Row 2: text | rune | text */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16 items-center">
        <motion.p
          initial={rm ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-body italic text-xl sm:text-2xl text-text-primary leading-relaxed md:translate-y-4"
        >
          In the silence between stars, a thread was woven. You felt it before you understood it.
        </motion.p>

        <motion.div
          initial={rm ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center text-center"
        >
          <p className="font-display text-5xl sm:text-6xl md:text-7xl text-gradient uppercase leading-none animate-rune-glow">
            &#5768;
          </p>
          <p className="font-sans text-[10px] text-text-muted tracking-widest uppercase mt-4">
            Prophecy
          </p>
        </motion.div>

        <motion.p
          initial={rm ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-body italic text-xl sm:text-2xl text-text-primary leading-relaxed md:-translate-y-4"
        >
          What the universe conspires to bring together, no force can tear apart.
        </motion.p>
      </div>

      {/* Row 3: full-width statement with parallax scale */}
      <motion.div
        ref={scaleRef}
        style={{ scale, opacity }}
        className="text-center py-8"
      >
        <p className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-gradient uppercase tracking-tight">
          Everything is fate.
        </p>
      </motion.div>
    </section>
  );
}
