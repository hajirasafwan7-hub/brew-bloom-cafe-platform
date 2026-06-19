import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const categories = [
    { name: "Coffee", slug: "coffee", sortOrder: 1 },
    { name: "Matcha", slug: "matcha", sortOrder: 2 },
    { name: "Seasonal", slug: "seasonal", sortOrder: 3 },
  ];

  for (const cat of categories) {
    await prisma.menuCategory.upsert({
      where: { slug: cat.slug },
      create: cat,
      update: cat,
    });
  }

  const coffee = await prisma.menuCategory.findUnique({
    where: { slug: "coffee" },
  });
  const matcha = await prisma.menuCategory.findUnique({
    where: { slug: "matcha" },
  });
  const seasonal = await prisma.menuCategory.findUnique({
    where: { slug: "seasonal" },
  });

  const items = [
    {
      categoryId: matcha!.id,
      name: "Bloom Matcha Latte",
      description: "Ceremonial grade matcha with oat milk.",
      price: 6.5,
      tags: ["Seasonal", "Vegan"],
      imageUrl:
        "https://images.unsplash.com/photo-1515823064-df3fc9fe8f47?w=600&h=700&fit=crop",
      available: true,
    },
    {
      categoryId: coffee!.id,
      name: "Sage Cold Brew",
      description: "Slow-steeped for 18 hours.",
      price: 5.5,
      tags: ["Coffee"],
      imageUrl:
        "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&h=500&fit=crop",
      available: true,
    },
    {
      categoryId: seasonal!.id,
      name: "Terracotta Cortado",
      description: "Espresso with steamed milk in ceramic.",
      price: 4.75,
      tags: ["Seasonal"],
      imageUrl:
        "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=600&h=800&fit=crop",
      available: true,
    },
  ];

  for (const item of items) {
    const existing = await prisma.menuItem.findFirst({
      where: { name: item.name },
    });
    if (!existing) {
      await prisma.menuItem.create({ data: item });
    }
  }

  const tiers = [
    { name: "Seed", minPoints: 0, perk: "Welcome drink on signup" },
    { name: "Sprout", minPoints: 200, perk: "10% off seasonal drinks" },
    { name: "Petal", minPoints: 500, perk: "Free pastry with any drink" },
    { name: "Bloom", minPoints: 1000, perk: "Exclusive tasting events" },
  ];

  for (const tier of tiers) {
    await prisma.rewardTier.upsert({
      where: { name: tier.name },
      create: tier,
      update: tier,
    });
  }

  const moodPosts = [
    {
      imageUrl:
        "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=500&h=650&fit=crop",
      caption: "Morning light through the bloom window",
    },
    {
      imageUrl:
        "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=500&h=400&fit=crop",
      caption: "Ceramic pour over ritual",
    },
  ];

  for (const post of moodPosts) {
    const existing = await prisma.moodBoardPost.findFirst({
      where: { caption: post.caption },
    });
    if (!existing) {
      await prisma.moodBoardPost.create({ data: post });
    }
  }

  await prisma.table.createMany({
    data: [
      { name: "Window Nook", capacity: 2 },
      { name: "Garden Table", capacity: 4 },
      { name: "Communal Bench", capacity: 8 },
    ],
    skipDuplicates: true,
  });

  console.log("Seed complete");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
