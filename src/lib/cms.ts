import { prisma } from "./prisma";

export interface SpaceCard {
  title: string;
  subtitle: string;
  image: string;
  description: string;
}

export interface SiteContent {
  brandName: string;
  tagline: string;
  announcementText: string;
  heroEyebrow: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  heroImage: string;
  storyEyebrow: string;
  storyHeadline: string;
  storyBody: string;
  storyQuote: string;
  city: string;
  address: string;
  hours: string;
  phone: string;
  whatsappNumber: string;
  email: string;
  instagramHandle: string;
  instagramUrl: string;
  spaces: SpaceCard[];
}

export const FALLBACK_CONTENT: SiteContent = {
  brandName: "ELÓURA",
  tagline: "Inspired by the world, curated for you.",
  announcementText: "",
  heroEyebrow: "THE ALL DAY TABLE · INDIAN KITCHEN · COFFEE & MATCHA",
  heroHeadline: "Inspired by the world, curated for you.",
  heroSubheadline:
    "All-day vegetarian dining, slow-marinated Indian classics, Elektra specialty coffee, and ceremonial matcha — served beneath warm terracotta canopies.",
  heroPrimaryCta: "Reserve a Table",
  heroSecondaryCta: "Order Online",
  heroImage: "/images/eloura/candlelit-lounge.jpg",
  storyEyebrow: "THE ROOM",
  storyHeadline: "Built for slow brunches and unhurried nights.",
  storyBody:
    "Elóura moves effortlessly through the day. Start with Pistachio Lattes and Matcha Atelier pours at our curved terracotta counter, stay for Burrata Chaat, wood-oven pizzas, and 72-Hour Tandoori Paneer around the velvet long table.",
  storyQuote: "Good food, warm light, and tables meant to linger around.",
  city: "Bandra West, Mumbai",
  address: "14 Pali Hill Courtyard, Bandra West, Mumbai 400050",
  hours: "Tue – Sun · 12:00 PM – 1:30 AM",
  phone: "+91 98204 51200",
  whatsappNumber: "919820451200",
  email: "reservations@eloura.in",
  instagramHandle: "@eloura.mumbai",
  instagramUrl: "https://instagram.com",
  spaces: [
    {
      title: "The Candlelit Booths",
      subtitle: "Sage Damask & Warm Glow",
      image: "/images/eloura/candlelit-lounge.jpg",
      description:
        "Intimate botanical-upholstered booths lit by brass table lamps beneath the hanging crimson fringe canopy.",
    },
    {
      title: "Terracotta & Palms",
      subtitle: "Architectural Textures",
      image: "/images/eloura/terracotta-palms.jpg",
      description:
        "Curved vertical terracotta tiles, backlit tropical palms, and warm globe sconces against sunlit plaster.",
    },
    {
      title: "ELÓURA × Vellorea",
      subtitle: "The Sculpted Arrival",
      image: "/images/eloura/eloura-wall-sign.jpg",
      description:
        "A raw hand-chiseled plaster entrance wall opening into warm amber light and cascading terracotta threads.",
    },
    {
      title: "The Bird-Light Canopy",
      subtitle: "Elektra Espresso Counter",
      image: "/images/eloura/bird-chandelier-bar.jpg",
      description:
        "Glowing origami bird lights suspended inside our signature crimson fringe installation above the coffee bar.",
    },
  ],
};

export async function getSiteContent(): Promise<SiteContent> {
  try {
    const rows = await prisma.siteSetting.findMany();
    const map: Record<string, string> = {};
    for (const row of rows) {
      map[row.key] = row.value;
    }

  let spaces = FALLBACK_CONTENT.spaces;
  if (map.spacesJson) {
    try {
      const parsed = JSON.parse(map.spacesJson);
      if (Array.isArray(parsed) && parsed.length > 0) {
        spaces = parsed;
      }
    } catch {
      // keep fallback
    }
  }

  return {
    brandName: map.brandName ?? FALLBACK_CONTENT.brandName,
    tagline: map.tagline ?? FALLBACK_CONTENT.tagline,
    announcementText: map.announcementText ?? FALLBACK_CONTENT.announcementText,
    heroEyebrow: map.heroEyebrow ?? FALLBACK_CONTENT.heroEyebrow,
    heroHeadline: map.heroHeadline ?? FALLBACK_CONTENT.heroHeadline,
    heroSubheadline: map.heroSubheadline ?? FALLBACK_CONTENT.heroSubheadline,
    heroPrimaryCta: map.heroPrimaryCta ?? FALLBACK_CONTENT.heroPrimaryCta,
    heroSecondaryCta: map.heroSecondaryCta ?? FALLBACK_CONTENT.heroSecondaryCta,
    heroImage: map.heroImage ?? FALLBACK_CONTENT.heroImage,
    storyEyebrow: map.storyEyebrow ?? FALLBACK_CONTENT.storyEyebrow,
    storyHeadline: map.storyHeadline ?? FALLBACK_CONTENT.storyHeadline,
    storyBody: map.storyBody ?? FALLBACK_CONTENT.storyBody,
    storyQuote: map.storyQuote ?? FALLBACK_CONTENT.storyQuote,
    city: map.city ?? FALLBACK_CONTENT.city,
    address: map.address ?? FALLBACK_CONTENT.address,
    hours: map.hours ?? FALLBACK_CONTENT.hours,
    phone: map.phone ?? FALLBACK_CONTENT.phone,
    whatsappNumber: map.whatsappNumber ?? FALLBACK_CONTENT.whatsappNumber,
    email: map.email ?? FALLBACK_CONTENT.email,
    instagramHandle: map.instagramHandle ?? FALLBACK_CONTENT.instagramHandle,
    instagramUrl: map.instagramUrl ?? FALLBACK_CONTENT.instagramUrl,
    spaces,
  };
  } catch {
    return FALLBACK_CONTENT;
  }
}
