"use client";

import { useState } from "react";
import AudioPlayer from "../components/AudioPlayer";
import Footer from "../components/Footer";
import Header from "../components/Header";
import LiveTicker from "../components/LiveTicker";
import { featuredChronicles } from "../components/homepageData";

export default function ChroniclesPage() {
  const currentDate = new Intl.DateTimeFormat("en-IN", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date());

  // Filters state
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState("All");

  const categories = [
    "All",
    "Feature Stories",
    "Founder Stories",
    "Research Stories",
    "AI Articles",
    "Innovation Reports",
    "Editorials",
  ];

  const tags = ["All", "SaaS", "ClimateTech", "DeepTech", "AI Agents", "Capital", "Execution"];

  // Let's attach tags and mock categories to chronicles for robust filtering
  const enrichedChronicles = featuredChronicles.map((c, idx) => {
    // Map existing categories to requested ones
    let cat = c.category;
    if (idx === 0) cat = "Founder Stories";
    if (idx === 1) cat = "Innovation Reports";
    if (idx === 2) cat = "Editorials";
    if (idx === 3) cat = "Feature Stories";
    if (idx === 4) cat = "AI Articles";

    const itemTags =
      idx === 0
        ? ["SaaS", "Execution"]
        : idx === 1
        ? ["Capital", "DeepTech"]
        : idx === 2
        ? ["Capital"]
        : idx === 3
        ? ["AI Agents", "Execution"]
        : ["ClimateTech", "AI Agents"];

    return {
      ...c,
      category: cat,
      tags: itemTags,
    };
  });

  const filteredChronicles = enrichedChronicles.filter((c) => {
    const matchesCategory = selectedCategory === "All" || c.category === selectedCategory;
    const matchesTag = selectedTag === "All" || c.tags.includes(selectedTag);
    const matchesSearch =
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.author.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesTag && matchesSearch;
  });

  return (
    <main className="min-h-screen bg-[#faf9f6]">
      <Header
        currentDate={currentDate}
        navLinks={[
          { label: "Home", href: "/" },
          { label: "Chronicles", href: "/chronicles" },
          { label: "Founders", href: "/founders" },
          { label: "Magazines", href: "/magazines" },
          { label: "Research", href: "/research" },
          { label: "Investors", href: "/investors" },
          { label: "Opportunities", href: "/opportunities" },
          { label: "College Collabs", href: "/college-collabs" },
          { label: "Submit Story", href: "/submit-story" },
          { label: "About Us", href: "/about" },
        ]}
        cityLinks={[
          { label: "Bengaluru", href: "#" },
          { label: "Mumbai", href: "#" },
          { label: "Delhi", href: "#" },
          { label: "Hyderabad", href: "#" },
        ]}
      />
      <LiveTicker
        items={[
          "Zyra Bio closes a $14M seed round to scale climate-first materials for advanced manufacturing.",
          "Founders in Bengaluru launch a cross-border fintech rail for emerging market exporters.",
          "ARK Research briefs investors on AI-native industrial software and deep-tech resilience.",
          "Mumbai mobility startup reports 3x retention growth after rolling out community-led fleet financing.",
          "Delhi health-tech collective opens applications for its women-led diagnostics accelerator cohort.",
        ]}
      />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="font-display text-5xl font-bold text-ark-black">The Chronicles</h1>
            <p className="mt-2 text-xl text-ark-navy">Deep Stories & Analysis</p>
          </div>

          {/* Search bar */}
          <div className="relative max-w-xs w-full">
            <input
              type="text"
              placeholder="Search by title or author..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-full border border-black/10 bg-white px-5 py-2.5 text-sm outline-none focus:border-ark-navy focus:ring-1 focus:ring-ark-navy"
            />
            <span className="absolute right-4 top-3 text-zinc-400">🔍</span>
          </div>
        </div>

        {/* Categories selector */}
        <div className="mt-8 border-b border-black/5 pb-4">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400 block mb-3">Filter by Category</span>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-wider transition-all duration-150 ${
                  selectedCategory === cat
                    ? "bg-ark-navy text-white shadow-md"
                    : "border border-black/10 bg-white text-zinc-600 hover:bg-zinc-50"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Tags filter */}
        <div className="mt-4 border-b border-black/5 pb-4">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400 block mb-3">Filter by Tag</span>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setSelectedTag(tag)}
                className={`rounded-full px-4 py-1.5 text-xs font-bold transition-all duration-150 ${
                  selectedTag === tag
                    ? "bg-ark-gold text-ark-navy shadow-sm"
                    : "border border-black/5 bg-zinc-100 text-zinc-500 hover:bg-zinc-200"
                }`}
              >
                #{tag}
              </button>
            ))}
          </div>
        </div>

        {/* Articles list grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredChronicles.map((item) => (
            <a
              key={item.id}
              href={`/article/${item.id}`}
              className="group block overflow-hidden rounded-2xl border border-black/8 bg-white shadow-lg transition-all duration-150 hover:scale-[1.02] hover:shadow-xl"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={`https://picsum.photos/seed/${item.imageSeed}/600/400`}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <span className="inline-flex rounded-full bg-ark-gold px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-ark-navy shadow-sm">
                    {item.category}
                  </span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-display text-xl font-bold text-ark-black leading-snug">
                  {item.title}
                </h3>
                <div className="mt-4 flex flex-wrap gap-1">
                  {item.tags.map((t) => (
                    <span key={t} className="text-[10px] font-bold text-ark-navy bg-ark-navy/5 px-2 py-0.5 rounded">
                      #{t}
                    </span>
                  ))}
                </div>
                <p className="mt-4 text-xs font-semibold text-zinc-500">By {item.author}</p>
              </div>
            </a>
          ))}

          {filteredChronicles.length === 0 && (
            <div className="col-span-full rounded-2xl border border-dashed border-black/10 p-12 text-center">
              <span className="text-4xl">🔍</span>
              <h3 className="mt-4 font-display text-xl font-bold text-ark-black">No articles found</h3>
              <p className="mt-1 text-sm text-zinc-500">Try adjusting your filters or search query.</p>
            </div>
          )}
        </div>
      </div>

      <Footer />
      <AudioPlayer />
    </main>
  );
}
