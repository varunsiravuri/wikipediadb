"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, Camera, Library, Search } from "lucide-react";

const links = [
  { href: "/add", label: "Add", icon: Camera },
  { href: "/wiki", label: "Wiki", icon: Library },
  { href: "/ask", label: "Ask", icon: Search },
];

export function SiteNav() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-30 border-b border-[#e0c9a6] bg-[#fbf8f1]/90 backdrop-blur">
      <nav className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 md:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-2 rounded-md font-semibold focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <span className="relative inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#241916] text-[#fff8ea] ring-2 ring-[#d8ad62]">
            <span className="absolute inset-1 rounded-full border border-[#d8ad62]/70" />
            <span className="royal-heading relative text-2xl font-bold leading-none">W</span>
          </span>
          <span className="leading-none">
            <span className="royal-heading block text-3xl font-bold text-[#241916]">WardrobeWiki</span>
            <span className="hidden text-[10px] font-bold uppercase tracking-[0.2em] text-[#a92f2b] sm:block">
              Personal wardrobe brain
            </span>
          </span>
        </Link>

        <div className="flex items-center gap-1">
          {pathname !== "/" ? (
            <Link
              href="/"
              aria-label="Back to home"
              className="mr-1 inline-flex min-h-10 min-w-10 items-center justify-center rounded-full border border-[#d8ad62] bg-white/60 text-[#241916] transition-colors duration-100 hover:bg-white focus-visible:ring-2 focus-visible:ring-[#a92f2b] focus-visible:ring-offset-2"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </Link>
          ) : null}

          {links.map((link) => {
            const Icon = link.icon;
            const active = pathname === link.href;

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`inline-flex min-h-10 items-center gap-2 rounded-md px-3 text-sm font-medium transition-colors duration-100 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                  active
                    ? "bg-[#a92f2b] text-white"
                    : "text-[#6b5149] hover:bg-[#f0e4d3] hover:text-[#241916]"
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">{link.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
