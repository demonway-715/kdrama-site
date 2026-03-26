import { useMemo, useState } from "react";
import {
  Menu,
  Search,
  Star,
  Send,
  X,
  User,
  Info,
  Crown,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const dramaData = [
  {
    id: 1,
    title: "Spring fever",
    image: "/spring-fever.jpg",
    rating: "8",
    genre: "Romantic-comedy",
    year: "2024",
    episodes: "12 Episodes",
    description:
      "A heartwarming romantic comedy about a cold, city-weary teacher who finds her smile again in a small town thanks to a devoted man with an unexpected charm.",
    telegramLink: "https://t.me/c/1832937332/220",
  },
  {
    id: 2,
    title: "Lovely runner",
    image: "/lovely-runner.jpg",
    rating: "8.5",
    genre: "Fantasy-romance-comedy-thriller",
    year: "2024",
    episodes: "16 Episodes",
    description:
      "A devoted fan travels back in time to 2008 to save her favorite idol from a tragic fate, rewriting their destinies in this emotional romance.",
    telegramLink: "https://t.me/c/1832937332/206",
  },
  {
    id: 3,
    title: "Lovely lier",
    image: "/lovely-lier.jpg",
    rating: "7.3",
    genre: "Fantasy-romance-mystery-comedy",
    year: "2023",
    episodes: "16 Episodes",
    description:
      "A woman who can hear lies falls for a murder suspect who never lies to her. ",
    telegramLink: "https://t.me/c/1832937332/230",
  },
  {
    id: 4,
    title: "True beauty",
    image: "/true-beauty.jpg",
    rating: "7.9",
    genre: "Romantic-comedy-slice of life",
    year: "2020",
    episodes: "16 Episodes",
    description:
      "A bullied high schooler masters makeup to transform her life, navigating self-esteem, love, and high school chaos.",
    telegramLink: "https://t.me/c/1832937332/240",
  },
  {
    id: 5,
    title: "Made in Korea",
    image: "/made-in-korea.jpg",
    rating: "7.3",
    genre: "Drama-romance",
    year: "2026",
    episodes: "Coming soon",
    description:
      "A small-town Tamil woman chases her K-drama dream to Seoul, only to face heartbreak, culture shock, and a heartfelt journey of self-discovery.",
    telegramLink: "https://t.me/c/1832937332/243",
  },
];

export default function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  const filteredDramas = useMemo(() => {
    return dramaData.filter((drama) =>
      `${drama.title} ${drama.genre} ${drama.description}`
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % dramaData.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + dramaData.length) % dramaData.length);
  };

  const featuredDrama = dramaData[currentSlide];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Sidebar Overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/70"
          onClick={() => setMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-50 h-full w-80 transform bg-zinc-950 border-r border-pink-500/30 shadow-2xl transition-transform duration-300 ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-pink-500/20 px-5 py-4">
          <h2 className="text-xl font-bold text-pink-400">Menu</h2>
          <button
            onClick={() => setMenuOpen(false)}
            className="rounded-full p-2 text-pink-300 hover:bg-pink-500/10"
          >
            <X size={22} />
          </button>
        </div>

        <div className="space-y-6 p-5">
          <div className="rounded-2xl border border-pink-500/20 bg-zinc-900 p-4">
            <div className="mb-3 flex items-center gap-2 text-pink-400">
              <Crown size={18} />
              <h3 className="font-semibold">Credits</h3>
            </div>
            <p className="text-sm text-zinc-300">Demonway-715</p>
            <p className="text-sm text-zinc-500 mt-1">
              Website Developer and Designer
            </p>
          </div>

          <div className="rounded-2xl border border-pink-500/20 bg-zinc-900 p-4">
            <div className="mb-3 flex items-center gap-2 text-pink-400">
              <User size={18} />
              <h3 className="font-semibold">Admin Details</h3>
            </div>
            <p className="text-sm text-zinc-300">Real admin - Oceanway715, side admin G*y guru and apprentices: Snega, Ahamed, Nagi, Bhuvanesh, Hari, Sound,etc</p>
            <p className="text-sm text-zinc-500 mt-1">Guru is 100% g*y!</p>
          </div>

          <div className="rounded-2xl border border-pink-500/20 bg-zinc-900 p-4">
            <div className="mb-3 flex items-center gap-2 text-pink-400">
              <Info size={18} />
              <h3 className="font-semibold">He post some g*y dramas so don't watch it!</h3>
            </div>
            <p className="text-sm text-zinc-300">
              Snegan also G*y, Guru and Snega are partners!
            </p>
          </div>
        </div>
      </aside>

      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-pink-500/20 bg-black/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-4 md:px-6">
          <button
            onClick={() => setMenuOpen(true)}
            className="rounded-xl border border-pink-500/20 bg-zinc-900 p-3 text-pink-400 transition hover:bg-pink-500/10"
          >
            <Menu size={22} />
          </button>

          <div className="flex-1">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-pink-300"
              />
              <input
                type="text"
                placeholder="Search dramas here..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-2xl border border-pink-500/20 bg-zinc-900 py-3 pl-11 pr-4 text-white outline-none placeholder:text-zinc-500 focus:border-pink-500"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Hero Slider */}
      <section className="mx-auto max-w-7xl px-4 py-6 md:px-6">
        <div className="relative overflow-hidden rounded-3xl border border-pink-500/20 bg-zinc-950 shadow-2xl">
          <img
            src={featuredDrama.image}
            alt={featuredDrama.title}
            className="h-[280px] w-full object-cover md:h-[480px]"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

          <div className="absolute bottom-0 left-0 right-0 p-5 md:p-8">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-pink-500/30 bg-black/50 px-3 py-1 text-sm text-pink-300 backdrop-blur">
              <Star size={14} fill="currentColor" />
              {featuredDrama.rating} Rating
            </div>

            <h1 className="text-2xl font-bold md:text-5xl">
              {featuredDrama.title}
            </h1>

            <p className="mt-3 max-w-2xl text-sm text-zinc-300 md:text-base">
              {featuredDrama.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={featuredDrama.telegramLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl bg-pink-500 px-5 py-3 font-semibold text-black transition hover:bg-pink-400"
              >
                <Send size={18} />
                Watch on Telegram
              </a>
            </div>
          </div>

          <button
            onClick={prevSlide}
            className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-pink-500/20 bg-black/60 p-3 text-pink-300 backdrop-blur hover:bg-pink-500/10"
          >
            <ChevronLeft size={22} />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-pink-500/20 bg-black/60 p-3 text-pink-300 backdrop-blur hover:bg-pink-500/10"
          >
            <ChevronRight size={22} />
          </button>
        </div>
      </section>

      {/* Drama Section */}
      <main className="mx-auto max-w-7xl px-4 pb-10 md:px-6">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-pink-400 md:text-3xl">
              Latest K-Drama Collection
            </h2>
            <p className="mt-1 text-sm text-zinc-400">
              Click any drama to open it in Telegram
            </p>
          </div>
        </div>

        {filteredDramas.length === 0 ? (
          <div className="rounded-3xl border border-pink-500/20 bg-zinc-950 p-10 text-center">
            <h3 className="text-xl font-semibold text-pink-400">
              No dramas found
            </h3>
            <p className="mt-2 text-zinc-400">
              Try another search keyword.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {filteredDramas.map((drama) => (
              <div
                key={drama.id}
                className="group overflow-hidden rounded-3xl border border-pink-500/20 bg-zinc-950 shadow-xl transition duration-300 hover:-translate-y-1 hover:border-pink-500/40"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={drama.image}
                    alt={drama.title}
                    className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute left-4 top-4 inline-flex items-center gap-1 rounded-full bg-black/70 px-3 py-1 text-sm font-medium text-pink-300 backdrop-blur">
                    <Star size={14} fill="currentColor" />
                    {drama.rating}
                  </div>
                </div>

                <div className="p-5">
                  <div className="mb-3 flex flex-wrap gap-2">
                    <span className="rounded-full border border-pink-500/20 bg-pink-500/10 px-3 py-1 text-xs text-pink-300">
                      {drama.genre}
                    </span>
                    <span className="rounded-full border border-zinc-700 bg-zinc-900 px-3 py-1 text-xs text-zinc-300">
                      {drama.year}
                    </span>
                    <span className="rounded-full border border-zinc-700 bg-zinc-900 px-3 py-1 text-xs text-zinc-300">
                      {drama.episodes}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white">{drama.title}</h3>

                  <p className="mt-3 line-clamp-3 text-sm leading-6 text-zinc-400">
                    {drama.description}
                  </p>

                  <a
                    href={drama.telegramLink}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-pink-500 px-4 py-3 font-semibold text-black transition hover:bg-pink-400"
                  >
                    <Send size={18} />
                    Open in Telegram
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}