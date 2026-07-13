"use client";

import { useState } from "react";
import AudioPlayer from "../components/AudioPlayer";
import Footer from "../components/Footer";
import Header from "../components/Header";
import LiveTicker from "../components/LiveTicker";

export default function SubmitStoryPage() {
  const currentDate = new Intl.DateTimeFormat("en-IN", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date());

  const [submitType, setSubmitType] = useState("Story");
  const [status, setStatus] = useState<"draft" | "review" | "published">("draft");
  const [submitted, setSubmitted] = useState(false);

  // Form Fields state
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    college: "",
    link: "",
    desc: "",
    stipend: "",
    extra: "",
  });

  const handleInputChange = (field: string, val: string) => {
    setFormData((prev) => ({ ...prev, [field]: val }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Create approval item
    const approvalItem = {
      id: `appr-${Date.now()}`,
      type: submitType,
      title: formData.title,
      author: formData.author || "Anonymous",
      college: formData.college || "Ecosystem Partner",
      extra: formData.extra || formData.stipend || formData.link || "",
      desc: formData.desc,
      date: new Date().toLocaleDateString("en-IN"),
    };

    // Save to localStorage pending approvals
    const existing = localStorage.getItem("ark_pending_approvals");
    const list = existing ? JSON.parse(existing) : [];
    list.push(approvalItem);
    localStorage.setItem("ark_pending_approvals", JSON.stringify(list));

    setSubmitted(true);
    setStatus("review");
    // Clear form
    setFormData({
      title: "",
      author: "",
      college: "",
      link: "",
      desc: "",
      stipend: "",
      extra: "",
    });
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

      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <h1 className="font-display text-5xl font-bold text-ark-black">Submission System</h1>
        <p className="mt-2 text-xl text-ark-navy">Contribute Stories, Research, Startups and Opportunities</p>

        {/* Progress Tracker */}
        <div className="mt-6 flex items-center gap-6 border-b border-black/5 pb-4">
          <div className="flex items-center gap-2">
            <div className={`h-3 w-3 rounded-full ${status === "draft" ? "bg-ark-navy" : "bg-zinc-300"}`} />
            <span className={`text-xs font-bold uppercase tracking-wider ${status === "draft" ? "text-ark-navy" : "text-zinc-400"}`}>Drafting</span>
          </div>
          <div className="flex items-center gap-2">
            <div className={`h-3 w-3 rounded-full ${status === "review" ? "bg-ark-gold animate-pulse" : "bg-zinc-300"}`} />
            <span className={`text-xs font-bold uppercase tracking-wider ${status === "review" ? "text-ark-gold" : "text-zinc-400"}`}>Under Review</span>
          </div>
          <div className="flex items-center gap-2">
            <div className={`h-3 w-3 rounded-full ${status === "published" ? "bg-emerald-600" : "bg-zinc-300"}`} />
            <span className={`text-xs font-bold uppercase tracking-wider ${status === "published" ? "text-emerald-600" : "text-zinc-400"}`}>Published Pass</span>
          </div>
        </div>

        {submitted ? (
          <div className="mt-10 overflow-hidden rounded-3xl border border-ark-gold/30 bg-ark-gold/10 p-8 text-center shadow-lg">
            <div className="text-6xl">✅</div>
            <h2 className="mt-4 font-display text-2xl font-bold text-ark-black">Submission Logged successfully!</h2>
            <p className="mt-2 text-zinc-700 text-sm">
              Your {submitType} has been logged in the pending database. You can review/approve it in the <span className="font-bold text-ark-navy">Admin Panel</span>.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setStatus("draft");
              }}
              className="mt-6 rounded-full bg-ark-navy px-6 py-3 text-xs font-bold text-white hover:bg-[#22378c]"
            >
              Submit Another Entry
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-10 overflow-hidden rounded-3xl border border-black/8 bg-white p-8 shadow-lg space-y-6">
            {/* Submission Type Pill Selector */}
            <div>
              <label className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-3">Submission Category</label>
              <div className="flex flex-wrap gap-2">
                {["Story", "Startup", "Research", "Opportunity", "Achievement", "Event"].map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setSubmitType(t)}
                    className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-wider transition-all duration-150 ${
                      submitType === t ? "bg-ark-navy text-white shadow-md" : "bg-zinc-100 text-zinc-650 hover:bg-zinc-200"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Dynamic Inputs Deck */}
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold text-zinc-450 uppercase tracking-widest mb-1.5">
                  {submitType === "Research" ? "Research Title" : submitType === "Opportunity" ? "Role Title" : submitType === "Event" ? "Event Name" : "Headline / Startup Name"}
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => handleInputChange("title", e.target.value)}
                  placeholder={`Enter your ${submitType.toLowerCase()} title`}
                  className="w-full rounded-full border border-black/10 px-4 py-2.5 text-xs outline-none focus:border-ark-navy"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-zinc-450 uppercase tracking-widest mb-1.5">Your Name</label>
                <input
                  type="text"
                  required
                  value={formData.author}
                  onChange={(e) => handleInputChange("author", e.target.value)}
                  placeholder="Author / Founder / Coordinator"
                  className="w-full rounded-full border border-black/10 px-4 py-2.5 text-xs outline-none focus:border-ark-navy"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-zinc-450 uppercase tracking-widest mb-1.5">College/Institution</label>
                <input
                  type="text"
                  required
                  value={formData.college}
                  onChange={(e) => handleInputChange("college", e.target.value)}
                  placeholder="University affiliation"
                  className="w-full rounded-full border border-black/10 px-4 py-2.5 text-xs outline-none focus:border-ark-navy"
                />
              </div>

              {submitType === "Opportunity" ? (
                <div>
                  <label className="block text-xs font-bold text-zinc-450 uppercase tracking-widest mb-1.5">Stipend / Compensation</label>
                  <input
                    type="text"
                    required
                    value={formData.stipend}
                    onChange={(e) => handleInputChange("stipend", e.target.value)}
                    placeholder="e.g. ₹25,000/month or Equity"
                    className="w-full rounded-full border border-black/10 px-4 py-2.5 text-xs outline-none focus:border-ark-navy"
                  />
                </div>
              ) : (
                <div>
                  <label className="block text-xs font-bold text-zinc-450 uppercase tracking-widest mb-1.5">Reference Link (e.g. GitHub / LinkedIn)</label>
                  <input
                    type="url"
                    value={formData.link}
                    onChange={(e) => handleInputChange("link", e.target.value)}
                    placeholder="https://example.com"
                    className="w-full rounded-full border border-black/10 px-4 py-2.5 text-xs outline-none focus:border-ark-navy"
                  />
                </div>
              )}

              {submitType === "Research" && (
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-zinc-455 uppercase tracking-widest mb-1.5">DOI Index Number</label>
                  <input
                    type="text"
                    value={formData.extra}
                    onChange={(e) => handleInputChange("extra", e.target.value)}
                    placeholder="e.g. 10.1145/3613904.3642105"
                    className="w-full rounded-full border border-black/10 px-4 py-2.5 text-xs outline-none"
                  />
                </div>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-zinc-450 uppercase tracking-widest mb-1.5">Description / Content Body</label>
              <textarea
                rows={6}
                required
                value={formData.desc}
                onChange={(e) => handleInputChange("desc", e.target.value)}
                placeholder="Paste the abstract text, event logistics, opportunity requirements, or startup pitch details here..."
                className="w-full rounded-2xl border border-black/10 px-4 py-2.5 text-xs outline-none focus:border-ark-navy"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-full bg-ark-navy py-4 text-xs font-bold text-white transition-all hover:bg-[#22378c] hover:scale-102"
            >
              Submit Pass to Ecosystem Review
            </button>
          </form>
        )}
      </div>

      <Footer />
      <AudioPlayer />
    </main>
  );
}
