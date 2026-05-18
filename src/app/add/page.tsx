"use client";

import { ChangeEvent, FormEvent, useRef, useState } from "react";
import { Camera, Loader2, Plus } from "lucide-react";
import { SiteNav } from "@/components/SiteNav";
import { WardrobeItemCard } from "@/components/WardrobeItemCard";
import { useWardrobe } from "@/lib/useWardrobe";
import { WardrobeItem } from "@/lib/wardrobe";

const initialForm = {
  name: "",
  category: "Top",
  color: "",
  location: "",
  occasion: "",
  weather: "Any",
  notes: "",
  image: "",
};

const categories = ["Top", "Bottom", "Outerwear", "Dress", "Shoes", "Accessory"];
const weatherOptions = ["Any", "Hot", "Mild", "Cold", "Rainy"];

export default function AddPage() {
  const { items, addItem, markWorn } = useWardrobe();
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("Ready to save your next wardrobe memory.");
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState("");
  const nameInputRef = useRef<HTMLInputElement>(null);

  async function handleImageChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setStatus("Uploading garment photo...");

    try {
      const image = await uploadWardrobeImage(file);
      setForm((current) => ({ ...current, image }));
      setStatus(
        image.startsWith("http")
          ? "Photo stored in cloud image storage."
          : "Photo stored in this browser for the demo.",
      );
    } catch {
      setError("Could not attach the image. Try a smaller photo.");
      setStatus("Ready to save your next wardrobe memory.");
    } finally {
      setIsUploading(false);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!form.name.trim()) {
      setError("Name the item so the wiki page has a title.");
      nameInputRef.current?.focus();
      return;
    }

    setIsSaving(true);
    const item: WardrobeItem = {
      ...form,
      id: crypto.randomUUID(),
      name: form.name.trim(),
      color: form.color.trim() || "Unknown",
      location: form.location.trim() || "Unmapped",
      occasion: form.occasion.trim() || "Everyday",
      notes: form.notes.trim(),
      wornCount: 0,
      createdAt: new Date().toISOString(),
    };

    addItem(item);
    setForm(initialForm);

    try {
      const response = await fetch("/api/hydra/memory", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(item),
      });
      const data = await response.json();
      setStatus(data.message ?? (response.ok ? "Saved memory" : "Saved locally"));
    } catch {
      setStatus("Saved locally. Cloud memory is unavailable right now.");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#f8efe6] text-[#241916]">
      <SiteNav />

      <section className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-10 md:px-6 lg:grid-cols-[0.88fr_1.12fr] lg:px-8">
        <div className="space-y-6">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#a92f2b]">Archive intake</p>
            <h1 className="royal-heading mt-4 max-w-2xl text-6xl font-semibold leading-none md:text-7xl">
              Add a garment to the record.
            </h1>
            <p className="mt-5 max-w-prose text-base leading-7 text-[#6b5149]">
              Photograph an item, record where it lives, and preserve the details that make it useful later.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="border border-[#d8ad62] bg-[#fffaf2] p-5 shadow-sm">
            <div className="mb-5 flex items-center justify-between gap-3">
              <div>
                <h2 className="royal-heading text-3xl font-semibold">New archive entry</h2>
                <p className="text-sm text-[#6b5149]">{status}</p>
              </div>
              <Camera className="h-5 w-5 text-[#a92f2b]" aria-hidden="true" />
            </div>

            {error ? (
              <div className="mb-4 border border-danger bg-danger-soft p-3 text-sm text-danger">
                {error}
              </div>
            ) : null}

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="space-y-1.5 sm:col-span-2" htmlFor="image">
                <span className="text-sm font-semibold">Photo</span>
                <span className="flex min-h-44 cursor-pointer items-center justify-center overflow-hidden border border-dashed border-[#d8ad62] bg-[#f0e4d3] px-4 text-center text-sm text-[#6b5149] transition-colors duration-100 hover:bg-white">
                  {isUploading ? (
                    "Uploading photo..."
                  ) : form.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={form.image} alt="Selected wardrobe upload" className="h-full max-h-56 w-full object-cover" />
                  ) : (
                    "Upload a clothing photo"
                  )}
                </span>
                <input id="image" className="sr-only" type="file" accept="image/*" onChange={handleImageChange} />
              </label>

              <Field label="Item name" id="name" required>
                <input ref={nameInputRef} id="name" className="input" value={form.name} autoComplete="off" onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Blue linen shirt" />
              </Field>

              <Field label="Category" id="category">
                <select id="category" className="input" value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })}>
                  {categories.map((category) => <option key={category}>{category}</option>)}
                </select>
              </Field>

              <Field label="Color" id="color">
                <input id="color" className="input" value={form.color} autoComplete="off" onChange={(event) => setForm({ ...form, color: event.target.value })} placeholder="Blue" />
              </Field>

              <Field label="Where is it kept?" id="location">
                <input id="location" className="input" value={form.location} autoComplete="off" onChange={(event) => setForm({ ...form, location: event.target.value })} placeholder="Hanging rail" />
              </Field>

              <Field label="Occasion" id="occasion">
                <input id="occasion" className="input" value={form.occasion} autoComplete="off" onChange={(event) => setForm({ ...form, occasion: event.target.value })} placeholder="Presentation, brunch" />
              </Field>

              <Field label="Weather" id="weather">
                <select id="weather" className="input" value={form.weather} onChange={(event) => setForm({ ...form, weather: event.target.value })}>
                  {weatherOptions.map((option) => <option key={option}>{option}</option>)}
                </select>
              </Field>

              <label className="space-y-1.5 sm:col-span-2" htmlFor="notes">
                <span className="text-sm font-medium">Notes</span>
                <textarea id="notes" className="input min-h-24 resize-y" value={form.notes} onChange={(event) => setForm({ ...form, notes: event.target.value })} placeholder="Pairs well with dark jeans and white sneakers." />
              </label>
            </div>

            <button type="submit" disabled={isSaving} aria-busy={isSaving} className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#a92f2b] px-4 text-sm font-bold text-white shadow-[0_6px_0_#d8ad62] transition-transform duration-100 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[#a92f2b] focus-visible:ring-offset-2 active:translate-y-px disabled:cursor-not-allowed disabled:opacity-70">
              {isSaving ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Plus className="h-4 w-4" aria-hidden="true" />}
              Save to archive
            </button>
          </form>
        </div>

        <div className="space-y-5">
          <div className="border-b border-[#d8ad62] pb-4">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a92f2b]">Recently captured</p>
            <h2 className="royal-heading mt-2 text-4xl font-semibold">Source garments</h2>
            <p className="mt-2 text-sm text-[#6b5149]">These cards become the source material for your wiki.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {items.slice(0, 6).map((item) => (
              <WardrobeItemCard key={item.id} item={item} onMarkWorn={markWorn} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

async function uploadWardrobeImage(file: File) {
  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
  const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;

  if (cloudName && uploadPreset) {
    const payload = new FormData();
    payload.append("file", file);
    payload.append("upload_preset", uploadPreset);
    payload.append("folder", "wardrobe-wiki");

    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
      {
        method: "POST",
        body: payload,
      },
    );

    if (!response.ok) {
      throw new Error("Cloudinary upload failed");
    }

    const data = (await response.json()) as { secure_url?: string };
    if (!data.secure_url) {
      throw new Error("Cloudinary upload did not return a URL");
    }

    return data.secure_url;
  }

  return readFileAsDataUrl(file);
}

function readFileAsDataUrl(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

function Field({ label, id, required, children }: { label: string; id: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label className="space-y-1.5" htmlFor={id}>
      <span className="text-sm font-semibold">
        {label}
        {required ? " *" : ""}
      </span>
      {children}
    </label>
  );
}
