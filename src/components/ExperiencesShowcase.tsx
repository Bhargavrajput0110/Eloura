"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { BlurText } from "./reactbits/BlurText";

export interface ExperiencePillar {
  indexLabel: string;
  text: string;
  subtitle: string;
  description: string;
  ctaLabel: string;
  link: string;
  image: string;
}

export function ExperiencesShowcase({
  brandName,
  items,
}: {
  brandName: string;
  items: ExperiencePillar[];
}) {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section className="py-20 sm:py-28 px-5 sm:px-10 bg-sand/55 border-y border-espresso/8">
      <div className="max-w-[1360px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-[10px] uppercase tracking-[0.34em] text-terracotta mb-3">
              Four Chapters at {brandName}
            </p>
            <BlurText
              as="h2"
              text="From morning matcha to midnight suppers."
              className="font-display text-4xl sm:text-6xl font-light text-espresso leading-[1.02]"
            />
          </div>
          <p className="text-xs sm:text-sm text-taupe font-light max-w-xs">
            Four distinct experiences under one crimson canopy — hover or tap any chapter to explore.
          </p>
        </div>

        {/* Interactive Expanding Photo Gallery (Always rich with visible photography, zero empty text rows) */}
        <div className="flex flex-col lg:flex-row gap-4 lg:h-[520px]">
          {items.map((item, idx) => {
            const active = idx === activeIdx;

            return (
              <motion.div
                key={item.text}
                layout
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
                transition={{ type: "spring", stiffness: 240, damping: 28 }}
                className={`relative overflow-hidden rounded-[26px] cursor-pointer group border border-espresso/12 shadow-[0_24px_55px_-28px_rgba(36,22,18,0.38)] ${
                  active
                    ? "lg:flex-[2.4] min-h-[340px] lg:min-h-full"
                    : "lg:flex-1 min-h-[150px] lg:min-h-full"
                }`}
              >
                <img
                  src={item.image}
                  alt={item.text}
                  className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out ${
                    active ? "scale-100" : "scale-105 group-hover:scale-100"
                  }`}
                />

                {/* Warm editorial gradient overlay */}
                <div
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    active
                      ? "bg-gradient-to-t from-burgundy-deep/90 via-burgundy-deep/25 to-burgundy-deep/15"
                      : "bg-gradient-to-t from-burgundy-deep/85 via-burgundy-deep/40 to-burgundy-deep/20"
                  }`}
                />

                {/* Top Badge */}
                <div className="absolute top-5 left-5 right-5 flex items-center justify-between z-10">
                  <span className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-cream/90 backdrop-blur-sm text-espresso text-[10px] uppercase tracking-[0.24em] font-medium">
                    {item.indexLabel}
                  </span>
                  <Link
                    href={item.link}
                    onClick={(e) => e.stopPropagation()}
                    aria-label={item.text}
                    className="w-9 h-9 rounded-full bg-cream/20 hover:bg-cream hover:text-espresso backdrop-blur-md border border-cream/35 text-cream inline-flex items-center justify-center transition"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>

                {/* Bottom Content */}
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 z-10 text-cream">
                  <p className="text-[10px] uppercase tracking-[0.26em] text-champagne mb-1.5 truncate">
                    {item.subtitle}
                  </p>
                  <h3
                    className={`font-display font-light leading-tight transition-all ${
                      active ? "text-3xl sm:text-4xl" : "text-2xl"
                    }`}
                  >
                    {item.text}
                  </h3>

                  {active && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.08 }}
                      className="mt-3 space-y-4"
                    >
                      <p className="text-xs sm:text-sm text-cream/80 font-light max-w-md leading-relaxed">
                        {item.description}
                      </p>
                      <Link
                        href={item.link}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-2 bg-cream hover:bg-champagne text-burgundy-deep text-[10px] uppercase tracking-[0.24em] font-medium px-6 py-3 rounded-full transition"
                      >
                        {item.ctaLabel}
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

