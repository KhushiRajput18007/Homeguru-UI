"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  Clock,
  CheckCircle2,
  Compass,
  FileCheck2,
} from "lucide-react";

type ExamCategory =
  | "All"
  | "Engineering & Tech"
  | "Medical"
  | "Law & Civil Services"
  | "MBA & Global Tests";

interface ExamSubjectLink {
  label: string;
  href: string;
}

interface ExamItem {
  id: string;
  name: string;
  category: Exclude<ExamCategory, "All">;
  tagline: string;
  overview: string;
  prepFocus: string[];
  subjects: ExamSubjectLink[];
}

const PREP_PILLARS = [
  {
    n: "01",
    icon: Compass,
    title: "Diagnostic & custom roadmap",
    body: "Start with a clear assessment of your current level, target score, and exam timeline so every week has a focused study plan.",
  },
  {
    n: "02",
    icon: BookOpen,
    title: "1-on-1 concept mastery",
    body: "Learn directly from experienced exam mentors in live 1-on-1 sessions — ask every doubt immediately without getting lost in large batches.",
  },
  {
    n: "03",
    icon: FileCheck2,
    title: "PYQs & timed mock analysis",
    body: "Solve previous-year questions and full-length mocks with post-test error logs to fix conceptual gaps and reduce negative marking.",
  },
  {
    n: "04",
    icon: Clock,
    title: "Speed, accuracy & revision",
    body: "Build exam temperament with spaced revision cycles, formula sheets, and time-management strategies tailored to your paper pattern.",
  },
];

