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
    subtitle: "Afro-house vinyl sets, vermilion aperitifs & sunset small plates under the fringe canopy.",
    category: "SUNDOWNER",
    date: "2026-12-19",
    startTime: "6:30 PM",
    endTime: "12:30 AM",
    zone: "The Curved Fringe Bar & Promenade",
    coverImage: "/images/eloura/signature-cooler.jpg",
    description:
      "Step into Elóura as golden hour melts into deep terracotta twilight. Curated vinyl selectors spin organic Afro-house and Balearic grooves around our curved bar.",
    highlights: JSON.stringify([
      "Live 5-hour vinyl & percussion set",
      "Welcome Crimson Fringe Aperitif on arrival",
      "Curated wood-fired grazing menu",
    ]),
    dressCode: "Terracotta, Linen & Sunset Neutrals",
    tiers: [
      {
        id: "fallback-tier-1",
        name: "Early Bird Guest Pass",
        description: "General entry + 1 signature welcome drink.",
        price: 1500,
        capacity: 60,
        soldCount: 24,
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

