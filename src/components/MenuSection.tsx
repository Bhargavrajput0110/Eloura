"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, ShoppingBag, ArrowUpRight } from "lucide-react";
import { formatInr } from "@/lib/format";
import { useOrderBag } from "./OrderProvider";

export interface MenuItemDTO {
  id: string;
  name: string;
  description: string;
  price: number;
  dietary: string;
  isSignature: boolean;
  isSpicy: boolean;
  isJain: boolean;
  isAvailable: boolean;
}

export interface MenuCategoryDTO {
  id: string;
  book: string;
  name: string;
  slug: string;
  description: string | null;
  items: MenuItemDTO[];
}

const BOOK_SHOWCASE = [
  {
    key: "ALL_DAY",
    index: "BOOK I",
    label: "The All Day Table",
    note: "Toasted sourdough tartines, global chaat plates, fresh pasta & blistered wood-oven pizzas.",
    primaryPhoto: "/images/eloura/avocado-toast.jpg",
    primaryCaption: "Smashed Avocado, Microgreens & Black Sesame Sourdough",
    secondaryPhoto: "/images/eloura/forest-fungi-pizza.jpg",
    secondaryCaption: "Wood-Fired Forest & Fungi",
  },
  {
    key: "INDIAN_KITCHEN",
    index: "BOOK II",
    label: "The Indian Kitchen",
    note: "Clay-oven kebabs, slow-simmered house gravies, shorbas & artisanal kulchas with dedicated Jain prep.",
    primaryPhoto: "/images/eloura/forest-fungi-pizza.jpg",
    primaryCaption: "Hearth-Fired Flatbreads, Clay Tandoor & Slow Gravies",
    secondaryPhoto: null,
    secondaryCaption: "",
  },
  {
    key: "BEVERAGES",
    index: "BOOK III",
    label: "Beverages & Matcha",
    note: "Elektra specialty coffee, whisked ceremonial matcha & sparkling zero-proof botanical coolers.",
    primaryPhoto: "/images/eloura/signature-cooler.jpg",
    primaryCaption: "Wanderings Rosemary & Blood-Orange Botanical Cooler",
    secondaryPhoto: null,
    secondaryCaption: "",
  },
];

