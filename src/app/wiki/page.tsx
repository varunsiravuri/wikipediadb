"use client";

import { Archive, BookOpen, Library, MapPin, Shirt } from "lucide-react";
import Link from "next/link";
import { SiteNav } from "@/components/SiteNav";
import { WardrobeItemCard } from "@/components/WardrobeItemCard";
import { useWardrobe } from "@/lib/useWardrobe";
import { buildWikiPages } from "@/lib/wardrobe";

export default function WikiPage() {
  const { items, markWorn } = useWardrobe();
  const pages = buildWikiPages(items);

  return (
    <main className="min-h-screen bg-[#f8efe6] text-[#241916]">
      <SiteNav />

      <section className="relative overflow-hidden border-b border-[#e0c9a6] bg-[#fffaf2]">
        <div className="absolute right-0 top-0 h-full w-1/3 bg-[#a92f2b]" />
        <div className="relative mx-auto grid w-full max-w-7xl gap-8 px-4 py-12 md:px-6 lg:grid-cols-[1fr_0.8fr] lg:px-8">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#a92f2b]">Encyclopedia</p>
            <h1 className="royal-heading mt-4 max-w-3xl text-6xl font-semibold leading-none md:text-7xl">
              Your closet, written as pages.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-[#6b5149]">
              Categories, occasions, weather, and storage spots become an archive you can browse before getting dressed.
            </p>
          </div>

          <div className="relative z-10 border border-[#d8ad62] bg-[#241916] p-6 text-[#f8efe6] shadow-xl">
            <Library className="h-6 w-6 text-[#d8ad62]" aria-hidden="true" />
            <p className="mt-8 text-sm uppercase tracking-[0.2em] text-[#d8ad62]">Archive count</p>
            <div className="mt-3 flex items-end gap-6">
              <p className="royal-heading text-7xl font-semibold">{pages.length}</p>
              <p className="pb-3 text-sm text-[#f8efe6]/72">pages from {items.length} garments</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-10 md:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <div className="space-y-4">
          <div className="flex items-end justify-between gap-4 border-b border-[#d8ad62] pb-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a92f2b]">Generated index</p>
              <h2 className="royal-heading mt-2 text-4xl font-semibold">Wiki pages</h2>
            </div>
            <Link href="/add" className="text-sm font-semibold text-[#a92f2b] underline-offset-4 hover:underline">
              Add garment
            </Link>
          </div>

          {pages.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-3 border border-dashed border-[#d8ad62] bg-[#fffaf2] px-4 py-12 text-center">
              <Archive className="h-8 w-8 text-[#a92f2b]" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold">No wiki pages yet</p>
                <p className="text-sm text-[#6b5149]">Add clothing memories to generate the encyclopedia.</p>
              </div>
            </div>
          ) : (
            <div className="grid gap-3">
              {pages.map((page) => (
                <article key={`${page.type}-${page.title}`} className="group border border-[#d8ad62] bg-[#fffaf2] p-5 transition-colors duration-100 hover:bg-white">
                  <div className="flex items-start justify-between gap-5">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#a92f2b]">
                        <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                        {page.type}
                      </div>
                      <h3 className="royal-heading mt-3 text-3xl font-semibold">{page.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-[#6b5149]">{page.summary}</p>
                    </div>
                    <span className="bg-[#241916] px-3 py-1 text-xs font-semibold text-[#f8efe6]">{page.count}</span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        <aside className="space-y-6">
          <div className="border border-[#d8ad62] bg-[#241916] p-5 text-[#f8efe6]">
            <div className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-[#d8ad62]" aria-hidden="true" />
              <h2 className="royal-heading text-3xl font-semibold">Storage map</h2>
            </div>
            <div className="mt-5 space-y-3">
              {Array.from(new Set(items.map((item) => item.location))).map((location) => (
                <div key={location} className="border border-[#614636] bg-[#2d1d19] p-3">
                  <p className="text-sm font-semibold">{location}</p>
                  <p className="mt-1 text-xs leading-5 text-[#f8efe6]/72">
                    {items.filter((item) => item.location === location).map((item) => item.name).join(", ")}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-3 flex items-center gap-2">
              <Shirt className="h-5 w-5 text-[#a92f2b]" aria-hidden="true" />
              <h2 className="royal-heading text-3xl font-semibold">All garments</h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {items.map((item) => (
                <WardrobeItemCard key={item.id} item={item} onMarkWorn={markWorn} />
              ))}
            </div>
          </div>
        </aside>
      </section>
    </main>
  );
}
