"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ParallaxImage } from "@/components/ui/parallax-image";

export function Banner() {
  const rm = useReducedMotion();

  return (
    <motion.section
      initial={rm ? false : { opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="overflow-hidden relative"
    >
      <ParallaxImage
        src="/images/banner.jpeg"
        alt="Traveler gazing at the stars"
        width={1200}
        height={400}
        speed={0.06}
        className="img-vignette"
      />

    </motion.section>
  );
}
