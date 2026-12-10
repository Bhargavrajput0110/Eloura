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

  // Seed menu if not already seeded with the full 181-item real ELÓURA menu
  const currentMenuCount = await prisma.menuItem.count();
  if (currentMenuCount < 170) {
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
  }

  // Seed curated events if empty
  const existingEvents = await prisma.event.count();
  if (existingEvents === 0) {
    await prisma.event.create({
      data: {
        title: "Crimson Sundowner Sessions",
        slug: "crimson-sundowner-sessions",
        subtitle: "Afro-house vinyl sets, botanical coolers & wood-oven plates under the fringe canopy.",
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
        isPublished: true,
        isFeatured: true,
        tiers: {
          create: [
            {
              name: "Early Bird Guest Pass",
              description: "Entry + 1 signature welcome cooler or coffee creation.",
              price: 1500,
              capacity: 60,
              soldCount: 24,
              sortOrder: 1,
            },
            {
              name: "Lounge Cover Pass",
              description: "Priority entry + INR 2,500 redeemable food & beverage credit.",
              price: 2800,
              capacity: 40,
              soldCount: 15,
              sortOrder: 2,
            },
            {
              name: "Candlelit Booth (Up to 4)",
              description: "Reserved sage damask booth + chef's sharing platter + 4 signature drinks.",
              price: 10000,
              capacity: 8,
              soldCount: 3,
              sortOrder: 3,
            },
          ],
        },
      },
    });

    await prisma.event.create({
      data: {
        title: "The Velvet Long Table: 6-Course Supper",
        slug: "velvet-long-table-feast",
        subtitle: "An intimate 24-seat candlelit vegetarian tasting supper at our walnut communal table.",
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
          "6-course off-menu chef's tasting menu (Jain option available)",
          "Paired with Clarified Matcha & Botanical Spritz flights",
        ]),
        dressCode: "Evening Chic",
        isPublished: true,
        isFeatured: true,
        tiers: {
          create: [
            {
              name: "Tasting Supper Seat",
              description: "6-course chef's tasting supper + welcome botanical pour.",
              price: 3200,
              capacity: 16,
              soldCount: 6,
              sortOrder: 1,
            },
            {
              name: "Supper + Pairing Flight",
              description: "6-course supper paired with 4 signature tea & botanical pours.",
              price: 4500,
              capacity: 8,
              soldCount: 3,
              sortOrder: 2,
            },
          ],
        },
      },
    });

    await prisma.event.create({
      data: {
        title: "Elektra After Dark: Coffee & Vinyl",
        slug: "elektra-after-dark",
        subtitle: "Late-night Pistachio Lattes, Orange Tonic Cold Brews, vinyl jazz & Basque cheesecake.",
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
        isPublished: true,
        isFeatured: false,
        tiers: {
          create: [
            {
              name: "Listening Bar Pass",
              description: "Entry + 1 signature Coffee Journal or Matcha Atelier drink.",
              price: 1200,
              capacity: 50,
              soldCount: 11,
              sortOrder: 1,
            },
            {
              name: "Counter Duo Pass (2 Guests)",
              description: "Two reserved curved bar seats + 2 drinks + shared dessert.",
              price: 2800,
              capacity: 10,
              soldCount: 2,
              sortOrder: 2,
            },
          ],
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
