"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, ShoppingBag } from "lucide-react";
import { formatInr } from "@/lib/format";
import { useOrderBag } from "./OrderProvider";
import { TerrazzoEmblem } from "./TerrazzoEmblem";
import { BlurText } from "./reactbits/BlurText";
import { Magnet } from "./reactbits/Magnet";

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

const BOOK_TABS = [
  { key: "ALL_DAY", label: "The All Day Table" },
  { key: "INDIAN_KITCHEN", label: "The Indian Kitchen" },
  { key: "BEVERAGES", label: "Beverages & Matcha" },
];

export function MenuSection({ categories }: { categories: MenuCategoryDTO[] }) {
  const [activeBook, setActiveBook] = useState("ALL_DAY");
  const { items: bagItems, addItem, updateQty, totalCount, subtotal, setDrawerOpen } =
    useOrderBag();

  const totalDishes = categories.reduce(
    (sum, cat) => sum + cat.items.filter((i) => i.isAvailable).length,
    0
  );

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
  ].slice(0, 8);

  function getQty(id: string) {
    return bagItems.find((b) => b.menuItemId === id)?.quantity ?? 0;
  }

  return (
    <section
      id="menu"
      className="py-24 sm:py-32 bg-sand/55 border-t border-espresso/8"
    >
      <div className="max-w-[900px] mx-auto px-5 sm:px-8">
        <div className="text-center mb-10">
          <TerrazzoEmblem className="w-12 h-6 text-blush mx-auto mb-4" />
          <p className="text-[10px] uppercase tracking-[0.32em] text-terracotta mb-3">
            100% Pure Vegetarian · Inspired by the World
          </p>
          <BlurText
            as="h2"
            text="The Elóura Menu"
            className="font-display text-4xl sm:text-6xl font-light text-espresso leading-none"
          />
        </div>

        {/* Real Plated Culinary Triptych */}
        <div className="grid grid-cols-3 gap-3 sm:gap-5 mb-12">
          {[
            { src: "/images/eloura/avocado-toast.jpg", caption: "Avocado & Black Sesame" },
            { src: "/images/eloura/signature-cooler.jpg", caption: "Wanderings Coolers" },
            { src: "/images/eloura/forest-fungi-pizza.jpg", caption: "Forest & Fungi" },
          ].map((photo, idx) => (
            <div key={photo.src} className="group">
              <div
                className={`overflow-hidden bg-sand aspect-[4/5] ${
                  idx === 1 ? "arch-frame" : "rounded-2xl"
                }`}
              >
                <img
                  src={photo.src}
                  alt={photo.caption}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <p className="font-display italic text-center text-xs sm:text-sm text-taupe mt-2.5">
                {photo.caption}
              </p>
            </div>
          ))}
        </div>

        {/* Three Book Tabs with Animated Active Pill */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10">
          {BOOK_TABS.map((tab) => {
            const selected = tab.key === activeBook;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveBook(tab.key)}
                className={`relative px-6 py-2.5 rounded-full text-[10px] uppercase tracking-[0.22em] transition ${
                  selected
                    ? "text-cream"
                    : "bg-cream/85 text-taupe hover:text-espresso border border-espresso/10"
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="eloura-menu-book-pill"
                    transition={{ type: "spring", stiffness: 320, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-burgundy"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Serene Cotton-Paper Highlights Card */}
        <div className="bg-cream border border-espresso/10 rounded-[32px] p-7 sm:p-14 shadow-[0_24px_60px_-38px_rgba(38,24,19,0.28)]">
          <div className="text-center pb-7 mb-8 border-b border-espresso/10">
            <h3 className="font-display text-3xl font-light text-espresso">
              {BOOK_TABS.find((t) => t.key === activeBook)?.label}
            </h3>
            <p className="font-display italic text-base text-taupe mt-1">
              Curated signatures — view the full menu for all {totalDishes} dishes &amp; drinks
            </p>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeBook}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28 }}
              className="divide-y divide-espresso/8"
            >
              {curated.map((item) => {
                const qty = getQty(item.id);
                return (
                  <div
                    key={item.id}
                    className="py-5 first:pt-0 last:pb-0 flex items-start justify-between gap-5 group"
                  >
                    <div className="min-w-0">
                      <p className="text-[9px] uppercase tracking-[0.24em] text-taupe/80 mb-0.5">
                        {item.sectionName}
                      </p>
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="font-display text-2xl text-espresso leading-snug group-hover:text-terracotta transition-colors">
                          {item.name}
                        </h4>
                        {item.isSignature && (
                          <span className="text-[9px] uppercase tracking-[0.22em] text-terracotta bg-blush-soft/80 px-2.5 py-0.5 rounded-full">
                            Chef&apos;s Special
                          </span>
                        )}
                        {item.isJain && (
                          <span className="text-[9px] uppercase tracking-[0.22em] text-olive bg-olive/12 px-2.5 py-0.5 rounded-full">
                            Jain
                          </span>
                        )}
                        {item.isSpicy && (
                          <span className="text-[9px] uppercase tracking-[0.22em] text-sienna border border-sienna/30 px-2 py-0.5 rounded-full">
                            Spicy
                          </span>
                        )}
                      </div>
                      <p className="text-xs sm:text-[13px] text-taupe mt-1 leading-relaxed max-w-lg font-light">
                        {item.description}
                      </p>
                    </div>

                    <div className="flex items-center gap-3.5 shrink-0 pt-2">
                      <span className="font-display text-xl sm:text-[22px] text-espresso tabular-nums">
                        {item.price > 0 ? formatInr(item.price) : "₹ —"}
                      </span>

                      {qty > 0 ? (
                        <div className="inline-flex items-center rounded-full border border-terracotta/40 bg-limestone px-1 py-0.5">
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
                          className="w-8 h-8 rounded-full inline-flex items-center justify-center border border-espresso/18 text-espresso/70 hover:border-terracotta hover:bg-terracotta hover:text-cream transition"
                          title="Add to order bag"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </AnimatePresence>

          <div className="mt-10 pt-7 border-t border-espresso/10 flex flex-wrap items-center justify-center gap-4">
            <Magnet strength={0.18}>
              <Link
                href="/menu"
                className="inline-block bg-burgundy hover:bg-terracotta text-cream text-[10px] uppercase tracking-[0.24em] px-7 py-3.5 rounded-full transition"
              >
                Explore Full Menu ({totalDishes} Items)
              </Link>
            </Magnet>
            <Magnet strength={0.18}>
              <Link
                href="/order"
                className="inline-block border border-espresso/20 hover:border-espresso text-espresso text-[10px] uppercase tracking-[0.24em] px-7 py-3.5 rounded-full transition"
              >
                Order Pickup / Delivery
              </Link>
            </Magnet>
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
