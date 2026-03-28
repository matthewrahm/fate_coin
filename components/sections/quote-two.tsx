"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ParallaxImage } from "@/components/ui/parallax-image";

export function QuoteTwo() {
  const rm = useReducedMotion();

  return (
    <section className="grid grid-cols-1 md:grid-cols-[1fr_2fr_2fr] gap-12 md:gap-16 items-center py-16 sm:py-24 px-4">
      {/* Left image — hidden on mobile */}
      <motion.div
        initial={rm ? false : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="hidden md:block"
      >
        <ParallaxImage
          src="/images/IMG_2298.jpeg"
          alt="Cloaked traveler in purple fields"
          width={512}
          height={512}
          speed={0.05}
        />
      </motion.div>

      {/* Center image */}
      <motion.div
        initial={rm ? false : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex justify-center"
      >
        <div className="max-w-xs sm:max-w-sm">
          <ParallaxImage
            src="/images/IMG_4231.jpeg"
            alt="Warrior resting beneath the stars"
            width={512}
            height={512}
            speed={0.04}
          />
        </div>
      </motion.div>

      {/* Quote text */}
      <div>
        <motion.p
          initial={rm ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="font-display text-3xl sm:text-4xl md:text-5xl text-gradient uppercase leading-[0.95] tracking-tight"
        >
          A man&rsquo;s character is his fate.
        </motion.p>
        <motion.p
          initial={rm ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="font-sans text-xs text-text-muted tracking-widest uppercase mt-6"
        >
          Heraclitus
        </motion.p>
      </div>
    </section>
  );
}
