import { prisma } from "./prisma";
import { REAL_ELOURA_MENU } from "../../prisma/real-menu-data";
import type { MenuCategoryDTO } from "@/components/MenuSection";
import type { EventDTO } from "@/components/TicketBookingModal";

const FALLBACK_CATEGORIES: MenuCategoryDTO[] = REAL_ELOURA_MENU.map((cat, idx) => ({
  id: `fallback-cat-${idx}`,
  book: cat.book,
  name: cat.name,
  slug: cat.slug,
  description: cat.description ?? null,
  items: cat.items.map((item, iIdx) => ({
    id: `fallback-item-${idx}-${iIdx}`,
    name: item.name,
    description: item.description,
    price: item.price,
    dietary: item.dietary ?? "VEG",
    isSignature: Boolean(item.isSignature),
    isSpicy: Boolean(item.isSpicy),
    isJain: Boolean(item.isJain),
    isAvailable: true,
  })),
}));

const FALLBACK_EVENTS: EventDTO[] = [
  {
    id: "fallback-ev-1",
    title: "Crimson Sundowner Sessions",
    slug: "crimson-sundowner-sessions",
    subtitle:
      "Afro-house vinyl sets, botanical coolers & wood-oven plates under the fringe canopy.",
    category: "SUNDOWNER",
    date: "2026-12-19",
    startTime: "6:30 PM",
    endTime: "12:30 AM",
    zone: "The Curved Bar & Promenade",
    coverImage: "/images/eloura/signature-cooler.jpg",
    description:
      "Five hours of vinyl selectors around our curved terracotta bar, paired with Wanderings botanical coolers and wood-fired sharing plates.",
    highlights: JSON.stringify([
      "Live 5-hour vinyl set by Collective Sol",
      "Welcome Wanderings Signature Cooler on arrival",
      "Full all-day & wood-oven kitchen open all night",
    ]),
    dressCode: "Terracotta, Linen & Evening Chic",
    tiers: [
      {
        id: "fallback-tier-1",
        name: "Early Bird Guest Pass",
        description: "General entry + 1 signature welcome drink.",
        price: 1500,
        capacity: 60,
        soldCount: 24,
      },
      {
        id: "fallback-tier-2",
        name: "Lounge Cover Pass",
        description: "Priority entry + INR 2,500 redeemable food & drink credit.",
        price: 2800,
        capacity: 40,
        soldCount: 15,
      },
    ],
  },
  {
    id: "fallback-ev-2",
    title: "The Velvet Long Table: 6-Course Supper",
    slug: "velvet-long-table-feast",
    subtitle:
      "An intimate 24-seat candlelit vegetarian tasting supper at our walnut communal table.",
    category: "DINING",
    date: "2026-12-26",
    startTime: "8:00 PM",
    endTime: "11:30 PM",
    zone: "The Long Table",
    coverImage: "/images/eloura/candlelit-lounge.jpg",
    description:
      "Twenty-four seats around Elóura's walnut dining table. Six off-menu seasonal vegetarian courses with dedicated Jain pairings available.",
    highlights: JSON.stringify([
      "Exclusive 24-seat candlelit communal supper",
      "6-course off-menu chef's tasting menu (Jain available)",
      "Paired with Clarified Matcha & Botanical Spritz flights",
    ]),
    dressCode: "Evening Chic",
    tiers: [
      {
        id: "fallback-tier-3",
        name: "Tasting Supper Seat",
        description: "6-course chef's tasting supper + welcome botanical pour.",
        price: 3200,
        capacity: 16,
        soldCount: 6,
      },
      {
        id: "fallback-tier-4",
        name: "Supper + Pairing Flight",
        description: "6-course supper paired with 4 signature tea & botanical pours.",
        price: 4500,
        capacity: 8,
        soldCount: 3,
      },
    ],
  },
  {
    id: "fallback-ev-3",
    title: "Elektra After Dark: Coffee & Vinyl",
    slug: "elektra-after-dark",
    subtitle:
      "Late-night Pistachio Lattes, Orange Tonic Cold Brews, vinyl jazz & Basque cheesecake.",
    category: "MUSIC",
    date: "2027-01-02",
    startTime: "9:00 PM",
    endTime: "1:30 AM",
    zone: "The Bird-Light Canopy Bar",
    coverImage: "/images/eloura/bird-chandelier-bar.jpg",
    description:
      "Our Elektra espresso counter transforms into an analog listening bar beneath the glowing bird lights, serving signature cold-brew tonics and warm desserts until 1:30 AM.",
    highlights: JSON.stringify([
      "Coffee Journal & Matcha Atelier late-night flight menu",
      "Warm jazz-house vinyl listening session",
      "Midnight Basque cheesecake & Gulab Jamun churros",
    ]),
    dressCode: "Smart Casual",
    tiers: [
      {
        id: "fallback-tier-5",
        name: "Listening Bar Pass",
        description: "Entry + 1 signature Coffee Journal or Matcha Atelier drink.",
        price: 1200,
        capacity: 50,
        soldCount: 11,
      },
    ],
  },
];

export async function getPublicMenuCategories(): Promise<MenuCategoryDTO[]> {
  try {
    const categories = await prisma.menuCategory.findMany({
      orderBy: { sortOrder: "asc" },
      include: { items: { orderBy: { sortOrder: "asc" } } },
    });
    return categories.length > 0 ? categories : FALLBACK_CATEGORIES;
  } catch {
    return FALLBACK_CATEGORIES;
  }
}

export async function getPublicEvents(): Promise<EventDTO[]> {
  try {
    const events = await prisma.event.findMany({
      where: { isPublished: true },
      orderBy: [{ isFeatured: "desc" }, { date: "asc" }],
      include: { tiers: { orderBy: { sortOrder: "asc" } } },
    });
    return events.length > 0 ? events : FALLBACK_EVENTS;
  } catch {
    return FALLBACK_EVENTS;
  }
}
