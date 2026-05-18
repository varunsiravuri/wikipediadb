"use client";

import { useEffect, useState } from "react";
import { starterItems, storageKey, WardrobeItem } from "./wardrobe";

export function useWardrobe() {
  const [items, setItems] = useState<WardrobeItem[]>(() => {
    if (typeof window === "undefined") return starterItems;

    try {
      const savedItems = window.localStorage.getItem(storageKey);
      return savedItems ? hydrateStarterImages(JSON.parse(savedItems)) : starterItems;
    } catch {
      return starterItems;
    }
  });

  useEffect(() => {
    window.localStorage.setItem(storageKey, JSON.stringify(items));
  }, [items]);

  function addItem(item: WardrobeItem) {
    setItems((current) => [item, ...current]);
  }

  function markWorn(id: string) {
    setItems((current) =>
      current.map((item) =>
        item.id === id ? { ...item, wornCount: item.wornCount + 1 } : item,
      ),
    );
  }

  return { items, addItem, markWorn };
}

function hydrateStarterImages(items: WardrobeItem[]) {
  return items.map((item) => {
    const starter = starterItems.find((sample) => sample.id === item.id);
    return starter && !item.image ? { ...item, image: starter.image } : item;
  });
}
