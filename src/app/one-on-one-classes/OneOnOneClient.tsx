"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  Layers,
  Minus,
  Settings,
  Sparkles,
  Star,
  TrendingUp,
  X,
} from "lucide-react";

const COMPARISON_ROWS = [
  {
    feature: "Personalised curriculum",
    homeguru: "Tailored to your board, syllabus & pace",
    apps: "Fixed, one-size-fits-all path",
  },
  {
    feature: "Live doubt resolution",
    homeguru: "Instant answers & step-by-step guidance",
    apps: "Automated hints only",
  },
  {
    feature: "Accountability & consistency",
    homeguru: "Dedicated tutor & scheduled 1-on-1 classes",
    apps: "Easy to skip or abandon",
  },
  {
    feature: "Active speaking & problem solving",
    homeguru: "Real-time dialogue & whiteboard practice",
    apps: "Passive tapping & multiple choice",
  },
  {
    feature: "Exam & board alignment",
    homeguru: "CBSE, ICSE, IB, IGCSE, JEE, NEET & SAT",
    apps: "Generic global content",
  },
  {
    feature: "Between-class AI tools",
    homeguru: "Included (GuruAI flashcards, PYQs & timer)",
    apps: "App exercises only",
  },
];

const GROWTH_TOOL_COLUMNS = {
  learn: {
    title: "Learn",
    items: [
      "1-on-1 HD live classes",
      "Shared digital whiteboard",
      "Instant doubt resolution",
      "CBSE & ICSE boards",
      "IB & IGCSE curricula",
      "JEE & NEET coaching",
      "Languages & spoken English",
      "Coding & creative skills",
      "Session notes & recaps",
      "Free 30-min demo class",
      "AI lesson summaries",
      "Custom study plans",
      "All practice quizzes",
      "Recorded class recaps",
      "Parent progress view",
    ],
  },
  practise: {
    title: "Practise",
    items: [
      "GuruAI spaced flashcards",
      "10-year PYQ archive",
      "Adaptive study timetable",
      "Built-in focus timer",
      "Chapter-wise weightage",
      "Topic mastery drills",
      "Mock test practice",
      "Revision notes",
    ],
  },
  support: {
    title: "Support",
    items: [
      "24-hour tutor matching",
      "Flexible rescheduling",
      "Weekly parent reports",
      "Board-aligned syllabus",
      "Goal tracking",
      "Homework feedback",
      "Instant tutor chat",
      "Free tutor switch",
      "Verified background check",
      "Zero lock-in plans",
    ],
  },
  achieve: {
    title: "Achieve",
    items: [
      "Personalised pacing",
      "Live concept clarity",
      "Exam-day readiness",
      "Faster doubt solving",
      "Consistent study habits",
      "Board exam mastery",
      "Competitive rank boost",
      "Speaking fluency",
      "Confidence in class",
      "Pay-per-session plans",
      "Transparent hourly fees",
      "No annual lock-in",
      "Free demo guarantee",
      "Proven 2× mastery",
    ],
  },
};

const TESTIMONIALS = [
  {
    quote:
      "We tried three different learning apps for months, and my son still froze on Maths word problems. Within four weeks of 1-on-1 HomeGuru classes, his confidence completely turned around.",
    name: "Priya Nair",
    role: "Parent · Class 9 CBSE, Bengaluru",
  },
  {
    quote:
      "Apps taught me basic vocabulary, but I couldn't hold a real conversation. Practicing 1-on-1 with a live HomeGuru tutor made speaking natural in just two months.",
    name: "Aarav Kulkarni",
    role: "Spoken English & IELTS Learner, Pune",
  },
  {
    quote:
      "Having a dedicated mentor who adjusts every session to my weak Physics chapters is worlds apart from watching recorded videos alone.",
    name: "Diya Sharma",
    role: "JEE Aspirant, Jaipur",
  },
  {
    quote:
      "The flexibility to schedule around school and extracurriculars—while getting real progress updates—made HomeGuru an easy choice over self-study apps.",
    name: "Sandeep Malhotra",
    role: "Parent · IGCSE Grade 10, Gurugram",
  },
];

const FAQS = [
  {
    q: "What’s the benefit of HomeGuru’s 1-on-1 classes over using self-study apps?",
    a: "Self-learning apps can be a helpful supplement, but they rarely drive consistent progress or real concept mastery on their own. With HomeGuru, each student gets a dedicated human tutor who brings structure, live doubt-clearing, and personalised explanations tailored to how they learn.",
  },
  {
    q: "How does HomeGuru keep students accountable compared to self-paced apps?",
    a: "With an app, it is easy to skip days or lose momentum when topics get tough. HomeGuru’s 1-on-1 classes pair students with a real mentor and a consistent schedule. If a student is stuck, the tutor notices immediately and adjusts the pace to keep them engaged.",
  },
  {
    q: "Can a live HomeGuru tutor really make a difference compared to automated exercises?",
    a: "Yes. Automated apps cannot see why a student is making a mistake or adapt a concept using a different analogy in real time. Live dialogue, immediate feedback, and personalised pacing build genuine confidence that passive tapping cannot replicate.",
  },
  {
    q: "My child already uses self-learning apps. Can HomeGuru complement them?",
    a: "Absolutely. Many students use HomeGuru alongside their favourite practice tools. You get the best of both worlds: live 1-on-1 instruction with an expert tutor, plus built-in flashcards, PYQ practice, and study timetables to reinforce every lesson.",
  },
];

