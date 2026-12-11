"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, Maximize2, ArrowUpRight } from "lucide-react";
import type { SpaceCard } from "@/lib/cms";

interface ArchitecturalStudy {
  code: string;
  title: string;
  zone: string;
  image: string;
  cropClass: string;
  lightboxCropClass: string;
  aspectClass: string;
  materials: string;
  capacity: string;
  description: string;
}

const ARCHITECTURAL_STUDIES: ArchitecturalStudy[] = [
  {
    code: "ROOM 01 / PROMENADE",
    title: "Curved Terracotta & Backlit Palms",
    zone: "The Central Dining Promenade",
    image: "/images/eloura/terracotta-palms.jpg",
    cropClass: "object-[50%_50%]",
    lightboxCropClass: "object-center",
    aspectClass: "aspect-[4/5]",
    materials: "Vertical Kiln-Fired Terracotta · Warm Opal Sconces · Tropical Palms",
    capacity: "36 Guests · Intimate Two-Tops & Banquettes",
    description:
      "Ribbed vertical terracotta planters curve through the dining floor, casting warm botanical shadows across hand-troweled lime walls.",
  },
  {
    code: "ROOM 02 / BAR CANOPY",
    title: "The Origami Bird-Light Canopy",
    zone: "Elektra Espresso & Botanical Bar",
    image: "/images/eloura/bird-chandelier-bar.jpg",
    cropClass: "object-[50%_36%]",
    lightboxCropClass: "object-[50%_36%]",
    aspectClass: "aspect-[16/11]",
    materials: "Suspended Crimson Silk Thread · Glowing Origami Birds · Curved Marble Counter",
    capacity: "18 Counter Seats · Standing Sundowner Promenade",
    description:
      "Thousands of vermilion threads cascade above our curved counter, framing suspended origami bird luminaires that glow like embers after dusk.",
  },
];

const MATERIAL_PALETTE = [
  { swatch: "bg-[#9E321F]", label: "Kiln Terracotta", note: "Fluted curved planters" },
  { swatch: "bg-[#5C131B]", label: "Crimson Thread", note: "Ceiling fringe installation" },
  { swatch: "bg-[#4C5D45]", label: "Sage Damask", note: "Botanical booth upholstery" },
  { swatch: "bg-[#D9C7B2]", label: "Chiseled Plaster", note: "Hand-finished lime walls" },
];

