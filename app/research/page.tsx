"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import AudioPlayer from "../components/AudioPlayer";
import Footer from "../components/Footer";
import Header from "../components/Header";
import LiveTicker from "../components/LiveTicker";

export default function ResearchPage() {
  const currentDate = new Intl.DateTimeFormat("en-IN", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date());

  // Filters state
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDomain, setSelectedDomain] = useState("All");
  const [selectedInstitution, setSelectedInstitution] = useState("All");
  const [selectedYear, setSelectedYear] = useState("All");
  const [selectedConference, setSelectedConference] = useState("All");

  // Selected paper for Abstract Modal
  const [activePaper, setActivePaper] = useState<any | null>(null);
  const [citationFormat, setCitationFormat] = useState<"APA" | "MLA" | "BibTeX">("APA");

  const domains = ["All", "AI/ML", "Geography", "Finance", "Enterprise", "Consumer", "Climate"];
  const institutions = ["All", "IIT Bombay", "KL University", "BITS Pilani", "NSUT Delhi", "ARK Research Lab"];
  const years = ["All", "2023", "2024", "2025", "2026"];
  const conferences = ["All", "IEEE", "ACM", "IUPAC", "Springer", "NeurIPS"];

  const papers = [
    {
      id: "1",
      domain: "AI/ML",
      title: "Reading founder resilience through execution patterns, not narrative polish",
      publishedBy: "Dr. Naina Kapoor",
      institution: "ARK Research Lab",
      date: "March 2026",
      year: "2026",
      peerReviewed: true,
      conference: "NeurIPS",
      doi: "10.1145/3613904.3642105",
      citations: 42,
      impact: "High Impact (9.8/10)",
      abstract: "This study introduces a quantitative metric to measure founder execution capacity by analyzing code push frequencies, product ship speeds, and customer validation loop rhythms. By comparing operational cadences of over 200 seed-stage ventures, we demonstrate that consistent operational discipline maps higher to eventual Series A milestones than general pitch deck narrative scores.",
    },
    {
      id: "2",
      domain: "Geography",
      title: "The new geography of startup density across India's emerging innovation corridors",
      publishedBy: "Pranav Desai",
      institution: "IIT Bombay",
      date: "February 2026",
      year: "2026",
      peerReviewed: true,
      conference: "Springer",
      doi: "10.1007/s00168-025-01210-y",
      citations: 18,
      impact: "Medium Impact (7.2/10)",
      abstract: "We investigate the emergence of secondary and tertiary innovation nodes in India, specifically looking at hubs surrounding KLH Hyderabad, BITS Goa, and IIT Kanpur. Utilizing geospatial spatial statistics and localized job listing densities, we show how decentralized incubator funding structures are scaling local engineering talent retention.",
    },
    {
      id: "3",
      domain: "Finance",
      title: "Capital efficiency benchmarks for AI-native startups after the infrastructure reset",
      publishedBy: "Dr. Naina Kapoor",
      institution: "ARK Research Lab",
      date: "January 2025",
      year: "2025",
      peerReviewed: true,
      conference: "ACM",
      doi: "10.1145/3631023.3631045",
      citations: 56,
      impact: "Outstanding (10.0/10)",
      abstract: "The capital model for AI has drastically shifted post-2024 GPU capacity expansions. This whitepaper benchmarks 85 active enterprise AI teams. We document target thresholds for unit ARR growth per dollar of hardware compute burn, establishing a template for early capital strategies.",
    },
    {
      id: "4",
      domain: "Enterprise",
      title: "Trust, talent, and time-to-value: what keeps enterprise buyers leaning in",
      publishedBy: "Sonia Mehta",
      institution: "BITS Pilani",
      date: "December 2024",
      year: "2024",
      peerReviewed: false,
      conference: "IEEE",
      doi: "10.1109/TEM.2024.12051",
      citations: 9,
      impact: "Medium Impact (6.8/10)",
      abstract: "This study surveys 120 Chief Information Officers across South Asia to rank purchasing vectors for enterprise software. The data reveals that time-to-value implementation intervals now outweigh pricing scales as the primary decision mechanism.",
    },
    {
      id: "5",
      domain: "Consumer",
      title: "Behavioral shifts in Gen-Z founders: risk appetite and decision frameworks",
      publishedBy: "Dr. Naina Kapoor",
      institution: "ARK Research Lab",
      date: "November 2023",
      year: "2023",
      peerReviewed: true,
      conference: "ACM",
      doi: "10.1145/3544548.3581562",
      citations: 28,
      impact: "High Impact (8.5/10)",
      abstract: "Analyzing entrepreneurship mindsets among university students reveals high baseline risk tolerances paired with rapid collaborative product building behaviors, often relying on open-source templates and peer-to-peer discord circles.",
    },
    {
      id: "6",
      domain: "Climate",
      title: "Deep-tech financing patterns in climate hardware: a comparative analysis",
      publishedBy: "Vikram Singh",
      institution: "NSUT Delhi",
      date: "October 2023",
      year: "2023",
      peerReviewed: true,
      conference: "IEEE",
      doi: "10.1109/TTE.2023.3289014",
      citations: 37,
      impact: "High Impact (9.1/10)",
      abstract: "Climate hardware projects typically require 3-5x longer payback cycles compared to standard SaaS models. This research details financial structuring templates—specifically combining government grants with venture debt—to preserve founder equity.",
    },
  ];

  const filteredPapers = papers.filter((p) => {
    const matchesSearch =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.publishedBy.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.abstract.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDomain = selectedDomain === "All" || p.domain === selectedDomain;
    const matchesInst = selectedInstitution === "All" || p.institution === selectedInstitution;
    const matchesYear = selectedYear === "All" || p.year === selectedYear;
    const matchesConf = selectedConference === "All" || p.conference === selectedConference;
    return matchesSearch && matchesDomain && matchesInst && matchesYear && matchesConf;
  });

  // Citation generator formatting
  const generateCitationText = (paper: any) => {
    if (citationFormat === "APA") {
      return `${paper.publishedBy} (${paper.year}). ${paper.title}. Journal of Innovation and Knowledge, DOI: ${paper.doi}.`;
    }
    if (citationFormat === "MLA") {
      return `${paper.publishedBy}. "${paper.title}." Journal of Innovation and Knowledge, vol. 4, no. 2, ${paper.year}. DOI: ${paper.doi}.`;
    }
    return `@article{ark_${paper.id},\n  author = {${paper.publishedBy}},\n  title = {${paper.title}},\n  year = {${paper.year}},\n  doi = {${paper.doi}}\n}`;
  };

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
            <h1 className="font-display text-5xl font-bold text-ark-black">Research Database</h1>
            <p className="mt-2 text-xl text-ark-navy">Compounded Academic Insights & Publications</p>
          </div>

          <div className="relative max-w-xs w-full">
            <input
              type="text"
              placeholder="Search papers, DOI, authors..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-full border border-black/10 bg-white px-5 py-2.5 text-sm outline-none focus:border-ark-navy focus:ring-1 focus:ring-ark-navy"
            />
            <span className="absolute right-4 top-3 text-zinc-400">🔍</span>
          </div>
        </div>

        {/* Multi Filters Deck */}
        <div className="mt-8 rounded-3xl border border-black/5 bg-white p-6 shadow-sm">
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
            <div>
              <label className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2">Domain</label>
              <select
                value={selectedDomain}
                onChange={(e) => setSelectedDomain(e.target.value)}
                className="w-full rounded-full border border-black/10 px-4 py-2 text-xs bg-[#faf9f6] outline-none"
              >
                {domains.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2">Institution</label>
              <select
                value={selectedInstitution}
                onChange={(e) => setSelectedInstitution(e.target.value)}
                className="w-full rounded-full border border-black/10 px-4 py-2 text-xs bg-[#faf9f6] outline-none"
              >
                {institutions.map((i) => (
                  <option key={i} value={i}>{i}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2">Year</label>
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                className="w-full rounded-full border border-black/10 px-4 py-2 text-xs bg-[#faf9f6] outline-none"
              >
                {years.map((y) => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2">Conference / Index</label>
              <select
                value={selectedConference}
                onChange={(e) => setSelectedConference(e.target.value)}
                className="w-full rounded-full border border-black/10 px-4 py-2 text-xs bg-[#faf9f6] outline-none"
              >
                {conferences.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Papers Deck */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredPapers.map((paper) => (
            <div
              key={paper.id}
              className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-black/8 bg-white p-6 shadow-lg transition-all duration-150 hover:scale-[1.02] hover:shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex flex-wrap gap-1.5">
                    {paper.peerReviewed && (
                      <span className="inline-flex rounded-full bg-ark-gold px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-ark-navy shadow-sm">
                        Peer Reviewed ✓
                      </span>
                    )}
                    <span className="inline-flex rounded-full bg-ark-navy px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white">
                      {paper.domain}
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-zinc-400">{paper.year}</span>
                </div>

                <h3 className="mt-4 font-display text-lg font-bold text-ark-black leading-snug">
                  {paper.title}
                </h3>
                <p className="mt-2 text-xs font-bold text-ark-navy">By {paper.publishedBy}</p>
                <p className="text-xs text-zinc-500 font-semibold">{paper.institution} • {paper.conference}</p>

                <p className="mt-4 text-xs text-zinc-500 line-clamp-3 leading-relaxed">
                  {paper.abstract}
                </p>
              </div>

              <div className="mt-6 border-t border-black/5 pt-4">
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setActivePaper(paper);
                    }}
                    className="flex-1 rounded-full bg-ark-navy px-3 py-2.5 text-xs font-semibold text-white transition-all duration-150 hover:bg-[#22378c]"
                  >
                    📖 Read Abstract
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      alert(`Paper PDF download started for: DOI ${paper.doi}`);
                    }}
                    className="rounded-full border border-black/10 bg-zinc-50 p-2.5 text-xs font-semibold text-ark-navy hover:bg-zinc-150"
                    title="Download Full Paper PDF"
                  >
                    ⬇️
                  </button>
                </div>
              </div>
            </div>
          ))}

          {filteredPapers.length === 0 && (
            <div className="col-span-full rounded-2xl border border-dashed border-black/10 p-12 text-center">
              <span className="text-4xl">🔬</span>
              <h3 className="mt-4 font-display text-xl font-bold text-ark-black">No publications found</h3>
              <p className="mt-1 text-sm text-zinc-500">Try modifying your filter settings or search string.</p>
            </div>
          )}
        </div>

        {/* Brochures download */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          <div className="overflow-hidden rounded-2xl border border-ark-navy/20 bg-gradient-to-r from-ark-navy to-[#2a3f8a] p-8 text-white">
            <h2 className="font-display text-2xl font-bold">Hackathon Brochure</h2>
            <p className="mt-2 text-sm text-white/80">
              Download our comprehensive guide to upcoming hackathons, college clubs, and student incentives.
            </p>
            <button
              type="button"
              onClick={() => alert("Initiating Hackathon Guide PDF download...")}
              className="mt-4 inline-flex rounded-full bg-ark-gold px-6 py-2.5 text-xs font-bold text-ark-navy transition-all duration-150 hover:scale-105"
            >
              Download PDF
            </button>
          </div>

          <div className="overflow-hidden rounded-2xl border border-ark-navy/20 bg-gradient-to-r from-ark-navy to-[#2a3f8a] p-8 text-white">
            <h2 className="font-display text-2xl font-bold">Research Conference Brief</h2>
            <p className="mt-2 text-sm text-white/80">
              Explore upcoming research deadlines, abstract guidelines, and paper formatting checklists.
            </p>
            <button
              type="button"
              onClick={() => alert("Initiating Research Guide PDF download...")}
              className="mt-4 inline-flex rounded-full bg-ark-gold px-6 py-2.5 text-xs font-bold text-ark-navy transition-all duration-150 hover:scale-105"
            >
              Download PDF
            </button>
          </div>
        </div>
      </div>

      {/* Abstract Preview Modal */}
      <AnimatePresence>
        {activePaper && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-black/5 bg-[#faf9f6] px-6 py-4">
                <div>
                  <span className="inline-flex rounded bg-ark-navy/15 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-ark-navy">
                    {activePaper.domain}
                  </span>
                  <h3 className="font-display text-lg font-bold text-ark-black mt-1 leading-snug">
                    {activePaper.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActivePaper(null)}
                  className="rounded-full bg-zinc-200 p-2 text-zinc-700 hover:bg-zinc-300"
                >
                  ✖️
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 overflow-y-auto max-h-[400px] space-y-4">
                <div>
                  <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Authors & Affiliation</h4>
                  <p className="text-sm font-semibold text-ark-navy">{activePaper.publishedBy} (Verified Researcher Badge)</p>
                  <p className="text-xs text-zinc-550">{activePaper.institution} • {activePaper.conference}</p>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Metadata</h4>
                  <div className="mt-1 flex flex-wrap gap-4 text-xs">
                    <div>
                      <span className="text-zinc-500 font-medium">DOI: </span>
                      <a href={`https://doi.org/${activePaper.doi}`} target="_blank" rel="noreferrer" className="text-ark-navy font-bold hover:underline">
                        {activePaper.doi}
                      </a>
                    </div>
                    <div>
                      <span className="text-zinc-500 font-medium">Year: </span>
                      <span className="font-bold text-zinc-750">{activePaper.year}</span>
                    </div>
                    <div>
                      <span className="text-zinc-500 font-medium">Citations: </span>
                      <span className="font-bold text-ark-gold">{activePaper.citations} index</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Abstract Text</h4>
                  <p className="mt-2 text-sm text-zinc-700 leading-relaxed font-serif">
                    {activePaper.abstract}
                  </p>
                </div>

                {/* Research Impact */}
                <div className="rounded-2xl border border-black/5 bg-[#faf9f6] p-4 flex justify-between items-center">
                  <div>
                    <h5 className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Research Impact Score</h5>
                    <p className="text-sm font-semibold text-ark-navy mt-0.5">{activePaper.impact}</p>
                  </div>
                  <span className="text-2xl">📈</span>
                </div>

                {/* Citation Generator */}
                <div className="border-t border-black/5 pt-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Generate Citation</h4>
                    <div className="flex gap-1">
                      {["APA", "MLA", "BibTeX"].map((fmt: any) => (
                        <button
                          key={fmt}
                          type="button"
                          onClick={() => setCitationFormat(fmt)}
                          className={`rounded px-2.5 py-1 text-[10px] font-bold ${
                            citationFormat === fmt ? "bg-ark-navy text-white" : "bg-zinc-150 text-zinc-600 hover:bg-zinc-200"
                          }`}
                        >
                          {fmt}
                        </button>
                      ))}
                    </div>
                  </div>
                  <pre className="mt-2 rounded-xl bg-zinc-50 border border-black/5 p-3 text-xs font-mono select-all overflow-x-auto whitespace-pre-wrap">
                    {generateCitationText(activePaper)}
                  </pre>
                </div>
              </div>

              {/* Footer */}
              <div className="flex justify-end gap-2 border-t border-black/5 bg-[#faf9f6] px-6 py-4">
                <button
                  type="button"
                  onClick={() => alert("Initiating PDF Paper download...")}
                  className="rounded-full bg-ark-gold px-4 py-2 text-xs font-bold text-ark-navy hover:bg-[#e1b54b]"
                >
                  Download PDF Paper
                </button>
                <button
                  type="button"
                  onClick={() => setActivePaper(null)}
                  className="rounded-full bg-zinc-200 px-4 py-2 text-xs font-bold text-zinc-700 hover:bg-zinc-300"
                >
                  Close
                </button>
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
