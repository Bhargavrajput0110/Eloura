"use client";

import { useState } from "react";
import { X, Minus, Plus } from "lucide-react";
import { useOrderBag } from "./OrderProvider";
import { formatInr, buildWhatsAppUrl } from "@/lib/format";

interface OrderBagDrawerProps {
  brandName: string;
  whatsappNumber: string;
  address: string;
}

interface PlacedOrder {
  orderCode: string;
  customerName: string;
  customerPhone: string;
  fulfillmentType: string;
  deliveryAddress: string | null;
  scheduledTime: string;
  totalAmount: number;
  items: { name: string; quantity: number; lineTotal: number }[];
}

export function OrderBagDrawer({
  brandName,
  whatsappNumber,
  address,
}: OrderBagDrawerProps) {
  const { items, drawerOpen, setDrawerOpen, updateQty, removeItem, clearCart, subtotal } =
    useOrderBag();

  const [fulfillmentType, setFulfillmentType] = useState<"PICKUP" | "DELIVERY">("PICKUP");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [scheduledTime, setScheduledTime] = useState("ASAP (30–40 min)");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [placedOrder, setPlacedOrder] = useState<PlacedOrder | null>(null);

  if (!drawerOpen) return null;

  async function handlePlaceOrder(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          customerPhone,
          fulfillmentType,
          deliveryAddress: fulfillmentType === "DELIVERY" ? deliveryAddress : null,
          scheduledTime,
          notes,
          items: items.map((i) => ({
            menuItemId: i.menuItemId,
            quantity: i.quantity,
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to place order.");
        setSubmitting(false);
        return;
      }
      setPlacedOrder(data.order);
      clearCart();
    } catch {
      setError("Connection error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  const whatsAppOrderSummary = placedOrder
    ? [
        `Hello ${brandName}, I just placed an online order.`,
        `Order Ref: ${placedOrder.orderCode}`,
        `Name: ${placedOrder.customerName}`,
        `Mode: ${placedOrder.fulfillmentType}${
          placedOrder.deliveryAddress ? ` — ${placedOrder.deliveryAddress}` : ""
        }`,
        `Timing: ${placedOrder.scheduledTime}`,
        "",
        ...placedOrder.items.map(
          (i) => `• ${i.name} × ${i.quantity} (${formatInr(i.lineTotal)})`
        ),
        "",
        `Total: ${formatInr(placedOrder.totalAmount)} (Pay via UPI / Cash)`,
      ].join("\n")
    : "";

  return (
    <div
      className="fixed inset-0 z-50 bg-espresso/60 backdrop-blur-[2px] flex justify-end"
      onClick={() => setDrawerOpen(false)}
    >
      <div
        className="w-full max-w-md bg-cream h-full flex flex-col border-l border-espresso/15 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-7 py-6 border-b border-espresso/12 flex items-center justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-[0.28em] text-taupe">
              {placedOrder ? "Order Received" : "Direct Kitchen Order"}
            </p>
            <h2 className="font-display text-3xl text-espresso mt-0.5">
              {placedOrder ? placedOrder.orderCode : "Your Order Bag"}
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close bag"
            onClick={() => {
              setDrawerOpen(false);
              if (placedOrder) setPlacedOrder(null);
            }}
            className="p-2 text-espresso/70 hover:text-terracotta transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-7 py-6">
          {placedOrder ? (
            <div className="space-y-6">
              <p className="text-sm text-taupe leading-relaxed">
                Thank you, <strong className="text-espresso">{placedOrder.customerName}</strong>.
                Our kitchen has received your order and will confirm via WhatsApp or phone on{" "}
                <strong className="text-espresso">{placedOrder.customerPhone}</strong>.
              </p>

              <div className="border-y border-espresso/12 py-5 space-y-3">
                <div className="flex justify-between text-xs text-taupe">
                  <span className="uppercase tracking-[0.2em]">Fulfillment</span>
                  <span className="text-espresso font-medium">
                    {placedOrder.fulfillmentType === "DELIVERY" ? "Local Delivery" : "Self Pickup"} ·{" "}
                    {placedOrder.scheduledTime}
                  </span>
                </div>
                {placedOrder.deliveryAddress ? (
                  <p className="text-xs text-taupe">{placedOrder.deliveryAddress}</p>
                ) : (
                  <p className="text-xs text-taupe">Pickup at: {address}</p>
                )}
              </div>

              <div className="space-y-2.5">
                {placedOrder.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between text-sm">
                    <span className="text-espresso">
                      {item.quantity} × {item.name}
                    </span>
                    <span className="text-espresso">
                      {item.lineTotal > 0 ? formatInr(item.lineTotal) : "₹ —"}
                    </span>
                  </div>
                ))}
                <div className="pt-3 mt-3 border-t border-espresso/12 flex justify-between items-baseline">
                  <span className="text-[11px] uppercase tracking-[0.22em] text-taupe">
                    Total (Pay on Delivery / Pickup)
                  </span>
                  <span className="font-display text-2xl text-espresso">
                    {formatInr(placedOrder.totalAmount)}
                  </span>
                </div>
              </div>

              <div className="pt-2 space-y-3">
                <a
                  href={buildWhatsAppUrl(whatsappNumber, whatsAppOrderSummary)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center bg-olive hover:opacity-90 text-cream text-[11px] uppercase tracking-[0.22em] font-medium py-4 rounded-full transition"
                >
                  Send Order on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setPlacedOrder(null);
                    setDrawerOpen(false);
                  }}
                  className="block w-full text-center border border-espresso/20 text-espresso hover:border-espresso text-[11px] uppercase tracking-[0.22em] py-3.5 rounded-full transition"
                >
                  Return to Menu
                </button>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16">
              <p className="font-display text-2xl text-espresso">Your bag is empty</p>
              <p className="text-xs text-taupe mt-2 max-w-[240px] leading-relaxed">
                Select plates, espresso pours, or desserts from the menu to start a pickup or delivery order.
              </p>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="mt-6 border border-espresso text-espresso hover:bg-espresso hover:text-cream text-[10px] uppercase tracking-[0.24em] px-6 py-3 transition"
              >
                Browse Menu
              </button>
            </div>
          ) : (
            <form id="eloura-order-form" onSubmit={handlePlaceOrder} className="space-y-7">
              {/* Line Items */}
              <div className="divide-y divide-espresso/10 border-b border-espresso/12">
                {items.map((item) => (
                  <div key={item.menuItemId} className="py-4 flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <p className="font-display text-xl text-espresso leading-snug">
                        {item.name}
                      </p>
                      <p className="text-xs text-taupe mt-0.5">
                        {item.price > 0 ? `${formatInr(item.price)} each` : "Price confirmed by desk"}
                      </p>
                      <button
                        type="button"
                        onClick={() => removeItem(item.menuItemId)}
                        className="text-[10px] uppercase tracking-[0.18em] text-taupe hover:text-terracotta mt-2"
                      >
                        Remove
                      </button>
                    </div>
                    <div className="flex flex-col items-end gap-2 shrink-0">
                      <div className="inline-flex items-center border border-espresso/20">
                        <button
                          type="button"
                          onClick={() => updateQty(item.menuItemId, -1)}
                          aria-label="Decrease quantity"
                          className="p-1.5 text-espresso hover:bg-sand transition"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-3 text-xs font-medium">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.menuItemId, 1)}
                          aria-label="Increase quantity"
                          className="p-1.5 text-espresso hover:bg-sand transition"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <span className="text-xs font-medium text-espresso">
                        {item.price > 0 ? formatInr(item.price * item.quantity) : "₹ —"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Fulfillment Toggle */}
              <div>
                <p className="text-[10px] uppercase tracking-[0.24em] text-taupe mb-2.5">
                  Fulfillment
                </p>
                <div className="grid grid-cols-2 border border-espresso/20">
                  <button
                    type="button"
                    onClick={() => setFulfillmentType("PICKUP")}
                    className={`py-2.5 text-[11px] uppercase tracking-[0.2em] transition ${
                      fulfillmentType === "PICKUP"
                        ? "bg-espresso text-cream"
                        : "bg-transparent text-espresso hover:bg-sand/60"
                    }`}
                  >
                    Self Pickup
                  </button>
                  <button
                    type="button"
                    onClick={() => setFulfillmentType("DELIVERY")}
                    className={`py-2.5 text-[11px] uppercase tracking-[0.2em] transition ${
                      fulfillmentType === "DELIVERY"
                        ? "bg-espresso text-cream"
                        : "bg-transparent text-espresso hover:bg-sand/60"
                    }`}
                  >
                    Local Delivery
                  </button>
                </div>
              </div>

              {/* Customer Inputs */}
              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.22em] text-taupe mb-1.5">
                    Name *
                  </label>
                  <input
                    required
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Full name"
                    className="w-full bg-transparent border-b border-espresso/25 py-2 text-sm text-espresso focus:outline-none focus:border-terracotta"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.22em] text-taupe mb-1.5">
                    Phone / WhatsApp *
                  </label>
                  <input
                    required
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="+91 98200 00000"
                    className="w-full bg-transparent border-b border-espresso/25 py-2 text-sm text-espresso focus:outline-none focus:border-terracotta"
                  />
                </div>
                {fulfillmentType === "DELIVERY" && (
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.22em] text-taupe mb-1.5">
                      Delivery Address *
                    </label>
                    <textarea
                      required
                      rows={2}
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                      placeholder="Flat / Building, Street, Landmark"
                      className="w-full bg-transparent border-b border-espresso/25 py-2 text-sm text-espresso focus:outline-none focus:border-terracotta"
                    />
                  </div>
                )}
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.22em] text-taupe mb-1.5">
                    Preferred Timing
                  </label>
                  <select
                    value={scheduledTime}
                    onChange={(e) => setScheduledTime(e.target.value)}
                    className="w-full bg-cream border-b border-espresso/25 py-2 text-sm text-espresso focus:outline-none focus:border-terracotta"
                  >
                    <option value="ASAP (30–40 min)">ASAP (30–40 min)</option>
                    <option value="1:00 PM">1:00 PM</option>
                    <option value="2:00 PM">2:00 PM</option>
                    <option value="7:30 PM">7:30 PM</option>
                    <option value="8:30 PM">8:30 PM</option>
                    <option value="9:30 PM">9:30 PM</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.22em] text-taupe mb-1.5">
                    Kitchen Note (Optional)
                  </label>
                  <input
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Allergies, cutlery, spice level..."
                    className="w-full bg-transparent border-b border-espresso/25 py-2 text-sm text-espresso focus:outline-none focus:border-terracotta"
                  />
                </div>
              </div>

              {error && (
                <p className="text-xs text-terracotta border-l-2 border-terracotta pl-3 py-1">
                  {error}
                </p>
              )}
            </form>
          )}
        </div>

        {/* Footer */}
        {!placedOrder && items.length > 0 && (
          <div className="px-7 py-6 border-t border-espresso/12 bg-limestone/60 space-y-4">
            <div className="flex items-baseline justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-[0.24em] text-taupe">Subtotal</p>
                <p className="text-[11px] text-taupe mt-0.5">
                  No prepayment · Pay via UPI or Cash
                </p>
              </div>
              <p className="font-display text-3xl text-espresso">{formatInr(subtotal)}</p>
            </div>
            <button
              type="submit"
              form="eloura-order-form"
              disabled={submitting}
              className="w-full bg-terracotta hover:bg-terracotta-deep disabled:opacity-50 text-cream text-[11px] uppercase tracking-[0.24em] font-medium py-4 rounded-full transition"
            >
              {submitting ? "Placing Order..." : "Place Order"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

