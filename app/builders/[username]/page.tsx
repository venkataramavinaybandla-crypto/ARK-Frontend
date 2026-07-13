"use client";

import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import AudioPlayer from "../../components/AudioPlayer";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import LiveTicker from "../../components/LiveTicker";

export default function BuilderProfilePage() {
  const params = useParams();
  const router = useRouter();
  const username = params?.username as string;

  const currentDate = new Intl.DateTimeFormat("en-IN", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date());

  const [activeTab, setActiveTab] = useState<"achievements" | "startup" | "research">("achievements");

  // Mock database of builders
  const buildersDb: Record<string, any> = {
    "siddharth-verma": {
      name: "Siddharth Verma",
      role: "AI Agent Architect",
      college: "KLH Hyderabad",
      avatar: "https://picsum.photos/seed/sidd/200/200",
      cover: "https://picsum.photos/seed/sidd-cover/1000/300",
      bio: "Fascinated by combining agentic flows with localized cognitive frameworks. Designing next-generation pipeline structures to empower student builders to automate operations.",
      skills: ["TypeScript", "Python", "LLMs", "LangChain", "Next.js"],
      interests: ["Multi-Agent Orchestration", "Edge Computing", "Open Source AI"],
      email: "siddharth@arkchronicle.in",
      linkedin: "https://linkedin.com/in/siddharth-verma-mock",
      github: "https://github.com/siddharth-verma-mock",
      verified: true,
      streak: "18 days",
      featured: {
        articles: [
          { title: "Building AI for Industrial Operations", link: "/article/chronicle-4" },
        ],
        awards: ["AI Builder of the Month (June 2026)", "KLH Young Innovator Award"],
        events: ["Panelist at A.R.K. Innovation Summit 2026"],
      },
      timelines: {
        achievements: [
          { year: "2026", title: "Won HackIndia Hackathon", desc: "First place out of 400+ teams building AI compliance agents." },
          { year: "2025", title: "Smart India Hackathon Finalist", desc: "Built IoT smart drainage alert dashboard." },
          { year: "2024", title: "AWS Cloud Practitioner Certification", desc: "Achieved certification with 94% score." },
        ],
        startup: [
          { year: "2026", title: "Founded AutoAgent Labs", desc: "Bootstrapped to build customizable workflow automators." },
          { year: "2025", title: "Incubated in KLH Cell", desc: "Recruited 4 team members and launched closed beta." },
        ],
        research: [
          { year: "2026", title: "Published paper in IEEE", desc: "Topic: 'Edge-based Routing Optimizations for Agent Networks'." },
        ],
      },
    },
    "ananya-sen": {
      name: "Ananya Sen",
      role: "Climate Tech Researcher",
      college: "IIT Bombay",
      avatar: "https://picsum.photos/seed/ananya/200/200",
      cover: "https://picsum.photos/seed/ananya-cover/1000/300",
      bio: "Synthesizing bio-degradable polymer sheets from agricultural waste. Exploring deep learning pipelines to model material life cycles under heavy moisture environments.",
      skills: ["Biomaterials", "Python", "PyTorch", "Polymer Chemistry"],
      interests: ["Circular Plastics", "Biomimicry", "Life Cycle Assessment"],
      email: "ananya@iitb.res.in",
      linkedin: "https://linkedin.com/in/ananya-sen-mock",
      github: "https://github.com/ananya-sen-mock",
      verified: true,
      streak: "12 days",
      featured: {
        articles: [
          { title: "Reading degradation rates in organic matter", link: "/article/chronicle-1" },
        ],
        awards: ["Researcher of the Month (May 2026)", "IITB Sustainability Fellowship"],
        events: ["Presenter at Climate Innovation Workshop 2026"],
      },
      timelines: {
        achievements: [
          { year: "2026", title: "Received National Green Grant", desc: "Awarded ₹5 Lakhs for eco-materials prototypes." },
          { year: "2025", title: "Published in Journal of Polymers", desc: "DOI matching degradation coefficients." },
        ],
        startup: [
          { year: "2026", title: "Founded BioWrap Solutions", desc: "Providing biodegradable packaging sheets for local delivery companies." },
        ],
        research: [
          { year: "2026", title: "Patent Filed: BioWrap Formulation", desc: "Novel chemical composition using rice straw fibres." },
          { year: "2025", title: "Presented at IUPAC Conference", desc: "Delivered virtual talk on biomimetic materials." },
        ],
      },
    },
  };

  const builder = buildersDb[username] || buildersDb["siddharth-verma"];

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
        {/* Cover Photo */}
        <div className="relative h-64 w-full overflow-hidden rounded-3xl border border-black/10 shadow-lg">
          <img
            src={builder.cover}
            alt="Cover Banner"
            className="h-full w-full object-cover"
          />
          <button
            type="button"
            onClick={() => router.back()}
            className="absolute top-4 left-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/80 backdrop-blur-sm text-ark-black transition-all hover:scale-105 shadow-md"
          >
            ◀
          </button>
        </div>

        {/* Profile Card & Bio Info */}
        <div className="relative -mt-16 px-6 sm:px-12 flex flex-col md:flex-row md:items-end gap-6 pb-6">
          <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-full border-4 border-[#faf9f6] bg-white shadow-xl">
            <img
              src={builder.avatar}
              alt={builder.name}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="font-display text-3xl font-black text-ark-black">{builder.name}</h1>
              {builder.verified && (
                <span className="rounded-full bg-ark-gold px-2.5 py-0.5 text-xs font-bold text-ark-navy shadow-sm">
                  Verified Builder ✓
                </span>
              )}
            </div>
            <p className="text-lg font-semibold text-ark-navy mt-1">{builder.role}</p>
            <p className="text-sm text-zinc-500 font-medium">{builder.college}</p>
          </div>

          <div className="flex gap-2">
            <a
              href={builder.linkedin}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-[#0077B5] px-4 py-2 text-xs font-bold text-white transition-all hover:scale-105 shadow-sm"
            >
              LinkedIn
            </a>
            <a
              href={builder.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-zinc-800 px-4 py-2 text-xs font-bold text-white transition-all hover:scale-105 shadow-sm"
            >
              GitHub
            </a>
            <a
              href={`mailto:${builder.email}`}
              className="rounded-full border border-black/10 bg-white px-4 py-2 text-xs font-bold text-ark-navy transition-all hover:scale-105 shadow-sm"
            >
              Email Contact
            </a>
          </div>
        </div>

        {/* Profile Details Grid */}
        <div className="grid gap-8 lg:grid-cols-3 mt-6">
          {/* Bio & Skills column */}
          <div className="space-y-6 lg:col-span-1">
            <div className="rounded-3xl border border-black/8 bg-white p-6 shadow-md">
              <h3 className="font-display text-lg font-bold text-ark-black border-b border-black/5 pb-2">Bio</h3>
              <p className="mt-3 text-sm text-zinc-650 leading-relaxed">{builder.bio}</p>

              <div className="mt-4 flex items-center gap-1.5 text-xs text-orange-600 font-bold bg-orange-50 px-2.5 py-1 rounded-full w-fit">
                <span>🔥</span>
                <span>Active Streak: {builder.streak}</span>
              </div>
            </div>

            <div className="rounded-3xl border border-black/8 bg-white p-6 shadow-md">
              <h3 className="font-display text-lg font-bold text-ark-black border-b border-black/5 pb-2">Skills</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {builder.skills.map((skill: string) => (
                  <span
                    key={skill}
                    className="rounded-full bg-ark-navy/5 border border-ark-navy/10 px-3 py-1.5 text-xs font-semibold text-ark-navy"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-black/8 bg-white p-6 shadow-md">
              <h3 className="font-display text-lg font-bold text-ark-black border-b border-black/5 pb-2">Featured In</h3>
              <div className="mt-4 space-y-4">
                <div>
                  <h4 className="text-xs font-bold text-zinc-450 uppercase tracking-wider">Articles</h4>
                  {builder.featured.articles.map((art: any, i: number) => (
                    <a key={i} href={art.link} className="block text-sm font-semibold text-ark-navy hover:underline mt-1">
                      📄 {art.title}
                    </a>
                  ))}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-zinc-450 uppercase tracking-wider">Awards</h4>
                  <ul className="mt-1 list-disc pl-4 text-sm text-zinc-600 space-y-0.5">
                    {builder.featured.awards.map((aw: string, i: number) => (
                      <li key={i}>{aw}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-zinc-450 uppercase tracking-wider">Events</h4>
                  <ul className="mt-1 list-disc pl-4 text-sm text-zinc-600 space-y-0.5">
                    {builder.featured.events.map((ev: string, i: number) => (
                      <li key={i}>{ev}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Timeline and details column */}
          <div className="lg:col-span-2 space-y-6">
            <div className="rounded-3xl border border-black/8 bg-white p-6 shadow-md">
              {/* Tab Selector */}
              <div className="flex border-b border-black/5 pb-3">
                <button
                  type="button"
                  onClick={() => setActiveTab("achievements")}
                  className={`flex-1 text-center py-2 text-sm font-bold border-b-2 transition-all duration-150 ${
                    activeTab === "achievements"
                      ? "border-ark-navy text-ark-navy"
                      : "border-transparent text-zinc-400 hover:text-zinc-600"
                  }`}
                >
                  🏆 Achievements Timeline
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("startup")}
                  className={`flex-1 text-center py-2 text-sm font-bold border-b-2 transition-all duration-150 ${
                    activeTab === "startup"
                      ? "border-ark-navy text-ark-navy"
                      : "border-transparent text-zinc-400 hover:text-zinc-600"
                  }`}
                >
                  🚀 Startup Journey
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("research")}
                  className={`flex-1 text-center py-2 text-sm font-bold border-b-2 transition-all duration-150 ${
                    activeTab === "research"
                      ? "border-ark-navy text-ark-navy"
                      : "border-transparent text-zinc-400 hover:text-zinc-600"
                  }`}
                >
                  🔬 Research Track
                </button>
              </div>

              {/* Tab Content rendering */}
              <div className="mt-6 space-y-6">
                {builder.timelines[activeTab].map((milestone: any, i: number) => (
                  <div key={i} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="h-4 w-4 rounded-full bg-ark-gold border-2 border-ark-navy shadow-sm" />
                      {i < builder.timelines[activeTab].length - 1 && (
                        <div className="mt-2 h-12 w-0.5 bg-black/10" />
                      )}
                    </div>
                    <div>
                      <span className="inline-flex rounded bg-ark-navy/10 px-2 py-0.5 text-xs font-bold text-ark-navy">
                        {milestone.year}
                      </span>
                      <h4 className="font-display text-base font-bold text-ark-black mt-1">{milestone.title}</h4>
                      <p className="text-sm text-zinc-600 mt-1">{milestone.desc}</p>
                    </div>
                  </div>
                ))}
                {builder.timelines[activeTab].length === 0 && (
                  <div className="text-center text-sm text-zinc-400 py-8">
                    No timeline items submitted for this track.
                  </div>
                )}
              </div>
            </div>

            {/* Achievements detailed summary */}
            <div className="rounded-3xl border border-black/8 bg-white p-6 shadow-md">
              <h3 className="font-display text-lg font-bold text-ark-black border-b border-black/5 pb-2">
                Core Achievements checklist
              </h3>
              <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 mt-4">
                <div className="flex items-center gap-2 p-3 bg-zinc-50 rounded-xl border border-black/5">
                  <span className="text-lg">💻</span>
                  <div>
                    <div className="text-xs font-bold text-ark-navy">Hackathons</div>
                    <div className="text-[10px] text-zinc-500">Won HackIndia, SIH finalist</div>
                  </div>
                </div>
                <div className="flex items-center gap-2 p-3 bg-zinc-50 rounded-xl border border-black/5">
                  <span className="text-lg">📄</span>
                  <div>
                    <div className="text-xs font-bold text-ark-navy">Publications</div>
                    <div className="text-[10px] text-zinc-500">IEEE Paper, Degradation research</div>
                  </div>
                </div>
                <div className="flex items-center gap-2 p-3 bg-zinc-50 rounded-xl border border-black/5">
                  <span className="text-lg">💼</span>
                  <div>
                    <div className="text-xs font-bold text-ark-navy">Internships</div>
                    <div className="text-[10px] text-zinc-500">AI Engineer at Zyra Bio</div>
                  </div>
                </div>
                <div className="flex items-center gap-2 p-3 bg-zinc-50 rounded-xl border border-black/5">
                  <span className="text-lg">🎗️</span>
                  <div>
                    <div className="text-xs font-bold text-ark-navy">Certifications</div>
                    <div className="text-[10px] text-zinc-500">AWS Cloud Practitioner</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
      <AudioPlayer />
    </main>
  );
}
