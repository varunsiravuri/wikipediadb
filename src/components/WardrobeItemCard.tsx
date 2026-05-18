"use client";

import { Check, Shirt } from "lucide-react";
import { WardrobeItem } from "@/lib/wardrobe";

export function WardrobeItemCard({
  item,
  onMarkWorn,
}: {
  item: WardrobeItem;
  onMarkWorn?: (id: string) => void;
}) {
  return (
    <article className="overflow-hidden border border-[#d8ad62] bg-[#fffaf2] shadow-sm">
      <div className="aspect-[4/3] bg-[#f0e4d3]">
        {item.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={item.image}
            alt={`${item.name} wardrobe item`}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <Shirt className="h-10 w-10 text-[#a92f2b]" aria-hidden="true" />
          </div>
        )}
      </div>
      <div className="space-y-3 p-4">
        <div>
          <h3 className="royal-heading text-2xl font-semibold text-[#241916]">{item.name}</h3>
          <p className="text-sm text-[#6b5149]">
            {item.color} {item.category} · {item.location}
          </p>
        </div>
        <div className="flex flex-wrap gap-2 text-xs text-[#6b5149]">
          <span className="border border-[#d8ad62] px-2 py-1">{item.weather}</span>
          <span className="border border-[#d8ad62] px-2 py-1">Worn {item.wornCount}</span>
        </div>
        {onMarkWorn ? (
          <button
            type="button"
            onClick={() => onMarkWorn(item.id)}
            className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-full border border-[#d8ad62] bg-white/60 px-3 text-sm font-semibold text-[#241916] transition-colors duration-100 hover:bg-white focus-visible:ring-2 focus-visible:ring-[#a92f2b] focus-visible:ring-offset-2 active:translate-y-px"
          >
            <Check className="h-4 w-4" aria-hidden="true" />
            Mark worn
          </button>
        ) : null}
      </div>
    </article>
  );
}
