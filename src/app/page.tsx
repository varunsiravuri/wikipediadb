import Link from "next/link";
import { ArrowRight, Camera, Library, LucideIcon, Search } from "lucide-react";

const wardrobeImage =
  "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1500&q=85";
const detailImage =
  "https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=900&q=85";

const pillars: { title: string; copy: string; icon: LucideIcon }[] = [
  {
    title: "Capture",
    copy: "Save photos, location, season, occasion, and the little notes that matter.",
    icon: Camera,
  },
  {
    title: "Archive",
    copy: "Turn your closet into browsable pages instead of a pile of forgotten pieces.",
    icon: Library,
  },
  {
    title: "Compose",
    copy: "Ask for outfits from your own wardrobe, not generic style advice.",
    icon: Search,
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f8efe6] text-[#241916]">
      <section className="relative overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-40 bg-[#a92f2b]" />

        <header className="relative z-20 mx-auto flex h-28 w-full max-w-7xl items-center justify-between px-4 pt-4 md:px-6 lg:px-8">
          <Link href="/" className="inline-flex min-h-11 items-center gap-3 rounded-md focus-visible:ring-2 focus-visible:ring-[#a92f2b] focus-visible:ring-offset-2">
            <span className="relative inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#241916] text-[#f8efe6] shadow-md ring-2 ring-[#d8ad62] md:h-18 md:w-18">
              <span className="absolute inset-1 rounded-full border border-[#d8ad62]/70" />
              <span className="royal-heading relative text-2xl font-bold leading-none">W</span>
            </span>
            <span className="leading-none">
              <span className="royal-heading block text-4xl font-bold text-white md:text-5xl md:text-[#241916]">WardrobeWiki</span>
              <span className="hidden text-[10px] font-bold uppercase tracking-[0.22em] text-white/80 md:block lg:text-[#a92f2b]">
                Personal wardrobe brain
              </span>
            </span>
          </Link>

          <div className="h-10 w-10" aria-hidden="true" />
        </header>

        <div className="relative z-10 mx-auto grid w-full max-w-7xl gap-8 px-4 pb-14 pt-8 md:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:px-8 lg:pb-20 lg:pt-12">
          <div className="flex flex-col justify-center">
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#a92f2b]">
              Personal wardrobe brain
            </p>
            <h1 className="royal-heading mt-5 max-w-3xl text-6xl font-bold leading-[0.9] tracking-normal text-[#241916] md:text-8xl">
              Know every piece you own.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-[#6b5149]">
              WardrobeWiki is a refined archive for your clothes: where they are kept, when they work, and what they pair with.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/add"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#a92f2b] px-6 text-sm font-bold text-white shadow-[0_8px_0_#d8ad62] transition-transform duration-100 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[#a92f2b] focus-visible:ring-offset-2 active:translate-y-px"
              >
                Add a garment
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="relative min-h-[480px]">
            <div className="absolute right-0 top-0 h-[82%] w-[82%] rounded-t-full bg-[#a92f2b]" />
            <div className="absolute bottom-0 left-0 h-[72%] w-[68%] overflow-hidden border-[10px] border-[#f8efe6] bg-white shadow-2xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={wardrobeImage}
                alt="Organized wardrobe rail"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute right-6 top-16 h-[58%] w-[46%] overflow-hidden border-[10px] border-[#f8efe6] bg-white shadow-xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={detailImage}
                alt="Clothing texture and tailoring detail"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute bottom-8 right-2 rounded-sm bg-[#241916] px-5 py-4 text-[#f8efe6] shadow-xl">
              <p className="text-xs uppercase tracking-[0.2em] text-[#d8ad62]">Archive note</p>
              <p className="mt-1 text-sm font-semibold">Black jeans · lower shelf</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-7xl gap-4 px-4 pb-12 md:grid-cols-3 md:px-6 lg:px-8">
        {pillars.map(({ title, copy, icon: Icon }) => (
          <article key={title} className="border-t border-[#d8ad62] bg-white/48 p-5">
            <Icon className="h-5 w-5 text-[#a92f2b]" aria-hidden="true" />
            <h2 className="royal-heading mt-4 text-2xl font-semibold">{title}</h2>
            <p className="mt-2 text-sm leading-6 text-[#6b5149]">{copy}</p>
          </article>
        ))}
      </section>

      <section className="border-y border-[#e4d0b1] bg-[#fffaf2]">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-16 md:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#a92f2b]">The method</p>
            <h2 className="royal-heading mt-4 text-5xl font-semibold leading-none md:text-6xl">
              A wardrobe that becomes easier to use over time.
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {[
              ["01", "Record", "Add the item with photo, location, weather, and occasion."],
              ["02", "Organize", "Pages form around colors, categories, storage, and outfit moments."],
              ["03", "Ask", "Choose from your own pieces instead of guessing in front of the closet."],
            ].map(([number, title, copy]) => (
              <article key={number} className="min-h-56 border-l border-[#d8ad62] bg-[#f8efe6] p-5">
                <p className="font-mono text-xs text-[#a92f2b]">{number}</p>
                <h3 className="royal-heading mt-8 text-3xl font-semibold">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-[#6b5149]">{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-16 md:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <div className="relative min-h-[520px]">
          <div className="absolute left-0 top-8 h-[72%] w-[74%] overflow-hidden bg-white shadow-xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={wardrobeImage}
              alt="Wardrobe archive rail"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute bottom-0 right-0 w-[58%] bg-[#241916] p-5 text-[#f8efe6] shadow-2xl">
            <p className="text-xs uppercase tracking-[0.2em] text-[#d8ad62]">Wiki page</p>
            <h3 className="royal-heading mt-3 text-4xl font-semibold">Presentation outfits</h3>
            <p className="mt-3 text-sm leading-6 text-[#f8efe6]/78">
              Blue linen shirt, black straight jeans, white sneakers. Stored across hanging rail, lower shelf, and shoe rack.
            </p>
          </div>
          <div className="absolute right-8 top-0 h-24 w-24 rounded-full bg-[#a92f2b]" />
        </div>

        <div className="flex flex-col justify-center">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#a92f2b]">Archive pages</p>
          <h2 className="royal-heading mt-4 text-5xl font-semibold leading-none md:text-6xl">
            It reads like a closet, not a spreadsheet.
          </h2>
          <p className="mt-5 max-w-prose text-base leading-7 text-[#6b5149]">
            WardrobeWiki groups clothes into useful pages: hot weather, presentations, rainy days, shoes, accessories, storage spots, and pieces you have not worn in a while.
          </p>

          <div className="mt-8 grid gap-3">
            {["Hot weather", "College presentation", "Lower shelf", "White sneakers"].map((label) => (
              <div key={label} className="flex items-center justify-between border-b border-[#d8ad62] py-3">
                <span className="font-medium">{label}</span>
                <span className="text-sm text-[#a92f2b]">Open page</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#241916] px-4 py-16 text-[#f8efe6] md:px-6 lg:px-8">
        <div className="mx-auto grid w-full max-w-7xl gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#d8ad62]">Outfit recall</p>
            <h2 className="royal-heading mt-4 text-5xl font-semibold leading-none md:text-6xl">
              Ask from what you already own.
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {[
              ["What should I wear for a college presentation?", "Blue linen shirt with black straight jeans. Add white sneakers if the weather is dry."],
              ["Where did I keep the black jeans?", "Wardrobe lower shelf."],
              ["What works for hot weather?", "Blue linen shirt and light accessories from your summer page."],
              ["What have I not worn recently?", "Pieces with low wear counts appear first in the archive."],
            ].map(([question, answer]) => (
              <article key={question} className="border border-[#614636] bg-[#2d1d19] p-5">
                <p className="text-sm font-semibold text-[#d8ad62]">{question}</p>
                <p className="mt-4 text-sm leading-6 text-[#f8efe6]/78">{answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 md:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#a92f2b]">Begin the archive</p>
          <h2 className="royal-heading mt-4 text-5xl font-semibold leading-none md:text-7xl">
            Your wardrobe already has the answers.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#6b5149]">
            Give every piece a place, a purpose, and a page. Then get dressed with less guessing.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/ask"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#a92f2b] px-6 text-sm font-bold text-white transition-colors duration-100 hover:bg-[#822420] focus-visible:ring-2 focus-visible:ring-[#a92f2b] focus-visible:ring-offset-2"
            >
              Ask wardrobe
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
