"use client";

import { useEffect, useState } from "react";
import { LAUNCH_DATE } from "@/lib/config";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export function LaunchCountdown({ className = "" }: { className?: string }) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);
  const [launched, setLaunched] = useState(false);

  useEffect(() => {
    const calc = () => {
      const diff = LAUNCH_DATE.getTime() - Date.now();
      if (diff <= 0) {
        setLaunched(true);
        return;
      }
      setTimeLeft({
        days: Math.floor(diff / 86_400_000),
        hours: Math.floor((diff % 86_400_000) / 3_600_000),
        minutes: Math.floor((diff % 3_600_000) / 60_000),
        seconds: Math.floor((diff % 60_000) / 1_000),
      });
    };

    calc();
    const interval = setInterval(calc, 1_000);
    return () => clearInterval(interval);
  }, []);

  if (launched) {
    return (
      <div className={`text-center ${className}`}>
        <p className="font-display text-2xl sm:text-3xl md:text-4xl text-gradient-gold uppercase tracking-wider animate-rune-glow">
          Fate Has Arrived
        </p>
      </div>
    );
  }

  if (!timeLeft) return null;

  const segments = [
    { value: timeLeft.days, label: "Days" },
    { value: timeLeft.hours, label: "Hours" },
    { value: timeLeft.minutes, label: "Min" },
    { value: timeLeft.seconds, label: "Sec" },
  ];

  return (
    <div className={`flex items-center justify-center gap-3 sm:gap-5 ${className}`}>
      {segments.map((seg, i) => (
        <div key={seg.label} className="flex items-center gap-3 sm:gap-5">
          <div className="flex flex-col items-center">
            <span className="font-display text-3xl sm:text-4xl md:text-5xl text-gradient-gold tabular-nums leading-none">
              {String(seg.value).padStart(2, "0")}
            </span>
            <span className="font-sans text-[9px] text-text-muted tracking-widest uppercase mt-1">
              {seg.label}
            </span>
          </div>
          {i < segments.length - 1 && (
            <span className="font-display text-2xl sm:text-3xl text-text-muted/30 -mt-4">:</span>
          )}
        </div>
      ))}
    </div>
  );
}