export default function OneOnOneClient() {
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const toolsSectionRef = useRef<HTMLElement>(null);
  const [toolsVisible, setToolsVisible] = useState(false);

  useEffect(() => {
    const el = toolsSectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setToolsVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setToolsVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const visibleQuotes = [
    TESTIMONIALS[quoteIdx % TESTIMONIALS.length],
    TESTIMONIALS[(quoteIdx + 1) % TESTIMONIALS.length],
  ];

  return (
    <div
      className="pl"
      style={{
        background: "var(--pl-paper, #ffffff)",
        color: "var(--pl-ink, #231c26)",
      }}
    >
      {/* 1. HERO SECTION (Exact match to landing page HeroPlenora.tsx) */}
      <section
        id="top"
        aria-labelledby="cmp-hero-title"
        className="pl"
        style={{
          paddingTop: "clamp(78px, 7.5vw, 96px)",
          paddingBottom: 0,
          textAlign: "center",
          background: "var(--pl-paper)",
        }}
      >
        <div
          className="pl-container"
          style={{
            paddingBottom: "clamp(28px, 5.5vw, 76px)",
          }}
        >
          <div
            style={{
              maxWidth: 820,
              margin: "0 auto",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "clamp(18px, 2.5vw, 26px)",
            }}
          >
            {/* Top badge pill */}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "7px 14px",
                borderRadius: 6,
                background: "#ffffff",
                border: "1px solid rgba(17, 17, 17, 0.14)",
                fontFamily:
                  'var(--font-site-sans), "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif',
                fontSize: "0.6875rem",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "#4a4a4a",
                fontWeight: 500,
                lineHeight: 1.3,
                maxWidth: "100%",
              }}
            >
              1-on-1 Human Tutoring vs Self-Paced Apps
            </div>

            {/* Two-line headline matching HeroPlenora font, weight, tracking & spacing */}
            <h1
              id="cmp-hero-title"
              style={{
                margin: 0,
                fontFamily:
                  'var(--font-site-sans), "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif',
                fontWeight: 400,
                fontSize: "clamp(1.85rem, 4.9vw, 4.15rem)",
                lineHeight: 1.07,
                letterSpacing: "-0.035em",
                color: "#111111",
              }}
            >
              <span style={{ display: "block" }}>
                Learn <span style={{ color: "#f47523" }}>1 on 1,</span>
              </span>
              <span style={{ display: "block" }}>
                Not From <span style={{ color: "#f47523" }}>Apps</span> Alone.
              </span>
            </h1>

            {/* CTAs */}
            <div
              className="hero-ctas-row"
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 10,
                justifyContent: "center",
                marginTop: 4,
              }}
            >
              <Link href="/free-demo" className="pl-btn hero-cta-btn">
                Book a free demo
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2.5 8H13.5M13.5 8L8 2.5M13.5 8L8 13.5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
              <Link href="/find-tutor" className="pl-btn pl-btn-ghost hero-cta-btn">
                Find your tutor
              </Link>
            </div>
          </div>
        </div>

        {/* Main Showcase Image (without background image behind it) */}
        <div
          style={{
            paddingInline: "clamp(16px, 7vw, 108px)",
            maxWidth: 1320,
            margin: "0 auto",
          }}
        >
          <div
            style={{
              position: "relative",
              maxWidth: 1040,
              margin: "0 auto",
              borderRadius: 12,
              overflow: "hidden",
              background: "#ffffff",
              border: "1px solid rgba(17, 17, 17, 0.1)",
              boxShadow: "0 24px 60px rgba(17, 17, 17, 0.14)",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              loading="lazy"
              decoding="async"
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=80"
              alt="Student and tutor collaborating in a 1-on-1 online learning session"
              className="w-full object-cover"
              style={{ maxHeight: "420px", display: "block" }}
            />
            <div
              className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 text-left"
              style={{
                background: "var(--pl-paper, #ffffff)",
                borderTop: "1px solid var(--pl-line, #e4e1dd)",
              }}
            >
              <div className="flex items-center gap-3">
                <span
                  className="pl-display text-2xl font-normal"
                  style={{ color: "var(--pl-honey-deep, #f47523)" }}
                >
                  2×
                </span>
                <span className="text-sm font-medium" style={{ color: "var(--pl-ink, #231c26)" }}>
                  faster concept mastery vs solo app study
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
                {["CBSE", "ICSE", "IB & IGCSE", "JEE & NEET", "SAT & IELTS"].map((b) => (
                  <span
                    key={b}
                    className="px-2.5 py-1 rounded-full"
                    style={{
                      background: "var(--pl-mist, #f4f3f1)",
                      color: "var(--pl-ink-soft, #5d5562)",
                      border: "1px solid var(--pl-line, #e4e1dd)",
                    }}
                  >
                    {b}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. STAGGERED 3-CARD UI MOCKUP SHOWCASE (Teachable "sales hub" layout) */}
      <section className="pl-container" style={{ paddingBlock: "clamp(56px, 7vw, 96px)" }}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start mb-12">
          <div className="lg:col-span-6">
            <h2
              className="pl-display m-0"
              style={{ fontSize: "clamp(1.85rem, 3.6vw, 2.85rem)", lineHeight: 1.08 }}
            >
              Your platform for live 1-on-1 tutoring and real progress
            </h2>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <p className="pl-body m-0 text-[15px]">
              Apps give you streaks and automated quizzes. HomeGuru pairs every student with
              a dedicated mentor, transparent hourly pricing, and flexible scheduling built
              around school and exam calendars.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start md:pt-6">
          {/* Card 1: Flexible booking */}
          <div className="flex flex-col gap-4">
            <div
              className="rounded-xl p-6 flex items-center justify-center min-h-[230px]"
              style={{
                background: "linear-gradient(180deg, #e7e6e3 0%, #dcdad5 100%)",
              }}
            >
              <div
                className="w-full rounded-lg p-4 flex flex-col gap-3"
                style={{
                  background: "var(--pl-paper, #ffffff)",
                  boxShadow: "0 10px 28px rgba(35, 28, 38, 0.08)",
                }}
              >
                <div
                  className="text-xs font-semibold"
                  style={{ color: "var(--pl-ink, #231c26)" }}
                >
                  Class 10 Maths · 1-on-1 Mentorship
                </div>
                <div
                  className="rounded-md px-3 py-2 flex items-center justify-between text-xs"
                  style={{
                    border: "1.5px solid var(--pl-ink, #231c26)",
                    background: "var(--pl-paper, #ffffff)",
                  }}
                >
                  <span className="inline-flex items-center gap-2 font-medium">
                    <span
                      className="w-3 h-3 rounded-full inline-block"
                      style={{
                        border: "3.5px solid var(--pl-ink, #231c26)",
                      }}
                    />
                    Pay per session
                  </span>
                  <strong style={{ color: "var(--pl-ink, #231c26)" }}>₹199/hr</strong>
                </div>
                <div
                  className="rounded-md px-3 py-2 flex items-center justify-between text-xs"
                  style={{
                    border: "1px solid var(--pl-line, #e4e1dd)",
                    color: "var(--pl-ink-soft, #5d5562)",
                  }}
                >
                  <span className="inline-flex items-center gap-2">
                    <span
                      className="w-3 h-3 rounded-full inline-block"
                      style={{ border: "1px solid var(--pl-line, #e4e1dd)" }}
                    />
                    First Demo Class
                  </span>
                  <span>Free</span>
                </div>
              </div>
            </div>
            <div>
              <h3
                className="pl-display m-0 mb-1.5 text-xl font-normal"
                style={{ color: "var(--pl-ink, #231c26)" }}
              >
                Simple hourly plans
              </h3>
              <p className="m-0 text-sm leading-relaxed" style={{ color: "var(--pl-ink-soft, #5d5562)" }}>
                Start with a free demo and pay only for the live classes you book—no heavy
                annual lock-ins like subscription apps.
              </p>
            </div>
          </div>

          {/* Card 2 (Center Elevated): Syllabus alignment */}
          <div className="flex flex-col gap-4 md:-translate-y-6">
            <div
              className="rounded-xl p-6 flex items-center justify-center min-h-[230px]"
              style={{
                background: "linear-gradient(180deg, #e7e6e3 0%, #dcdad5 100%)",
              }}
            >
              <div
                className="w-full rounded-lg p-4 flex flex-col gap-3"
                style={{
                  background: "var(--pl-paper, #ffffff)",
                  boxShadow: "0 10px 28px rgba(35, 28, 38, 0.08)",
                }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-14 h-12 rounded-md flex items-center justify-center text-[10px] font-bold uppercase tracking-wider shrink-0"
                    style={{
                      background: "var(--pl-ink, #231c26)",
                      color: "var(--pl-honey, #f47523)",
                    }}
                  >
                    1-on-1
                  </div>
                  <div className="flex flex-col gap-1.5 flex-1">
                    <div
                      className="text-xs font-semibold"
                      style={{ color: "var(--pl-ink, #231c26)" }}
                    >
                      CBSE &amp; JEE Physics
                    </div>
                    <div
                      className="h-2 rounded-full w-3/4"
                      style={{ background: "var(--pl-mist, #f4f3f1)" }}
                    />
                  </div>
                </div>
                <div
                  className="pt-2.5 flex items-baseline justify-between text-xs"
                  style={{ borderTop: "1px solid var(--pl-line, #e4e1dd)" }}
                >
                  <span style={{ color: "var(--pl-ink-soft, #5d5562)" }}>
                    Board + PYQ Match
                  </span>
                  <div className="text-right">
                    <div
                      className="text-sm font-semibold"
                      style={{ color: "var(--pl-ink, #231c26)" }}
                    >
                      100% Custom
                    </div>
                    <div className="text-[10px]" style={{ color: "var(--pl-ink-faint, #8c8591)" }}>
                      Adapted to your child&apos;s pace
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h3
                className="pl-display m-0 mb-1.5 text-xl font-normal"
                style={{ color: "var(--pl-ink, #231c26)" }}
              >
                Built around your syllabus
              </h3>
              <p className="m-0 text-sm leading-relaxed" style={{ color: "var(--pl-ink-soft, #5d5562)" }}>
                Every lesson aligns with upcoming school tests, board exams, or skill
                milestones—never generic recorded drills.
              </p>
            </div>
          </div>

          {/* Card 3: Flexible ways to learn */}
          <div className="flex flex-col gap-4">
            <div
              className="rounded-xl p-6 flex items-center justify-center min-h-[230px]"
              style={{
                background: "linear-gradient(180deg, #e7e6e3 0%, #dcdad5 100%)",
              }}
            >
              <div
                className="w-full rounded-lg p-4 flex flex-col gap-3"
                style={{
                  background: "var(--pl-paper, #ffffff)",
                  boxShadow: "0 10px 28px rgba(35, 28, 38, 0.08)",
                }}
              >
                <div
                  className="text-[11px] font-medium"
                  style={{ color: "var(--pl-ink-soft, #5d5562)" }}
                >
                  Instant demo booking
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div
                    className="rounded-md py-1.5 text-center text-[11px] font-semibold"
                    style={{
                      background: "var(--pl-honey, #f47523)",
                      color: "var(--pl-ink, #231c26)",
                    }}
                  >
                    Free Trial
                  </div>
                  <div
                    className="rounded-md py-1.5 text-center text-[11px] font-semibold"
                    style={{
                      background: "var(--pl-ink, #231c26)",
                      color: "var(--pl-paper, #ffffff)",
                    }}
                  >
                    Match in 24h
                  </div>
                </div>
                <div
                  className="text-[11px] font-medium"
                  style={{ color: "var(--pl-ink-soft, #5d5562)" }}
                >
                  Supported modes
                </div>
                <div className="grid grid-cols-3 gap-1.5 text-[10px] font-semibold text-center">
                  <span
                    className="rounded py-1.5"
                    style={{
                      background: "var(--pl-honey-soft, #fff1e6)",
                      color: "var(--pl-ink, #231c26)",
                    }}
                  >
                    HD Video
                  </span>
                  <span
                    className="rounded py-1.5"
                    style={{
                      background: "var(--pl-mist, #f4f3f1)",
                      color: "var(--pl-ink, #231c26)",
                    }}
                  >
                    Whiteboard
                  </span>
                  <span
                    className="rounded py-1.5"
                    style={{
                      background: "var(--pl-mist, #f4f3f1)",
                      color: "var(--pl-ink, #231c26)",
                    }}
                  >
                    GuruAI
                  </span>
                </div>
              </div>
            </div>
            <div>
              <h3
                className="pl-display m-0 mb-1.5 text-xl font-normal"
                style={{ color: "var(--pl-ink, #231c26)" }}
              >
                Flexible ways to learn
              </h3>
              <p className="m-0 text-sm leading-relaxed" style={{ color: "var(--pl-ink-soft, #5d5562)" }}>
                Schedule 1-on-1 sessions around school and extracurriculars, with live
                feedback and free tutor switches anytime.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SIDE-BY-SIDE COMPARISON CARDS + TABLE */}
      <section
        style={{
          background: "var(--pl-mist, #f4f3f1)",
          borderTop: "1px solid var(--pl-line, #e4e1dd)",
          borderBottom: "1px solid var(--pl-line, #e4e1dd)",
          paddingBlock: "clamp(56px, 7vw, 96px)",
        }}
      >
        <div className="pl-container flex flex-col gap-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* HomeGuru 1-on-1 Card */}
            <div
              className="rounded-2xl p-7 sm:p-8 flex flex-col justify-between gap-6"
              style={{
                background: "var(--pl-paper, #ffffff)",
                border: "1.5px solid var(--pl-honey-deep, #f47523)",
                boxShadow: "0 14px 36px rgba(244, 117, 35, 0.08)",
              }}
            >
              <div className="flex flex-col gap-4">
                <span
                  className="inline-flex w-fit items-center px-3 py-1 rounded-full text-xs font-semibold"
                  style={{
                    background: "var(--pl-honey-soft, #fff1e6)",
                    color: "var(--pl-ink, #231c26)",
                  }}
                >
                  Recommended for real results
                </span>
                <h2
                  className="pl-display m-0"
                  style={{ fontSize: "clamp(1.5rem, 2.5vw, 2rem)", lineHeight: 1.15 }}
                >
                  HomeGuru 1-on-1: Real progress, not just practice
                </h2>
                <p className="pl-body m-0 text-sm">
                  Live, personalised instruction matched to your child&apos;s board, pace,
                  and learning style.
                </p>
                <ul className="m-0 p-0 list-none flex flex-col gap-3 pt-1">
                  {[
                    "Dedicated 1-on-1 tutor who adapts every lesson in real time",
                    "Instant doubt resolution on a live interactive whiteboard",
                    "Aligned with CBSE, ICSE, IB, IGCSE, JEE, NEET & skills",
                    "Scheduled accountability so students never fall behind",
                    "Includes GuruAI flashcards, PYQs & study timetable tools",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm"
                      style={{ color: "var(--pl-ink, #231c26)" }}
                    >
                      <Check
                        className="w-4 h-4 shrink-0 mt-0.5"
                        style={{ color: "var(--pl-honey-deep, #f47523)" }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href="/free-demo"
                className="pl-btn pl-btn-honey w-full"
                style={{ justifyContent: "center" }}
              >
                Book a free 1-on-1 demo
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Self-Learning Apps Card */}
            <div
              className="rounded-2xl p-7 sm:p-8 flex flex-col gap-4"
              style={{
                background: "var(--pl-paper, #ffffff)",
                border: "1px solid var(--pl-line, #e4e1dd)",
              }}
            >
              <span
                className="inline-flex w-fit items-center px-3 py-1 rounded-full text-xs font-medium"
                style={{
                  background: "var(--pl-mist, #f4f3f1)",
                  color: "var(--pl-ink-soft, #5d5562)",
                }}
              >
                Solo self-study
              </span>
              <h2
                className="pl-display m-0"
                style={{ fontSize: "clamp(1.5rem, 2.5vw, 2rem)", lineHeight: 1.15 }}
              >
                Self-learning apps: Great for exposure, not real progress
              </h2>
              <p className="pl-body m-0 text-sm">
                Useful for casual revision, but limited when students hit tough concepts or
                exam pressure.
              </p>
              <ul className="m-0 p-0 list-none flex flex-col gap-3 pt-1">
                <li className="flex items-start gap-2.5 text-sm" style={{ color: "var(--pl-ink-soft, #5d5562)" }}>
                  <X className="w-4 h-4 shrink-0 mt-0.5 text-[#8c8591]" />
                  <span>Fixed, one-size-fits-all videos and automated quizzes</span>
                </li>
                <li className="flex items-start gap-2.5 text-sm" style={{ color: "var(--pl-ink-soft, #5d5562)" }}>
                  <X className="w-4 h-4 shrink-0 mt-0.5 text-[#8c8591]" />
                  <span>
                    No live teacher to explain <em>why</em> an answer is wrong
                  </span>
                </li>
                <li className="flex items-start gap-2.5 text-sm" style={{ color: "var(--pl-ink-soft, #5d5562)" }}>
                  <X className="w-4 h-4 shrink-0 mt-0.5 text-[#8c8591]" />
                  <span>High drop-off rates once initial novelty wears off</span>
                </li>
                <li className="flex items-start gap-2.5 text-sm" style={{ color: "var(--pl-ink-soft, #5d5562)" }}>
                  <Minus className="w-4 h-4 shrink-0 mt-0.5 text-[#8c8591]" />
                  <span>Minimal alignment with specific school tests or weak areas</span>
                </li>
                <li className="flex items-start gap-2.5 text-sm" style={{ color: "var(--pl-ink-soft, #5d5562)" }}>
                  <Minus className="w-4 h-4 shrink-0 mt-0.5 text-[#8c8591]" />
                  <span>Passive screen tapping instead of active problem solving</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Detailed Feature Comparison Table */}
          <div
            className="overflow-x-auto rounded-2xl"
            style={{
              background: "var(--pl-paper, #ffffff)",
              border: "1px solid var(--pl-line, #e4e1dd)",
            }}
          >
            <table className="w-full border-collapse text-sm min-w-[640px]">
              <thead>
                <tr style={{ borderBottom: "1px solid var(--pl-line, #e4e1dd)" }}>
                  <th
                    className="text-left px-6 py-4 font-semibold"
                    style={{ color: "var(--pl-ink, #231c26)" }}
                  >
                    What matters for learning
                  </th>
                  <th
                    className="text-left px-6 py-4 font-semibold"
                    style={{
                      background: "var(--pl-honey-soft, #fff1e6)",
                      color: "var(--pl-ink, #231c26)",
                    }}
                  >
                    HomeGuru 1-on-1
                  </th>
                  <th
                    className="text-left px-6 py-4 font-semibold"
                    style={{ color: "var(--pl-ink-soft, #5d5562)" }}
                  >
                    Self-Learning Apps
                  </th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row, idx) => (
                  <tr
                    key={row.feature}
                    style={{
                      borderBottom:
                        idx === COMPARISON_ROWS.length - 1
                          ? "none"
                          : "1px solid var(--pl-line, #e4e1dd)",
                    }}
                  >
                    <td
                      className="px-6 py-4 font-medium"
                      style={{ color: "var(--pl-ink, #231c26)" }}
                    >
                      {row.feature}
                    </td>
                    <td
                      className="px-6 py-4"
                      style={{
                        background: "rgba(253, 241, 216, 0.45)",
                        color: "var(--pl-ink, #231c26)",
                      }}
                    >
                      <span className="inline-flex items-center gap-2 font-medium">
                        <Check
                          className="w-4 h-4 shrink-0"
                          style={{ color: "var(--pl-honey-deep, #f47523)" }}
                        />
                        {row.homeguru}
                      </span>
                    </td>
                    <td
                      className="px-6 py-4"
                      style={{ color: "var(--pl-ink-soft, #5d5562)" }}
                    >
                      {row.apps}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4. UPGRADE IN 3 STEPS (Teachable split image + steps) */}
      <section className="pl-container" style={{ paddingBlock: "clamp(56px, 7vw, 96px)" }}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <div
            className="rounded-2xl overflow-hidden"
            style={{ border: "1px solid var(--pl-line, #e4e1dd)" }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              loading="lazy"
              decoding="async"
              src="https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=1000&q=80"
              alt="Student learning online with a dedicated mentor"
              className="w-full h-full object-cover"
              style={{ maxHeight: "460px", display: "block" }}
            />
          </div>

          <div className="flex flex-col gap-6">
            <div>
              <p className="pl-kicker mb-2">Simple switch</p>
              <h2
                className="pl-display m-0 mb-3"
                style={{ fontSize: "clamp(1.75rem, 3.2vw, 2.5rem)", lineHeight: 1.1 }}
              >
                Already using self-learning tools? Upgrade easily to HomeGuru
              </h2>
              <p className="pl-body m-0 text-[15px]">
                Keep the study habits you like and add real human mentorship in three simple
                steps.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              {[
                {
                  n: "01",
                  title: "Tell us your subject, board & goals",
                  desc: "Share what your child is studying—whether school academics, competitive exams, languages, or skills.",
                },
                {
                  n: "02",
                  title: "Meet your matched tutor in a free demo",
                  desc: "We pair you with a verified specialist within 24 hours so you can experience their teaching style first.",
                },
                {
                  n: "03",
                  title: "Build real momentum every week",
                  desc: "Combine live 1-on-1 classes with built-in flashcards, PYQs, and progress tracking.",
                },
              ].map((step) => (
                <div
                  key={step.n}
                  className="flex gap-4 p-4 rounded-xl"
                  style={{
                    background: "var(--pl-mist, #f4f3f1)",
                    border: "1px solid var(--pl-line, #e4e1dd)",
                  }}
                >
                  <span
                    className="font-mono text-xs font-bold shrink-0 pt-0.5"
                    style={{ color: "var(--pl-honey-deep, #f47523)" }}
                  >
                    {step.n}
                  </span>
                  <div>
                    <h3
                      className="m-0 mb-1 text-base font-semibold"
                      style={{ color: "var(--pl-ink, #231c26)" }}
                    >
                      {step.title}
                    </h3>
                    <p
                      className="m-0 text-sm leading-relaxed"
                      style={{ color: "var(--pl-ink-soft, #5d5562)" }}
                    >
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. TESTIMONIALS CAROUSEL */}
      <section
        style={{
          background: "var(--pl-mist, #f4f3f1)",
          borderTop: "1px solid var(--pl-line, #e4e1dd)",
          borderBottom: "1px solid var(--pl-line, #e4e1dd)",
          paddingBlock: "clamp(56px, 7vw, 96px)",
        }}
      >
        <div className="pl-container flex flex-col gap-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2
              className="pl-display m-0 max-w-xl"
              style={{ fontSize: "clamp(1.75rem, 3.2vw, 2.5rem)", lineHeight: 1.1 }}
            >
              What families say when switching from apps to HomeGuru 1-on-1
            </h2>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous testimonials"
                onClick={() =>
                  setQuoteIdx(
                    (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
                  )
                }
                className="w-10 h-10 rounded-full flex items-center justify-center cursor-pointer"
                style={{
                  background: "var(--pl-paper, #ffffff)",
                  border: "1px solid var(--pl-line, #e4e1dd)",
                  color: "var(--pl-ink, #231c26)",
                }}
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Next testimonials"
                onClick={() => setQuoteIdx((prev) => (prev + 1) % TESTIMONIALS.length)}
                className="w-10 h-10 rounded-full flex items-center justify-center cursor-pointer"
                style={{
                  background: "var(--pl-paper, #ffffff)",
                  border: "1px solid var(--pl-line, #e4e1dd)",
                  color: "var(--pl-ink, #231c26)",
                }}
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {visibleQuotes.map((item) => (
              <div
                key={item.name}
                className="rounded-2xl p-7 flex flex-col justify-between gap-5"
                style={{
                  background: "var(--pl-paper, #ffffff)",
                  border: "1px solid var(--pl-line, #e4e1dd)",
                }}
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
                    {[0, 1, 2, 3, 4].map((s) => (
                      <Star
                        key={s}
                        className="w-3.5 h-3.5 fill-[#f47523] text-[#f47523]"
                      />
                    ))}
                  </div>
                  <p
                    className="m-0 text-base leading-relaxed"
                    style={{ color: "var(--pl-ink, #231c26)" }}
                  >
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold"
                    style={{
                      background: "var(--pl-honey-soft, #fff1e6)",
                      color: "var(--pl-ink, #231c26)",
                    }}
                  >
                    {item.name.charAt(0)}
                  </div>
                  <div>
                    <div
                      className="text-sm font-semibold"
                      style={{ color: "var(--pl-ink, #231c26)" }}
                    >
                      {item.name}
                    </div>
                    <div className="text-xs" style={{ color: "var(--pl-ink-faint, #8c8591)" }}>
                      {item.role}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. THE TOOLS THAT POWER GROWTH (Exact 4-card staggered Teachable layout & scroll reveal) */}
      <section
        ref={toolsSectionRef}
        style={{
          background: "var(--pl-mist, #f4f3f1)",
          borderBottom: "1px solid var(--pl-line, #e4e1dd)",
          paddingBlock: "clamp(64px, 8vw, 108px)",
          overflow: "hidden",
        }}
      >
        <div className="pl-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Left White Checklist Card: Learn */}
            <div
              className="lg:col-span-3 rounded-xl p-6"
              style={{
                background: "var(--pl-paper, #ffffff)",
                border: "1px solid var(--pl-line, #e4e1dd)",
                opacity: toolsVisible ? 1 : 0,
                transform: toolsVisible ? "translate3d(0, 0, 0)" : "translate3d(0, 36px, 0)",
                transition:
                  "opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1), transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              <div className="flex items-center gap-3 pb-4">
                <span
                  className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
                  style={{
                    background: "var(--pl-mist, #f4f3f1)",
                    color: "var(--pl-ink, #231c26)",
                  }}
                >
                  <BookOpen className="w-4 h-4" />
                </span>
                <h3
                  className="pl-display m-0 text-2xl font-normal"
                  style={{ color: "var(--pl-ink, #231c26)" }}
                >
                  {GROWTH_TOOL_COLUMNS.learn.title}
                </h3>
              </div>

              <ul className="m-0 p-0 list-none flex flex-col">
                {GROWTH_TOOL_COLUMNS.learn.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 py-2.5 text-sm"
                    style={{
                      borderTop: "1px solid var(--pl-line, #e4e1dd)",
                      color: "var(--pl-ink, #231c26)",
                    }}
                  >
                    <span
                      className="w-4 h-4 rounded-full inline-flex items-center justify-center shrink-0"
                      style={{
                        border: "1px solid var(--pl-ink-faint, #8c8591)",
                        color: "var(--pl-ink, #231c26)",
                      }}
                    >
                      <Check className="w-2.5 h-2.5" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Center Column: Heading + Dashed Connectors + Two Staggered Cards (Practise & Support) */}
            <div className="lg:col-span-6 flex flex-col items-center">
              <div
                className="relative w-full text-center px-2 sm:px-6 pt-2 pb-10"
                style={{
                  opacity: toolsVisible ? 1 : 0,
                  transform: toolsVisible ? "translate3d(0, 0, 0)" : "translate3d(0, 24px, 0)",
                  transition:
                    "opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1) 80ms, transform 0.6s cubic-bezier(0.22, 1, 0.36, 1) 80ms",
                }}
              >
                {/* Left dashed connector (desktop) */}
                <div
                  aria-hidden="true"
                  className="hidden lg:flex items-center absolute -left-5 top-16 w-10"
                >
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ background: "var(--pl-ink, #231c26)" }}
                  />
                  <span
                    className="flex-1"
                    style={{ borderTop: "1.5px dashed var(--pl-ink-faint, #8c8591)" }}
                  />
                </div>

                {/* Right dashed connector (desktop) */}
                <div
                  aria-hidden="true"
                  className="hidden lg:flex items-center absolute -right-5 top-28 w-10"
                >
                  <span
                    className="flex-1"
                    style={{ borderTop: "1.5px dashed var(--pl-honey-deep, #f47523)" }}
                  />
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ background: "var(--pl-honey-deep, #f47523)" }}
                  />
                </div>

                <h2
                  className="pl-display m-0 mb-3"
                  style={{
                    fontSize: "clamp(2rem, 4vw, 3.2rem)",
                    lineHeight: 1.05,
                    letterSpacing: "-0.03em",
                  }}
                >
                  The tools that power growth
                </h2>
                <p
                  className="pl-body m-0 mx-auto text-sm sm:text-[15px]"
                  style={{ maxWidth: "46ch" }}
                >
                  From live 1-on-1 instruction and interactive whiteboards to GuruAI
                  flashcards and PYQ drills, HomeGuru brings every tool into one place.
                </p>
              </div>

              {/* Two Staggered Center Cards: Practise (left, higher) & Support (right, lower) */}
              <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-5 items-start">
                {/* Practise Card */}
                <div
                  className="rounded-xl p-6 relative"
                  style={{
                    background: "var(--pl-paper, #ffffff)",
                    border: "1px solid var(--pl-line, #e4e1dd)",
                    opacity: toolsVisible ? 1 : 0,
                    transform: toolsVisible ? "translate3d(0, 0, 0)" : "translate3d(0, 48px, 0)",
                    transition:
                      "opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1) 180ms, transform 0.7s cubic-bezier(0.22, 1, 0.36, 1) 180ms",
                  }}
                >
                  <div className="flex items-center gap-3 pb-4">
                    <span
                      className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
                      style={{
                        background: "var(--pl-mist, #f4f3f1)",
                        color: "var(--pl-ink, #231c26)",
                      }}
                    >
                      <Layers className="w-4 h-4" />
                    </span>
                    <h3
                      className="pl-display m-0 text-2xl font-normal"
                      style={{ color: "var(--pl-ink, #231c26)" }}
                    >
                      {GROWTH_TOOL_COLUMNS.practise.title}
                    </h3>
                  </div>

                  <ul className="m-0 p-0 list-none flex flex-col">
                    {GROWTH_TOOL_COLUMNS.practise.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 py-2.5 text-sm"
                        style={{
                          borderTop: "1px solid var(--pl-line, #e4e1dd)",
                          color: "var(--pl-ink, #231c26)",
                        }}
                      >
                        <span
                          className="w-4 h-4 rounded-full inline-flex items-center justify-center shrink-0"
                          style={{
                            border: "1px solid var(--pl-ink-faint, #8c8591)",
                            color: "var(--pl-ink, #231c26)",
                          }}
                        >
                          <Check className="w-2.5 h-2.5" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Support Card (staggered lower like Teachable's Manage card) */}
                <div
                  className="rounded-xl p-6 sm:mt-14 relative"
                  style={{
                    background: "var(--pl-paper, #ffffff)",
                    border: "1px solid var(--pl-line, #e4e1dd)",
                    opacity: toolsVisible ? 1 : 0,
                    transform: toolsVisible ? "translate3d(0, 0, 0)" : "translate3d(0, 64px, 0)",
                    transition:
                      "opacity 0.75s cubic-bezier(0.22, 1, 0.36, 1) 260ms, transform 0.75s cubic-bezier(0.22, 1, 0.36, 1) 260ms",
                  }}
                >
                  <div className="flex items-center gap-3 pb-4">
                    <span
                      className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
                      style={{
                        background: "var(--pl-mist, #f4f3f1)",
                        color: "var(--pl-ink, #231c26)",
                      }}
                    >
                      <Settings className="w-4 h-4" />
                    </span>
                    <h3
                      className="pl-display m-0 text-2xl font-normal"
                      style={{ color: "var(--pl-ink, #231c26)" }}
                    >
                      {GROWTH_TOOL_COLUMNS.support.title}
                    </h3>
                  </div>

                  <ul className="m-0 p-0 list-none flex flex-col">
                    {GROWTH_TOOL_COLUMNS.support.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 py-2.5 text-sm"
                        style={{
                          borderTop: "1px solid var(--pl-line, #e4e1dd)",
                          color: "var(--pl-ink, #231c26)",
                        }}
                      >
                        <span
                          className="w-4 h-4 rounded-full inline-flex items-center justify-center shrink-0"
                          style={{
                            border: "1px solid var(--pl-ink-faint, #8c8591)",
                            color: "var(--pl-ink, #231c26)",
                          }}
                        >
                          <Check className="w-2.5 h-2.5" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Right Amber/Honey Highlight Checklist Card: Achieve */}
            <div
              className="lg:col-span-3 rounded-xl p-6 lg:mt-14"
              style={{
                background: "var(--pl-honey, #f47523)",
                border: "1px solid rgba(35, 28, 38, 0.14)",
                opacity: toolsVisible ? 1 : 0,
                transform: toolsVisible ? "translate3d(0, 0, 0)" : "translate3d(0, 56px, 0)",
                transition:
                  "opacity 0.72s cubic-bezier(0.22, 1, 0.36, 1) 140ms, transform 0.72s cubic-bezier(0.22, 1, 0.36, 1) 140ms",
              }}
            >
              <div className="flex items-center gap-3 pb-4">
                <span
                  className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
                  style={{
                    background: "var(--pl-ink, #231c26)",
                    color: "var(--pl-honey, #f47523)",
                  }}
                >
                  <TrendingUp className="w-4 h-4" />
                </span>
                <h3
                  className="pl-display m-0 text-2xl font-normal"
                  style={{ color: "var(--pl-ink, #231c26)" }}
                >
                  {GROWTH_TOOL_COLUMNS.achieve.title}
                </h3>
              </div>

              <ul className="m-0 p-0 list-none flex flex-col">
                {GROWTH_TOOL_COLUMNS.achieve.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 py-2.5 text-sm"
                    style={{
                      borderTop: "1px solid rgba(35, 28, 38, 0.16)",
                      color: "var(--pl-ink, #231c26)",
                    }}
                  >
                    <span
                      className="w-4 h-4 rounded-full inline-flex items-center justify-center shrink-0"
                      style={{
                        border: "1px solid rgba(35, 28, 38, 0.45)",
                        color: "var(--pl-ink, #231c26)",
                      }}
                    >
                      <Check className="w-2.5 h-2.5" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FAQ ACCORDION */}
      <section
        style={{
          background: "var(--pl-mist, #f4f3f1)",
          borderTop: "1px solid var(--pl-line, #e4e1dd)",
          borderBottom: "1px solid var(--pl-line, #e4e1dd)",
          paddingBlock: "clamp(56px, 7vw, 88px)",
        }}
      >
        <div className="pl-container max-w-3xl">
          <h2
            className="pl-display m-0 mb-8 text-center"
            style={{ fontSize: "clamp(1.75rem, 3.2vw, 2.4rem)", lineHeight: 1.12 }}
          >
            FAQs on HomeGuru 1-on-1 classes vs self-learning apps
          </h2>

          <div className="flex flex-col">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="pl-faq-item">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer bg-transparent border-0"
                    style={{ color: "var(--pl-ink, #231c26)" }}
                  >
                    <span className="text-base font-medium">{item.q}</span>
                    <ChevronDown
                      className="w-4 h-4 shrink-0"
                      style={{
                        transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                        transition: "transform 0.2s ease",
                      }}
                    />
                  </button>
                  {isOpen && (
                    <p
                      className="m-0 pb-5 text-sm leading-relaxed"
                      style={{ color: "var(--pl-ink-soft, #5d5562)" }}
                    >
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
