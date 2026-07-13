"use client";

import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import AudioPlayer from "../../components/AudioPlayer";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import LiveTicker from "../../components/LiveTicker";
import { featuredChronicles } from "../../components/homepageData";

export default function ArticlePage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id as string;

  const currentDate = new Intl.DateTimeFormat("en-IN", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date());

  // Bookmark state
  const [bookmarked, setBookmarked] = useState(false);

  // Find article details
  const article = featuredChronicles.find((c) => c.id === id) || featuredChronicles[0];

  // Simulated article database content by index
  const articlesContent: Record<string, { category: string; content: React.ReactNode; readTime: string; date: string }> = {
    "chronicle-1": {
      category: "Founder Stories",
      readTime: "8 min read",
      date: "July 10, 2026",
      content: (
        <>
          <p className="font-display text-xl font-semibold text-ark-black">
            The common narrative around second-time founders focuses on speed—the ability to move faster, raise quicker, and ship sooner. But the real advantage lies elsewhere.
          </p>
          <p className="mt-4">
            After interviewing over 50 second-time founders across India's startup ecosystem, a pattern emerges: their edge isn't velocity. It's decision quality. They make better choices because they've seen the consequences of bad ones.
          </p>
          <h2 className="font-display text-2xl font-bold text-ark-black mt-8">The Cost of Learning</h2>
          <p className="mt-4">
            First-time founders often optimize for the wrong metrics. They chase vanity metrics, over-engineer products, and hire for roles that don't exist yet. Second-time founders skip these mistakes not because they're smarter, but because they've paid the tuition.
          </p>
          <p className="mt-4">
            "In my first startup, we spent six months building features that nobody used," says Priya Sharma. "In my second venture, we shipped one feature in two weeks and got customer feedback that saved us 18 months of wasted effort."
          </p>
        </>
      ),
    },
    "chronicle-2": {
      category: "Innovation Reports",
      readTime: "6 min read",
      date: "July 05, 2026",
      content: (
        <>
          <p className="font-display text-xl font-semibold text-ark-black">
            What happens when product validation falls behind customer signups? We look at scaling friction in growing deep tech startups.
          </p>
          <p className="mt-4">
            Operating velocity is a function of clear delegation and structured rituals. Yet when scale hits, the first casualty is almost always internal communication cadence.
          </p>
          <h2 className="font-display text-2xl font-bold text-ark-black mt-8">cadence and ritual</h2>
          <p className="mt-4">
            Teams that sustain 30%+ month-over-month growth do not work longer hours. They design rigid operational cycles: weekly syncs, daily tickers, and bi-weekly product retrospectives that align tech goals directly to active sales pipelines.
          </p>
        </>
      ),
    },
    "chronicle-3": {
      category: "Editorials",
      readTime: "5 min read",
      date: "June 28, 2026",
      content: (
        <>
          <p className="font-display text-xl font-semibold text-ark-black">
            In our editorial this month, we look past the aggregate capital raises and map the value of patient capital stories in specialist ecosystems.
          </p>
          <p className="mt-4">
            Disciplined storytelling is not about creating narrative hype. It is about laying out the verifiable steps your team has taken and proving that capital efficiency is a design feature, not an afterthought.
          </p>
          <h2 className="font-display text-2xl font-bold text-ark-black mt-8">Beyond vanity benchmarks</h2>
          <p className="mt-4">
            Specialist VCs are leaning in on startups that can double down on unit margins. Moving forward, the check size will be directly linked to how quickly a team can build a repeatable product loop without burning cash.
          </p>
        </>
      ),
    },
    "chronicle-4": {
      category: "Feature Stories",
      readTime: "10 min read",
      date: "June 15, 2026",
      content: (
        <>
          <p className="font-display text-xl font-semibold text-ark-black">
            A comprehensive mapping of product rituals that extract compound user value.
          </p>
          <p className="mt-4">
            Building features without user telemetry is like driving in the dark. Elite product teams institutionalize user feedback, turning qualitative feedback into strict sprints.
          </p>
          <h2 className="font-display text-2xl font-bold text-ark-black mt-8">The telemetry advantage</h2>
          <p className="mt-4">
            By instrumenting every button click and tracking drop-offs, software teams can identify core blocks within 24 hours of release, reducing user churn by up to 40% in critical initial weeks.
          </p>
        </>
      ),
    },
    "chronicle-5": {
      category: "AI Articles",
      readTime: "7 min read",
      date: "May 30, 2026",
      content: (
        <>
          <p className="font-display text-xl font-semibold text-ark-black">
            AI-native software is rewriting demand curves in manufacturing, shipping, and supply-chain logistics across emerging trade lanes.
          </p>
          <p className="mt-4">
            Large language models combined with agent planning layers are doing more than automating templates. They are actively predicting port delays, custom hurdles, and rate fluctuations.
          </p>
          <h2 className="font-display text-2xl font-bold text-ark-black mt-8">Mapping new trade curves</h2>
          <p className="mt-4">
            Startups targeting export-import markets are deploying lightweight copilots that operate on the edge, enabling trade clerks to clear paperwork 5x faster than previous standards.
          </p>
        </>
      ),
    },
  };

  const activeContent = articlesContent[article.id] || articlesContent["chronicle-1"];

  return (
    <main className="min-h-screen bg-[#faf9f6]">
      <Header
        currentDate={currentDate}
        navLinks={[
          { label: "Home", href: "/" },
          { label: "Chronicles", href: "/chronicles" },
          { label: "Founders", href: "/founders" },
          { label: "Research", href: "/research" },
          { label: "Investors", href: "/investors" },
          { label: "Opportunities", href: "/opportunities" },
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
        <div className="overflow-hidden rounded-2xl border border-black/8 bg-white p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => router.back()}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 text-ark-black transition-all duration-150 hover:scale-105 hover:border-ark-navy hover:text-ark-navy"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
            </button>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-zinc-500">Audio Briefing:</span>
              <AudioPlayer />
            </div>
          </div>
        </div>

        <article className="mt-8">
          <div className="mb-6">
            <span className="inline-flex rounded-full bg-ark-gold px-3.5 py-1 text-xs font-bold uppercase tracking-[0.2em] text-ark-navy shadow-md">
              {activeContent.category}
            </span>
          </div>

          <h1 className="font-display text-4xl font-bold text-ark-black sm:text-5xl leading-tight">
            {article.title}
          </h1>

          <div className="mt-6 flex items-center gap-4 text-sm text-zinc-600 border-b border-black/5 pb-4">
            <span className="font-bold text-ark-navy">By {article.author}</span>
            <span>•</span>
            <span>{activeContent.readTime}</span>
            <span>•</span>
            <span>{activeContent.date}</span>
          </div>

          {/* Featured Image */}
          <div className="mt-8 overflow-hidden rounded-3xl border border-black/10 shadow-lg h-[360px] w-full">
            <img
              src={`https://picsum.photos/seed/${article.imageSeed}/1200/600`}
              alt={article.title}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Article Social share & bookmark actions */}
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => alert("LinkedIn link copied to clipboard!")}
              className="flex items-center gap-2 rounded-full border border-black/10 bg-white px-5 py-2.5 text-xs font-semibold text-ark-black transition-all duration-150 hover:scale-105 hover:border-[#0077B5] hover:text-[#0077B5]"
            >
              Share on LinkedIn
            </button>
            <button
              type="button"
              onClick={() => alert("WhatsApp share link generated!")}
              className="flex items-center gap-2 rounded-full border border-black/10 bg-white px-5 py-2.5 text-xs font-semibold text-ark-black transition-all duration-150 hover:scale-105 hover:border-emerald-600 hover:text-emerald-600"
            >
              Share on WhatsApp
            </button>
            <button
              type="button"
              onClick={() => {
                setBookmarked(!bookmarked);
                alert(bookmarked ? "Removed from bookmarks" : "Added to bookmarks!");
              }}
              className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition-all duration-150 hover:scale-105 ${
                bookmarked
                  ? "bg-ark-gold text-ark-navy border border-ark-gold"
                  : "bg-white border border-black/10 text-ark-black"
              }`}
            >
              {bookmarked ? "★ Bookmarked" : "☆ Bookmark"}
            </button>
          </div>

          <div className="prose prose-lg mt-8 max-w-none font-serif leading-8 text-zinc-850 text-sm md:text-base">
            {activeContent.content}
          </div>

          <div className="mt-12 border-t border-black/10 pt-8">
            <h3 className="font-display text-2xl font-bold text-ark-black">Related Chronicles</h3>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {featuredChronicles
                .filter((c) => c.id !== id)
                .slice(0, 2)
                .map((rel) => (
                  <a
                    key={rel.id}
                    href={`/article/${rel.id}`}
                    className="block rounded-2xl border border-black/5 p-5 bg-white shadow-sm transition-all duration-150 hover:border-ark-navy/20 hover:bg-ark-navy/5 hover:scale-[1.02]"
                  >
                    <span className="inline-flex rounded-full bg-zinc-100 px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-zinc-500">
                      {rel.category}
                    </span>
                    <h4 className="font-display text-base font-bold text-ark-black mt-2 leading-snug">
                      {rel.title}
                    </h4>
                    <p className="mt-3 text-xs text-zinc-500">{rel.author}</p>
                  </a>
                ))}
            </div>
          </div>
        </article>
      </div>

      <Footer />
      <AudioPlayer />
    </main>
  );
}
