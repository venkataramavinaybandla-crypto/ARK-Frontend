"use client";

import { useState } from "react";
import AudioPlayer from "../components/AudioPlayer";
import Footer from "../components/Footer";
import Header from "../components/Header";
import LiveTicker from "../components/LiveTicker";

export default function FoundersPage() {
  const currentDate = new Intl.DateTimeFormat("en-IN", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date());

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIndustry, setSelectedIndustry] = useState("All");
  const [selectedStage, setSelectedStage] = useState("All");
  const [selectedState, setSelectedState] = useState("All");

  const industries = ["All", "AI/ML", "HealthTech", "Fintech", "ClimateTech", "SaaS"];
  const stages = ["All", "Bootstrapped", "Pre-seed", "Seed", "Series A"];
  const states = ["All", "Maharashtra", "Karnataka", "Telangana", "Delhi"];

  const mockFounders = [
    {
      id: "founder-1",
      name: "Aarav Bedi",
      startup: "PulseForge AI",
      role: "Founder & CEO",
      pitch: "Building lightweight AI copilots for industrial operations teams across Asia.",
      imageSeed: "ark-founder-1",
      streak: "18 day streak",
      strikeRate: "92%",
      college: "IIT Bombay",
      state: "Karnataka",
      industry: "AI/ML",
      stage: "Seed",
      funding: "$2.0M",
      teamSize: "18 members",
      verified: true,
    },
    {
      id: "founder-2",
      name: "Ishita Rao",
      startup: "Kindred Health",
      role: "Co-Founder",
      pitch: "Reimagining preventive care workflows for women-led primary care clinics.",
      imageSeed: "ark-founder-2",
      streak: "11 day streak",
      strikeRate: "89%",
      college: "KL University",
      state: "Maharashtra",
      industry: "HealthTech",
      stage: "Pre-seed",
      funding: "$400K",
      teamSize: "6 members",
      verified: true,
    },
    {
      id: "founder-3",
      name: "Kabir Sethi",
      startup: "LedgerMint",
      role: "Co-Founder & CTO",
      pitch: "Turning compliance-heavy export finance into a founder-friendly operating system.",
      imageSeed: "ark-founder-3",
      streak: "24 day streak",
      strikeRate: "95%",
      college: "BITS Pilani",
      state: "Telangana",
      industry: "Fintech",
      stage: "Seed",
      funding: "$1.5M",
      teamSize: "12 members",
      verified: true,
    },
    {
      id: "founder-4",
      name: "Rhea Thomas",
      startup: "Northstar Mobility",
      role: "Founder & CEO",
      pitch: "Helping EV fleet operators deploy faster with community-backed financing tools.",
      imageSeed: "ark-founder-4",
      streak: "9 day streak",
      strikeRate: "86%",
      college: "IIT Delhi",
      state: "Delhi",
      industry: "ClimateTech",
      stage: "Bootstrapped",
      funding: "$0 (Self)",
      teamSize: "4 members",
      verified: false,
    },
  ];

  const filteredFounders = mockFounders.filter((f) => {
    const matchesSearch =
      f.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.startup.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.college.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.pitch.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesIndustry = selectedIndustry === "All" || f.industry === selectedIndustry;
    const matchesStage = selectedStage === "All" || f.stage === selectedStage;
    const matchesState = selectedState === "All" || f.state === selectedState;
    return matchesSearch && matchesIndustry && matchesStage && matchesState;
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
            <h1 className="font-display text-5xl font-bold text-ark-black">Founders Vault</h1>
            <p className="mt-2 text-xl text-ark-navy">Elite Student Startup Directory</p>
          </div>

          <div className="relative max-w-xs w-full">
            <input
              type="text"
              placeholder="Search startup name, founder, college..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-full border border-black/10 bg-white px-5 py-2.5 text-sm outline-none focus:border-ark-navy focus:ring-1 focus:ring-ark-navy"
            />
            <span className="absolute right-4 top-3 text-zinc-400">🔍</span>
          </div>
        </div>

        {/* Directory Filters */}
        <div className="mt-8 rounded-3xl border border-black/5 bg-white p-6 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center gap-6">
            <div className="flex-1 min-w-[200px]">
              <label className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2">Industry</label>
              <select
                value={selectedIndustry}
                onChange={(e) => setSelectedIndustry(e.target.value)}
                className="w-full rounded-full border border-black/10 px-4 py-2 text-xs bg-[#faf9f6] outline-none"
              >
                {industries.map((ind) => (
                  <option key={ind} value={ind}>{ind}</option>
                ))}
              </select>
            </div>
            <div className="flex-1 min-w-[200px]">
              <label className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2">Funding Stage</label>
              <select
                value={selectedStage}
                onChange={(e) => setSelectedStage(e.target.value)}
                className="w-full rounded-full border border-black/10 px-4 py-2 text-xs bg-[#faf9f6] outline-none"
              >
                {stages.map((st) => (
                  <option key={st} value={st}>{st}</option>
                ))}
              </select>
            </div>
            <div className="flex-1 min-w-[200px]">
              <label className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2">State</label>
              <select
                value={selectedState}
                onChange={(e) => setSelectedState(e.target.value)}
                className="w-full rounded-full border border-black/10 px-4 py-2 text-xs bg-[#faf9f6] outline-none"
              >
                {states.map((st) => (
                  <option key={st} value={st}>{st}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Founders Card Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredFounders.map((item) => (
            <div
              key={item.id}
              className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-black/8 bg-white p-6 shadow-lg transition-all duration-150 hover:scale-[1.02] hover:shadow-xl"
            >
              <div className="flex flex-col items-center text-center">
                <div className="relative">
                  <img
                    src={`https://picsum.photos/seed/${item.imageSeed}/200/200`}
                    alt={item.name}
                    className="h-24 w-24 rounded-full object-cover ring-4 ring-ark-gold/20"
                  />
                  {item.verified && (
                    <span title="Verified Founder" className="absolute bottom-0 right-0 bg-ark-gold rounded-full p-1 text-[10px] text-ark-navy ring-2 ring-white">
                      ★
                    </span>
                  )}
                </div>

                <h3 className="mt-4 font-display text-xl font-bold text-ark-black">{item.name}</h3>
                <p className="text-xs font-bold text-ark-navy uppercase tracking-wider">{item.role}</p>
                <h4 className="mt-1 text-sm font-black text-zinc-700">{item.startup}</h4>
                <p className="mt-1 text-xs text-zinc-500">{item.college} • {item.state}</p>

                <p className="mt-4 text-xs text-zinc-500 leading-relaxed italic">
                  "{item.pitch}"
                </p>

                {/* Metrics */}
                <div className="mt-6 w-full border-t border-black/5 pt-4 space-y-2">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-zinc-400">Industry</span>
                    <span className="text-ark-navy">{item.industry}</span>
                  </div>
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-zinc-400">Funding</span>
                    <span className="text-ark-gold">{item.funding}</span>
                  </div>
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-zinc-400">Stage</span>
                    <span className="text-zinc-750">{item.stage}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-black/5 pt-4">
                <a
                  href={`/founders/${item.id}`}
                  className="block w-full text-center rounded-full bg-ark-navy py-2.5 text-xs font-bold text-white transition-all hover:bg-[#22378c]"
                >
                  View Startup Details
                </a>
              </div>
            </div>
          ))}
          {filteredFounders.length === 0 && (
            <div className="col-span-full rounded-2xl border border-dashed border-black/10 p-12 text-center">
              <span className="text-4xl">🚀</span>
              <h3 className="mt-4 font-display text-xl font-bold text-ark-black">No startups found</h3>
              <p className="mt-1 text-sm text-zinc-500">Try matching on other colleges, industries or states.</p>
            </div>
          )}
        </div>
      </div>

      <Footer />
      <AudioPlayer />
    </main>
  );
}
