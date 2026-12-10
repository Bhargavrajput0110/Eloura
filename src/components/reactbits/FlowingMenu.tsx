"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export interface FlowingMenuItem {
  link: string;
  text: string;
  subtitle: string;
  image: string;
  indexLabel: string;
}

function FlowingRow({ item }: { item: FlowingMenuItem }) {
  const [hovered, setHovered] = useState(false);
  const [enterFrom, setEnterFrom] = useState<"top" | "bottom">("bottom");

  function detectEdge(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const midY = rect.top + rect.height / 2;
    return e.clientY < midY ? "top" : "bottom";
  }

  return (
    <div
      onMouseEnter={(e) => {
        setEnterFrom(detectEdge(e));
        setHovered(true);
      }}
      onMouseLeave={(e) => {
        setEnterFrom(detectEdge(e));
        setHovered(false);
      }}
      className="relative overflow-hidden border-b border-cream/15 first:border-t"
    >
      <Link
        href={item.link}
        className="relative z-10 flex items-center justify-between px-6 sm:px-12 py-8 sm:py-11 text-cream transition-opacity duration-300"
      >
        <div className="flex items-baseline gap-5 sm:gap-8">
          <span className="text-[10px] uppercase tracking-[0.28em] text-champagne">
            {item.indexLabel}
          </span>
          <span className="font-display text-3xl sm:text-6xl font-light tracking-tight">
            {item.text}
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span className="hidden md:inline text-xs uppercase tracking-[0.22em] text-cream/65">
            {item.subtitle}
          </span>
          <ArrowUpRight className="w-5 h-5 text-blush" />
        </div>
      </Link>

      {/* Fluid Edge-Aware Marquee Overlay (React Bits FlowingMenu) */}
      <motion.div
        initial={false}
        animate={{
          y: hovered ? "0%" : enterFrom === "top" ? "-101%" : "101%",
        }}
        transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-0 z-20 bg-cream text-burgundy flex items-center overflow-hidden"
      >
        <div className="animate-flowing items-center">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="inline-flex items-center shrink-0">
              <span className="font-display italic text-3xl sm:text-5xl text-burgundy mx-6">
                {item.text}
              </span>
              <span className="w-28 sm:w-36 h-14 sm:h-16 rounded-full overflow-hidden inline-block border border-burgundy/15 shadow-sm">
                <img
                  src={item.image}
                  alt={item.text}
                  className="w-full h-full object-cover"
                />
              </span>
              <span className="text-[10px] uppercase tracking-[0.26em] text-terracotta mx-6">
                {item.subtitle}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

export function FlowingMenu({ items }: { items: FlowingMenuItem[] }) {
  return (
    <div className="w-full">
      {items.map((item) => (
        <FlowingRow key={item.text} item={item} />
      ))}
    </div>
  );
}

