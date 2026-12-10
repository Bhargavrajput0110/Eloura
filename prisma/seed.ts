import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { REAL_ELOURA_MENU } from "./real-menu-data";

const prisma = new PrismaClient();

export const DEFAULT_SITE_SETTINGS: Record<string, string> = {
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
  instagramHandle: "@eloura.dining",
  instagramUrl: "https://instagram.com",
  spacesJson: JSON.stringify([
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
  ]),
};

async function main() {
  const passwordHash = await bcrypt.hash("eloura2026", 10);
  await prisma.adminUser.upsert({
    where: { email: "admin@eloura.com" },
    update: {},
    create: {
      email: "admin@eloura.com",
      name: "Elóura Desk",
      passwordHash,
      role: "ADMIN",
    },
  });

  // Update brand identity & copy
  for (const [key, value] of Object.entries(DEFAULT_SITE_SETTINGS)) {
    await prisma.siteSetting.upsert({
      where: { key },
      update: { value },
      create: { key, value },
    });
  }

  // Replace placeholder menu with the complete real ELÓURA menu from the PDFs
  await prisma.menuItem.deleteMany();
  await prisma.menuCategory.deleteMany();

  let catOrder = 1;
  for (const cat of REAL_ELOURA_MENU) {
    await prisma.menuCategory.create({
      data: {
        book: cat.book,
        name: cat.name,
        slug: cat.slug,
        description: cat.description ?? null,
        sortOrder: catOrder++,
        items: {
          create: cat.items.map((item, idx) => ({
            name: item.name,
            description: item.description,
            price: item.price,
            dietary: item.dietary ?? "VEG",
            isSignature: Boolean(item.isSignature),
            isSpicy: Boolean(item.isSpicy),
            isJain: Boolean(item.isJain),
            isAvailable: true,
            sortOrder: idx + 1,
          })),
        },
      },
    });
  }

  // Update cover photos for seeded events so they use the new editorial photography
  await prisma.event.updateMany({
    where: { slug: "crimson-sundowner-sessions" },
    data: { coverImage: "/images/eloura/signature-cooler.jpg" },
  });
  await prisma.event.updateMany({
    where: { slug: "velvet-long-table-feast" },
    data: { coverImage: "/images/eloura/candlelit-lounge.jpg" },
  });
  await prisma.event.updateMany({
    where: { slug: "elektra-after-dark" },
    data: { coverImage: "/images/eloura/bird-chandelier-bar.jpg" },
  });

  const totalItems = await prisma.menuItem.count();
  console.log(`Seeded ELÓURA real menu: ${REAL_ELOURA_MENU.length} sections, ${totalItems} dishes & beverages.`);
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
