"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowUpRight } from "lucide-react";
import type { SpaceCard } from "@/lib/cms";
import { TiltedCard } from "./reactbits/TiltedCard";
import { BlurText } from "./reactbits/BlurText";
import { FadeContent } from "./reactbits/FadeContent";

const IMAGE_CROP_FOCUS = [
  "object-[50%_58%]", // candlelit-lounge
  "object-[50%_50%]", // terracotta-palms
  "object-[50%_45%]", // eloura-wall-sign
  "object-[50%_50%]", // bird-chandelier-bar
];

export function SpacesGallery({ spaces }: { spaces: SpaceCard[] }) {
  const [active, setActive] = useState<SpaceCard | null>(null);

  return (
    <section
      id="spaces"
      className="py-24 sm:py-36 px-6 sm:px-12 max-w-[1400px] mx-auto"
    >
      {/* Editorial Asymmetric Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12 mb-16 border-b border-espresso/12">
        <div className="lg:col-span-7">
          <p className="text-[10px] uppercase tracking-[0.34em] text-terracotta mb-4">
            Architectural Lookbook
          </p>
          <BlurText
            as="h2"
            text="Terracotta curves, blush terrazzo & olive velvet."
            className="font-display text-4xl sm:text-6xl font-light text-espresso leading-[1.01]"
          />
        </div>
        <div className="lg:col-span-5 lg:text-right">
          <p className="text-sm text-taupe font-light leading-relaxed max-w-sm lg:ml-auto">
            Every corner of Elóura is built around warm tactile surfaces — click any room to view full-frame.
          </p>
        </div>
      </div>

      {/* Unboxed Museum Editorial Spread (No common white-card clutter) */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-x-10 gap-y-16 items-start">
        {spaces.map((space, idx) => {
          const isArch = idx === 0 || idx === 3;
          const layout =
            idx === 0
              ? "md:col-span-5"
              : idx === 1
                ? "md:col-span-7 md:mt-20"
                : idx === 2
                  ? "md:col-span-7"
                  : "md:col-span-5 md:-mt-20";

          const cropClass = IMAGE_CROP_FOCUS[idx] ?? "object-center";

          return (
            <FadeContent key={`${space.title}-${idx}`} delay={idx * 0.08} className={layout}>
              <TiltedCard maxTilt={4.5}>
                <figure
                  onClick={() => setActive(space)}
                  className="group cursor-pointer"
                >
                  <div
                    className={`relative overflow-hidden bg-sand ${
                      isArch
                        ? "arch-frame aspect-[3/4]"
                        : "rounded-[20px] aspect-[16/10]"
                    }`}
                  >
                    <img
                      src={space.image}
                      alt={space.title}
                      className={`w-full h-full object-cover ${cropClass} transition-transform duration-700 ease-out group-hover:scale-[1.05]`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-burgundy-deep/45 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-end p-5">
                      <span className="inline-flex items-center gap-1.5 bg-cream/92 text-espresso text-[9px] uppercase tracking-[0.26em] px-4 py-2 rounded-full">
                        View Full <ArrowUpRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>

                  <figcaption className="mt-5 flex items-baseline justify-between gap-4 border-t border-espresso/12 pt-4">
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.28em] text-terracotta mr-3">
                        0{idx + 1}
                      </span>
                      <span className="font-display text-2xl sm:text-3xl text-espresso group-hover:text-terracotta transition-colors">
                        {space.title}
                      </span>
                    </div>
                    <span className="text-[10px] uppercase tracking-[0.22em] text-taupe shrink-0">
                      {space.subtitle}
                    </span>
                  </figcaption>
                  <p className="text-xs text-taupe mt-2 leading-relaxed max-w-md font-light">
                    {space.description}
                  </p>
                </figure>
              </TiltedCard>
            </FadeContent>
          );
        })}
      </div>

      {/* Full-Screen Editorial Lightbox */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-burgundy-deep/92 backdrop-blur-md flex items-center justify-center p-5"
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-4xl w-full bg-cream p-3 rounded-[24px] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-[16/10] rounded-[16px] overflow-hidden bg-espresso">
                <img
                  src={active.image}
                  alt={active.title}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setActive(null)}
                  aria-label="Close"
                  className="absolute top-4 right-4 bg-cream/92 hover:bg-cream text-espresso p-2.5 rounded-full transition"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="px-4 pt-5 pb-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <div>
                  <h3 className="font-display text-3xl text-espresso">{active.title}</h3>
                  <p className="text-xs text-taupe mt-1 font-light">{active.description}</p>
                </div>
                <span className="text-[10px] uppercase tracking-[0.26em] text-terracotta shrink-0">
                  {active.subtitle}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