export function SpacesGallery({ spaces: _spaces }: { spaces?: SpaceCard[] }) {
  const [lightbox, setLightbox] = useState<ArchitecturalStudy | null>(null);

  return (
    <section
      id="spaces"
      className="bg-[#150D0A] text-cream py-24 sm:py-34 px-6 sm:px-12 border-y border-champagne/15"
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Minimal Architectural Blueprint Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 mb-16 border-b border-cream/12">
          <div className="space-y-4 max-w-2xl">
            <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.34em] text-champagne">
              <span>02</span>
              <span className="w-8 h-px bg-champagne/45" />
              <span>Spatial Architecture</span>
            </div>
            <h2 className="font-display text-4xl sm:text-6xl font-light text-cream leading-[0.98]">
              Designed in warm shadow,{" "}
              <span className="italic text-champagne">kiln clay</span> &amp; suspended light.
            </h2>
          </div>

          <div className="flex items-center gap-6 text-[10px] uppercase tracking-[0.26em] text-cream/65">
            <span>Interior Study · Bandra West</span>
            <Link
              href="/#reserve"
              className="inline-flex items-center gap-1.5 text-champagne hover:text-cream border-b border-champagne/40 pb-1 transition"
            >
              Request a Specific Zone <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Staggered Asymmetric Darkroom Diptych (Zero Repeated Photos) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Study 01 — Tall Architectural Column (5 Cols) */}
          <div className="lg:col-span-5 group">
            <div
              onClick={() => setLightbox(ARCHITECTURAL_STUDIES[0])}
              className="relative overflow-hidden bg-black/40 border border-cream/12 cursor-pointer arch-frame aspect-[4/5]"
            >
              <img
                src={ARCHITECTURAL_STUDIES[0].image}
                alt={ARCHITECTURAL_STUDIES[0].title}
                className={`w-full h-full object-cover ${ARCHITECTURAL_STUDIES[0].cropClass} transition-transform duration-700 ease-out group-hover:scale-[1.04]`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <button
                type="button"
                aria-label="Inspect full frame"
                className="absolute top-5 right-5 w-9 h-9 rounded-full bg-black/45 backdrop-blur-md border border-white/20 text-cream inline-flex items-center justify-center opacity-80 group-hover:opacity-100 group-hover:bg-cream group-hover:text-espresso transition"
              >
                <Maximize2 className="w-3.5 h-3.5" />
              </button>
              <div className="absolute bottom-5 left-6 right-6">
                <p className="text-[9px] uppercase tracking-[0.3em] text-champagne">
                  {ARCHITECTURAL_STUDIES[0].code}
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-2.5">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-3xl font-light text-cream">
                  {ARCHITECTURAL_STUDIES[0].title}
                </h3>
                <span className="text-[10px] uppercase tracking-[0.22em] text-champagne/80 shrink-0">
                  {ARCHITECTURAL_STUDIES[0].zone}
                </span>
              </div>
              <p className="text-xs sm:text-[13px] text-cream/65 font-light leading-relaxed">
                {ARCHITECTURAL_STUDIES[0].description}
              </p>
              <p className="text-[10px] uppercase tracking-[0.22em] text-cream/45 pt-1">
                {ARCHITECTURAL_STUDIES[0].materials}
              </p>
            </div>
          </div>

          {/* Study 02 — Wide Suspended Canopy Panorama + Tactile Material Swatches (7 Cols) */}
          <div className="lg:col-span-7 lg:pt-12 space-y-12">
            <div className="group">
              <div
                onClick={() => setLightbox(ARCHITECTURAL_STUDIES[1])}
                className="relative overflow-hidden bg-black/40 border border-cream/12 cursor-pointer aspect-[16/10]"
              >
                <img
                  src={ARCHITECTURAL_STUDIES[1].image}
                  alt={ARCHITECTURAL_STUDIES[1].title}
                  className={`w-full h-full object-cover ${ARCHITECTURAL_STUDIES[1].cropClass} transition-transform duration-700 ease-out group-hover:scale-[1.04]`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/72 via-transparent to-black/15" />
                <button
                  type="button"
                  aria-label="Inspect full frame"
                  className="absolute top-5 right-5 w-9 h-9 rounded-full bg-black/45 backdrop-blur-md border border-white/20 text-cream inline-flex items-center justify-center opacity-80 group-hover:opacity-100 group-hover:bg-cream group-hover:text-espresso transition"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                </button>
                <div className="absolute bottom-5 left-6 right-6 flex items-center justify-between text-[9px] uppercase tracking-[0.3em] text-champagne">
                  <span>{ARCHITECTURAL_STUDIES[1].code}</span>
                  <span>{ARCHITECTURAL_STUDIES[1].capacity}</span>
                </div>
              </div>

              <div className="mt-6 space-y-2.5">
                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <h3 className="font-display text-3xl sm:text-4xl font-light text-cream">
                    {ARCHITECTURAL_STUDIES[1].title}
                  </h3>
                  <span className="text-[10px] uppercase tracking-[0.22em] text-champagne/80">
                    {ARCHITECTURAL_STUDIES[1].zone}
                  </span>
                </div>
                <p className="text-xs sm:text-[13px] text-cream/65 font-light leading-relaxed max-w-2xl">
                  {ARCHITECTURAL_STUDIES[1].description}
                </p>
              </div>
            </div>

            {/* Tactile Materiality Strip — Editorial Interior Design Spec */}
            <div className="border-t border-cream/12 pt-8">
              <p className="text-[9px] uppercase tracking-[0.32em] text-cream/50 mb-5">
                Material Palette of the Room
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
                {MATERIAL_PALETTE.map((m) => (
                  <div
                    key={m.label}
                    className="border border-cream/10 bg-white/[0.02] p-4 space-y-3"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`w-5 h-5 rounded-full border border-white/25 ${m.swatch} shrink-0`}
                      />
                      <span className="text-[10px] uppercase tracking-[0.2em] text-cream font-medium">
                        {m.label}
                      </span>
                    </div>
                    <p className="text-[11px] text-cream/55 font-light">{m.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Screen Darkroom Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/92 backdrop-blur-lg flex items-center justify-center p-5"
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-4xl w-full bg-[#1B110D] border border-cream/15 p-3 sm:p-4 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-black">
                <img
                  src={lightbox.image}
                  alt={lightbox.title}
                  className={`w-full h-full object-cover ${lightbox.lightboxCropClass}`}
                />
                <button
                  type="button"
                  onClick={() => setLightbox(null)}
                  aria-label="Close"
                  className="absolute top-4 right-4 bg-black/70 hover:bg-cream text-cream hover:text-espresso p-2.5 rounded-full border border-white/20 transition"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="px-3 pt-5 pb-2 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <div>
                  <h3 className="font-display text-3xl text-cream">{lightbox.title}</h3>
                  <p className="text-xs text-cream/65 mt-1 font-light">
                    {lightbox.description}
                  </p>
                </div>
                <span className="text-[10px] uppercase tracking-[0.26em] text-champagne shrink-0">
                  {lightbox.zone}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
