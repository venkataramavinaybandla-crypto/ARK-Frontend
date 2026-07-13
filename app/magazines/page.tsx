"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import AudioPlayer from "../components/AudioPlayer";
import Footer from "../components/Footer";
import Header from "../components/Header";
import LiveTicker from "../components/LiveTicker";
import { magazines } from "../components/homepageData";

export default function MagazinesPage() {
  const currentDate = new Intl.DateTimeFormat("en-IN", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date());

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Flipbook modal state
  const [activeMagazine, setActiveMagazine] = useState<any | null>(null);
  const [flipPage, setFlipPage] = useState(0);

  // Filtered magazines
  const categories = ["All", "Startup", "Tech", "Research", "Special Edition"];

  const filteredMagazines = magazines.filter((mag) => {
    const matchesSearch =
      mag.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mag.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mag.author.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || mag.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Simulated pages for the Flipbook view
  const mockFlipbookPages = [
    {
      title: "Cover Page",
      content: (
        <div className="flex h-full flex-col items-center justify-center bg-gradient-to-br from-ark-navy to-[#2a3f8a] p-8 text-center text-white">
          <div className="font-display text-2xl font-black text-ark-gold tracking-[0.2em] mb-2">A.R.K. CHRONICLES</div>
          <div className="h-0.5 w-16 bg-white/20 my-4" />
          <h2 className="font-display text-3xl font-extrabold leading-tight text-white px-4">
            Shaping the Next Wave of Indian Tech Abundance
          </h2>
          <p className="mt-8 text-sm text-zinc-300">Edition 12 • Special Compilation</p>
          <p className="mt-2 text-xs text-ark-gold/70 uppercase tracking-widest font-semibold">Architects of Rising Knowledge</p>
        </div>
      ),
    },
    {
      title: "Table of Contents",
      content: (
        <div className="h-full bg-white p-8 text-ark-black">
          <h3 className="font-display text-xl font-bold border-b border-black/10 pb-2">Contents</h3>
          <ul className="mt-6 space-y-4 text-sm font-medium">
            <li className="flex justify-between">
              <span>01. The Second-Time Founder Advantage</span>
              <span className="font-bold text-ark-navy">Page 4</span>
            </li>
            <li className="flex justify-between">
              <span>02. Deep Tech Frontiers: Climate and Biomaterials</span>
              <span className="font-bold text-ark-navy">Page 12</span>
            </li>
            <li className="flex justify-between">
              <span>03. AI Agents: Cognitive Architectures for Enterprise</span>
              <span className="font-bold text-ark-navy">Page 19</span>
            </li>
            <li className="flex justify-between">
              <span>04. The Geography of Innovation in Tier-2 India</span>
              <span className="font-bold text-ark-navy">Page 26</span>
            </li>
            <li className="flex justify-between">
              <span>05. Mentorship and Capital: Navigating Hurdles</span>
              <span className="font-bold text-ark-navy">Page 35</span>
            </li>
          </ul>
        </div>
      ),
    },
    {
      title: "Editorial Briefing",
      content: (
        <div className="h-full bg-[#faf9f6] p-8 text-zinc-700 leading-relaxed text-xs">
          <span className="font-bold text-ark-navy uppercase tracking-wider block mb-2">Editor's Note</span>
          <h4 className="font-display text-base font-bold text-ark-black mb-4">The Discipline of Conviction</h4>
          <p className="mb-3">
            In this issue, we explore the quiet revolution taking place outside the public glare. While valuations reset and spreadsheets dominate investor boards, builders across colleges and tech parks in Bengaluru, Hyderabad, and Pune are writing a different story.
          </p>
          <p className="mb-3">
            They are operating with stricter capital limits, shipping faster, and establishing client relationships based on deep-tech execution rather than pitch decks. Pattern recognition is winning over narratives.
          </p>
          <p>
            Join us as we explore the builders, the scientists, and the student operators building with compound trust.
          </p>
        </div>
      ),
    },
    {
      title: "Founder Playbook",
      content: (
        <div className="h-full bg-white p-8 text-zinc-700 leading-relaxed text-xs">
          <span className="font-bold text-ark-gold uppercase tracking-wider block mb-2 font-display text-[10px]">Special Feature</span>
          <h4 className="font-display text-base font-bold text-ark-black mb-4">Second-Time Founder Playbook</h4>
          <p className="mb-3">
            What makes a second-time founder different? Our editor, Naina Kapoor, interviews 50 operators to map decision cycles.
          </p>
          <p className="font-serif italic text-zinc-800 border-l-4 border-ark-gold pl-3 py-1 my-4 bg-ark-gold/5">
            "We spent six months building features in my first company that no one ever touched. Now, we ship in a week and talk to 20 users before writing any code."
          </p>
          <p>
            It is not about speed. It is about reducing waste, hiring lean, and choosing the battles that define the core moat of the enterprise product.
          </p>
        </div>
      ),
    },
    {
      title: "Research Highlights",
      content: (
        <div className="h-full bg-white p-8 text-zinc-700 leading-relaxed text-xs">
          <span className="font-bold text-ark-navy uppercase tracking-wider block mb-2 font-display text-[10px]">Research Desk</span>
          <h4 className="font-display text-base font-bold text-ark-black mb-4">Biomaterials for Circular Systems</h4>
          <p className="mb-3">
            A review of computational pipelines predicting molecular degradation rates in biological substrates.
          </p>
          <div className="grid grid-cols-2 gap-2 mt-4 bg-zinc-50 p-3 rounded-lg border border-black/5">
            <div>
              <div className="text-ark-navy font-bold text-lg">94%</div>
              <div className="text-[9px] text-zinc-500 font-semibold uppercase">Prediction Accuracy</div>
            </div>
            <div>
              <div className="text-ark-gold font-bold text-lg">12 Days</div>
              <div className="text-[9px] text-zinc-500 font-semibold uppercase">Average Cycle Time</div>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Back Cover",
      content: (
        <div className="flex h-full flex-col items-center justify-center bg-zinc-900 p-8 text-center text-white">
          <div className="font-display text-lg font-black text-ark-gold tracking-[0.2em] mb-4">A.R.K</div>
          <p className="text-xs text-zinc-400 max-w-xs">
            Join the community of student builders, startup founders, and deep-tech researchers.
          </p>
          <p className="mt-8 text-[9px] text-zinc-500 uppercase tracking-widest font-semibold">
            © 2026 Architects of Rising Knowledge
          </p>
        </div>
      ),
    },
  ];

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
            <h1 className="font-display text-5xl font-bold text-ark-black">Chronicle Magazines</h1>
            <p className="mt-2 text-xl text-ark-navy">Premium Monthly Publications</p>
          </div>

          {/* Search bar */}
          <div className="relative max-w-xs w-full">
            <input
              type="text"
              placeholder="Search issues, authors..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-full border border-black/10 bg-white px-5 py-2.5 text-sm outline-none focus:border-ark-navy focus:ring-1 focus:ring-ark-navy"
            />
            <span className="absolute right-4 top-3 text-zinc-400">🔍</span>
          </div>
        </div>

        {/* Categories selector */}
        <div className="mt-6 flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-wider transition-all duration-150 ${
                selectedCategory === category
                  ? "bg-ark-navy text-white shadow-md"
                  : "border border-black/10 bg-white text-zinc-600 hover:bg-zinc-50"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Magazine Grid */}
        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filteredMagazines.map((item) => (
            <div
              key={item.id}
              className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-black/8 bg-white shadow-lg transition-all duration-150 hover:scale-[1.02] hover:shadow-xl"
            >
              <div>
                <div className="relative h-[320px] w-full overflow-hidden bg-zinc-100">
                  <img
                    src={`https://picsum.photos/seed/${item.imageSeed}/400/500`}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-103"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="inline-flex rounded-full bg-ark-gold px-3.5 py-1 text-xs font-bold uppercase tracking-[0.15em] text-ark-navy shadow-md">
                      {item.edition}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4">
                    <span className="inline-flex rounded-full bg-ark-navy/90 backdrop-blur-sm px-3.5 py-1 text-xs font-bold uppercase tracking-[0.15em] text-white">
                      {item.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-2xl font-bold text-ark-black leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs font-bold text-ark-navy uppercase tracking-wider">
                    {item.month} {item.year}
                  </p>
                  <p className="mt-3 text-sm text-zinc-500 leading-relaxed">
                    {item.description}
                  </p>
                  <p className="mt-4 text-xs font-semibold text-zinc-400">Published by {item.author}</p>
                </div>
              </div>

              <div className="p-6 pt-0 border-t border-black/5 mt-4">
                <div className="mt-4 flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveMagazine(item);
                      setFlipPage(0);
                    }}
                    className="w-full rounded-full bg-ark-navy px-4 py-3 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#22378c] hover:scale-102 flex items-center justify-center gap-2"
                  >
                    📖 Read Flipbook
                  </button>
                  <a
                    href={`/api/download-mag?id=${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      alert(`Initiating download: A.R.K. Chronicles - ${item.title} (PDF Version)`);
                    }}
                    className="w-full text-center rounded-full border border-black/10 bg-zinc-50 px-4 py-3 text-sm font-semibold text-ark-navy transition-all duration-150 hover:bg-zinc-100 hover:scale-102 flex items-center justify-center gap-2"
                  >
                    ⬇️ Download PDF
                  </a>
                </div>
              </div>
            </div>
          ))}
          {filteredMagazines.length === 0 && (
            <div className="col-span-full rounded-3xl border border-dashed border-black/10 p-12 text-center">
              <span className="text-4xl">🔍</span>
              <h3 className="mt-4 font-display text-xl font-bold text-ark-black">No issues found</h3>
              <p className="mt-1 text-sm text-zinc-500">Try modifying your query or category filter.</p>
            </div>
          )}
        </div>
      </div>

      {/* Dynamic Flipbook Modal */}
      <AnimatePresence>
        {activeMagazine && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-4xl overflow-hidden rounded-3xl bg-zinc-100 shadow-2xl"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-black/5 bg-white px-6 py-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-ark-navy">
                    {activeMagazine.edition} • {activeMagazine.month} {activeMagazine.year}
                  </span>
                  <h3 className="font-display text-lg font-bold text-ark-black">{activeMagazine.title}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveMagazine(null)}
                  className="rounded-full bg-zinc-200 p-2 text-zinc-700 hover:bg-zinc-300"
                >
                  ✖️
                </button>
              </div>

              {/* Flipbook Pages Area */}
              <div className="relative flex min-h-[420px] items-center justify-center p-6 bg-[#eae8e3]">
                {/* Book Layout */}
                <div className="grid w-full max-w-3xl grid-cols-1 overflow-hidden rounded-2xl bg-white shadow-xl md:grid-cols-2 border border-black/10">
                  {/* Left Page (Even index) */}
                  <div className="relative border-r border-black/5 h-[400px]">
                    <div className="absolute top-2 left-4 text-[10px] text-zinc-400 font-bold uppercase tracking-widest">
                      {mockFlipbookPages[flipPage]?.title}
                    </div>
                    <div className="h-full">
                      {mockFlipbookPages[flipPage]?.content}
                    </div>
                    <div className="absolute bottom-2 left-4 text-[10px] text-zinc-400 font-bold">
                      Page {flipPage + 1}
                    </div>
                  </div>

                  {/* Right Page (Odd index) */}
                  <div className="relative hidden md:block h-[400px] bg-white">
                    {flipPage + 1 < mockFlipbookPages.length ? (
                      <>
                        <div className="absolute top-2 right-4 text-[10px] text-zinc-400 font-bold uppercase tracking-widest">
                          {mockFlipbookPages[flipPage + 1]?.title}
                        </div>
                        <div className="h-full">
                          {mockFlipbookPages[flipPage + 1]?.content}
                        </div>
                        <div className="absolute bottom-2 right-4 text-[10px] text-zinc-400 font-bold">
                          Page {flipPage + 2}
                        </div>
                      </>
                    ) : (
                      <div className="flex h-full items-center justify-center bg-zinc-50 text-zinc-300 font-display">
                        End of Issue
                      </div>
                    )}
                  </div>
                </div>

                {/* Left Arrow Button */}
                <button
                  type="button"
                  disabled={flipPage === 0}
                  onClick={() => setFlipPage((prev) => Math.max(0, prev - 2))}
                  className="absolute left-2 rounded-full bg-white p-3 shadow-lg hover:bg-zinc-50 disabled:opacity-40"
                >
                  ◀
                </button>

                {/* Right Arrow Button */}
                <button
                  type="button"
                  disabled={flipPage >= mockFlipbookPages.length - 2}
                  onClick={() => setFlipPage((prev) => Math.min(mockFlipbookPages.length - 2, prev + 2))}
                  className="absolute right-2 rounded-full bg-white p-3 shadow-lg hover:bg-zinc-50 disabled:opacity-40"
                >
                  ▶
                </button>
              </div>

              {/* Progress and controls footer */}
              <div className="flex items-center justify-between border-t border-black/5 bg-white px-6 py-4">
                <span className="text-xs font-semibold text-zinc-500">
                  Reading Progress: {Math.round(((flipPage + 2) / mockFlipbookPages.length) * 100)}%
                </span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      alert("Downloading this issue PDF...");
                    }}
                    className="rounded-full bg-ark-navy px-4 py-2 text-xs font-bold text-white hover:bg-[#22378c]"
                  >
                    Download Full Issue (PDF)
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveMagazine(null)}
                    className="rounded-full bg-zinc-200 px-4 py-2 text-xs font-bold text-zinc-700 hover:bg-zinc-300"
                  >
                    Close Reader
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <Footer />
      <AudioPlayer />
    </main>
  );
}