export function MenuSection({ categories }: { categories: MenuCategoryDTO[] }) {
  const [activeBook, setActiveBook] = useState("ALL_DAY");
  const { items: bagItems, addItem, updateQty, totalCount, subtotal, setDrawerOpen } =
    useOrderBag();

  const totalDishes = categories.reduce(
    (sum, cat) => sum + cat.items.filter((i) => i.isAvailable).length,
    0
  );

  const activeMeta =
    BOOK_SHOWCASE.find((b) => b.key === activeBook) ?? BOOK_SHOWCASE[0];

  const bookItems = categories
    .filter((c) => (c.book || "ALL_DAY") === activeBook)
    .flatMap((c) =>
      c.items
        .filter((i) => i.isAvailable)
        .map((item) => ({ ...item, sectionName: c.name }))
    );

  const curated = [
    ...bookItems.filter((i) => i.isSignature),
    ...bookItems.filter((i) => !i.isSignature),
  ].slice(0, 7);

  function getQty(id: string) {
    return bagItems.find((b) => b.menuItemId === id)?.quantity ?? 0;
  }

  return (
    <section id="menu" className="py-24 sm:py-36 px-6 sm:px-12 bg-cream text-espresso">
      <div className="max-w-[1380px] mx-auto">
        {/* Asymmetric Sticky Culinary Spread (Zero Boxed White Card, Zero Repeated Photo Strip) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* LEFT (5 Cols): Sticky Live Culinary Plate Stage */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-7">
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.34em] text-terracotta">
                <span>03</span>
                <span className="w-8 h-px bg-terracotta/50" />
                <span>Culinary Tasting Index</span>
              </div>
              <h2 className="font-display text-4xl sm:text-5xl font-semibold text-espresso leading-tight">
                Three bound books,{" "}
                <span className="text-terracotta">{totalDishes} pure-veg</span>{" "}
                creations.
              </h2>
            </div>

            {/* Dynamic Editorial Plate Frame */}
            <div className="relative">
              <div className="overflow-hidden rounded-3xl bg-sand aspect-[4/5] shadow-[0_8px_30px_rgba(0,0,0,0.06)]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeMeta.primaryPhoto}
                    src={activeMeta.primaryPhoto}
                    alt={activeMeta.primaryCaption}
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>
              </div>

              {/* Overlapping Secondary Culinary Detail Stamp (Only on All-Day so zero repetition elsewhere) */}
              {activeMeta.secondaryPhoto && (
                <div className="hidden sm:block absolute -bottom-7 -right-6 w-38 aspect-square bg-cream p-2 border border-espresso/15 shadow-xl">
                  <img
                    src={activeMeta.secondaryPhoto}
                    alt={activeMeta.secondaryCaption}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
            </div>

            <p className="font-display italic text-base text-taupe pt-1 pr-12">
              {activeMeta.primaryCaption}
            </p>
          </div>

          {/* RIGHT (7 Cols): Open-Air Michelin-Style Fine-Dining Tasting Sheet */}
          <div className="lg:col-span-7">
            {/* Editorial Book Switcher */}
            <div className="border-b border-espresso/15 pb-5 mb-8 flex flex-wrap items-end justify-between gap-4">
              <div className="flex flex-wrap gap-6 sm:gap-8">
                {BOOK_SHOWCASE.map((tab) => {
                  const selected = tab.key === activeBook;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setActiveBook(tab.key)}
                      className="text-left group relative pb-2"
                    >
                      <span className="block text-[9px] uppercase tracking-[0.28em] text-terracotta/80">
                        {tab.index}
                      </span>
                      <span
                        className={`font-display text-2xl sm:text-[28px] font-light transition-colors ${
                          selected
                            ? "text-espresso"
                            : "text-taupe/65 group-hover:text-espresso"
                        }`}
                      >
                        {tab.label}
                      </span>
                      {selected && (
                        <motion.span
                          layoutId="eloura-tasting-underline"
                          transition={{ type: "spring", stiffness: 360, damping: 30 }}
                          className="absolute inset-x-0 -bottom-[21px] h-[2px] bg-terracotta"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <p className="text-xs sm:text-sm text-taupe font-light mb-8 max-w-xl leading-relaxed">
              {activeMeta.note}
            </p>

            {/* Unboxed Dotted-Leader Tasting List */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeBook}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="space-y-7"
              >
                {curated.map((item) => {
                  const qty = getQty(item.id);
                  return (
                    <div key={item.id} className="group">
                      <div className="flex items-baseline gap-3">
                        <div className="flex flex-wrap items-baseline gap-2 min-w-0">
                          <h3 className="font-display text-2xl sm:text-[26px] text-espresso group-hover:text-terracotta transition-colors">
                            {item.name}
                          </h3>
                          {item.isSignature && (
                            <span className="text-[8px] uppercase tracking-[0.26em] text-terracotta font-medium">
                              · Signature
                            </span>
                          )}
                          {item.isJain && (
                            <span className="text-[8px] uppercase tracking-[0.26em] text-olive font-medium">
                              · Jain
                            </span>
                          )}
                          {item.isSpicy && (
                            <span className="text-[8px] uppercase tracking-[0.26em] text-sienna font-medium">
                              · Spicy
                            </span>
                          )}
                        </div>

                        {/* Classic Fine-Dining Dotted Price Leader */}
                        <div className="flex-1 border-b border-dotted border-espresso/25 min-w-[24px] translate-y-[-4px]" />

                        <div className="flex items-center gap-3 shrink-0">
                          <span className="font-display text-xl sm:text-2xl text-espresso tabular-nums">
                            {item.price > 0 ? formatInr(item.price) : "₹ —"}
                          </span>

                          {qty > 0 ? (
                            <div className="inline-flex items-center border border-terracotta/45 bg-limestone px-1 py-0.5">
                              <button
                                type="button"
                                onClick={() => updateQty(item.id, -1)}
                                aria-label={`Remove one ${item.name}`}
                                className="p-1 text-espresso hover:text-terracotta transition"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="px-2 text-xs font-medium text-espresso tabular-nums">
                                {qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQty(item.id, 1)}
                                aria-label={`Add one ${item.name}`}
                                className="p-1 text-espresso hover:text-terracotta transition"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() =>
                                addItem({
                                  menuItemId: item.id,
                                  name: item.name,
                                  price: item.price,
                                  dietary: item.dietary,
                                })
                              }
                              aria-label={`Add ${item.name} to order`}
                              className="w-7 h-7 inline-flex items-center justify-center border border-espresso/22 text-espresso/75 hover:border-terracotta hover:bg-terracotta hover:text-cream transition"
                              title="Add to takeaway bag"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>

                      <div className="flex items-baseline justify-between gap-4 mt-1">
                        <p className="text-xs sm:text-[13px] text-taupe font-light leading-relaxed max-w-lg">
                          {item.description}
                        </p>
                        <span className="text-[9px] uppercase tracking-[0.22em] text-taupe/60 shrink-0 hidden sm:inline">
                          {item.sectionName}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </motion.div>
            </AnimatePresence>

            {/* Clean Architectural Footer Bar */}
            <div className="mt-12 pt-8 border-t border-espresso/15 flex flex-wrap items-center justify-between gap-5">
              <Link
                href="/menu"
                className="inline-flex items-center gap-2 bg-espresso hover:bg-terracotta text-cream text-[10px] uppercase tracking-[0.26em] px-7 py-4 transition"
              >
                Open Bound Menu ({totalDishes} Dishes)
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>

              <Link
                href="/order"
                className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.26em] text-espresso hover:text-terracotta border-b border-espresso/35 pb-1 transition"
              >
                Express Takeaway &amp; Delivery Counter <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Bag Pill */}
      {totalCount > 0 && (
        <div className="fixed bottom-6 right-6 z-30">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="bg-burgundy hover:bg-terracotta text-cream px-6 py-4 rounded-full shadow-2xl border border-champagne/25 flex items-center gap-4 transition"
          >
            <ShoppingBag className="w-4 h-4 text-champagne" />
            <span className="text-[11px] uppercase tracking-[0.22em]">
              Bag ({totalCount})
            </span>
            <span className="font-display text-lg border-l border-cream/20 pl-3.5">
              {subtotal > 0 ? formatInr(subtotal) : "Review"}
            </span>
          </button>
        </div>
      )}
    </section>
  );
}
