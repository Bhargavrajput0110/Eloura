"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  LayoutDashboard,
  ShoppingBag,
  CalendarCheck,
  Ticket,
  UtensilsCrossed,
  Sliders,
  LogOut,
  ExternalLink,
  Plus,
  Trash2,
  Search,
} from "lucide-react";
import type { SiteContent } from "@/lib/cms";
import { formatInr, formatEventDate, buildWhatsAppUrl } from "@/lib/format";

interface ReservationRow {
  id: string;
  referenceCode: string;
  guestName: string;
  guestPhone: string;
  guestEmail: string | null;
  date: string;
  timeSlot: string;
  guests: number;
  seatingPreference: string;
  occasion: string | null;
  message: string | null;
  status: string;
  adminNotes: string | null;
  createdAt: string;
}

interface FoodOrderItemRow {
  id: string;
  name: string;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
}

interface FoodOrderRow {
  id: string;
  orderCode: string;
  customerName: string;
  customerPhone: string;
  fulfillmentType: string;
  deliveryAddress: string | null;
  scheduledTime: string;
  notes: string | null;
  subtotal: number;
  totalAmount: number;
  status: string;
  createdAt: string;
  items: FoodOrderItemRow[];
}

interface TierRow {
  id: string;
  name: string;
  description: string;
  price: number;
  capacity: number;
  soldCount: number;
}

interface EventRow {
  id: string;
  title: string;
  slug: string;
  subtitle: string;
  category: string;
  date: string;
  startTime: string;
  endTime: string;
  zone: string;
  coverImage: string;
  description: string;
  highlights: string;
  dressCode: string;
  isPublished: boolean;
  isFeatured: boolean;
  tiers: TierRow[];
}

interface TicketOrderRow {
  id: string;
  orderCode: string;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  quantity: number;
  unitPrice: number;
  totalAmount: number;
  paymentMode: string;
  status: string;
  createdAt: string;
  checkedInAt: string | null;
  event: { title: string; date: string; startTime: string; zone: string };
  tier: { name: string };
}

interface MenuItemRow {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  price: number;
  dietary: string;
  isSignature: boolean;
  isSpicy: boolean;
  isJain: boolean;
  isAvailable: boolean;
}

interface MenuCategoryRow {
  id: string;
  book: string;
  name: string;
  slug: string;
  description: string | null;
  items: MenuItemRow[];
}

interface AdminDashboardProps {
  adminName: string;
  initialSiteContent: SiteContent;
  initialReservations: ReservationRow[];
  initialFoodOrders: FoodOrderRow[];
  initialEvents: EventRow[];
  initialTicketOrders: TicketOrderRow[];
  initialMenuCategories: MenuCategoryRow[];
}

type TabKey = "overview" | "orders" | "reservations" | "events" | "menu" | "cms";

const PRESET_IMAGES = [
  { label: "Candlelit Lounge", path: "/images/eloura/candlelit-lounge.jpg" },
  { label: "ELÓURA × Vellorea Wall", path: "/images/eloura/eloura-wall-sign.jpg" },
  { label: "Terracotta & Palms", path: "/images/eloura/terracotta-palms.jpg" },
  { label: "Bird-Light Canopy Bar", path: "/images/eloura/bird-chandelier-bar.jpg" },
  { label: "Wanderings Signature Cooler", path: "/images/eloura/signature-cooler.jpg" },
  { label: "Forest & Fungi Pizza", path: "/images/eloura/forest-fungi-pizza.jpg" },
  { label: "Avocado & Black Sesame Toast", path: "/images/eloura/avocado-toast.jpg" },
  { label: "The Curved Bar (Wide)", path: "/images/eloura/bar-chandelier.jpg" },
  { label: "The Main Terrazzo Room", path: "/images/eloura/terrazzo-hall.jpg" },
  { label: "The Long Table", path: "/images/eloura/velvet-dining.jpg" },
];

