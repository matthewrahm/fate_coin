"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Wallet, ArrowRightLeft, Coins, Shield } from "lucide-react";
import { type ElementType } from "react";

interface Step {
  icon: ElementType;
  title: string;
  subtitle: string;
  body: string;
}

const STEPS: Step[] = [
  {
    icon: Wallet,
    title: "Summon Your Wallet",
    subtitle: "Step I",
    body: "Download Phantom or any Solana wallet. This is your vessel for the journey ahead.",
  },
  {
    icon: Coins,
    title: "Gather Your SOL",
    subtitle: "Step II",
    body: "Acquire SOL from any exchange and send it to your wallet. The offering that opens the gate.",
  },
  {
    icon: ArrowRightLeft,
    title: "Enter the Portal",
    subtitle: "Step III",
    body: "Visit pump.fun or Jupiter. Paste the $FATE contract address and swap your SOL.",
  },
  {
    icon: Shield,
    title: "Hold Your Ground",
    subtitle: "Step IV",
    body: "The fated do not waver. Your $FATE is now sealed — trust the path.",
  },
];

export function HowToBuy() {
  const rm = useReducedMotion();

  return (
    <section className="py-16 sm:py-24 px-4">
      <motion.h2
        initial={rm ? false : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="font-display text-4xl sm:text-5xl md:text-6xl text-gradient uppercase tracking-tight text-center mb-4"
      >
        How to Buy
      </motion.h2>
      <motion.p
        initial={rm ? false : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="font-body italic text-lg text-text-secondary text-center mb-16"
      >
        Four steps to seal your fate.
      </motion.p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
        {STEPS.map((step, i) => {
          const Icon = step.icon;
          return (
            <motion.div
              key={step.title}
              initial={rm ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative surface-card p-6 sm:p-8 group"
            >
              {/* Step number watermark */}
              <span className="absolute top-3 right-4 font-display text-5xl text-white/[0.06] leading-none select-none pointer-events-none" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>

              <div className="w-10 h-10 rounded-lg bg-ethereal/10 border border-ethereal/20 flex items-center justify-center mb-5">
                <Icon className="w-5 h-5 text-ethereal" />
              </div>

              <p className="font-sans text-[10px] text-text-muted tracking-widest uppercase mb-2">
                {step.subtitle}
              </p>
              <h3 className="font-display text-xl sm:text-2xl text-gradient uppercase leading-tight mb-3">
                {step.title}
              </h3>
              <p className="font-body italic text-sm text-text-secondary leading-relaxed">
                {step.body}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
