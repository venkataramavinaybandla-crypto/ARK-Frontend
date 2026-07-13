"use client";

import { useState, useEffect } from "react";
import AudioPlayer from "../components/AudioPlayer";
import Footer from "../components/Footer";
import Header from "../components/Header";
import LiveTicker from "../components/LiveTicker";

export default function AdminPage() {
  const currentDate = new Intl.DateTimeFormat("en-IN", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date());

  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [activeTab, setActiveTab] = useState<"approvals" | "analytics" | "reports" | "emails" | "events">("approvals");

  // Submissions database state
  const [approvalsList, setApprovalsList] = useState<any[]>([]);

  const defaultApprovals = [
    { id: "1", type: "Story", title: "How AI is transforming Indian agriculture", author: "Rahul Sharma", college: "IIT Bombay", date: "Dec 10, 2024", desc: "A narrative piece detailing localized crop prediction engines using visual sensors and weather datasets." },
    { id: "2", type: "Research", title: "Degradation prediction rates in composite biomaterials", author: "Dr. Ankit Roy", college: "KLH Hyderabad", date: "Dec 9, 2024", desc: "Chemical formula mapping degradation speeds for organic wrap derivatives." },
    { id: "3", type: "Startup", title: "CleanEnergy Mobility swapping pod", author: "Rhea Thomas", college: "IIT Delhi", date: "Dec 8, 2024", desc: "EV battery swap scheduling logistics running in north Delhi clusters." },
  ];

  useEffect(() => {
    const saved = localStorage.getItem("ark_pending_approvals");
    if (saved) {
      setApprovalsList(JSON.parse(saved));
    } else {
      setApprovalsList(defaultApprovals);
      localStorage.setItem("ark_pending_approvals", JSON.stringify(defaultApprovals));
    }
  }, []);

  const handleApprove = (id: string) => {
    alert("Pass approved and successfully published to ecosystem indexes!");
    const next = approvalsList.filter((item) => item.id !== id);
    setApprovalsList(next);
    localStorage.setItem("ark_pending_approvals", JSON.stringify(next));
  };

  const handleReject = (id: string) => {
    alert("Pass rejected. Removed from ecosystem moderation queues.");
    const next = approvalsList.filter((item) => item.id !== id);
    setApprovalsList(next);
    localStorage.setItem("ark_pending_approvals", JSON.stringify(next));
  };

  if (!authenticated) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-[#faf9f6] px-4">
        <div className="w-full max-w-md overflow-hidden rounded-3xl border border-black/8 bg-white p-8 shadow-lg">
          <div className="text-center">
            <div className="font-display text-3xl font-black text-ark-navy">A.R.K. SYSTEM</div>
            <div className="font-display text-xl font-bold text-ark-black">Administration Lock</div>
            <p className="text-xs text-zinc-400 mt-1">Authorized access only (Hint: admin123)</p>
          </div>
          <form
            className="mt-6 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              if (password === "admin123") {
                setAuthenticated(true);
              } else {
                alert("Incorrect password");
              }
            }}
          >
            <div>
              <label className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-1.5">Ecosystem Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-full border border-black/10 px-4 py-3 text-sm outline-none focus:border-ark-navy"
                placeholder="Enter password"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-full bg-ark-navy px-6 py-4 text-xs font-bold text-white transition-all duration-150 hover:scale-[1.02] hover:bg-[#22378c]"
            >
              Verify Administrative Credentials
            </button>
          </form>
        </div>
      </main>
    );
  }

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
        <h1 className="font-display text-5xl font-bold text-ark-black">Admin Panel</h1>
        <p className="mt-2 text-xl text-ark-navy">System Moderation & Ecosystem Dashboard</p>

        {/* Global stats deck */}
        <div className="mt-8 grid grid-cols-2 gap-4 rounded-3xl border border-ark-navy/20 bg-ark-navy/5 p-6 sm:grid-cols-4">
          <div className="text-center">
            <div className="font-display text-2xl font-black text-ark-navy">12,450</div>
            <div className="mt-1 text-xs text-zinc-500 font-bold uppercase">Builders Registered</div>
          </div>
          <div className="text-center border-l border-black/5">
            <div className="font-display text-2xl font-black text-ark-navy">320</div>
            <div className="mt-1 text-xs text-zinc-500 font-bold uppercase">Startups Logged</div>
          </div>
          <div className="text-center border-l border-black/5">
            <div className="font-display text-2xl font-black text-ark-navy">840</div>
            <div className="mt-1 text-xs text-zinc-500 font-bold uppercase">Research Papers</div>
          </div>
          <div className="text-center border-l border-black/5">
            <div className="font-display text-2xl font-black text-ark-navy">150K+</div>
            <div className="mt-1 text-xs text-zinc-500 font-bold uppercase">Monthly Visitors</div>
          </div>
        </div>

        {/* Console Navigation Tabs */}
        <div className="mt-8">
          <div className="flex flex-wrap gap-2 border-b border-black/10 pb-3">
            {[
              { id: "approvals", label: "Moderation Queue" },
              { id: "analytics", label: "Visitor Statistics" },
              { id: "reports", label: "Innovation Index Reports" },
              { id: "emails", label: "Weekly Newsletter Dispatch" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as any)}
                className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-wider transition-all duration-150 ${
                  activeTab === tab.id
                    ? "bg-ark-navy text-white shadow-md"
                    : "border border-black/10 bg-white text-zinc-650 hover:bg-zinc-50"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Console Screen Cards */}
          <div className="mt-6 overflow-hidden rounded-3xl border border-black/8 bg-white shadow-lg">
            {activeTab === "approvals" && (
              <div className="divide-y divide-black/5">
                {approvalsList.map((item) => (
                  <div key={item.id} className="p-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="inline-flex rounded-full bg-ark-gold/15 border border-ark-gold/30 px-3.5 py-0.5 text-[9px] font-bold text-ark-navy uppercase tracking-wider">
                          {item.type} Submission
                        </span>
                        <h3 className="font-display text-xl font-bold text-ark-black mt-2">{item.title}</h3>
                        <p className="text-xs text-zinc-500 font-semibold mt-1">
                          By {item.author} • {item.college} • Date: {item.date}
                        </p>
                      </div>

                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => handleApprove(item.id)}
                          className="rounded-full bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white transition-all hover:scale-105 hover:bg-emerald-700"
                        >
                          Approve Pass
                        </button>
                        <button
                          type="button"
                          onClick={() => handleReject(item.id)}
                          className="rounded-full bg-red-650 px-4 py-2.5 text-xs font-bold text-white transition-all hover:scale-105 hover:bg-red-700"
                        >
                          Reject
                        </button>
                      </div>
                    </div>

                    <p className="text-xs text-zinc-600 leading-relaxed font-mono bg-zinc-50 p-3 rounded-xl border border-black/5">
                      "{item.desc}"
                    </p>
                  </div>
                ))}
                {approvalsList.length === 0 && (
                  <div className="p-12 text-center text-zinc-500">
                    <span className="text-4xl">🎉</span>
                    <h3 className="mt-4 font-display text-lg font-bold text-ark-black">Approval Queue Clear</h3>
                    <p className="mt-1 text-sm text-zinc-400">All student submissions have been moderated successfully.</p>
                  </div>
                )}
              </div>
            )}

            {activeTab === "analytics" && (
              <div className="p-6 space-y-6">
                <h3 className="font-display text-xl font-bold text-ark-black border-b border-black/5 pb-2">Ecosystem Traffic Metrics</h3>
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="p-4 bg-zinc-50 rounded-2xl border border-black/5">
                    <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Monthly Unique Visitors</h4>
                    <div className="font-display text-3xl font-black text-ark-navy mt-1">154,230</div>
                    <p className="text-[10px] text-zinc-500 mt-1">Up 14.5% compared to previous quarter.</p>
                  </div>
                  <div className="p-4 bg-zinc-50 rounded-2xl border border-black/5">
                    <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Advisory Session Bookings</h4>
                    <div className="font-display text-3xl font-black text-ark-gold mt-1">428 sessions</div>
                    <p className="text-[10px] text-zinc-500 mt-1">Average mentor rating: 4.9/5 stars.</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "reports" && (
              <div className="p-6 space-y-4">
                <h3 className="font-display text-xl font-bold text-ark-black border-b border-black/5 pb-2">Annual Innovation Index Report</h3>
                <p className="text-xs text-zinc-650 leading-relaxed">
                  Generated reports compiling startups, patents, and hackathon scores across 45+ universities nationwide.
                </p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => alert("Generating full Student Innovation Index 2026 PDF report...")}
                    className="rounded-full bg-ark-gold px-4 py-2.5 text-xs font-bold text-ark-navy hover:bg-[#e1b54b]"
                  >
                    Compile Index PDF
                  </button>
                </div>
              </div>
            )}

            {activeTab === "emails" && (
              <div className="p-6 space-y-4">
                <h3 className="font-display text-xl font-bold text-ark-black border-b border-black/5 pb-2">Weekly Opportunity Digest Dispatcher</h3>
                <p className="text-xs text-zinc-650 leading-relaxed">
                  Broadcast the weekly digest listing the handpicked internships, fellowships, and grants to all 12,500+ subscribers.
                </p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => alert("Dispatching newsletter email queue... Success!")}
                    className="rounded-full bg-ark-navy px-5 py-2.5 text-xs font-bold text-white hover:bg-[#22378c]"
                  >
                    Broadcast Weekly Digest Email
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
      <AudioPlayer />
    </main>
  );
}
