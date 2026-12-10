"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, Minus, ShoppingBag, Search, X } from "lucide-react";
import { formatInr } from "@/lib/format";
import { useOrderBag } from "./OrderProvider";
import { TerrazzoEmblem } from "./TerrazzoEmblem";
import { FiligreeDivider } from "./BotanicalBackdrop";
import type { MenuCategoryDTO } from "./MenuSection";

const BOOKS: { key: string; title: string; subtitle: string }[] = [
  { key: "ALL_DAY", title: "The All Day Table", subtitle: "Brunch · Chaat · Pasta · Wood Oven · Desserts" },
  { key: "INDIAN_KITCHEN", title: "The Indian Kitchen", subtitle: "Shorba · Tandoor · Wok · Curries · Dal & Breads" },
  { key: "BEVERAGES", title: "Beverages", subtitle: "Specialty Coffee · Matcha Atelier · Coolers & Shakes" },
];

interface PrintedMenuProps {
  categories: MenuCategoryDTO[];
  brandName: string;
  city: string;
  hours: string;
  mode?: "menu" | "order";
}

export function PrintedMenu({
  categories,
  brandName,
  city,
  hours,
  mode = "menu",
}: PrintedMenuProps) {
  const [activeBook, setActiveBook] = useState<string>("ALL_DAY");
  const [selectedSlug, setSelectedSlug] = useState<string>("all");
  const [filterMode, setFilterMode] = useState<"ALL" | "JAIN" | "SPECIAL">("ALL");
  const [query, setQuery] = useState("");

  const { items: bagItems, addItem, updateQty, totalCount, subtotal, setDrawerOpen } =
    useOrderBag();

  function getQty(id: string) {
    return bagItems.find((b) => b.menuItemId === id)?.quantity ?? 0;
  }

  const bookCategories = categories.filter((c) => (c.book || "ALL_DAY") === activeBook);
  const currentBookMeta = BOOKS.find((b) => b.key === activeBook) ?? BOOKS[0];
  const normalizedQuery = query.trim().toLowerCase();

  // If user searches, search across ALL books; otherwise show active book
  const sourceCategories = normalizedQuery ? categories : bookCategories;

  const displayedCategories = sourceCategories
    .filter((cat) => normalizedQuery || selectedSlug === "all" || cat.slug === selectedSlug)
    .map((cat) => ({
      ...cat,
      items: cat.items.filter((item) => {
        if (!item.isAvailable) return false;
        if (filterMode === "JAIN" && !item.isJain) return false;
        if (filterMode === "SPECIAL" && !item.isSignature) return false;
        if (normalizedQuery) {
          return (
            item.name.toLowerCase().includes(normalizedQuery) ||
            item.description.toLowerCase().includes(normalizedQuery) ||
            cat.name.toLowerCase().includes(normalizedQuery)
          );
        }
        return true;
      }),
    }))
    .filter((cat) => cat.items.length > 0);

  return (
    <div className="max-w-[940px] mx-auto px-4 sm:px-8 pb-28">
      {/* 1. Three Clean Menu Books */}
      <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
        {BOOKS.map((book) => {
          const active = activeBook === book.key && !normalizedQuery;
          return (
            <button
              key={book.key}
              type="button"
              onClick={() => {
                setActiveBook(book.key);
                setSelectedSlug("all");
                setQuery("");
              }}
              className={`px-6 py-3 rounded-full text-[11px] uppercase tracking-[0.24em] transition border ${
                active
                  ? "bg-espresso text-cream border-espresso"
                  : "bg-cream text-espresso/80 border-espresso/12 hover:border-terracotta hover:text-terracotta"
              }`}
            >
              {book.title}
            </button>
          );
        })}
      </div>

      {/* 2. Sticky Quiet Filter & Section Bar */}
      <div className="sticky top-20 z-30 bg-limestone/94 backdrop-blur-md py-4 mb-8 border-y border-espresso/10 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Quick dietary / special toggles matching the real printed PDF legend */}
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { key: "ALL", label: "All Pure Veg" },
                { key: "SPECIAL", label: "Chef's Special" },
                { key: "JAIN", label: "Jain Available" },
              ] as const
            ).map((f) => (
              <button
                key={f.key}
                type="button"
                onClick={() => setFilterMode(f.key)}
                className={`text-[10px] uppercase tracking-[0.2em] px-3.5 py-1.5 rounded-full border transition ${
                  filterMode === f.key
                    ? f.key === "JAIN"
                      ? "bg-olive text-cream border-olive"
                      : "bg-terracotta text-cream border-terracotta"
                    : "bg-cream/80 text-taupe border-espresso/12 hover:text-espresso"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Quiet search */}
          <div className="relative w-full sm:w-56">
            <Search className="w-3.5 h-3.5 text-taupe absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search dishes or drinks..."
              className="w-full bg-cream border border-espresso/14 rounded-full pl-9 pr-8 py-1.5 text-xs text-espresso placeholder:text-taupe/70 focus:outline-none focus:border-terracotta"
            />
            {query && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-taupe hover:text-espresso"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Sub-section pills for active book */}
        {!normalizedQuery && (
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            <button
              type="button"
              onClick={() => setSelectedSlug("all")}
              className={`shrink-0 text-[10px] uppercase tracking-[0.2em] px-3.5 py-1.5 rounded-full transition ${
                selectedSlug === "all"
                  ? "bg-blush-soft text-terracotta font-medium"
                  : "text-taupe hover:text-espresso"
              }`}
            >
              All Sections
            </button>
            {bookCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedSlug(cat.slug)}
                className={`shrink-0 text-[10px] uppercase tracking-[0.2em] px-3.5 py-1.5 rounded-full transition ${
                  selectedSlug === cat.slug
                    ? "bg-blush-soft text-terracotta font-medium"
                    : "text-taupe hover:text-espresso"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* 3. Ivory Cotton-Paper Printed Menu Sheet */}
      <div className="bg-cream border border-espresso/10 rounded-[32px] p-6 sm:p-14 md:p-16 shadow-[0_24px_60px_-38px_rgba(38,24,19,0.28)]">
        {/* Book Masthead */}
        <div className="text-center pb-10 mb-12 border-b border-champagne/35">
          <TerrazzoEmblem className="w-12 h-6 text-blush mx-auto mb-3" />
          <p className="text-[10px] uppercase tracking-[0.34em] text-terracotta">
            {brandName} · {city}
          </p>
          <h2 className="font-display text-4xl sm:text-6xl font-light text-espresso mt-2">
            {normalizedQuery ? `Results for "${query}"` : currentBookMeta.title}
          </h2>
          <FiligreeDivider className="w-28 h-5 text-champagne mx-auto my-3" />
          <p className="font-display italic text-lg text-taupe">
            {normalizedQuery
              ? "Searching across The All Day Table, The Indian Kitchen & Beverages"
              : currentBookMeta.subtitle}
          </p>
          <p className="text-[11px] uppercase tracking-[0.22em] text-taupe/80 mt-3">
            {mode === "order"
              ? "Direct Pickup & Local Delivery · Pay via UPI or Cash"
              : activeBook === "BEVERAGES"
                ? "All drinks are made fresh to order"
                : hours}
          </p>
        </div>

        {/* Sections */}
        {displayedCategories.length === 0 ? (
          <div className="text-center py-16 space-y-3">
            <p className="font-display text-2xl text-espresso">No dishes match this filter.</p>
            <button
              type="button"
              onClick={() => {
                setFilterMode("ALL");
                setSelectedSlug("all");
                setQuery("");
              }}
              className="text-[10px] uppercase tracking-[0.24em] text-terracotta underline"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="space-y-16">
            {displayedCategories.map((cat) => (
              <section key={cat.id}>
                <div className="flex items-center gap-4 mb-9">
                  <div className="h-px flex-1 bg-espresso/12" />
                  <div className="text-center px-2">
                    <h3 className="font-display text-2xl sm:text-3xl tracking-[0.14em] uppercase font-normal text-espresso">
                      {cat.name}
                    </h3>
                    {cat.description && (
                      <p className="font-display italic text-sm text-taupe mt-0.5">
                        {cat.description}
                      </p>
                    )}
                  </div>
                  <div className="h-px flex-1 bg-espresso/12" />
                </div>

                <div className="divide-y divide-espresso/8">
                  {cat.items.map((item) => {
                    const qty = getQty(item.id);
                    return (
                      <div
                        key={item.id}
                        className="py-4 sm:py-5 first:pt-0 last:pb-0 flex items-start justify-between gap-5 group"
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <h4 className="font-display text-[22px] sm:text-[25px] text-espresso leading-snug group-hover:text-terracotta transition-colors">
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
                          {item.description && (
                            <p className="text-xs sm:text-[13px] text-taupe mt-1 leading-relaxed max-w-xl font-light">
                              {item.description}
                            </p>
                          )}
                        </div>

                        <div className="flex items-center gap-3.5 shrink-0 pt-1">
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
                </div>
              </section>
            ))}
          </div>
        )}

        {/* Authentic Legend Footer matching Elóura's Printed PDF */}
        <div className="mt-16 pt-8 border-t border-espresso/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-taupe">
          <div className="flex flex-wrap items-center justify-center gap-3 text-[10px] uppercase tracking-[0.2em]">
            <span className="bg-blush-soft/80 text-terracotta px-2.5 py-0.5 rounded-full">
              Chef&apos;s Special
            </span>
            <span className="bg-olive/12 text-olive px-2.5 py-0.5 rounded-full">Jain</span>
            <span className="border border-sienna/30 text-sienna px-2.5 py-0.5 rounded-full">
              Spicy
            </span>
          </div>
          <p className="text-[11px] font-light">
            100% Pure Vegetarian Kitchen · Prices in INR · Taxes as applicable
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-[11px] uppercase tracking-[0.22em]">
          <Link
            href="/#reserve"
            className="border border-espresso/20 hover:border-espresso text-espresso px-6 py-3 rounded-full transition"
          >
            Reserve a Table
          </Link>
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="bg-terracotta hover:bg-terracotta-deep text-cream px-6 py-3 rounded-full transition"
          >
            Open Order Bag ({totalCount})
          </button>
        </div>
      </div>

      {/* Floating Bag Pill Bar */}
      {totalCount > 0 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-30 w-[calc(100%-2.5rem)] max-w-md">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="w-full bg-espresso hover:bg-terracotta text-cream px-7 py-4 rounded-full shadow-2xl border border-cream/15 flex items-center justify-between transition"
          >
            <span className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.22em]">
              <ShoppingBag className="w-4 h-4 text-blush" />
              {totalCount} {totalCount === 1 ? "Item" : "Items"} in Bag
            </span>
            <span className="font-display text-xl tracking-wide">
              {subtotal > 0 ? `${formatInr(subtotal)} →` : "Review Bag →"}
            </span>
          </button>
        </div>
      )}
    </div>
  );
}
