"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Star,
} from "lucide-react";

const STUDENT_STEPS = [
  {
    n: "01",
    title: "Browse & match with verified tutors",
    desc: "Search 10,000+ background-verified tutors by subject, board (CBSE, ICSE, IB, IGCSE), city, or competitive exam. Compare ratings, experience, and hourly fees.",
    image: "/images/how-find-tutor.jpg",
    caption: "Filter by board, subject, language, and budget in seconds.",
  },
  {
    n: "02",
    title: "Book a free 30–45 min demo",
    desc: "Pick any tutor and select a convenient time slot for a live 1-on-1 trial session. No credit card required and zero obligation to continue.",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1100&q=80",
    caption: "Meet your tutor 1-on-1 before committing to a single paid class.",
  },
  {
    n: "03",
    title: "Learn 1-on-1 live with zero distractions",
    desc: "Attend interactive HD video classes with a shared whiteboard, screen sharing, and personalised attention tailored to your pace and goals.",
    image:
      "https://images.unsplash.com/photo-1588702547919-26089e690ecc?auto=format&fit=crop&w=1100&q=80",
    caption: "Real-time problem solving on a shared digital whiteboard.",
  },
  {
    n: "04",
    title: "Practise, revise and track progress",
    desc: "GuruAI flashcards, 10-year PYQs, and weekly progress reports keep improvement visible to both students and parents.",
    image:
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1100&q=80",
    caption: "Adaptive practice and weekly progress milestones between classes.",
  },
];

const FEATURE_ROWS = [
  {
    kicker: "Personalised learning",
    title: "Tailored to your board, pace & goals",
    body: "Every student learns differently. Whether preparing for CBSE Class 10 boards, IB/IGCSE internals, JEE/NEET, or spoken languages, your tutor adapts every lesson in real time.",
    bullets: [
      "Custom pace — slow down on tough chapters or accelerate ahead",
      "Aligned with school textbooks, sample papers & exam dates",
      "Free tutor switch anytime if you want a different teaching style",
    ],
    image:
      "https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=1100&q=80",
    reverse: false,
  },
  {
    kicker: "Interactive classroom",
    title: "Multiple ways to learn in every session",
    body: "No passive one-way videos. HomeGuru’s built-in 1-on-1 classroom combines HD video, a shared digital whiteboard, screen sharing, and instant doubt clearing.",
    bullets: [
      "Live step-by-step problem solving on a shared canvas",
      "Upload homework sheets, PDFs, or past papers directly in class",
      "Works smoothly on laptop, tablet, or mobile from anywhere",
    ],
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1100&q=80",
    reverse: true,
  },
  {
    kicker: "Stay connected & monitor progress",
    title: "Transparent progress for students & parents",
    body: "Track attendance, completed chapters, and quiz accuracy in one place. Pair live tutoring with GuruAI flashcards, PYQs, and study timetables.",
    bullets: [
      "Weekly tutor feedback and milestone summaries",
      "Built-in 10-year PYQ archive & spaced-repetition flashcards",
      "Flexible pay-per-session hourly plans starting at ₹199/hr",
    ],
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1100&q=80",
    reverse: false,
  },
];

const TUTOR_CARDS = [
  {
    title: "Create Your Tutor Profile",
    desc: "Sign up in 5 minutes, list your subjects, boards, qualifications, and teaching style, and set your own hourly fee (₹500–₹3,000+/hr).",
  },
  {
    title: "Complete Verification & Demo",
    desc: "Upload your ID and academic certificates, pass a quick subject check, and complete a short live demo evaluation to earn the HomeGuru Verified badge.",
  },
  {
    title: "Teach 1-on-1 Live Online",
    desc: "Receive pre-matched student requests with zero cold calls or bidding wars. Teach from anywhere using built-in HD video, shared whiteboard, and Guru AI.",
  },
  {
    title: "Get Paid Weekly, On Time",
    desc: "Track every completed session in your dashboard and receive reliable weekly payouts directly to your bank account.",
  },
];