const EXAMS: ExamItem[] = [
  {
    id: "jee",
    name: "JEE Mains & Advanced",
    category: "Engineering & Tech",
    tagline: "IIT, NIT & IIIT Engineering Entrance",
    overview:
      "Build rock-solid fundamentals across PCM and master multi-concept numerical problem solving for both JEE Main speed and JEE Advanced depth.",
    prepFocus: [
      "Concept-to-application progression from NCERT to Advanced level",
      "Timed MCQ & integer-type drills to control negative marking",
      "Chapter-wise PYQ analysis and high-weightage topic prioritization",
    ],
    subjects: [
      { label: "Mathematics", href: "/exam/jee-preparation-mathematics" },
      { label: "Physics", href: "/exam/jee-preparation-physics" },
      { label: "Chemistry", href: "/exam/jee-preparation-chemistry" },
    ],
  },
  {
    id: "neet",
    name: "NEET UG",
    category: "Medical",
    tagline: "MBBS, BDS & Medical Entrance",
    overview:
      "Achieve high-accuracy recall across Biology, Chemistry, and Physics with line-by-line NCERT mastery and rapid-fire MCQ practice.",
    prepFocus: [
      "NCERT-first Biology & Inorganic Chemistry retention frameworks",
      "Assertion-reason, statement-based, and diagram-driven questions",
      "Physics numerical shortcuts to save time for lengthy sections",
    ],
    subjects: [
      { label: "Physics", href: "/exam/neet-preparation-physics" },
      { label: "Chemistry", href: "/exam/neet-preparation-chemistry" },
      { label: "Biology", href: "/exam/neet-preparation-biology" },
    ],
  },
  {
    id: "upsc",
    name: "UPSC Civil Services",
    category: "Law & Civil Services",
    tagline: "IAS, IPS & IFS Prelims + Mains",
    overview:
      "Connect static General Studies subjects with current affairs and develop structured, analytical answer writing for Mains.",
    prepFocus: [
      "Integrated Prelims & Mains coverage of History, Geography, and Economy",
      "Daily/weekly answer-writing feedback and structured note-making",
      "Elimination techniques and conceptual clarity for Prelims GS",
    ],
    subjects: [
      { label: "History", href: "/exam/upsc-preparation-history" },
      { label: "Geography", href: "/exam/upsc-preparation-geography" },
      { label: "Economics", href: "/exam/upsc-preparation-economics" },
    ],
  },
  {
    id: "clat",
    name: "CLAT Law Entrance",
    category: "Law & Civil Services",
    tagline: "National Law Universities (NLUs)",
    overview:
      "Sharpen passage-based reading speed, comprehension accuracy, and critical reasoning for CLAT's 120-minute reading-intensive format.",
    prepFocus: [
      "Active reading strategies for dense English & Current Affairs passages",
      "Argument structure, inference, and assumption-based reasoning",
      "Sectional time budgeting to attempt maximum questions accurately",
    ],
    subjects: [
      { label: "English", href: "/exam/clat-preparation-english" },
      { label: "History", href: "/exam/clat-preparation-history" },
    ],
  },
  {
    id: "sat",
    name: "SAT College Admission",
    category: "MBA & Global Tests",
    tagline: "Global Undergraduate Admissions",
    overview:
      "Prepare for the adaptive Digital SAT with targeted Reading & Writing precision and fast, reliable Math problem-solving.",
    prepFocus: [
      "Adaptive module pacing and question-triage strategies",
      "Data-driven Math shortcuts and error-free algebra/geometry",
      "Grammar conventions, rhetoric, and evidence-based reading drills",
    ],
    subjects: [
      { label: "Mathematics", href: "/exam/sat-preparation-mathematics" },
      { label: "English", href: "/exam/sat-preparation-english" },
    ],
  },
  {
    id: "ielts",
    name: "IELTS English",
    category: "MBA & Global Tests",
    tagline: "Academic & General Training (Band 7.5+)",
    overview:
      "Boost your band score across Listening, Reading, Writing, and Speaking with personalized 1-on-1 feedback and mock interviews.",
    prepFocus: [
      "Task 1 & Task 2 essay structure, coherence, and lexical range",
      "Live Speaking Part 1–3 mock simulations with instant corrections",
      "Skimming, scanning, and True/False/Not Given accuracy",
    ],
    subjects: [{ label: "English", href: "/exam/ielts-preparation-english" }],
  },
  {
    id: "gate",
    name: "GATE Engineering",
    category: "Engineering & Tech",
    tagline: "M.Tech, PSU & Research Admissions",
    overview:
      "Master core engineering concepts, Engineering Mathematics, and numerical answer-type (NAT) precision through structured problem sets.",
    prepFocus: [
      "Deep coverage of core technical subjects and Engineering Maths",
      "NAT & MSQ accuracy without relying on guesswork",
      "Previous 15+ years GATE paper patterns and virtual calculator drills",
    ],
    subjects: [
      { label: "Mathematics", href: "/exam/gate-preparation-mathematics" },
      { label: "Physics", href: "/exam/gate-preparation-physics" },
      { label: "Computer Science", href: "/exam/gate-preparation-computer-science" },
    ],
  },
  {
    id: "cat",
    name: "CAT MBA Entrance",
    category: "MBA & Global Tests",
    tagline: "IIMs & Top Business Schools",
    overview:
      "Build speed and selection judgment across Quantitative Ability and Economics/RC foundations to maximize your percentile under sectional time limits.",
    prepFocus: [
      "Question selection strategy — knowing what to solve and what to skip",
      "Arithmetic, Algebra, and Number System mental math fluency",
      "Reading stamina and inference precision for dense passages",
    ],
    subjects: [
      { label: "Mathematics", href: "/exam/cat-preparation-mathematics" },
      { label: "Economics", href: "/exam/cat-preparation-economics" },
    ],
  },
];

const CATEGORIES: ExamCategory[] = [
  "All",
  "Engineering & Tech",
  "Medical",
  "Law & Civil Services",
  "MBA & Global Tests",
];

const PREP_TIPS = [
  {
    title: "Follow the 70 / 30 rule",
    desc: "Spend 30% of your study time learning concepts and 70% solving questions, reviewing mistakes, and taking timed tests.",
  },
  {
    title: "Keep a mistake notebook",
    desc: "Log every wrong or guessed question — noting whether it was a concept gap, silly error, or time crunch — and review it weekly.",
  },
  {
    title: "Simulate real exam conditions",
    desc: "Take mocks in the exact time slot of your actual exam without distractions so your brain adapts to peak focus.",
  },
];

function ArrowIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M2.5 8H13.5M13.5 8L8 2.5M13.5 8L8 13.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function ExamsClient() {
  const [selectedCategory, setSelectedCategory] = useState<ExamCategory>("All");

  const visibleExams =
    selectedCategory === "All"
      ? EXAMS
      : EXAMS.filter((exam) => exam.category === selectedCategory);

  return (
    <div className="w-full overflow-x-hidden">
      {/* 1. Hero Section — matches landing HeroPlenora typography & button tokens */}
      <section
        className="pl-container text-center flex flex-col items-center"
        style={{
          paddingTop: "clamp(108px, 12vw, 152px)",
          paddingBottom: "clamp(56px, 7vw, 96px)",
          gap: "24px",
        }}
      >
        <span className="pl-chip">
          <span
            aria-hidden="true"
            style={{
              width: 7,
              height: 7,
              borderRadius: "999px",
              background: "var(--pl-honey-deep)",
              display: "inline-block",
            }}
          />
          8 Competitive Exams Covered · 1-on-1 Live Coaching
        </span>

        <h1
          className="pl-display"
          style={{
            margin: 0,
            fontSize: "clamp(2.25rem, 5.2vw, 4.25rem)",
            maxWidth: "18ch",
          }}
        >
          Competitive exam preparation, built for one.
        </h1>

        <p
          className="pl-body"
          style={{
            margin: 0,
            maxWidth: 620,
            fontSize: "clamp(0.975rem, 1.8vw, 1.125rem)",
          }}
        >
          Crack India&apos;s toughest entrance exams and global tests with personalized 1-on-1
          coaching, structured study plans, and regular mock-test analysis. Free demo available.
        </p>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 12,
            justifyContent: "center",
            paddingTop: 4,
          }}
        >
          <Link href="/free-demo" className="pl-btn">
            Book a free demo
            <ArrowIcon />
          </Link>
          <Link href="/find-tutor" className="pl-btn pl-btn-ghost">
            Find your tutor
          </Link>
        </div>
      </section>

      {/* 2. Exam Prep Methodology — matches landing section + .pl-card */}
      <section className="pl-rule" style={{ background: "var(--pl-paper)" }}>
        <div className="pl-container pl-section flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-3 max-w-2xl">
              <span className="pl-kicker">Our exam prep methodology</span>
              <h2
                className="pl-display"
                style={{ margin: 0, fontSize: "clamp(1.85rem, 3.8vw, 3rem)" }}
              >
                Built for rank, accuracy, and confidence.
              </h2>
            </div>
            <p className="pl-body max-w-md" style={{ margin: 0, fontSize: "0.95rem" }}>
              Every competitive exam demands more than syllabus completion — it requires smart
              practice, doubt clarity, and consistent mock analysis.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {PREP_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.n}
                  className="pl-card p-6 md:p-8 flex flex-col gap-4"
                >
                  <div className="flex items-center justify-between">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center"
                      style={{
                        background: "var(--pl-honey-soft)",
                        color: "var(--pl-honey-deep)",
                      }}
                    >
                      <Icon size={18} />
                    </div>
                    <span className="pl-kicker">{item.n}</span>
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3
                      className="pl-display"
                      style={{ margin: 0, fontSize: "clamp(1.25rem, 2vw, 1.5rem)" }}
                    >
                      {item.title}
                    </h3>
                    <p className="pl-body" style={{ margin: 0, fontSize: "0.9375rem" }}>
                      {item.body}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Exams Covered & Prep Focus */}
      <section
        id="select-exam"
        className="pl-rule"
        style={{ background: "var(--pl-mist)" }}
      >
        <div className="pl-container pl-section flex flex-col gap-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div className="flex flex-col gap-3">
              <span className="pl-kicker">Select your exam</span>
              <h2
                className="pl-display"
                style={{ margin: 0, fontSize: "clamp(1.85rem, 3.8vw, 3rem)" }}
              >
                Exams covered &amp; prep focus
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className="pl-chip cursor-pointer transition-colors"
                    style={{
                      background: active ? "var(--pl-ink)" : "var(--pl-paper)",
                      color: active ? "var(--pl-paper)" : "var(--pl-ink-soft)",
                      borderColor: active ? "var(--pl-ink)" : "var(--pl-line)",
                      fontWeight: active ? 600 : 500,
                    }}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {visibleExams.map((exam) => (
              <article
                key={exam.id}
                className="pl-card p-6 md:p-7 flex flex-col justify-between gap-5 min-w-0"
              >
                <div className="flex flex-col gap-3.5 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold"
                      style={{
                        background: "var(--pl-honey-soft)",
                        color: "var(--pl-honey-deep)",
                      }}
                    >
                      {exam.tagline}
                    </span>
                    <span className="pl-kicker" style={{ fontSize: "0.68rem" }}>
                      1-on-1 Coaching
                    </span>
                  </div>

                  <h3
                    className="pl-display"
                    style={{ margin: 0, fontSize: "clamp(1.35rem, 2.2vw, 1.65rem)" }}
                  >
                    {exam.name}
                  </h3>

                  <p className="pl-body" style={{ margin: 0, fontSize: "0.9375rem" }}>
                    {exam.overview}
                  </p>

                  <ul className="flex flex-col gap-2 pt-1" style={{ margin: 0, paddingLeft: 0, listStyle: "none" }}>
                    {exam.prepFocus.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-xs sm:text-sm leading-snug"
                        style={{ color: "var(--pl-ink)" }}
                      >
                        <CheckCircle2
                          size={15}
                          color="#d9911e"
                          className="shrink-0 mt-0.5"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className="flex flex-col gap-2.5 pt-4"
                  style={{ borderTop: "1px solid var(--pl-line)" }}
                >
                  <span className="pl-kicker" style={{ fontSize: "0.68rem" }}>
                    Explore subject prep
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {exam.subjects.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        className="pl-chip"
                        style={{
                          textDecoration: "none",
                          background: "var(--pl-mist)",
                          color: "var(--pl-ink)",
                          fontWeight: 500,
                        }}
                      >
                        {sub.label}
                        <ArrowIcon />
                      </Link>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Smart Exam Prep Habits */}
      <section className="pl-rule" style={{ background: "var(--pl-paper)" }}>
        <div className="pl-container pl-section flex flex-col gap-8">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="pl-kicker">Exam temperament</span>
            <h2
              className="pl-display"
              style={{ margin: 0, fontSize: "clamp(1.75rem, 3.2vw, 2.5rem)" }}
            >
              3 habits that separate top scorers.
            </h2>
            <p className="pl-body" style={{ margin: 0, fontSize: "0.95rem" }}>
              Pair your 1-on-1 classes with these proven preparation habits to maximize your score.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {PREP_TIPS.map((tip, i) => (
              <div
                key={tip.title}
                className="pl-card p-6 flex flex-col gap-2.5"
                style={{ background: "var(--pl-mist)" }}
              >
                <span
                  className="pl-kicker"
                  style={{ color: "var(--pl-honey-deep)" }}
                >
                  Habit 0{i + 1}
                </span>
                <h3
                  className="pl-display"
                  style={{ margin: 0, fontSize: "1.25rem" }}
                >
                  {tip.title}
                </h3>
                <p className="pl-body" style={{ margin: 0, fontSize: "0.9rem" }}>
                  {tip.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Closing CTA — matches landing ClosingCta.tsx */}
      <section style={{ paddingBottom: "clamp(72px, 9vw, 128px)" }}>
        <div className="pl-container">
          <div
            style={{
              position: "relative",
              borderRadius: 24,
              overflow: "hidden",
              textAlign: "center",
              boxShadow: "0 8px 40px rgba(35,28,38,0.1)",
            }}
          >
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                inset: 0,
                backgroundImage: "url(/bg-paint-peach.webp)",
                backgroundSize: "cover",
                backgroundPosition: "center",
                opacity: 0.55,
                zIndex: 0,
              }}
            />
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                inset: 0,
                background: "rgba(255,251,245,0.52)",
                zIndex: 1,
              }}
            />
            <div
              style={{
                position: "relative",
                zIndex: 2,
                padding: "clamp(56px, 7vw, 100px) clamp(20px, 5vw, 60px)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 24,
              }}
            >
              <h2
                className="pl-display"
                style={{
                  margin: 0,
                  fontSize: "clamp(2rem, 4.4vw, 3.3rem)",
                  maxWidth: "18ch",
                  marginInline: "auto",
                }}
              >
                Not sure which exam prep plan you need?
              </h2>

              <p
                className="pl-body"
                style={{
                  margin: 0,
                  maxWidth: 520,
                  fontSize: "clamp(1rem, 1.8vw, 1.125rem)",
                }}
              >
                Browse verified exam mentors or book a free 1-on-1 demo class to get a
                personalized study roadmap.
              </p>

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 12,
                  justifyContent: "center",
                }}
              >
                <Link href="/find-tutor" className="pl-btn">
                  Find your tutor
                  <ArrowIcon />
                </Link>
                <Link href="/free-demo" className="pl-btn pl-btn-ghost">
                  Book free demo
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
