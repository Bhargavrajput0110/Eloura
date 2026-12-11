"use client";

import { useState } from "react";
import { Plus, Minus, Search, X, ShoppingBag, Trash2, ArrowRight } from "lucide-react";
import { formatInr } from "@/lib/format";
import { useOrderBag } from "./OrderProvider";
import type { MenuCategoryDTO } from "./MenuSection";

const ORDER_BOOKS = [
  { key: "ALL_DAY", label: "All Day Table" },
  { key: "INDIAN_KITCHEN", label: "Indian Kitchen" },
  { key: "BEVERAGES", label: "Coffee & Drinks" },
];

export function ExpressOrderBoard({
  categories,
}: {
  categories: MenuCategoryDTO[];
}) {
  const [activeBook, setActiveBook] = useState("ALL_DAY");
  const [activeSlug, setActiveSlug] = useState("all");
  const [jainOnly, setJainOnly] = useState(false);
  const [query, setQuery] = useState("");

  const {
    items: bagItems,
    addItem,
    updateQty,
    clearCart,
    totalCount,
    subtotal,
    setDrawerOpen,
  } = useOrderBag();

  const bookCats = categories.filter((c) => (c.book || "ALL_DAY") === activeBook);
  const q = query.trim().toLowerCase();
  const baseCats = q ? categories : bookCats;

  const filteredCats = baseCats
    .filter((c) => q || activeSlug === "all" || c.slug === activeSlug)
    .map((c) => ({
      ...c,
      items: c.items.filter((i) => {
        if (!i.isAvailable) return false;
        if (jainOnly && !i.isJain) return false;
        if (q) {
          return (
            i.name.toLowerCase().includes(q) ||
            i.description.toLowerCase().includes(q) ||
            c.name.toLowerCase().includes(q)
          );
        }
        return true;
      }),
    }))
    .filter((c) => c.items.length > 0);

  function getQty(id: string) {
    return bagItems.find((b) => b.menuItemId === id)?.quantity ?? 0;
  }

  return (
    <div className="max-w-[1380px] mx-auto px-4 sm:px-8 py-10 pb-28">
      {/* 3-Column Express Kitchen Counter Layout (Distinct from /menu) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT RAIL (3 Cols): Book Switcher & Section Directory */}
        <aside className="lg:col-span-3 lg:sticky lg:top-24 space-y-5">
          <div className="bg-cream border border-espresso/14 p-4 space-y-3">
            <p className="text-[9px] uppercase tracking-[0.28em] text-terracotta">
              Kitchen Department
            </p>
            <div className="flex flex-col gap-1.5">
              {ORDER_BOOKS.map((b) => {
                const selected = activeBook === b.key && !q;
                return (
                  <button
                    key={b.key}
                    type="button"
                    onClick={() => {
                      setActiveBook(b.key);
                      setActiveSlug("all");
                      setQuery("");
                    }}
                    className={`px-3.5 py-2.5 text-left text-xs uppercase tracking-[0.2em] transition flex items-center justify-between ${
                      selected
                        ? "bg-espresso text-cream font-medium"
                        : "hover:bg-limestone text-espresso/80"
                    }`}
                  >
                    <span>{b.label}</span>
                    <span>→</span>
                  </button>
                );
              })}
            </div>

            <div className="pt-3 border-t border-espresso/10">
              <button
                type="button"
                onClick={() => setJainOnly((v) => !v)}
                className={`w-full py-2 px-3 text-[10px] uppercase tracking-[0.22em] border transition ${
                  jainOnly
                    ? "bg-olive text-cream border-olive"
                    : "border-espresso/15 text-taupe hover:text-espresso"
                }`}
              >
                {jainOnly ? "✓ Showing Jain Only" : "Filter: Jain Available"}
              </button>
            </div>
          </div>

          {!q && (
            <div className="hidden lg:block bg-cream border border-espresso/14 p-4 max-h-[420px] overflow-y-auto space-y-1">
              <p className="text-[9px] uppercase tracking-[0.28em] text-taupe mb-2">
                Sections
              </p>
              <button
                type="button"
                onClick={() => setActiveSlug("all")}
                className={`w-full text-left px-2.5 py-1.5 text-xs transition ${
                  activeSlug === "all"
                    ? "text-terracotta font-medium bg-blush-soft/40"
                    : "text-taupe hover:text-espresso"
                }`}
              >
                All Sections ({bookCats.reduce((s, c) => s + c.items.length, 0)})
              </button>
              {bookCats.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveSlug(cat.slug)}
                  className={`w-full text-left px-2.5 py-1.5 text-xs transition flex items-center justify-between ${
                    activeSlug === cat.slug
                      ? "text-terracotta font-medium bg-blush-soft/40"
                      : "text-taupe hover:text-espresso"
                  }`}
                >
                  <span className="truncate">{cat.name}</span>
                  <span className="text-[10px] opacity-60">{cat.items.length}</span>
                </button>
              ))}
            </div>
          )}
        </aside>

        {/* CENTER FEED (5 Cols): Fast-Add Kitchen Dish Cards */}
        <main className="lg:col-span-5 space-y-6">
          <div className="relative">
            <Search className="w-4 h-4 text-taupe absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Quick-search dishes, pizza, paneer, matcha..."
              className="w-full bg-cream border border-espresso/18 pl-11 pr-10 py-3 text-xs text-espresso placeholder:text-taupe/70 focus:outline-none focus:border-terracotta"
            />
            {query && (
              <button
                type="button"
                aria-label="Clear"
                onClick={() => setQuery("")}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-taupe hover:text-espresso"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {filteredCats.length === 0 ? (
            <div className="bg-cream border border-espresso/14 p-12 text-center">
              <p className="font-display text-2xl text-espresso">
                No matching kitchen items.
              </p>
            </div>
          ) : (
            <div className="space-y-8">
              {filteredCats.map((cat) => (
                <section key={cat.id} className="space-y-3">
                  <h2 className="text-[11px] uppercase tracking-[0.28em] text-terracotta font-medium border-b border-espresso/12 pb-2">
                    {cat.name}
                  </h2>

                  <div className="space-y-2.5">
                    {cat.items.map((item) => {
                      const qty = getQty(item.id);
                      return (
                        <div
                          key={item.id}
                          className={`p-4 border transition flex items-start justify-between gap-4 ${
                            qty > 0
                              ? "bg-cream border-terracotta/50"
                              : "bg-cream/85 border-espresso/12 hover:border-espresso/30"
                          }`}
                        >
                          <div className="min-w-0 space-y-1">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="w-2.5 h-2.5 border border-olive inline-flex items-center justify-center shrink-0">
                                <span className="w-1.5 h-1.5 rounded-full bg-olive" />
                              </span>
                              <h3 className="font-display text-xl text-espresso leading-tight">
                                {item.name}
                              </h3>
                            </div>

                            {item.description && (
                              <p className="text-xs text-taupe font-light leading-relaxed">
                                {item.description}
                              </p>
                            )}

                            <div className="flex flex-wrap items-center gap-2 pt-1">
                              <span className="text-xs font-medium text-espresso tabular-nums">
                                {item.price > 0 ? formatInr(item.price) : "Price on WhatsApp"}
                              </span>
                              {item.isSignature && (
                                <span className="text-[8px] uppercase tracking-[0.2em] bg-blush-soft text-terracotta px-2 py-0.5">
                                  Signature
                                </span>
                              )}
                              {item.isJain && (
                                <span className="text-[8px] uppercase tracking-[0.2em] bg-olive/15 text-olive px-2 py-0.5">
                                  Jain
                                </span>
                              )}
                            </div>
                          </div>

                          <div className="shrink-0 pt-1">
                            {qty > 0 ? (
                              <div className="inline-flex items-center bg-espresso text-cream">
                                <button
                                  type="button"
                                  onClick={() => updateQty(item.id, -1)}
                                  className="px-2.5 py-1.5 hover:bg-terracotta transition"
                                >
                                  <Minus className="w-3 h-3" />
                                </button>
                                <span className="px-2.5 text-xs font-medium tabular-nums">
                                  {qty}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => updateQty(item.id, 1)}
                                  className="px-2.5 py-1.5 hover:bg-terracotta transition"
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
                                className="px-3.5 py-1.5 border border-espresso/25 hover:bg-espresso hover:text-cream text-[10px] uppercase tracking-[0.22em] text-espresso transition inline-flex items-center gap-1"
                              >
                                <Plus className="w-3 h-3" /> Add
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
        </main>

        {/* RIGHT DOCK (4 Cols): Live Perforated Kitchen Receipt Ticket */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24">
          <div className="bg-cream border border-espresso/22 shadow-[0_24px_50px_-32px_rgba(36,22,18,0.35)]">
            <div className="bg-espresso text-cream px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-4 h-4 text-champagne" />
                <span className="text-[10px] uppercase tracking-[0.28em]">
                  Kitchen Order Ticket
                </span>
              </div>
              <span className="text-[10px] uppercase tracking-[0.22em] text-champagne">
                {totalCount} {totalCount === 1 ? "Item" : "Items"}
              </span>
            </div>

            <div className="p-6">
              {bagItems.length === 0 ? (
                <div className="py-10 text-center space-y-2">
                  <p className="font-display text-2xl text-espresso">
                    Your order ticket is empty.
                  </p>
                  <p className="text-xs text-taupe font-light">
                    Tap <strong>+ Add</strong> on any dish to build your pickup or local
                    delivery order.
                  </p>
                </div>
              ) : (
                <div className="space-y-5">
                  <div className="divide-y divide-dashed divide-espresso/15 max-h-[320px] overflow-y-auto pr-1">
                    {bagItems.map((item) => (
                      <div
                        key={item.menuItemId}
                        className="py-3 first:pt-0 flex items-center justify-between gap-3 text-xs"
                      >
                        <div className="min-w-0">
                          <p className="font-medium text-espresso truncate">
                            {item.name}
                          </p>
                          <p className="text-[11px] text-taupe">
                            {item.price > 0
                              ? `${formatInr(item.price)} × ${item.quantity}`
                              : `Qty ${item.quantity} · Desk price`}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <div className="inline-flex items-center border border-espresso/20 bg-limestone">
                            <button
                              type="button"
                              onClick={() => updateQty(item.menuItemId, -1)}
                              className="p-1 hover:text-terracotta"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-2 text-xs tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQty(item.menuItemId, 1)}
                              className="p-1 hover:text-terracotta"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-dashed border-espresso/25 pt-4 space-y-2">
                    <div className="flex items-baseline justify-between">
                      <span className="text-[10px] uppercase tracking-[0.24em] text-taupe">
                        Estimated Subtotal
                      </span>
                      <span className="font-display text-2xl text-espresso tabular-nums">
                        {subtotal > 0 ? formatInr(subtotal) : "Confirmed on WhatsApp"}
                      </span>
                    </div>
                    <p className="text-[11px] text-taupe font-light">
                      Zero online gateway fee — pay via UPI or Cash on pickup/delivery.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setDrawerOpen(true)}
                    className="w-full bg-terracotta hover:bg-burgundy text-cream py-4 px-6 text-[10px] uppercase tracking-[0.26em] font-medium transition inline-flex items-center justify-center gap-2"
                  >
                    Enter Delivery / Pickup Details
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={clearCart}
                    className="w-full inline-flex items-center justify-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-taupe hover:text-terracotta py-1 transition"
                  >
                    <Trash2 className="w-3 h-3" /> Clear Ticket
                  </button>
                </div>
              )}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
