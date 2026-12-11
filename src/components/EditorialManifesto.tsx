"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { SiteContent } from "@/lib/cms";

const HOUSE_DISCIPLINES = [
  {
    roman: "I",
    title: "The All Day Table",
    timing: "12:00 PM – 11:30 PM",
    signatures: "Avocado & Black Sesame Sourdough · Burrata Chaat · Wood-Oven Forest Fungi",
    note: "Crisp sourdough tartines, global small plates, artisanal pastas, and blistered wood-fired pizzas crafted for unhurried afternoon tables.",
    href: "/menu?book=ALL_DAY",
    cta: "Read All-Day Book",
  },
  {
    roman: "II",
    title: "The Indian Kitchen",
    timing: "12:30 PM – 1:00 AM",
    signatures: "72-Hour Tandoori Paneer · Dal Bukhara · Truffle Kulcha · Dedicated Jain Prep",
    note: "Aromatic shorbas, clay-oven kebabs, slow-simmered house curries, and flaky artisanal breads — 100% pure vegetarian with dedicated Jain preparation.",
    href: "/menu?book=INDIAN_KITCHEN",
    cta: "Read Indian Kitchen",
  },
  {
    roman: "III",
    title: "Elektra & Matcha Atelier",
    timing: "12:00 PM – 1:30 AM",
    signatures: "Pistachio Latte · Ceremonial Matcha Cloud · Wanderings Botanical Coolers",
    note: "Pulled to order at our curved terracotta bar — specialty single-estate espresso, whisked Uji matcha, and sparkling zero-proof botanical infusions.",
    href: "/menu?book=BEVERAGES",
    cta: "Explore Beverages",
  },
];

export function EditorialManifesto({ content }: { content: SiteContent }) {
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <section id="story" className="bg-limestone text-espresso">
      {/* Architectural Dateline Strip — Clean Magazine Masthead Rule */}
      <div className="border-b border-espresso/12 px-6 sm:px-12 py-4">
        <div className="max-w-[1400px] mx-auto flex flex-wrap items-center justify-between gap-4 text-[10px] uppercase tracking-[0.28em] text-taupe">
          <span>{content.city}</span>
          <span className="hidden md:inline text-espresso/45">·</span>
          <span>100% Pure Vegetarian Kitchen &amp; Jain Friendly</span>
          <span className="hidden md:inline text-espresso/45">·</span>
          <span>{content.hours}</span>
        </div>
      </div>

      {/* Asymmetric Kinfolk-Style Editorial Spread */}
      <div className="max-w-[1380px] mx-auto px-6 sm:px-12 py-24 sm:py-34">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* LEFT (5 Cols): Sculpted Plaster Monolith Photograph (Unique — Appears Nowhere Else) */}
          <div className="lg:col-span-5 relative">
            <div className="relative overflow-hidden bg-sand aspect-[3/4] border border-espresso/12">
              <img
                src="/images/eloura/eloura-wall-sign.jpg"
                alt="ELÓURA × Vellorea Sculpted Plaster Wall"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-[9px] uppercase tracking-[0.28em] text-cream/85">
                <span>Fig. 01 — Sculpted Arrival</span>
                <span>Chiseled Plaster &amp; Brass</span>
              </div>
            </div>

            {/* Offset Editorial Pull-Quote Plate */}
            <div className="mt-6 pl-5 border-l border-terracotta/60">
              <p className="font-display italic text-2xl sm:text-[26px] text-walnut leading-snug">
                &ldquo;{content.storyQuote}&rdquo;
              </p>
              <p className="text-[9px] uppercase tracking-[0.3em] text-taupe mt-2">
                {content.brandName} House Ethos
              </p>
            </div>
          </div>

          {/* RIGHT (7 Cols): Oversized Editorial Typography + Interactive 3-Discipline Index */}
          <div className="lg:col-span-7 lg:pt-4 flex flex-col justify-between space-y-12">
            <div className="space-y-6">
              <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.34em] text-terracotta">
                <span>01</span>
                <span className="w-8 h-px bg-terracotta/50" />
                <span>{content.storyEyebrow}</span>
              </div>

              <h2 className="font-display text-4xl sm:text-6xl xl:text-[4.1rem] font-light text-espresso leading-[1.02] tracking-tight">
                Afternoon sun on{" "}
                <span className="italic text-terracotta">raw plaster</span>; candlelit
                tables beneath{" "}
                <span className="italic text-walnut">crimson thread</span>.
              </h2>

              <p className="text-sm sm:text-[15px] text-taupe font-light leading-[1.8] max-w-2xl">
                {content.storyBody}
              </p>
            </div>

            {/* Interactive Three-Kitchen Architectural Ledger (Zero Photo Repetition) */}
            <div className="border-t border-espresso/15">
              <div className="py-3 flex items-center justify-between text-[9px] uppercase tracking-[0.3em] text-taupe/80 border-b border-espresso/10">
                <span>Three Kitchens Under One Roof</span>
                <span>Select to Inspect</span>
              </div>

              <div className="divide-y divide-espresso/12 border-b border-espresso/15">
                {HOUSE_DISCIPLINES.map((d, idx) => {
                  const isOpen = openIdx === idx;
                  return (
                    <div
                      key={d.roman}
                      onMouseEnter={() => setOpenIdx(idx)}
                      onClick={() => setOpenIdx(idx)}
                      className="py-5 sm:py-6 cursor-pointer group"
                    >
                      <div className="flex items-baseline justify-between gap-4">
                        <div className="flex items-baseline gap-5">
                          <span className="font-display italic text-lg text-terracotta w-5">
                            {d.roman}.
                          </span>
                          <h3 className="font-display text-2xl sm:text-3xl font-light text-espresso group-hover:text-terracotta transition-colors">
                            {d.title}
                          </h3>
                        </div>
                        <span className="text-[10px] uppercase tracking-[0.22em] text-taupe shrink-0">
                          {d.timing}
                        </span>
                      </div>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="pt-3 pl-10 space-y-2.5">
                              <p className="text-[10px] uppercase tracking-[0.22em] text-walnut/85">
                                {d.signatures}
                              </p>
                              <p className="text-xs sm:text-[13px] text-taupe font-light leading-relaxed max-w-xl">
                                {d.note}
                              </p>
                              <div className="pt-1">
                                <Link
                                  href={d.href}
                                  onClick={(e) => e.stopPropagation()}
                                  className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.26em] text-terracotta hover:text-espresso transition"
                                >
                                  {d.cta} <ArrowUpRight className="w-3.5 h-3.5" />
                                </Link>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

