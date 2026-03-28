"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ParallaxImage } from "@/components/ui/parallax-image";

interface ImageBreakProps {
  src: string;
  alt: string;
}

export function ImageBreak({ src, alt }: ImageBreakProps) {
  const rm = useReducedMotion();

  return (
    <motion.section
      initial={rm ? false : { opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="overflow-hidden relative my-4 max-w-5xl mx-auto"
    >
      <ParallaxImage
        src={src}
        alt={alt}
        width={1000}
        height={667}
        speed={0.05}
        className="img-vignette"
      />
    </motion.section>
  );
}
