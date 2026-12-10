"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
  useVelocity,
  useAnimationFrame,
} from "framer-motion";

interface VelocityRowProps {
  items: string[];
  baseVelocity?: number;
  className?: string;
}

function wrapValue(min: number, max: number, v: number) {
  const rangeSize = max - min;
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
}

function VelocityRow({ items, baseVelocity = -18, className = "" }: VelocityRowProps) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 350,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 4], {
    clamp: false,
  });

  const directionFactor = useRef<number>(1);
  const x = useTransform(baseX, (v) => `${wrapValue(-50, 0, v)}%`);

  useAnimationFrame((_t, delta) => {
    let moveBy = directionFactor.current * baseVelocity * (delta / 1000);
    const vf = velocityFactor.get();
    if (vf < 0) directionFactor.current = -1;
    else if (vf > 0) directionFactor.current = 1;
    moveBy += directionFactor.current * moveBy * vf * 0.65;
    baseX.set(baseX.get() + moveBy);
  });

  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div className="overflow-hidden whitespace-nowrap flex">
      <motion.div style={{ x }} className={`flex items-center shrink-0 ${className}`}>
        {repeated.map((label, idx) => (
          <span key={idx} className="inline-flex items-center mx-6 sm:mx-8">
            <span>{label}</span>
            <span className="ml-12 sm:ml-16 w-1.5 h-1.5 rounded-full bg-terracotta/50" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}

interface ScrollVelocityProps {
  topRow: string[];
  bottomRow: string[];
}

export function ScrollVelocity({ topRow, bottomRow }: ScrollVelocityProps) {
  return (
    <div className="py-6 sm:py-8 border-y border-espresso/10 bg-cream/65 space-y-3 select-none overflow-hidden">
      <VelocityRow
        items={topRow}
        baseVelocity={-2.2}
        className="font-display text-3xl sm:text-5xl font-light tracking-wide text-espresso/85"
      />
      <VelocityRow
        items={bottomRow}
        baseVelocity={2.2}
        className="text-[11px] uppercase tracking-[0.34em] text-terracotta/85"
      />
    </div>
  );
}

