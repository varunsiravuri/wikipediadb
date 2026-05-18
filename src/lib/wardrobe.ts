export type WardrobeItem = {
  id: string;
  name: string;
  category: string;
  color: string;
  location: string;
  occasion: string;
  weather: string;
  notes: string;
  image: string;
  wornCount: number;
  createdAt: string;
};

export const storageKey = "wardrobe-wiki-items";

export const starterItems: WardrobeItem[] = [
  {
    id: "sample-black-jeans",
    name: "Black straight jeans",
    category: "Bottom",
    color: "Black",
    location: "Wardrobe lower shelf",
    occasion: "College, casual dinners",
    weather: "Mild",
    notes: "Works with oversized shirts and clean sneakers.",
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=85",
    wornCount: 5,
    createdAt: new Date().toISOString(),
  },
  {
    id: "sample-blue-shirt",
    name: "Blue linen shirt",
    category: "Top",
    color: "Blue",
    location: "Hanging rail",
    occasion: "Presentations, brunch",
    weather: "Hot",
    notes: "Looks sharper when paired with dark bottoms.",
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=900&q=85",
    wornCount: 2,
    createdAt: new Date().toISOString(),
  },
  {
    id: "sample-white-sneakers",
    name: "White sneakers",
    category: "Shoes",
    color: "White",
    location: "Shoe rack",
    occasion: "Everyday",
    weather: "Dry",
    notes: "Avoid during rain. Makes darker outfits feel cleaner.",
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=85",
    wornCount: 9,
    createdAt: new Date().toISOString(),
  },
];

export function buildWikiPages(items: WardrobeItem[]) {
  const categoryMap = groupBy(items, "category");
  const occasionMap = groupBy(items, "occasion");
  const weatherMap = groupBy(items, "weather");
  const locationMap = groupBy(items, "location");

  return [
    ...Array.from(categoryMap.entries()).map(([title, values]) => ({
      title: `${title} collection`,
      count: values.length,
      type: "Category",
      summary: values.map((item) => item.name).join(", "),
    })),
    ...Array.from(occasionMap.entries()).map(([title, values]) => ({
      title: `${title} outfits`,
      count: values.length,
      type: "Occasion",
      summary: `Best options: ${values.map((item) => item.name).join(", ")}.`,
    })),
    ...Array.from(weatherMap.entries()).map(([title, values]) => ({
      title: `${title} weather`,
      count: values.length,
      type: "Weather",
      summary: `Weather-ready picks include ${values.map((item) => item.name).join(", ")}.`,
    })),
    ...Array.from(locationMap.entries()).map(([title, values]) => ({
      title,
      count: values.length,
      type: "Location",
      summary: `Stored here: ${values.map((item) => item.name).join(", ")}.`,
    })),
  ].slice(0, 16);
}

export function makeLocalAnswer(query: string, items: WardrobeItem[]) {
  if (items.length === 0) {
    return "Add a few wardrobe memories first, then I can recommend outfits from your real closet.";
  }

  const terms = query.toLowerCase().split(/\W+/).filter(Boolean);
  const scored = items
    .map((item) => {
      const haystack = `${item.name} ${item.category} ${item.color} ${item.occasion} ${item.weather} ${item.notes}`.toLowerCase();
      const score = terms.reduce((total, term) => total + (haystack.includes(term) ? 1 : 0), 0);
      return { item, score };
    })
    .sort((a, b) => b.score - a.score || a.item.wornCount - b.item.wornCount);

  const picks = scored.slice(0, 3).map(({ item }) => item);
  const main = picks[0];
  const companions = picks.slice(1).map((item) => item.name).join(" + ");

  return [
    `Try ${main.name}. It is kept in ${main.location} and works for ${main.occasion}.`,
    companions ? `Pair it with ${companions}.` : "Add more items to get richer outfit pairings.",
    main.notes ? `Style note: ${main.notes}` : `Weather fit: ${main.weather}.`,
  ].join("\n");
}

function groupBy(items: WardrobeItem[], key: keyof WardrobeItem) {
  return items.reduce<Map<string, WardrobeItem[]>>((map, item) => {
    const value = String(item[key] || "Unsorted");
    map.set(value, [...(map.get(value) ?? []), item]);
    return map;
  }, new Map());
}