export function AdminDashboard({
  adminName,
  initialSiteContent,
  initialReservations,
  initialFoodOrders,
  initialEvents,
  initialTicketOrders,
  initialMenuCategories,
}: AdminDashboardProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabKey>("overview");
  const [toast, setToast] = useState<string>("");

  const [site, setSite] = useState<SiteContent>(initialSiteContent);
  const [savingCms, setSavingCms] = useState(false);

  const [foodOrders, setFoodOrders] = useState<FoodOrderRow[]>(initialFoodOrders);
  const [orderFilter, setOrderFilter] = useState<string>("ALL");

  const [reservations, setReservations] = useState<ReservationRow[]>(initialReservations);
  const [resFilter, setResFilter] = useState<string>("ALL");

  const [events, setEvents] = useState<EventRow[]>(initialEvents);
  const [ticketOrders, setTicketOrders] = useState<TicketOrderRow[]>(initialTicketOrders);
  const [ticketSearch, setTicketSearch] = useState("");
  const [showNewEventForm, setShowNewEventForm] = useState(false);

  // New Event Form State
  const [evTitle, setEvTitle] = useState("");
  const [evSubtitle, setEvSubtitle] = useState("");
  const [evCategory, setEvCategory] = useState("SUNDOWNER");
  const [evDate, setEvDate] = useState("2026-12-31");
  const [evStartTime, setEvStartTime] = useState("8:00 PM");
  const [evEndTime, setEvEndTime] = useState("1:00 AM");
  const [evZone, setEvZone] = useState("The Curved Bar");
  const [evCover, setEvCover] = useState("/images/eloura/bar-chandelier.jpg");
  const [evDesc, setEvDesc] = useState("");
  const [evHighlights, setEvHighlights] = useState(
    "Welcome aperitif on arrival\nLive vinyl set\nFull wood-fired kitchen menu"
  );
  const [evTierName, setEvTierName] = useState("Guest Pass");
  const [evTierPrice, setEvTierPrice] = useState(1800);
  const [evTierCap, setEvTierCap] = useState(60);

  // Menu State
  const [menuCategories, setMenuCategories] =
    useState<MenuCategoryRow[]>(initialMenuCategories);
  const [adminMenuBook, setAdminMenuBook] = useState<string>("ALL_DAY");
  const [priceDrafts, setPriceDrafts] = useState<Record<string, string>>({});
  const [dishCategoryId, setDishCategoryId] = useState(
    initialMenuCategories[0]?.id ?? ""
  );
  const [dishName, setDishName] = useState("");
  const [dishDesc, setDishDesc] = useState("");
  const [dishPrice, setDishPrice] = useState(395);
  const [dishDietary, setDishDietary] = useState("VEG");
  const [dishSignature, setDishSignature] = useState(false);
  const [dishJain, setDishJain] = useState(false);
  const [dishSpicy, setDishSpicy] = useState(false);

  function notify(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(""), 3000);
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  // Online Food Order Handlers
  async function updateFoodOrderStatus(id: string, status: string) {
    const res = await fetch(`/api/orders/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      const data = await res.json();
      setFoodOrders((prev) =>
        prev.map((o) => (o.id === id ? { ...o, status: data.order.status } : o))
      );
      notify(`Order marked ${status}`);
    }
  }

  async function deleteFoodOrder(id: string) {
    const res = await fetch(`/api/orders/${id}`, { method: "DELETE" });
    if (res.ok) {
      setFoodOrders((prev) => prev.filter((o) => o.id !== id));
      notify("Order removed");
    }
  }

  // Reservations Handlers
  async function updateReservationStatus(id: string, status: string) {
    const res = await fetch(`/api/reservations/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      const data = await res.json();
      setReservations((prev) =>
        prev.map((r) => (r.id === id ? { ...r, status: data.reservation.status } : r))
      );
      notify(`Reservation marked ${status}`);
    }
  }

  async function deleteReservation(id: string) {
    const res = await fetch(`/api/reservations/${id}`, { method: "DELETE" });
    if (res.ok) {
      setReservations((prev) => prev.filter((r) => r.id !== id));
      notify("Reservation removed");
    }
  }

  // Events & Tickets Handlers
  async function handleCreateEvent(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: evTitle,
        subtitle: evSubtitle,
        category: evCategory,
        date: evDate,
        startTime: evStartTime,
        endTime: evEndTime,
        zone: evZone,
        coverImage: evCover,
        description: evDesc || evSubtitle,
        highlights: evHighlights,
        isPublished: true,
        isFeatured: true,
        tiers: [
          {
            name: evTierName,
            description: "Entry + 1 welcome pour",
            price: evTierPrice,
            capacity: evTierCap,
          },
        ],
      }),
    });
    if (res.ok) {
      const data = await res.json();
      setEvents((prev) => [data.event, ...prev]);
      setEvTitle("");
      setEvSubtitle("");
      setEvDesc("");
      setShowNewEventForm(false);
      notify("Event published");
    }
  }

  async function toggleEventPublish(ev: EventRow) {
    const res = await fetch(`/api/events/${ev.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isPublished: !ev.isPublished }),
    });
    if (res.ok) {
      setEvents((prev) =>
        prev.map((item) =>
          item.id === ev.id ? { ...item, isPublished: !ev.isPublished } : item
        )
      );
      notify(ev.isPublished ? "Moved to draft" : "Published live");
    }
  }

  async function deleteEvent(id: string) {
    const res = await fetch(`/api/events/${id}`, { method: "DELETE" });
    if (res.ok) {
      setEvents((prev) => prev.filter((e) => e.id !== id));
      notify("Event deleted");
    }
  }

  async function updateTicketStatus(id: string, status: string) {
    const res = await fetch(`/api/tickets/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      const data = await res.json();
      setTicketOrders((prev) =>
        prev.map((o) =>
          o.id === id
            ? { ...o, status: data.order.status, checkedInAt: data.order.checkedInAt }
            : o
        )
      );
      notify(`Pass ${data.order.orderCode} updated`);
    }
  }

  // Menu Handlers
  async function handleAddDish(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/menu", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        categoryId: dishCategoryId,
        name: dishName,
        description: dishDesc,
        price: dishPrice,
        dietary: dishDietary,
        isSignature: dishSignature,
        isJain: dishJain,
        isSpicy: dishSpicy,
      }),
    });
    if (res.ok) {
      const data = await res.json();
      setMenuCategories((prev) =>
        prev.map((cat) =>
          cat.id === dishCategoryId
            ? { ...cat, items: [...cat.items, data.item] }
            : cat
        )
      );
      setDishName("");
      setDishDesc("");
      setDishSignature(false);
      setDishJain(false);
      setDishSpicy(false);
      notify("Dish added to menu");
    }
  }

  async function saveDishPrice(item: MenuItemRow) {
    const raw = priceDrafts[item.id];
    if (raw === undefined) return;
    const nextPrice = Math.max(0, Math.round(Number(raw) || 0));
    const res = await fetch(`/api/menu/${item.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ price: nextPrice }),
    });
    if (res.ok) {
      setMenuCategories((prev) =>
        prev.map((cat) => ({
          ...cat,
          items: cat.items.map((i) =>
            i.id === item.id ? { ...i, price: nextPrice } : i
          ),
        }))
      );
      setPriceDrafts((prev) => {
        const copy = { ...prev };
        delete copy[item.id];
        return copy;
      });
      notify(`Updated ${item.name} price to ₹${nextPrice}`);
    }
  }

  async function toggleDishAvailable(item: MenuItemRow) {
    const res = await fetch(`/api/menu/${item.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isAvailable: !item.isAvailable }),
    });
    if (res.ok) {
      setMenuCategories((prev) =>
        prev.map((cat) => ({
          ...cat,
          items: cat.items.map((i) =>
            i.id === item.id ? { ...i, isAvailable: !i.isAvailable } : i
          ),
        }))
      );
      notify(item.isAvailable ? "Hidden from menu" : "Restored to menu");
    }
  }

  async function deleteDish(item: MenuItemRow) {
    const res = await fetch(`/api/menu/${item.id}`, { method: "DELETE" });
    if (res.ok) {
      setMenuCategories((prev) =>
        prev.map((cat) => ({
          ...cat,
          items: cat.items.filter((i) => i.id !== item.id),
        }))
      );
      notify("Dish deleted");
    }
  }

  // CMS Save
  async function handleSaveCms(e: React.FormEvent) {
    e.preventDefault();
    setSavingCms(true);
    const res = await fetch("/api/cms", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(site),
    });
    setSavingCms(false);
    if (res.ok) {
      notify("Site content saved");
    }
  }

  const newOrdersCount = foodOrders.filter((o) => o.status === "NEW").length;
  const pendingResCount = reservations.filter((r) => r.status === "PENDING").length;
  const activeTickets = ticketOrders.filter((o) => o.status !== "CANCELLED");
  const totalTicketsSold = activeTickets.reduce((s, o) => s + o.quantity, 0);
  const totalMenuItems = menuCategories.reduce((s, c) => s + c.items.length, 0);

  const filteredFoodOrders =
    orderFilter === "ALL"
      ? foodOrders
      : foodOrders.filter((o) => o.status === orderFilter);

  const filteredReservations =
    resFilter === "ALL"
      ? reservations
      : reservations.filter((r) => r.status === resFilter);

  const filteredTickets = ticketOrders.filter((o) => {
    const q = ticketSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      o.orderCode.toLowerCase().includes(q) ||
      o.guestName.toLowerCase().includes(q) ||
      o.guestPhone.toLowerCase().includes(q) ||
      o.event.title.toLowerCase().includes(q)
    );
  });

  const navItems: { key: TabKey; label: string; icon: React.ReactNode; badge?: number }[] = [
    { key: "overview", label: "Overview", icon: <LayoutDashboard className="w-4 h-4" /> },
    {
      key: "orders",
      label: "Online Orders",
      icon: <ShoppingBag className="w-4 h-4" />,
      badge: newOrdersCount,
    },
    {
      key: "reservations",
      label: "Reservations",
      icon: <CalendarCheck className="w-4 h-4" />,
      badge: pendingResCount,
    },
    {
      key: "events",
      label: "Events & Passes",
      icon: <Ticket className="w-4 h-4" />,
      badge: events.length,
    },
    { key: "menu", label: "Menu", icon: <UtensilsCrossed className="w-4 h-4" /> },
    { key: "cms", label: "Site CMS", icon: <Sliders className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-limestone text-espresso flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="lg:w-64 bg-espresso text-cream flex flex-col justify-between p-6 shrink-0">
        <div>
          <div className="pb-6 mb-6 border-b border-cream/15">
            <p className="font-display text-2xl tracking-[0.3em]">{site.brandName}</p>
            <p className="text-[10px] uppercase tracking-[0.26em] text-blush mt-1.5">
              Management Desk
            </p>
          </div>

          <nav className="space-y-1">
            {navItems.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setActiveTab(item.key)}
                className={`w-full flex items-center justify-between px-3.5 py-3 text-[11px] uppercase tracking-[0.2em] transition ${
                  activeTab === item.key
                    ? "bg-terracotta text-cream"
                    : "text-cream/70 hover:bg-cream/8 hover:text-cream"
                }`}
              >
                <span className="flex items-center gap-3">
                  {item.icon}
                  {item.label}
                </span>
                {item.badge !== undefined && item.badge > 0 && (
                  <span
                    className={`text-[10px] px-2 py-0.5 font-medium ${
                      activeTab === item.key
                        ? "bg-cream text-terracotta"
                        : "bg-cream/15 text-blush"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            ))}
          </nav>
        </div>

        <div className="pt-6 mt-6 border-t border-cream/15 space-y-3">
          <p className="text-[11px] text-cream/55">{adminName}</p>
          <div className="flex items-center gap-2">
            <Link
              href="/"
              target="_blank"
              className="flex-1 inline-flex items-center justify-center gap-1.5 border border-cream/25 hover:border-cream text-cream text-[10px] uppercase tracking-[0.2em] py-2.5 transition"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Live Site
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="border border-cream/25 hover:bg-terracotta hover:border-terracotta text-cream px-3 py-2.5 transition"
              title="Sign Out"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Workspace */}
      <main className="flex-1 p-6 sm:p-10 max-w-6xl w-full mx-auto">
        {toast && (
          <div className="fixed bottom-6 right-6 z-50 bg-espresso text-cream px-5 py-3 text-[11px] uppercase tracking-[0.22em] border border-cream/20 shadow-xl">
            {toast}
          </div>
        )}

        {/* OVERVIEW */}
        {activeTab === "overview" && (
          <div className="space-y-10">
            <div className="pb-6 border-b border-espresso/12">
              <p className="text-[10px] uppercase tracking-[0.28em] text-terracotta">Overview</p>
              <h1 className="font-display text-4xl sm:text-5xl font-light text-espresso mt-1">
                Today at {site.brandName}
              </h1>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-espresso/12 border border-espresso/12">
              <button
                type="button"
                onClick={() => setActiveTab("orders")}
                className="bg-cream p-6 text-left hover:bg-limestone transition"
              >
                <p className="text-[10px] uppercase tracking-[0.22em] text-taupe">
                  New Online Orders
                </p>
                <p className="font-display text-5xl text-terracotta mt-2">{newOrdersCount}</p>
                <p className="text-xs text-taupe mt-2">{foodOrders.length} total orders</p>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("reservations")}
                className="bg-cream p-6 text-left hover:bg-limestone transition"
              >
                <p className="text-[10px] uppercase tracking-[0.22em] text-taupe">
                  Pending Tables
                </p>
                <p className="font-display text-5xl text-espresso mt-2">{pendingResCount}</p>
                <p className="text-xs text-taupe mt-2">{reservations.length} total requests</p>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("events")}
                className="bg-cream p-6 text-left hover:bg-limestone transition"
              >
                <p className="text-[10px] uppercase tracking-[0.22em] text-taupe">
                  Event Passes Sold
                </p>
                <p className="font-display text-5xl text-olive mt-2">{totalTicketsSold}</p>
                <p className="text-xs text-taupe mt-2">{events.length} active events</p>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("menu")}
                className="bg-cream p-6 text-left hover:bg-limestone transition"
              >
                <p className="text-[10px] uppercase tracking-[0.22em] text-taupe">Menu Dishes</p>
                <p className="font-display text-5xl text-espresso mt-2">{totalMenuItems}</p>
                <p className="text-xs text-taupe mt-2">
                  {menuCategories.length} categories live
                </p>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-cream border border-espresso/12 p-6">
                <div className="flex items-baseline justify-between pb-4 mb-4 border-b border-espresso/10">
                  <h2 className="font-display text-2xl text-espresso">Latest Online Orders</h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab("orders")}
                    className="text-[10px] uppercase tracking-[0.22em] text-terracotta"
                  >
                    Open Queue →
                  </button>
                </div>
                {foodOrders.length === 0 ? (
                  <p className="text-xs text-taupe py-6">No online orders yet.</p>
                ) : (
                  <div className="divide-y divide-espresso/10">
                    {foodOrders.slice(0, 4).map((o) => (
                      <div key={o.id} className="py-3 flex items-center justify-between text-xs">
                        <div>
                          <p className="font-medium text-espresso">
                            {o.orderCode} · {o.customerName}
                          </p>
                          <p className="text-taupe mt-0.5">
                            {o.fulfillmentType} · {o.items.length} item(s) ·{" "}
                            {formatInr(o.totalAmount)}
                          </p>
                        </div>
                        <span className="text-[10px] uppercase tracking-[0.2em] text-terracotta">
                          {o.status}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="bg-cream border border-espresso/12 p-6">
                <div className="flex items-baseline justify-between pb-4 mb-4 border-b border-espresso/10">
                  <h2 className="font-display text-2xl text-espresso">Latest Table Requests</h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab("reservations")}
                    className="text-[10px] uppercase tracking-[0.22em] text-terracotta"
                  >
                    Open Queue →
                  </button>
                </div>
                <div className="divide-y divide-espresso/10">
                  {reservations.slice(0, 4).map((r) => (
                    <div key={r.id} className="py-3 flex items-center justify-between text-xs">
                      <div>
                        <p className="font-medium text-espresso">
                          {r.guestName} · {r.guests} guests
                        </p>
                        <p className="text-taupe mt-0.5">
                          {formatEventDate(r.date)} · {r.timeSlot}
                        </p>
                      </div>
                      <span className="text-[10px] uppercase tracking-[0.2em] text-taupe">
                        {r.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ONLINE ORDERS QUEUE */}
        {activeTab === "orders" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-espresso/12">
              <div>
                <p className="text-[10px] uppercase tracking-[0.28em] text-terracotta">
                  Pickup & Local Delivery
                </p>
                <h1 className="font-display text-4xl font-light text-espresso mt-1">
                  Online Orders
                </h1>
              </div>
              <div className="flex flex-wrap gap-2">
                {["ALL", "NEW", "PREPARING", "READY", "COMPLETED", "CANCELLED"].map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setOrderFilter(st)}
                    className={`px-3.5 py-2 text-[10px] uppercase tracking-[0.2em] border transition ${
                      orderFilter === st
                        ? "bg-espresso text-cream border-espresso"
                        : "bg-cream text-espresso border-espresso/15 hover:border-espresso"
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            {filteredFoodOrders.length === 0 ? (
              <div className="bg-cream border border-espresso/12 p-12 text-center text-sm text-taupe">
                No online orders in this filter.
              </div>
            ) : (
              <div className="space-y-4">
                {filteredFoodOrders.map((o) => {
                  const waText = `Hello ${o.customerName}, update from ${site.brandName} regarding your order ${o.orderCode} (${formatInr(o.totalAmount)}): Status is now ${o.status}.`;
                  return (
                    <div
                      key={o.id}
                      className="bg-cream border border-espresso/12 p-6 flex flex-col lg:flex-row lg:items-start justify-between gap-6"
                    >
                      <div className="space-y-3 flex-1">
                        <div className="flex flex-wrap items-baseline gap-3">
                          <span className="font-mono text-xs text-terracotta font-medium">
                            {o.orderCode}
                          </span>
                          <h3 className="font-display text-2xl text-espresso">
                            {o.customerName}
                          </h3>
                          <span className="text-[10px] uppercase tracking-[0.2em] border border-espresso/20 px-2.5 py-0.5">
                            {o.fulfillmentType} · {o.scheduledTime}
                          </span>
                          <span className="text-[10px] uppercase tracking-[0.2em] text-olive font-medium">
                            {o.status}
                          </span>
                        </div>

                        <p className="text-xs text-taupe">
                          Phone: <strong className="text-espresso">{o.customerPhone}</strong>
                          {o.deliveryAddress ? ` · Deliver to: ${o.deliveryAddress}` : ""}
                        </p>

                        <div className="border-t border-espresso/10 pt-3 space-y-1 text-xs">
                          {o.items.map((item) => (
                            <div key={item.id} className="flex justify-between max-w-md">
                              <span>
                                {item.quantity} × {item.name}
                              </span>
                              <span className="text-taupe">{formatInr(item.lineTotal)}</span>
                            </div>
                          ))}
                          <div className="flex justify-between max-w-md pt-2 border-t border-espresso/10 font-medium text-espresso">
                            <span>Total (UPI / Cash)</span>
                            <span>{formatInr(o.totalAmount)}</span>
                          </div>
                        </div>

                        {o.notes && (
                          <p className="text-xs text-walnut italic">Note: &ldquo;{o.notes}&rdquo;</p>
                        )}
                      </div>

                      <div className="flex flex-wrap lg:flex-col items-stretch gap-2 shrink-0 min-w-[160px]">
                        <a
                          href={buildWhatsAppUrl(o.customerPhone, waText)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-center bg-olive hover:opacity-90 text-cream text-[10px] uppercase tracking-[0.2em] px-4 py-2.5 transition"
                        >
                          WhatsApp Customer
                        </a>
                        <a
                          href={`tel:${o.customerPhone.replace(/\s+/g, "")}`}
                          className="text-center border border-espresso/25 hover:border-espresso text-espresso text-[10px] uppercase tracking-[0.2em] px-4 py-2.5 transition"
                        >
                          Call Customer
                        </a>
                        {o.status === "NEW" && (
                          <button
                            type="button"
                            onClick={() => updateFoodOrderStatus(o.id, "PREPARING")}
                            className="bg-espresso text-cream text-[10px] uppercase tracking-[0.2em] px-4 py-2.5 hover:bg-terracotta transition"
                          >
                            Start Preparing
                          </button>
                        )}
                        {o.status === "PREPARING" && (
                          <button
                            type="button"
                            onClick={() => updateFoodOrderStatus(o.id, "READY")}
                            className="bg-terracotta text-cream text-[10px] uppercase tracking-[0.2em] px-4 py-2.5"
                          >
                            Mark Ready
                          </button>
                        )}
                        {o.status === "READY" && (
                          <button
                            type="button"
                            onClick={() => updateFoodOrderStatus(o.id, "COMPLETED")}
                            className="bg-olive text-cream text-[10px] uppercase tracking-[0.2em] px-4 py-2.5"
                          >
                            Mark Completed
                          </button>
                        )}
                        <div className="flex items-center justify-between pt-1">
                          {o.status !== "CANCELLED" && o.status !== "COMPLETED" && (
                            <button
                              type="button"
                              onClick={() => updateFoodOrderStatus(o.id, "CANCELLED")}
                              className="text-[10px] uppercase tracking-[0.18em] text-terracotta hover:underline"
                            >
                              Cancel
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => deleteFoodOrder(o.id)}
                            className="text-taupe hover:text-terracotta ml-auto p-1"
                            title="Delete order"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* RESERVATIONS */}
        {activeTab === "reservations" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-espresso/12">
              <div>
                <p className="text-[10px] uppercase tracking-[0.28em] text-terracotta">
                  Host Desk
                </p>
                <h1 className="font-display text-4xl font-light text-espresso mt-1">
                  Table Reservations
                </h1>
              </div>
              <div className="flex flex-wrap gap-2">
                {["ALL", "PENDING", "CONFIRMED", "DECLINED"].map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setResFilter(st)}
                    className={`px-3.5 py-2 text-[10px] uppercase tracking-[0.2em] border transition ${
                      resFilter === st
                        ? "bg-espresso text-cream border-espresso"
                        : "bg-cream text-espresso border-espresso/15 hover:border-espresso"
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              {filteredReservations.length === 0 ? (
                <div className="bg-cream border border-espresso/12 p-12 text-center text-sm text-taupe">
                  No reservations in this filter.
                </div>
              ) : (
                filteredReservations.map((r) => {
                  const waReply = buildWhatsAppUrl(
                    r.guestPhone,
                    `Hello ${r.guestName}, your table request (${r.referenceCode}) at ${site.brandName} for ${r.guests} guests on ${formatEventDate(r.date)} at ${r.timeSlot} (${r.seatingPreference}) is confirmed. We look forward to hosting you.`
                  );

                  return (
                    <div
                      key={r.id}
                      className="bg-cream border border-espresso/12 p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5"
                    >
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-baseline gap-3">
                          <span className="font-mono text-xs text-terracotta">
                            {r.referenceCode}
                          </span>
                          <h3 className="font-display text-2xl text-espresso">{r.guestName}</h3>
                          <span className="text-[10px] uppercase tracking-[0.2em] text-taupe border border-espresso/15 px-2.5 py-0.5">
                            {r.status}
                          </span>
                        </div>
                        <p className="text-xs text-walnut">
                          {formatEventDate(r.date)} · {r.timeSlot} · {r.guests} Guests ·{" "}
                          {r.seatingPreference}
                          {r.occasion ? ` · ${r.occasion}` : ""}
                        </p>
                        <p className="text-xs text-taupe">{r.guestPhone}</p>
                        {r.message && (
                          <p className="text-xs text-walnut italic pt-1">
                            &ldquo;{r.message}&rdquo;
                          </p>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        <a
                          href={waReply}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-olive hover:opacity-90 text-cream text-[10px] uppercase tracking-[0.2em] px-4 py-2.5 transition"
                        >
                          WhatsApp Guest
                        </a>
                        <a
                          href={`tel:${r.guestPhone.replace(/\s+/g, "")}`}
                          className="border border-espresso/25 hover:border-espresso text-espresso text-[10px] uppercase tracking-[0.2em] px-4 py-2.5 transition"
                        >
                          Call
                        </a>
                        {r.status !== "CONFIRMED" && (
                          <button
                            type="button"
                            onClick={() => updateReservationStatus(r.id, "CONFIRMED")}
                            className="bg-espresso text-cream text-[10px] uppercase tracking-[0.2em] px-4 py-2.5 hover:bg-terracotta transition"
                          >
                            Confirm
                          </button>
                        )}
                        {r.status !== "DECLINED" && (
                          <button
                            type="button"
                            onClick={() => updateReservationStatus(r.id, "DECLINED")}
                            className="text-[10px] uppercase tracking-[0.2em] text-terracotta px-3 py-2.5 hover:underline"
                          >
                            Decline
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => deleteReservation(r.id)}
                          className="p-2 text-taupe hover:text-terracotta"
                          title="Delete reservation"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}

        {/* EVENTS & PASSES */}
        {activeTab === "events" && (
          <div className="space-y-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-espresso/12">
              <div>
                <p className="text-[10px] uppercase tracking-[0.28em] text-terracotta">
                  Calendar & Ticketing
                </p>
                <h1 className="font-display text-4xl font-light text-espresso mt-1">
                  Events & Passes
                </h1>
              </div>
              <button
                type="button"
                onClick={() => setShowNewEventForm((v) => !v)}
                className="inline-flex items-center gap-2 bg-terracotta hover:bg-terracotta-deep text-cream text-[11px] uppercase tracking-[0.22em] px-5 py-3 transition"
              >
                <Plus className="w-3.5 h-3.5" />
                {showNewEventForm ? "Close Form" : "New Event"}
              </button>
            </div>

            {showNewEventForm && (
              <form
                onSubmit={handleCreateEvent}
                className="bg-cream border border-espresso/15 p-7 space-y-5"
              >
                <h2 className="font-display text-2xl text-espresso">Create Event</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <input
                    required
                    placeholder="Event Title"
                    value={evTitle}
                    onChange={(e) => setEvTitle(e.target.value)}
                    className="bg-limestone border border-espresso/15 px-3.5 py-2.5"
                  />
                  <select
                    value={evCategory}
                    onChange={(e) => setEvCategory(e.target.value)}
                    className="bg-limestone border border-espresso/15 px-3.5 py-2.5"
                  >
                    <option value="SUNDOWNER">SUNDOWNER</option>
                    <option value="DINING">DINING</option>
                    <option value="MUSIC">MUSIC</option>
                    <option value="PRIVATE">PRIVATE</option>
                  </select>
                  <input
                    required
                    placeholder="Short Subtitle"
                    value={evSubtitle}
                    onChange={(e) => setEvSubtitle(e.target.value)}
                    className="sm:col-span-2 bg-limestone border border-espresso/15 px-3.5 py-2.5"
                  />
                  <input
                    required
                    type="date"
                    value={evDate}
                    onChange={(e) => setEvDate(e.target.value)}
                    className="bg-limestone border border-espresso/15 px-3.5 py-2.5"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      required
                      placeholder="Start"
                      value={evStartTime}
                      onChange={(e) => setEvStartTime(e.target.value)}
                      className="bg-limestone border border-espresso/15 px-3 py-2.5"
                    />
                    <input
                      required
                      placeholder="End"
                      value={evEndTime}
                      onChange={(e) => setEvEndTime(e.target.value)}
                      className="bg-limestone border border-espresso/15 px-3 py-2.5"
                    />
                  </div>
                  <input
                    placeholder="Space / Zone"
                    value={evZone}
                    onChange={(e) => setEvZone(e.target.value)}
                    className="bg-limestone border border-espresso/15 px-3.5 py-2.5"
                  />
                  <select
                    value={evCover}
                    onChange={(e) => setEvCover(e.target.value)}
                    className="bg-limestone border border-espresso/15 px-3.5 py-2.5"
                  >
                    {PRESET_IMAGES.map((img) => (
                      <option key={img.path} value={img.path}>
                        Photo: {img.label}
                      </option>
                    ))}
                  </select>
                  <textarea
                    rows={2}
                    placeholder="Description"
                    value={evDesc}
                    onChange={(e) => setEvDesc(e.target.value)}
                    className="sm:col-span-2 bg-limestone border border-espresso/15 px-3.5 py-2.5"
                  />
                  <textarea
                    rows={2}
                    placeholder="Highlights (one per line)"
                    value={evHighlights}
                    onChange={(e) => setEvHighlights(e.target.value)}
                    className="sm:col-span-2 bg-limestone border border-espresso/15 px-3.5 py-2.5"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-espresso/10 text-sm">
                  <input
                    required
                    placeholder="Pass Tier Name"
                    value={evTierName}
                    onChange={(e) => setEvTierName(e.target.value)}
                    className="bg-limestone border border-espresso/15 px-3.5 py-2.5"
                  />
                  <input
                    required
                    type="number"
                    min={0}
                    placeholder="Price (INR)"
                    value={evTierPrice}
                    onChange={(e) => setEvTierPrice(Number(e.target.value))}
                    className="bg-limestone border border-espresso/15 px-3.5 py-2.5"
                  />
                  <input
                    required
                    type="number"
                    min={1}
                    placeholder="Capacity"
                    value={evTierCap}
                    onChange={(e) => setEvTierCap(Number(e.target.value))}
                    className="bg-limestone border border-espresso/15 px-3.5 py-2.5"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-espresso hover:bg-terracotta text-cream text-[11px] uppercase tracking-[0.22em] px-6 py-3.5 transition"
                >
                  Publish Event
                </button>
              </form>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {events.map((ev) => {
                const sold = ev.tiers.reduce((s, t) => s + t.soldCount, 0);
                const cap = ev.tiers.reduce((s, t) => s + t.capacity, 0);
                return (
                  <div
                    key={ev.id}
                    className="bg-cream border border-espresso/12 p-5 flex flex-col justify-between gap-4"
                  >
                    <div className="flex gap-4">
                      <img
                        src={ev.coverImage}
                        alt={ev.title}
                        className="w-20 h-20 object-cover shrink-0 bg-sand"
                      />
                      <div className="min-w-0">
                        <p className="text-[10px] uppercase tracking-[0.22em] text-taupe">
                          {ev.category} · {ev.isPublished ? "Live" : "Draft"}
                        </p>
                        <h3 className="font-display text-2xl text-espresso truncate mt-1">
                          {ev.title}
                        </h3>
                        <p className="text-xs text-taupe mt-0.5">
                          {formatEventDate(ev.date)} · {sold}/{cap} passes sold
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t border-espresso/10 text-xs">
                      <Link
                        href={`/events/${ev.slug}`}
                        target="_blank"
                        className="text-terracotta hover:underline"
                      >
                        View Page →
                      </Link>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => toggleEventPublish(ev)}
                          className="text-[10px] uppercase tracking-[0.2em] border border-espresso/20 px-3 py-1.5 hover:border-espresso"
                        >
                          {ev.isPublished ? "Unpublish" : "Publish"}
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteEvent(ev.id)}
                          className="text-taupe hover:text-terracotta"
                          title="Delete event"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Ticket Check-In Table */}
            <div className="bg-cream border border-espresso/12 p-6 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-2xl text-espresso">
                    Issued Passes & Door Check-In
                  </h2>
                  <p className="text-xs text-taupe">
                    Search by pass code (ELR-...) or guest name.
                  </p>
                </div>
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-taupe absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={ticketSearch}
                    onChange={(e) => setTicketSearch(e.target.value)}
                    placeholder="Search code or guest..."
                    className="bg-limestone border border-espresso/15 pl-9 pr-4 py-2 text-xs w-64 focus:outline-none focus:border-terracotta"
                  />
                </div>
              </div>

              {filteredTickets.length === 0 ? (
                <p className="text-xs text-taupe py-6 text-center">No ticket orders yet.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-espresso/12 text-[10px] uppercase tracking-[0.2em] text-taupe">
                      <tr>
                        <th className="py-3 pr-4">Code</th>
                        <th className="py-3 pr-4">Guest</th>
                        <th className="py-3 pr-4">Event</th>
                        <th className="py-3 pr-4">Total</th>
                        <th className="py-3 pr-4">Status</th>
                        <th className="py-3 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-espresso/10">
                      {filteredTickets.map((o) => (
                        <tr key={o.id}>
                          <td className="py-3.5 pr-4 font-mono text-terracotta">
                            {o.orderCode}
                          </td>
                          <td className="py-3.5 pr-4">
                            <p className="font-medium text-espresso">{o.guestName}</p>
                            <p className="text-taupe">{o.guestPhone}</p>
                          </td>
                          <td className="py-3.5 pr-4">
                            <p className="text-espresso">{o.event.title}</p>
                            <p className="text-taupe">
                              {o.tier.name} × {o.quantity}
                            </p>
                          </td>
                          <td className="py-3.5 pr-4">{formatInr(o.totalAmount)}</td>
                          <td className="py-3.5 pr-4 uppercase text-[10px] tracking-[0.18em]">
                            {o.status}
                          </td>
                          <td className="py-3.5 text-right space-x-3 whitespace-nowrap">
                            {o.status === "CONFIRMED" && (
                              <button
                                type="button"
                                onClick={() => updateTicketStatus(o.id, "CHECKED_IN")}
                                className="bg-olive text-cream px-3 py-1.5 text-[10px] uppercase tracking-[0.18em]"
                              >
                                Check In
                              </button>
                            )}
                            {o.status !== "CANCELLED" && (
                              <button
                                type="button"
                                onClick={() => updateTicketStatus(o.id, "CANCELLED")}
                                className="text-terracotta hover:underline"
                              >
                                Cancel
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* MENU EDITOR */}
        {activeTab === "menu" && (
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-espresso/12">
              <div>
                <p className="text-[10px] uppercase tracking-[0.28em] text-terracotta">Menu CMS</p>
                <h1 className="font-display text-4xl font-light text-espresso mt-1">
                  Dishes, Beverages &amp; Pricing
                </h1>
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  { key: "ALL_DAY", label: "All Day Table" },
                  { key: "INDIAN_KITCHEN", label: "Indian Kitchen" },
                  { key: "BEVERAGES", label: "Beverages" },
                ].map((b) => (
                  <button
                    key={b.key}
                    type="button"
                    onClick={() => setAdminMenuBook(b.key)}
                    className={`px-4 py-2 text-[10px] uppercase tracking-[0.2em] border transition ${
                      adminMenuBook === b.key
                        ? "bg-espresso text-cream border-espresso"
                        : "bg-cream text-espresso border-espresso/15 hover:border-espresso"
                    }`}
                  >
                    {b.label}
                  </button>
                ))}
              </div>
            </div>

            <form
              onSubmit={handleAddDish}
              className="bg-cream border border-espresso/12 p-6 grid grid-cols-1 sm:grid-cols-12 gap-3 items-end text-xs"
            >
              <div className="sm:col-span-3">
                <label className="block text-[10px] uppercase tracking-[0.2em] text-taupe mb-1">
                  Section
                </label>
                <select
                  value={dishCategoryId}
                  onChange={(e) => setDishCategoryId(e.target.value)}
                  className="w-full bg-limestone border border-espresso/15 px-3 py-2.5"
                >
                  {menuCategories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-3">
                <label className="block text-[10px] uppercase tracking-[0.2em] text-taupe mb-1">
                  Item Name *
                </label>
                <input
                  required
                  value={dishName}
                  onChange={(e) => setDishName(e.target.value)}
                  placeholder="Burrata Chaat"
                  className="w-full bg-limestone border border-espresso/15 px-3 py-2.5"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-[10px] uppercase tracking-[0.2em] text-taupe mb-1">
                  Price (INR)
                </label>
                <input
                  type="number"
                  min={0}
                  value={dishPrice}
                  onChange={(e) => setDishPrice(Number(e.target.value))}
                  className="w-full bg-limestone border border-espresso/15 px-3 py-2.5"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-[10px] uppercase tracking-[0.2em] text-taupe mb-1">
                  Type
                </label>
                <select
                  value={dishDietary}
                  onChange={(e) => setDishDietary(e.target.value)}
                  className="w-full bg-limestone border border-espresso/15 px-3 py-2.5"
                >
                  <option value="VEG">Food (Veg)</option>
                  <option value="BEVERAGE">Beverage</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <button
                  type="submit"
                  className="w-full bg-terracotta hover:bg-terracotta-deep text-cream uppercase tracking-[0.2em] py-2.5 transition"
                >
                  Add Item
                </button>
              </div>
              <div className="sm:col-span-6">
                <input
                  value={dishDesc}
                  onChange={(e) => setDishDesc(e.target.value)}
                  placeholder="Short description..."
                  className="w-full bg-limestone border border-espresso/15 px-3 py-2"
                />
              </div>
              <div className="sm:col-span-6 flex flex-wrap items-center gap-4 text-espresso">
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={dishSignature}
                    onChange={(e) => setDishSignature(e.target.checked)}
                  />
                  Chef&apos;s Special
                </label>
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={dishJain}
                    onChange={(e) => setDishJain(e.target.checked)}
                  />
                  Jain
                </label>
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={dishSpicy}
                    onChange={(e) => setDishSpicy(e.target.checked)}
                  />
                  Spicy
                </label>
              </div>
            </form>

            <div className="space-y-6">
              {menuCategories
                .filter((cat) => (cat.book || "ALL_DAY") === adminMenuBook)
                .map((cat) => (
                  <div key={cat.id} className="bg-cream border border-espresso/12 p-6">
                    <h2 className="font-display text-2xl text-espresso pb-3 border-b border-espresso/12">
                      {cat.name}{" "}
                      <span className="text-xs font-sans text-taupe ml-2">
                        ({cat.items.length})
                      </span>
                    </h2>
                    <div className="divide-y divide-espresso/10">
                      {cat.items.map((item) => {
                        const draft = priceDrafts[item.id];
                        const displayPrice = draft !== undefined ? draft : String(item.price);
                        const isDirty = draft !== undefined && Number(draft) !== item.price;

                        return (
                          <div
                            key={item.id}
                            className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                          >
                            <div className="min-w-0">
                              <p className="font-medium text-sm text-espresso flex flex-wrap items-center gap-2">
                                <span>{item.name}</span>
                                {item.isSignature && (
                                  <span className="text-[9px] uppercase tracking-wider text-terracotta bg-blush-soft px-2 py-0.5">
                                    Chef&apos;s Special
                                  </span>
                                )}
                                {item.isJain && (
                                  <span className="text-[9px] uppercase tracking-wider text-olive bg-olive/12 px-2 py-0.5">
                                    Jain
                                  </span>
                                )}
                                {item.isSpicy && (
                                  <span className="text-[9px] uppercase tracking-wider text-sienna border border-sienna/30 px-2 py-0.5">
                                    Spicy
                                  </span>
                                )}
                              </p>
                              <p className="text-taupe mt-0.5">{item.description}</p>
                            </div>
                            <div className="flex items-center gap-2.5 shrink-0">
                              <div className="inline-flex items-center border border-espresso/20 bg-limestone">
                                <span className="pl-2.5 text-taupe">₹</span>
                                <input
                                  type="number"
                                  min={0}
                                  value={displayPrice}
                                  onChange={(e) =>
                                    setPriceDrafts((prev) => ({
                                      ...prev,
                                      [item.id]: e.target.value,
                                    }))
                                  }
                                  className="w-16 bg-transparent px-1.5 py-1 text-xs text-espresso focus:outline-none"
                                  aria-label={`Price for ${item.name}`}
                                />
                                {isDirty && (
                                  <button
                                    type="button"
                                    onClick={() => saveDishPrice(item)}
                                    className="bg-terracotta text-cream px-2.5 py-1 text-[10px] uppercase tracking-wider"
                                  >
                                    Save
                                  </button>
                                )}
                              </div>
                              <button
                                type="button"
                                onClick={() => toggleDishAvailable(item)}
                                className={`px-3 py-1 text-[10px] uppercase tracking-[0.2em] border ${
                                  item.isAvailable
                                    ? "border-olive text-olive"
                                    : "border-taupe/40 text-taupe"
                                }`}
                              >
                                {item.isAvailable ? "Live" : "Hidden"}
                              </button>
                              <button
                                type="button"
                                onClick={() => deleteDish(item)}
                                className="p-1 text-taupe hover:text-terracotta"
                                title="Delete dish"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* WEBSITE CMS */}
        {activeTab === "cms" && (
          <form onSubmit={handleSaveCms} className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-espresso/12">
              <div>
                <p className="text-[10px] uppercase tracking-[0.28em] text-terracotta">
                  Content Management
                </p>
                <h1 className="font-display text-4xl font-light text-espresso mt-1">
                  Website Copy & Contact
                </h1>
              </div>
              <button
                type="submit"
                disabled={savingCms}
                className="bg-terracotta hover:bg-terracotta-deep text-cream text-[11px] uppercase tracking-[0.22em] px-6 py-3.5 transition"
              >
                {savingCms ? "Saving..." : "Save Changes"}
              </button>
            </div>

            <div className="bg-cream border border-espresso/12 p-7 space-y-5">
              <h2 className="font-display text-2xl text-espresso pb-3 border-b border-espresso/10">
                Brand & Hero
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs">
                <div>
                  <label className="block uppercase tracking-[0.2em] text-taupe mb-1.5">
                    Brand Name
                  </label>
                  <input
                    value={site.brandName}
                    onChange={(e) => setSite({ ...site, brandName: e.target.value })}
                    className="w-full bg-limestone border border-espresso/15 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block uppercase tracking-[0.2em] text-taupe mb-1.5">
                    Hero Photo
                  </label>
                  <select
                    value={site.heroImage}
                    onChange={(e) => setSite({ ...site, heroImage: e.target.value })}
                    className="w-full bg-limestone border border-espresso/15 px-3.5 py-2.5 text-sm"
                  >
                    {PRESET_IMAGES.map((img) => (
                      <option key={img.path} value={img.path}>
                        {img.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block uppercase tracking-[0.2em] text-taupe mb-1.5">
                    Optional Top Banner (Leave blank to hide)
                  </label>
                  <input
                    value={site.announcementText}
                    onChange={(e) => setSite({ ...site, announcementText: e.target.value })}
                    className="w-full bg-limestone border border-espresso/15 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block uppercase tracking-[0.2em] text-taupe mb-1.5">
                    Hero Headline
                  </label>
                  <input
                    value={site.heroHeadline}
                    onChange={(e) => setSite({ ...site, heroHeadline: e.target.value })}
                    className="w-full bg-limestone border border-espresso/15 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block uppercase tracking-[0.2em] text-taupe mb-1.5">
                    Hero Subtitle
                  </label>
                  <textarea
                    rows={2}
                    value={site.heroSubheadline}
                    onChange={(e) => setSite({ ...site, heroSubheadline: e.target.value })}
                    className="w-full bg-limestone border border-espresso/15 px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>
            </div>

            <div className="bg-cream border border-espresso/12 p-7 space-y-5">
              <h2 className="font-display text-2xl text-espresso pb-3 border-b border-espresso/10">
                Room Story
              </h2>
              <div className="space-y-4 text-xs">
                <div>
                  <label className="block uppercase tracking-[0.2em] text-taupe mb-1.5">
                    Story Headline
                  </label>
                  <input
                    value={site.storyHeadline}
                    onChange={(e) => setSite({ ...site, storyHeadline: e.target.value })}
                    className="w-full bg-limestone border border-espresso/15 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block uppercase tracking-[0.2em] text-taupe mb-1.5">
                    Story Copy
                  </label>
                  <textarea
                    rows={3}
                    value={site.storyBody}
                    onChange={(e) => setSite({ ...site, storyBody: e.target.value })}
                    className="w-full bg-limestone border border-espresso/15 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block uppercase tracking-[0.2em] text-taupe mb-1.5">
                    Pull Quote
                  </label>
                  <input
                    value={site.storyQuote}
                    onChange={(e) => setSite({ ...site, storyQuote: e.target.value })}
                    className="w-full bg-limestone border border-espresso/15 px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>
            </div>

            <div className="bg-cream border border-espresso/12 p-7 space-y-5">
              <h2 className="font-display text-2xl text-espresso pb-3 border-b border-espresso/10">
                Location, Hours & WhatsApp
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs">
                <div>
                  <label className="block uppercase tracking-[0.2em] text-taupe mb-1.5">City</label>
                  <input
                    value={site.city}
                    onChange={(e) => setSite({ ...site, city: e.target.value })}
                    className="w-full bg-limestone border border-espresso/15 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block uppercase tracking-[0.2em] text-taupe mb-1.5">
                    Hours
                  </label>
                  <input
                    value={site.hours}
                    onChange={(e) => setSite({ ...site, hours: e.target.value })}
                    className="w-full bg-limestone border border-espresso/15 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block uppercase tracking-[0.2em] text-taupe mb-1.5">
                    Address
                  </label>
                  <input
                    value={site.address}
                    onChange={(e) => setSite({ ...site, address: e.target.value })}
                    className="w-full bg-limestone border border-espresso/15 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block uppercase tracking-[0.2em] text-taupe mb-1.5">
                    Phone
                  </label>
                  <input
                    value={site.phone}
                    onChange={(e) => setSite({ ...site, phone: e.target.value })}
                    className="w-full bg-limestone border border-espresso/15 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block uppercase tracking-[0.2em] text-taupe mb-1.5">
                    WhatsApp Number (digits with country code)
                  </label>
                  <input
                    value={site.whatsappNumber}
                    onChange={(e) => setSite({ ...site, whatsappNumber: e.target.value })}
                    className="w-full bg-limestone border border-espresso/15 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block uppercase tracking-[0.2em] text-taupe mb-1.5">
                    Email
                  </label>
                  <input
                    value={site.email}
                    onChange={(e) => setSite({ ...site, email: e.target.value })}
                    className="w-full bg-limestone border border-espresso/15 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block uppercase tracking-[0.2em] text-taupe mb-1.5">
                    Instagram
                  </label>
                  <input
                    value={site.instagramHandle}
                    onChange={(e) => setSite({ ...site, instagramHandle: e.target.value })}
                    className="w-full bg-limestone border border-espresso/15 px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>
            </div>
          </form>
        )}
      </main>
    </div>
  );
}
