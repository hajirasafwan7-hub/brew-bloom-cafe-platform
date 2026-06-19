export const menuCategories = [
  "All",
  "Seasonal",
  "Matcha",
  "Coffee",
  "Vegan",
] as const;

export type MenuCategory = (typeof menuCategories)[number];

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategory;
  image: string;
  tags: string[];
}

export const menuItems: MenuItem[] = [
  {
    id: "1",
    name: "Bloom Matcha Latte",
    description: "Ceremonial grade matcha with oat milk and a hint of vanilla.",
    price: 6.5,
    category: "Matcha",
    image:
      "https://images.unsplash.com/photo-1515823064-df3fc9fe8f47?w=600&h=700&fit=crop",
    tags: ["Seasonal", "Vegan"],
  },
  {
    id: "2",
    name: "Sage Cold Brew",
    description: "Slow-steeped for 18 hours, served over crystal ice.",
    price: 5.5,
    category: "Coffee",
    image:
      "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&h=500&fit=crop",
    tags: ["Coffee"],
  },
  {
    id: "3",
    name: "Terracotta Cortado",
    description: "Espresso cut with steamed milk in a hand-thrown ceramic cup.",
    price: 4.75,
    category: "Coffee",
    image:
      "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=600&h=800&fit=crop",
    tags: ["Seasonal"],
  },
  {
    id: "4",
    name: "Honey Lavender Oat",
    description: "House-made lavender syrup with local wildflower honey.",
    price: 6.0,
    category: "Seasonal",
    image:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&h=600&fit=crop",
    tags: ["Vegan", "Seasonal"],
  },
  {
    id: "5",
    name: "Bloom Affogato",
    description: "Vanilla bean gelato drowned in a double ristretto shot.",
    price: 7.25,
    category: "Seasonal",
    image:
      "https://images.unsplash.com/photo-1559496417-e7f25cb247f3?w=600&h=750&fit=crop",
    tags: ["Seasonal"],
  },
  {
    id: "6",
    name: "Ceramic Pour Over",
    description: "Single-origin beans rotated weekly from small farms.",
    price: 5.0,
    category: "Coffee",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&h=550&fit=crop",
    tags: ["Coffee"],
  },
];

export const moodBoardPosts = [
  {
    id: "mb1",
    image:
      "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=500&h=650&fit=crop",
    alt: "Sunlit café interior with sage green plants",
    caption: "Morning light through the bloom window",
  },
  {
    id: "mb2",
    image:
      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=500&h=400&fit=crop",
    alt: "Latte art in a ceramic cup on wooden table",
    caption: "Ceramic pour over ritual",
  },
  {
    id: "mb3",
    image:
      "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=500&h=600&fit=crop",
    alt: "Fresh pastries displayed on a cream counter",
    caption: "Weekend pastry drop",
  },
  {
    id: "mb4",
    image:
      "https://images.unsplash.com/photo-1498804103079-a6351b050096?w=500&h=700&fit=crop",
    alt: "Matcha preparation with bamboo whisk",
    caption: "Matcha Monday moments",
  },
  {
    id: "mb5",
    image:
      "https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=500&h=450&fit=crop",
    alt: "Cozy reading nook with coffee and books",
    caption: "Slow living corner",
  },
  {
    id: "mb6",
    image:
      "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=500&h=550&fit=crop",
    alt: "Espresso machine pulling a fresh shot",
    caption: "Behind the bar",
  },
];

export const loyaltyData = {
  points: 340,
  nextRewardAt: 500,
  tier: "Sprout",
  nextTier: "Petal",
};
