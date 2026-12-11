"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Plus, Minus, ShoppingBag, Search, X } from "lucide-react";
import { formatInr } from "@/lib/format";
import { useOrderBag } from "./OrderProvider";
import type { MenuCategoryDTO } from "./MenuSection";

const BOOKS: { key: string; roman: string; title: string; subtitle: string }[] = [
  {
    key: "ALL_DAY",
    roman: "BOOK I",
    title: "The All Day Table",
    subtitle: "Tartines · Global Chaat · Artisanal Pasta · Wood-Fired Pizzas · Desserts",
  },
  {
    key: "INDIAN_KITCHEN",
    roman: "BOOK II",
    title: "The Indian Kitchen",
    subtitle: "Shorba · Clay Tandoor · Asian Wok · House Gravies · Dal & Breads",
  },
  {
    key: "BEVERAGES",
    roman: "BOOK III",
    title: "Beverages & Matcha",
    subtitle: "Elektra Espresso · Ceremonial Matcha Atelier · Botanical Coolers & Shakes",
  },
];

interface PrintedMenuProps {
  categories: MenuCategoryDTO[];
  brandName: string;
  city: string;
  hours: string;
}

export function PrintedMenu({
  categories,
  brandName,
  city,
  hours,
}: PrintedMenuProps) {
  const searchParams = useSearchParams();
  const [activeBook, setActiveBook] = useState<string>("ALL_DAY");
  const [selectedSlug, setSelectedSlug] = useState<string>("all");
  const [filterMode, setFilterMode] = useState<"ALL" | "JAIN" | "SPECIAL">("ALL");
  const [query, setQuery] = useState("");

  useEffect(() => {
    const requested = searchParams.get("book");
    if (requested && BOOKS.some((b) => b.key === requested)) {
      setActiveBook(requested);
    }
  }, [searchParams]);

  const { items: bagItems, addItem, updateQty, totalCount, subtotal, setDrawerOpen } =
    useOrderBag();

  function getQty(id: string) {
    return bagItems.find((b) => b.menuItemId === id)?.quantity ?? 0;
  }

  const bookCategories = categories.filter((c) => (c.book || "ALL_DAY") === activeBook);
  const currentBookMeta = BOOKS.find((b) => b.key === activeBook) ?? BOOKS[0];
  const normalizedQuery = query.trim().toLowerCase();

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
    <div className="max-w-[1260px] mx-auto px-4 sm:px-8 pb-28">
      {/* 1. Roman-Numeral Bound Book Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 border border-espresso/18 bg-cream mb-8">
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
              className={`p-5 sm:p-6 text-left border-b sm:border-b-0 sm:border-r last:border-0 border-espresso/15 transition ${
                active
                  ? "bg-burgundy text-cream"
                  : "bg-cream hover:bg-limestone text-espresso"
              }`}
            >
              <span
                className={`block text-[9px] uppercase tracking-[0.3em] ${
                  active ? "text-champagne" : "text-terracotta"
                }`}
              >
                {book.roman}
              </span>
              <span className="block font-display text-2xl sm:text-3xl font-light mt-1">
                {book.title}
              </span>
              <span
                className={`block text-[11px] font-light mt-1 truncate ${
                  active ? "text-cream/70" : "text-taupe"
                }`}
              >
                {book.subtitle}
              </span>
            </button>
          );
        })}
      </div>

      {/* 2. Sticky Editorial Index & Dietary Filter Ribbon */}
      <div className="sticky top-18 z-30 bg-limestone/95 backdrop-blur-md py-3.5 mb-10 border-y border-espresso/14 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { key: "ALL", label: "All Pure Veg" },
                { key: "SPECIAL", label: "Chef's Signatures" },
                { key: "JAIN", label: "Jain Preparation" },
              ] as const
            ).map((f) => (
              <button
                key={f.key}
                type="button"
                onClick={() => setFilterMode(f.key)}
                className={`text-[10px] uppercase tracking-[0.22em] px-4 py-1.5 border transition ${
                  filterMode === f.key
                    ? f.key === "JAIN"
                      ? "bg-olive text-cream border-olive"
                      : "bg-espresso text-cream border-espresso"
                    : "bg-cream text-taupe border-espresso/15 hover:text-espresso"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-3.5 h-3.5 text-taupe absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search all 181 dishes & drinks..."
              className="w-full bg-cream border border-espresso/18 pl-9 pr-8 py-1.5 text-xs text-espresso placeholder:text-taupe/70 focus:outline-none focus:border-terracotta"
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

        {!normalizedQuery && (
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 no-scrollbar">
            <button
              type="button"
              onClick={() => setSelectedSlug("all")}
              className={`shrink-0 text-[10px] uppercase tracking-[0.2em] px-3 py-1 transition ${
                selectedSlug === "all"
                  ? "text-terracotta border-b border-terracotta font-medium"
                  : "text-taupe hover:text-espresso"
              }`}
            >
              Full Book
            </button>
            {bookCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedSlug(cat.slug)}
                className={`shrink-0 text-[10px] uppercase tracking-[0.2em] px-3 py-1 transition ${
                  selectedSlug === cat.slug
                    ? "text-terracotta border-b border-terracotta font-medium"
                    : "text-taupe hover:text-espresso"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* 3. Open Double-Border Bound Folio Spread (2-Column Desktop Fine-Dining Layout) */}
      <div className="border border-espresso/20 p-2 bg-cream/60">
        <div className="bg-cream border border-espresso/12 px-6 py-10 sm:p-14 lg:p-16">
          {/* Book Title Page Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 mb-12 border-b border-espresso/15">
            <div>
              <p className="text-[10px] uppercase tracking-[0.34em] text-terracotta">
                {currentBookMeta.roman} · {brandName} ({city})
              </p>
              <h2 className="font-display text-4xl sm:text-6xl font-light text-espresso mt-1">
                {normalizedQuery ? `Search: "${query}"` : currentBookMeta.title}
              </h2>
            </div>
            <div className="md:text-right text-xs text-taupe font-light space-y-1">
              <p className="font-display italic text-base text-walnut">
                {normalizedQuery
                  ? "Results across all three kitchen books"
                  : currentBookMeta.subtitle}
              </p>
              <p className="text-[10px] uppercase tracking-[0.22em]">{hours}</p>
            </div>
          </div>

          {displayedCategories.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <p className="font-display text-3xl text-espresso">
                No dishes match this selection.
              </p>
              <button
                type="button"
                onClick={() => {
                  setFilterMode("ALL");
                  setSelectedSlug("all");
                  setQuery("");
                }}
                className="text-[10px] uppercase tracking-[0.24em] text-terracotta underline"
              >
                Reset Selection
              </button>
            </div>
          ) : (
            <div className="space-y-16">
              {displayedCategories.map((cat, cIdx) => (
                <section key={cat.id}>
                  {/* Chapter Rule */}
                  <div className="flex items-baseline justify-between gap-4 pb-3 mb-7 border-b border-espresso/14">
                    <div className="flex items-baseline gap-3">
                      <span className="font-display italic text-lg text-terracotta">
                        {String(cIdx + 1).padStart(2, "0")}.
                      </span>
                      <h3 className="font-display text-2xl sm:text-3xl tracking-[0.08em] uppercase font-normal text-espresso">
                        {cat.name}
                      </h3>
                    </div>
                    {cat.description && (
                      <p className="font-display italic text-sm text-taupe hidden sm:block">
                        {cat.description}
                      </p>
                    )}
                  </div>

                  {/* Two-Column Open Book Dish Grid */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-14 gap-y-6">
                    {cat.items.map((item) => {
                      const qty = getQty(item.id);
                      return (
                        <div key={item.id} className="group">
                          <div className="flex items-baseline gap-2.5">
                            <h4 className="font-display text-[21px] sm:text-[23px] text-espresso leading-snug group-hover:text-terracotta transition-colors">
                              {item.name}
                            </h4>

                            <div className="flex-1 border-b border-dotted border-espresso/22 min-w-[16px] translate-y-[-4px]" />

                            <div className="flex items-center gap-2.5 shrink-0">
                              <span className="font-display text-xl text-espresso tabular-nums">
                                {item.price > 0 ? formatInr(item.price) : "₹ —"}
                              </span>

                              {qty > 0 ? (
                                <div className="inline-flex items-center border border-terracotta/45 bg-limestone px-1 py-0.5">
                                  <button
                                    type="button"
                                    onClick={() => updateQty(item.id, -1)}
                                    aria-label={`Remove one ${item.name}`}
                                    className="p-0.5 text-espresso hover:text-terracotta transition"
                                  >
                                    <Minus className="w-3 h-3" />
                                  </button>
                                  <span className="px-1.5 text-xs font-medium text-espresso tabular-nums">
                                    {qty}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => updateQty(item.id, 1)}
                                    aria-label={`Add one ${item.name}`}
                                    className="p-0.5 text-espresso hover:text-terracotta transition"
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
                                  className="w-6 h-6 inline-flex items-center justify-center border border-espresso/20 text-espresso/70 hover:border-terracotta hover:bg-terracotta hover:text-cream transition"
                                  title="Add to takeaway bag"
                                >
                                  <Plus className="w-3 h-3" />
                                </button>
                              )}
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-2 mt-0.5">
                            {item.isSignature && (
                              <span className="text-[8px] uppercase tracking-[0.24em] text-terracotta font-medium">
                                Chef&apos;s Special
                              </span>
                            )}
                            {item.isJain && (
                              <span className="text-[8px] uppercase tracking-[0.24em] text-olive font-medium">
                                Jain
                              </span>
                            )}
                            {item.isSpicy && (
                              <span className="text-[8px] uppercase tracking-[0.24em] text-sienna font-medium">
                                Spicy
                              </span>
                            )}
                          </div>

                          {item.description && (
                            <p className="text-xs text-taupe mt-1 leading-relaxed font-light">
                              {item.description}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>
              ))}
            </div>
          )}

          {/* Printed Folio Colophon */}
          <div className="mt-16 pt-8 border-t border-espresso/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-taupe">
            <p className="uppercase tracking-[0.22em] text-[10px]">
              100% Pure Vegetarian Kitchen · Government Taxes as Applicable
            </p>
            <div className="flex flex-wrap items-center gap-4 text-[10px] uppercase tracking-[0.24em]">
              <Link
                href="/#reserve"
                className="text-espresso hover:text-terracotta underline underline-offset-4"
              >
                Hold a Dining Table
              </Link>
              <Link
                href="/order"
                className="bg-espresso hover:bg-terracotta text-cream px-5 py-2.5 transition"
              >
                Switch to Order Counter ({totalCount})
              </Link>
            </div>
          </div>
        </div>
      </div>

      {totalCount > 0 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-30 w-[calc(100%-2.5rem)] max-w-md">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="w-full bg-espresso hover:bg-terracotta text-cream px-7 py-4 shadow-2xl border border-cream/15 flex items-center justify-between transition"
          >
            <span className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.22em]">
              <ShoppingBag className="w-4 h-4 text-champagne" />
              {totalCount} {totalCount === 1 ? "Item" : "Items"} Selected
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
