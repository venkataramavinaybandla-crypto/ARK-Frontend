"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import AudioPlayer from "../components/AudioPlayer";
import Footer from "../components/Footer";
import Header from "../components/Header";
import LiveTicker from "../components/LiveTicker";

export default function OpportunitiesPage() {
  const currentDate = new Intl.DateTimeFormat("en-IN", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date());

  const [selectedFilter, setSelectedFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const [showCalendarModal, setShowCalendarModal] = useState<any | null>(null);

  // Load bookmarks on mount
  useEffect(() => {
    const saved = localStorage.getItem("ark_opportunity_bookmarks");
    if (saved) {
      setBookmarks(JSON.parse(saved));
    }
  }, []);

  const toggleBookmark = (id: string) => {
    const next = bookmarks.includes(id)
      ? bookmarks.filter((bId) => bId !== id)
      : [...bookmarks, id];
    setBookmarks(next);
    localStorage.setItem("ark_opportunity_bookmarks", JSON.stringify(next));
  };

  const opportunities = [
    {
      id: "1",
      type: "Internship",
      typeColor: "bg-blue-500",
      title: "Product Design Intern",
      organization: "Zomato",
      location: "Bengaluru",
      stipend: "₹25,000/month",
      deadline: "July 25, 2026",
      daysLeft: 14,
      desc: "Work closely with senior product designers shaping food tech delivery logistics for 20M+ users.",
    },
    {
      id: "2",
      type: "Grant",
      typeColor: "bg-green-500",
      title: "Deep-Tech Startup India Grant",
      organization: "Startup India",
      location: "Pan India",
      stipend: "Up to ₹50 Lakhs",
      deadline: "August 15, 2026",
      daysLeft: 35,
      desc: "Government grant aimed at providing proof-of-concept capital for university research spinoffs.",
    },
    {
      id: "3",
      type: "Fellowship",
      typeColor: "bg-purple-500",
      title: "A.R.K. Innovation Fellowship",
      organization: "ARK Council",
      location: "Remote / Hybrid",
      stipend: "₹1,00,000 stipend",
      deadline: "July 18, 2026",
      daysLeft: 7,
      desc: "Our flagship fellowship providing mentorship, stipends, and partner ecosystem support to student operators.",
    },
    {
      id: "4",
      type: "Hackathon",
      typeColor: "bg-orange-500",
      title: "HackIndia Agents Build 2026",
      organization: "ARK Communities",
      location: "Bengaluru Physical",
      stipend: "₹10 Lakh Pool",
      deadline: "July 20, 2026",
      daysLeft: 9,
      desc: "Build collaborative multi-agent code workflows over a 48-hour sprint. Accommodation provided.",
    },
    {
      id: "5",
      type: "Incubator",
      typeColor: "bg-teal-500",
      title: "T-Hub Student Cohort Alpha",
      organization: "T-Hub",
      location: "Hyderabad",
      stipend: "Incubation space",
      deadline: "August 30, 2026",
      daysLeft: 50,
      desc: "Join a 3-month capital strategy and market sprint. Office access, AWS credits, and mentor pairing.",
    },
    {
      id: "6",
      type: "Scholarship",
      typeColor: "bg-indigo-500",
      title: "Academic Research Scholarship",
      organization: "DBT India",
      location: "Pan India",
      stipend: "₹50,000 Academic Grant",
      deadline: "July 23, 2026",
      daysLeft: 12,
      desc: "For undergraduate projects focused on sustainable biomaterials or bio-inspired degradation solvers.",
    },
  ];

  const categories = [
    "All",
    "Hackathon",
    "Fellowship",
    "Grant",
    "Scholarship",
    "Internship",
    "Incubator",
    "Bookmarks Only",
  ];

  const filteredOpportunities = opportunities.filter((opp) => {
    const matchesSearch =
      opp.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      opp.organization.toLowerCase().includes(searchQuery.toLowerCase()) ||
      opp.desc.toLowerCase().includes(searchQuery.toLowerCase());

    if (selectedFilter === "Bookmarks Only") {
      return matchesSearch && bookmarks.includes(opp.id);
    }
    const matchesCat = selectedFilter === "All" || opp.type === selectedFilter;
    return matchesSearch && matchesCat;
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
            <h1 className="font-display text-5xl font-bold text-ark-black">Opportunity Hub</h1>
            <p className="mt-2 text-xl text-ark-navy">Curated Ecosystem Placements & Grants</p>
          </div>

          <div className="relative max-w-xs w-full">
            <input
              type="text"
              placeholder="Search roles, challenges..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-full border border-black/10 bg-white px-5 py-2.5 text-sm outline-none focus:border-ark-navy focus:ring-1 focus:ring-ark-navy"
            />
            <span className="absolute right-4 top-3 text-zinc-400">🔍</span>
          </div>
        </div>

        {/* Categories Pills */}
        <div className="mt-6 flex flex-wrap gap-2">
          {categories.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setSelectedFilter(filter)}
              className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-wider transition-all duration-150 ${
                selectedFilter === filter
                  ? "bg-ark-navy text-white shadow-md"
                  : "border border-black/10 bg-white text-zinc-650 hover:bg-zinc-50"
              }`}
            >
              {filter === "BookmarksOnly" ? "⭐ Bookmarks" : filter}
            </button>
          ))}
        </div>

        {/* Opportunity Card Layouts */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {filteredOpportunities.map((opp) => {
            const isBookmarked = bookmarks.includes(opp.id);
            return (
              <div
                key={opp.id}
                className="overflow-hidden rounded-3xl border-l-4 border border-black/8 bg-white p-6 shadow-lg transition-all duration-150 hover:scale-[1.01] hover:shadow-xl flex flex-col justify-between"
                style={{ borderLeftColor: opp.type === "Hackathon" ? "#d4a017" : "#1B2A6B" }}
              >
                <div>
                  <div className="flex items-start justify-between">
                    <div className="flex gap-2">
                      <span className={`rounded-full ${opp.typeColor} px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white`}>
                        {opp.type}
                      </span>
                      {opp.daysLeft <= 10 && (
                        <span className="rounded-full bg-red-100 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-red-650 animate-pulse">
                          ⏳ Closing Soon
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleBookmark(opp.id)}
                      className="text-lg hover:scale-115 transition-transform"
                      title={isBookmarked ? "Remove Bookmark" : "Bookmark Opportunity"}
                    >
                      {isBookmarked ? "★" : "☆"}
                    </button>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-bold text-ark-black leading-snug">{opp.title}</h3>
                  <p className="mt-1 text-sm font-semibold text-ark-navy">{opp.organization}</p>
                  <p className="text-xs text-zinc-400 font-semibold">{opp.location} • Deadline: {opp.deadline} ({opp.daysLeft} days left)</p>
                  <p className="mt-3 text-sm text-zinc-550 leading-relaxed">{opp.desc}</p>
                </div>

                <div className="mt-6 border-t border-black/5 pt-4 flex items-center justify-between">
                  <span className="text-base font-bold text-emerald-650">{opp.stipend}</span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setShowCalendarModal(opp)}
                      className="rounded-full border border-black/10 bg-zinc-50 px-4 py-2.5 text-xs font-semibold text-ark-navy hover:bg-zinc-100"
                    >
                      📅 Sync Cal
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        alert(`Redirecting to application portal for ${opp.title} at ${opp.organization}. Good luck!`);
                      }}
                      className="rounded-full bg-ark-navy px-5 py-2.5 text-xs font-semibold text-white transition-all hover:scale-105 hover:bg-[#22378c]"
                    >
                      Apply Now &rarr;
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
          {filteredOpportunities.length === 0 && (
            <div className="col-span-full rounded-3xl border border-dashed border-black/10 p-12 text-center">
              <span className="text-4xl">🌟</span>
              <h3 className="mt-4 font-display text-xl font-bold text-ark-black">No placements found</h3>
              <p className="mt-1 text-sm text-zinc-500">Try adjusting your filters or search keywords.</p>
            </div>
          )}
        </div>
      </div>

      {/* Sync Calendar Success Modal */}
      <AnimatePresence>
        {showCalendarModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-sm rounded-3xl bg-white p-6 text-center shadow-xl border border-black/5"
            >
              <span className="text-4xl">📅</span>
              <h3 className="mt-4 font-display text-xl font-bold text-ark-black">Syncing to Calendar</h3>
              <p className="mt-2 text-sm text-zinc-550">
                We are generating a custom iCal invite for <span className="font-semibold text-ark-navy">{showCalendarModal.title}</span> (Deadline: {showCalendarModal.deadline}).
              </p>
              <button
                type="button"
                onClick={() => {
                  setShowCalendarModal(null);
                  alert("Successfully added to your Google & iCal calendar feed!");
                }}
                className="mt-6 w-full rounded-full bg-ark-navy py-3 text-xs font-bold text-white transition-all hover:bg-[#22378c]"
              >
                Add to Google Calendar
              </button>
              <button
                type="button"
                onClick={() => setShowCalendarModal(null)}
                className="mt-2 w-full rounded-full bg-zinc-100 py-3 text-xs font-bold text-zinc-700 hover:bg-zinc-200"
              >
                Cancel
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <Footer />
      <AudioPlayer />
    </main>
  );
}