const STORIES = [
  {
    quote:
      "Booking a free demo took two minutes. My daughter connected with her Maths tutor immediately, and her school test scores jumped from 68% to 91% in one term.",
    name: "Meenakshi Rao",
    role: "Parent · Class 10 ICSE, Bengaluru",
  },
  {
    quote:
      "Unlike crowded online batches where doubts go unanswered, 1-on-1 classes let me pause and ask why at every step. Physics finally makes sense.",
    name: "Raghavendra Singh",
    role: "Class 12 & JEE Aspirant, Jaipur",
  },
  {
    quote:
      "Teaching 1-on-1 on HomeGuru lets me focus purely on student outcomes with reliable weekly payouts and zero marketing hassle.",
    name: "Jyothi V Pillai",
    role: "Verified Mathematics Mentor · 12+ yrs",
  },
];

export default function HowItWorksClient() {
  const [activeStep, setActiveStep] = useState(0);
  const [storyIdx, setStoryIdx] = useState(0);

  const tutorSectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [revealedRows, setRevealedRows] = useState<Record<number, boolean>>({});
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Scroll-driven stagger-to-straight-line animation for the 4 "For Tutors" cards
  useEffect(() => {
    const startOffsets = [28, 112, 28, 112];
    let rafId = 0;

    const updateCards = () => {
      rafId = 0;
      const sec = tutorSectionRef.current;
      if (!sec) return;
      if (window.innerWidth < 768) {
        cardRefs.current.forEach((card) => {
          if (card) card.style.transform = "translate3d(0, 0px, 0)";
        });
        return;
      }
      const rect = sec.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const startY = vh * 0.92;
      const endY = vh * 0.28;
      const raw = (startY - rect.top) / (startY - endY);
      const progress = Math.max(0, Math.min(1, raw));
      const eased = 1 - Math.pow(1 - progress, 2);

      cardRefs.current.forEach((card, idx) => {
        if (!card) return;
        const offset = startOffsets[idx % startOffsets.length];
        const currentY = offset * (1 - eased);
        card.style.transform = `translate3d(0, ${currentY.toFixed(2)}px, 0)`;
      });
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateCards);
    };

    updateCards();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Scroll reveal for alternating feature rows
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") {
      setRevealedRows({ 0: true, 1: true, 2: true });
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.rowIdx);
            if (!Number.isNaN(idx)) {
              setRevealedRows((prev) => ({ ...prev, [idx]: true }));
              io.unobserve(entry.target);
            }
          }
        });
      },
      { threshold: 0.14 }
    );
    rowRefs.current.forEach((el) => {
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  const currentStep = STUDENT_STEPS[activeStep] || STUDENT_STEPS[0];
  const visibleStories = [
    STORIES[storyIdx % STORIES.length],
    STORIES[(storyIdx + 1) % STORIES.length],
  ];

  return (
    <div
      className="pl"
      style={{
        background: "var(--pl-paper, #ffffff)",
        color: "var(--pl-ink, #231c26)",
      }}
    >
      {/* 1. TOP HERO SECTION (Exact match to landing page HeroPlenora.tsx without background image) */}
      <section
        id="top"
        aria-labelledby="how-hero-title"
        className="pl"
        style={{
          paddingTop: "clamp(78px, 7.5vw, 96px)",
          paddingBottom: "clamp(48px, 6vw, 76px)",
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
              How HomeGuru Works
            </div>

            {/* Two-line headline matching HeroPlenora font, weight, tracking & spacing */}
            <h1
              id="how-hero-title"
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
                Elevate Your <span style={{ color: "#f5a524" }}>1 on 1</span>
              </span>
              <span style={{ display: "block" }}>
                Learning <span style={{ color: "#f59e0b" }}>Experience.</span>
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
              <Link href="/find-tutor" className="pl-btn hero-cta-btn">
                Find your tutor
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
              <Link href="/free-demo" className="pl-btn pl-btn-ghost hero-cta-btn">
                Book a free demo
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
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=80"
              alt="Student and tutor in a live 1-on-1 HomeGuru session"
              className="w-full object-cover"
              style={{ maxHeight: "440px", display: "block" }}
            />
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE 4-STEP STUDENT FLOW ("Flexible tools for making your learning experience...") */}
      <section className="pl-container" style={{ paddingBlock: "clamp(64px, 8vw, 104px)" }}>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="pl-kicker mb-2">For Students &amp; Parents</p>
            <h2
              className="pl-display m-0 mb-2"
              style={{ fontSize: "clamp(1.85rem, 3.6vw, 2.75rem)", lineHeight: 1.08 }}
            >
              Flexible steps from first search to first A+
            </h2>
            <p className="pl-body m-0 text-[15px]">
              Click any step below to preview how HomeGuru guides your learning journey.
            </p>
          </div>
          <Link href="/free-demo" className="pl-btn pl-btn-honey shrink-0">
            Book your free demo
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 flex flex-col gap-3">
            {STUDENT_STEPS.map((step, idx) => {
              const active = idx === activeStep;
              return (
                <button
                  key={step.n}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className="text-left rounded-2xl p-5 flex gap-4 cursor-pointer transition-all"
                  style={{
                    background: active
                      ? "var(--pl-honey-soft, #fdf1d8)"
                      : "var(--pl-mist, #f4f3f1)",
                    border: active
                      ? "1.5px solid var(--pl-honey-deep, #d9911e)"
                      : "1px solid var(--pl-line, #e4e1dd)",
                  }}
                >
                  <span
                    className="font-mono text-xs font-bold pt-1 shrink-0"
                    style={{
                      color: active
                        ? "var(--pl-honey-deep, #d9911e)"
                        : "var(--pl-ink-faint, #8c8591)",
                    }}
                  >
                    {step.n}
                  </span>
                  <div>
                    <h3
                      className="pl-display m-0 mb-1 text-lg sm:text-xl font-normal"
                      style={{ color: "var(--pl-ink, #231c26)" }}
                    >
                      {step.title}
                    </h3>
                    <p
                      className="m-0 text-xs sm:text-sm leading-relaxed"
                      style={{ color: "var(--pl-ink-soft, #5d5562)" }}
                    >
                      {step.desc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7">
            <div
              className="rounded-3xl overflow-hidden"
              style={{
                border: "1px solid var(--pl-line, #e4e1dd)",
                background: "var(--pl-mist, #f4f3f1)",
                boxShadow: "0 20px 50px rgba(35, 28, 38, 0.08)",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                key={currentStep.image}
                src={currentStep.image}
                alt={currentStep.title}
                className="w-full object-cover"
                style={{ height: "clamp(280px, 34vw, 420px)", display: "block" }}
              />
              <div
                className="px-6 py-4 flex items-center justify-between gap-4"
                style={{
                  background: "var(--pl-paper, #ffffff)",
                  borderTop: "1px solid var(--pl-line, #e4e1dd)",
                }}
              >
                <span className="text-sm font-medium" style={{ color: "var(--pl-ink, #231c26)" }}>
                  {currentStep.caption}
                </span>
                <span
                  className="text-xs font-mono font-semibold shrink-0"
                  style={{ color: "var(--pl-honey-deep, #d9911e)" }}
                >
                  Step {currentStep.n} / 04
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. ALTERNATING SPLIT FEATURE ROWS (Teachable /student-experience scroll-reveal sections) */}
      <section
        style={{
          background: "var(--pl-mist, #f4f3f1)",
          borderTop: "1px solid var(--pl-line, #e4e1dd)",
          borderBottom: "1px solid var(--pl-line, #e4e1dd)",
          paddingBlock: "clamp(64px, 8vw, 104px)",
        }}
      >
        <div className="pl-container flex flex-col gap-16">
          {FEATURE_ROWS.map((row, idx) => {
            const visible = Boolean(revealedRows[idx]);
            return (
              <div
                key={row.title}
                ref={(el) => {
                  rowRefs.current[idx] = el;
                }}
                data-row-idx={idx}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translate3d(0,0,0)" : "translate3d(0,28px,0)",
                  transition:
                    "opacity 0.65s cubic-bezier(0.22,1,0.36,1), transform 0.65s cubic-bezier(0.22,1,0.36,1)",
                }}
              >
                <div
                  className={`lg:col-span-6 flex flex-col gap-4 ${
                    row.reverse ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <span className="pl-kicker">{row.kicker}</span>
                  <h2
                    className="pl-display m-0"
                    style={{ fontSize: "clamp(1.75rem, 3.2vw, 2.5rem)", lineHeight: 1.1 }}
                  >
                    {row.title}
                  </h2>
                  <p className="pl-body m-0 text-[15px]">{row.body}</p>
                  <ul className="m-0 p-0 list-none flex flex-col gap-2.5 pt-1">
                    {row.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-2.5 text-sm"
                        style={{ color: "var(--pl-ink, #231c26)" }}
                      >
                        <span
                          className="w-5 h-5 rounded-full inline-flex items-center justify-center shrink-0 mt-0.5"
                          style={{
                            background: "var(--pl-honey-soft, #fdf1d8)",
                            color: "var(--pl-honey-deep, #d9911e)",
                          }}
                        >
                          <Check className="w-3 h-3" />
                        </span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className={`lg:col-span-6 ${
                    row.reverse ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div
                    className="rounded-3xl overflow-hidden"
                    style={{
                      border: "1px solid var(--pl-line, #e4e1dd)",
                      boxShadow: "0 18px 44px rgba(35, 28, 38, 0.08)",
                      background: "var(--pl-paper, #ffffff)",
                    }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      loading="lazy"
                      decoding="async"
                      src={row.image}
                      alt={row.title}
                      className="w-full object-cover"
                      style={{ height: "clamp(240px, 30vw, 360px)", display: "block" }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. FOR TUTORS (4-Card Scroll Stagger-to-Straight-Line Section) */}
      <section
        ref={tutorSectionRef}
        className="pl-container"
        style={{ paddingBlock: "clamp(64px, 8vw, 104px)" }}
      >
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <p className="pl-kicker mb-2">— For Tutors</p>
            <h2
              className="pl-display m-0"
              style={{
                fontSize: "clamp(2rem, 3.8vw, 3rem)",
                lineHeight: 1.08,
                letterSpacing: "-0.025em",
              }}
            >
              Teach on your own terms, from anywhere.
            </h2>
          </div>
          <Link href="/become-a-tutor" className="pl-btn">
            Become a Tutor
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {TUTOR_CARDS.map((card, idx) => (
            <div
              key={card.title}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              style={{
                background: "#f3f3f1",
                borderRadius: 14,
                padding: "28px 24px 36px",
                minHeight: 290,
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-start",
                willChange: "transform",
                transition: "transform 0.12s linear",
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: 999,
                  background: "#111111",
                  color: "#ffffff",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 28,
                  flexShrink: 0,
                }}
              >
                <Check className="w-3 h-3" />
              </span>
              <h3
                className="pl-display m-0 mb-3"
                style={{
                  fontSize: "1.3rem",
                  fontWeight: 400,
                  color: "#111111",
                  lineHeight: 1.25,
                  letterSpacing: "-0.015em",
                }}
              >
                {card.title}
              </h3>
              <p
                style={{
                  margin: 0,
                  fontSize: "13.5px",
                  color: "#4b4752",
                  lineHeight: 1.6,
                }}
              >
                {card.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. SUCCESS STORIES CAROUSEL */}
      <section
        style={{
          background: "var(--pl-mist, #f4f3f1)",
          borderTop: "1px solid var(--pl-line, #e4e1dd)",
          borderBottom: "1px solid var(--pl-line, #e4e1dd)",
          paddingBlock: "clamp(64px, 8vw, 96px)",
        }}
      >
        <div className="pl-container flex flex-col gap-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2
              className="pl-display m-0"
              style={{ fontSize: "clamp(1.75rem, 3.4vw, 2.6rem)", lineHeight: 1.1 }}
            >
              HomeGuru success stories write themselves
            </h2>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous story"
                onClick={() =>
                  setStoryIdx((p) => (p - 1 + STORIES.length) % STORIES.length)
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
                aria-label="Next story"
                onClick={() => setStoryIdx((p) => (p + 1) % STORIES.length)}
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
            {visibleStories.map((item) => (
              <div
                key={item.name}
                className="rounded-2xl p-7 flex flex-col justify-between gap-5"
                style={{
                  background: "var(--pl-paper, #ffffff)",
                  border: "1px solid var(--pl-line, #e4e1dd)",
                }}
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-1">
                    {[0, 1, 2, 3, 4].map((s) => (
                      <Star
                        key={s}
                        className="w-3.5 h-3.5 fill-[#d9911e] text-[#d9911e]"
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
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
