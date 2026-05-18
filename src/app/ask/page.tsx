"use client";

import { FormEvent, useState } from "react";
import { Loader2, Search, Wand2 } from "lucide-react";
import { SiteNav } from "@/components/SiteNav";
import { WardrobeItemCard } from "@/components/WardrobeItemCard";
import { useWardrobe } from "@/lib/useWardrobe";
import { makeLocalAnswer } from "@/lib/wardrobe";

const questionStarters = [
  "What should I wear for a college presentation?",
  "Find something for hot weather.",
  "What matches black jeans?",
  "Show me clothes I forgot about.",
];

export default function AskPage() {
  const { items } = useWardrobe();
  const [query, setQuery] = useState(questionStarters[0]);
  const [answer, setAnswer] = useState("");
  const [status, setStatus] = useState("Wardrobe recall is ready.");
  const [isAsking, setIsAsking] = useState(false);
  const [error, setError] = useState("");

  async function handleAsk(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!query.trim()) {
      setError("Ask a wardrobe question first.");
      return;
    }

    setIsAsking(true);
    setAnswer("");

    try {
      const response = await fetch("/api/hydra/recall", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      });
      const data = await response.json();
      setAnswer(makeLocalAnswer(query, items));
      setStatus(data.message ?? "Generated a wardrobe answer.");
    } catch {
      setAnswer(makeLocalAnswer(query, items));
      setStatus("Cloud recall unavailable. Used local wardrobe wiki.");
    } finally {
      setIsAsking(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#f8efe6] text-[#241916]">
      <SiteNav />

      <section className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-10 md:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div className="space-y-6">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#a92f2b]">Outfit recall</p>
            <h1 className="royal-heading mt-4 max-w-2xl text-6xl font-semibold leading-none md:text-7xl">
              Ask your wardrobe, not the internet.
            </h1>
            <p className="mt-5 max-w-prose text-base leading-7 text-[#6b5149]">
              Get suggestions from garments you have actually recorded: locations, weather fit, occasions, and pairings.
            </p>
          </div>

          <div className="border border-[#d8ad62] bg-[#fffaf2] p-5 shadow-sm">
            <div className="mb-5 flex items-center justify-between gap-3">
              <div>
                <h2 className="royal-heading text-3xl font-semibold">Wardrobe question</h2>
                <p className="text-sm text-[#6b5149]">{status}</p>
              </div>
              <Wand2 className="h-5 w-5 text-[#a92f2b]" aria-hidden="true" />
            </div>

            {error ? (
              <div className="mb-4 border border-danger bg-danger-soft p-3 text-sm text-danger">
                {error}
              </div>
            ) : null}

            <form onSubmit={handleAsk} className="space-y-4">
              <label className="space-y-1.5" htmlFor="question">
                <span className="text-sm font-semibold">Question</span>
                <div className="flex gap-2">
                  <input id="question" type="search" className="input" value={query} autoComplete="off" onChange={(event) => setQuery(event.target.value)} />
                  <button type="submit" disabled={isAsking} aria-label="Ask wardrobe" aria-busy={isAsking} className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full bg-[#a92f2b] text-white transition-colors duration-100 hover:bg-[#822420] focus-visible:ring-2 focus-visible:ring-[#a92f2b] focus-visible:ring-offset-2 active:translate-y-px disabled:opacity-70">
                    {isAsking ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Wand2 className="h-4 w-4" aria-hidden="true" />}
                  </button>
                </div>
              </label>

              <div className="flex flex-wrap gap-2">
                {questionStarters.map((starter) => (
                  <button key={starter} type="button" onClick={() => setQuery(starter)} className="min-h-10 rounded-full border border-[#d8ad62] bg-white/55 px-3 text-left text-sm text-[#6b5149] transition-colors duration-100 hover:bg-white focus-visible:ring-2 focus-visible:ring-[#a92f2b] focus-visible:ring-offset-2 active:translate-y-px">
                    {starter}
                  </button>
                ))}
              </div>
            </form>
          </div>
        </div>

        <div className="space-y-6">
          <div className="border border-[#d8ad62] bg-[#241916] p-6 text-[#f8efe6] shadow-xl">
            <div className="mb-5 flex items-center gap-2">
              <Search className="h-5 w-5 text-[#d8ad62]" aria-hidden="true" />
              <h2 className="royal-heading text-3xl font-semibold">Answer</h2>
            </div>
            {isAsking ? (
              <div className="space-y-3" aria-live="polite">
                <div className="skeleton h-4 w-3/4" />
                <div className="skeleton h-4 w-full" />
                <div className="skeleton h-4 w-2/3" />
              </div>
            ) : answer ? (
              <p className="whitespace-pre-line text-base leading-7">{answer}</p>
            ) : (
              <p className="text-sm leading-6 text-[#f8efe6]/72">Ask a question to generate an outfit answer from your wardrobe wiki.</p>
            )}
          </div>

          <div>
            <h2 className="royal-heading mb-3 text-3xl font-semibold">Context garments</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {items.slice(0, 4).map((item) => (
                <WardrobeItemCard key={item.id} item={item} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
