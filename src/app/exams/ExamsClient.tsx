"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Clock,
  Compass,
  FileCheck2,
  Sparkles,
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
  image: string;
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
    image:
      "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=900&q=80",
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
    image:
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=80",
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
    image:
      "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=900&q=80",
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
    image:
      "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=900&q=80",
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
    image:
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=900&q=80",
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
    image:
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=900&q=80",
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
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80",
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
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80",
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
    n: "01",
    title: "Follow the 70 / 30 rule",
    desc: "Spend 30% of your study time learning concepts and 70% solving questions, reviewing mistakes, and taking timed tests.",
  },
  {
    n: "02",
    title: "Keep a mistake notebook",
    desc: "Log every wrong or guessed question — noting whether it was a concept gap, silly error, or time crunch — and review it weekly.",
  },
  {
    n: "03",
    title: "Simulate real exam conditions",
    desc: "Take mocks in the exact time slot of your actual exam without distractions so your brain adapts to peak focus.",
  },
];

const EXAM_FAQS = [
  {
    q: "How do I get started with 1-on-1 exam coaching on HomeGuru?",
    a: "Pick your target exam above and book a free 30-minute demo class. We match you with a verified subject specialist within 24 hours based on your syllabus, board, and target timeline.",
  },
  {
    q: "Are previous-year question papers (PYQs) included in the prep?",
    a: "Yes. Every exam track pairs live 1-on-1 mentoring with our 10-year PYQ archive, chapter-wise weightage guides, and GuruAI spaced-repetition flashcards.",
  },
  {
    q: "Can I focus on only one weak subject (like Physics or Quant) instead of a full bundle?",
    a: "Absolutely. You can book dedicated 1-on-1 sessions for a single subject or multiple subjects with flexible pay-per-session plans and zero annual lock-in.",
  },
  {
    q: "What if I want to switch my exam mentor later?",
    a: "You can switch to another verified mentor anytime for free until you find the exact teaching style that clicks for you.",
  },
];

export default function ExamsClient() {
  const [selectedCategory, setSelectedCategory] = useState<ExamCategory>("All");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const visibleExams =
    selectedCategory === "All"
      ? EXAMS
      : EXAMS.filter((exam) => exam.category === selectedCategory);

  return (
    <div
      className="w-full overflow-x-hidden"
      style={{
        background: "var(--pl-paper, #ffffff)",
        color: "var(--pl-ink, #231c26)",
      }}
    >
      {/* 1. SPLIT HERO (Teachable /partners layout) */}
      <section
        style={{
          paddingTop: "clamp(100px, 10vw, 132px)",
          paddingBottom: "clamp(56px, 7vw, 92px)",
          background:
            "linear-gradient(135deg, #fdf1d8 0%, #f4f3f1 45%, #ffffff 100%)",
          borderBottom: "1px solid var(--pl-line, #e4e1dd)",
        }}
      >
        <div className="pl-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col items-start gap-5">
            <span className="pl-chip">
              <Sparkles
                className="w-3.5 h-3.5"
                style={{ color: "var(--pl-honey-deep, #d9911e)" }}
              />
              Competitive Exam Prep · 1-on-1
            </span>

            <h1
              className="pl-display m-0"
              style={{
                fontSize: "clamp(2.25rem, 4.8vw, 3.85rem)",
                lineHeight: 1.05,
                letterSpacing: "-0.03em",
              }}
            >
              It pays to prepare 1-on-1 with HomeGuru
            </h1>

            <p
              className="pl-body m-0"
              style={{
                fontSize: "clamp(1rem, 1.5vw, 1.125rem)",
                maxWidth: "48ch",
              }}
            >
              Crack JEE, NEET UG, UPSC, CLAT, SAT, IELTS, GATE, and CAT with
              dedicated exam mentors, custom study roadmaps, and 10-year PYQ
              mastery.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link href="/free-demo" className="pl-btn pl-btn-honey">
                Book a free demo
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/pyqs" className="pl-btn pl-btn-ghost">
                Explore 10-year PYQs
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div
              className="rounded-3xl overflow-hidden relative"
              style={{
                border: "1px solid var(--pl-line, #e4e1dd)",
                boxShadow: "0 24px 60px rgba(35, 28, 38, 0.12)",
                background: "var(--pl-paper, #ffffff)",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80"
                alt="Students preparing for competitive exams with a mentor"
                className="w-full object-cover"
                style={{ height: "clamp(280px, 34vw, 400px)", display: "block" }}
              />
              <div
                className="flex flex-wrap items-center justify-between gap-3 px-6 py-4"
                style={{
                  background: "var(--pl-paper, #ffffff)",
                  borderTop: "1px solid var(--pl-line, #e4e1dd)",
                }}
              >
                <div>
                  <div
                    className="text-sm font-semibold"
                    style={{ color: "var(--pl-ink, #231c26)" }}
                  >
                    80+ Competitive Exam Tracks
                  </div>
                  <div className="text-xs" style={{ color: "var(--pl-ink-faint, #8c8591)" }}>
                    Live 1-on-1 doubt solving &amp; mock review
                  </div>
                </div>
                <span
                  className="px-3 py-1 rounded-full text-xs font-semibold"
                  style={{
                    background: "var(--pl-honey-soft, #fdf1d8)",
                    color: "var(--pl-ink, #231c26)",
                    border: "1px solid rgba(217, 145, 30, 0.3)",
                  }}
                >
                  ★ 4.9/5 Student Rating
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. DARK INK FEATURE SECTION (Teachable "How affiliates earn more" dark contrast block) */}
      <section
        style={{
          background: "var(--pl-ink, #231c26)",
          color: "var(--pl-paper, #ffffff)",
          paddingBlock: "clamp(64px, 8vw, 104px)",
        }}
      >
        <div className="pl-container flex flex-col gap-12">
          <div className="max-w-2xl">
            <p
              className="m-0 mb-2 text-xs font-semibold uppercase tracking-widest"
              style={{ color: "var(--pl-honey, #ffc565)" }}
            >
              The HomeGuru Exam Advantage
            </p>
            <h2
              className="pl-display m-0 mb-3 text-white"
              style={{ fontSize: "clamp(1.85rem, 3.6vw, 2.85rem)", lineHeight: 1.08 }}
            >
              How HomeGuru students score higher
            </h2>
            <p className="m-0 text-sm sm:text-base text-white/75 leading-relaxed">
              Instead of getting lost in 500-student batch lectures, every learner gets a
              structured diagnostic roadmap, live doubt resolution, and targeted PYQ
              drills.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PREP_PILLARS.map(({ n, icon: Icon, title, body }) => (
              <div
                key={n}
                className="rounded-2xl p-6 flex flex-col gap-4"
                style={{
                  background: "rgba(255, 255, 255, 0.05)",
                  border: "1px solid rgba(255, 255, 255, 0.12)",
                }}
              >
                <div className="flex items-center justify-between">
                  <span
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{
                      background: "rgba(255, 197, 101, 0.16)",
                      color: "var(--pl-honey, #ffc565)",
                    }}
                  >
                    <Icon className="w-5 h-5" />
                  </span>
                  <span
                    className="font-mono text-xs font-semibold"
                    style={{ color: "var(--pl-honey, #ffc565)" }}
                  >
                    {n}
                  </span>
                </div>
                <h3 className="pl-display m-0 text-xl font-normal text-white">
                  {title}
                </h3>
                <p className="m-0 text-sm text-white/75 leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. EXAM TRACKS DIRECTORY (Teachable "Who we're looking for" grid with web imagery) */}
      <section className="pl-container" style={{ paddingBlock: "clamp(64px, 8vw, 104px)" }}>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <p className="pl-kicker mb-2">Target Exams</p>
            <h2
              className="pl-display m-0 mb-2"
              style={{ fontSize: "clamp(1.85rem, 3.6vw, 2.75rem)", lineHeight: 1.08 }}
            >
              Who we coach &amp; what we cover
            </h2>
            <p className="pl-body m-0 text-[15px]">
              Filter by exam category and explore subject-specific 1-on-1 mentorship.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = cat === selectedCategory;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className="px-4 py-2 rounded-full text-xs sm:text-sm font-medium cursor-pointer transition-colors"
                  style={{
                    background: active
                      ? "var(--pl-ink, #231c26)"
                      : "var(--pl-mist, #f4f3f1)",
                    color: active
                      ? "var(--pl-paper, #ffffff)"
                      : "var(--pl-ink-soft, #5d5562)",
                    border: active
                      ? "1px solid var(--pl-ink, #231c26)"
                      : "1px solid var(--pl-line, #e4e1dd)",
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleExams.map((exam) => (
            <article
              key={exam.id}
              className="rounded-2xl overflow-hidden flex flex-col justify-between"
              style={{
                background: "var(--pl-paper, #ffffff)",
                border: "1px solid var(--pl-line, #e4e1dd)",
              }}
            >
              <div>
                <div className="h-44 overflow-hidden relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    loading="lazy"
                    decoding="async"
                    src={exam.image}
                    alt={exam.name}
                    className="w-full h-full object-cover"
                  />
                  <span
                    className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold"
                    style={{
                      background: "rgba(255, 255, 255, 0.94)",
                      color: "var(--pl-ink, #231c26)",
                      border: "1px solid var(--pl-line, #e4e1dd)",
                    }}
                  >
                    {exam.category}
                  </span>
                </div>

                <div className="p-6 flex flex-col gap-4">
                  <div>
                    <div
                      className="text-xs font-semibold uppercase tracking-wider mb-1"
                      style={{ color: "var(--pl-honey-deep, #d9911e)" }}
                    >
                      {exam.tagline}
                    </div>
                    <h3
                      className="pl-display m-0 text-2xl font-normal"
                      style={{ color: "var(--pl-ink, #231c26)" }}
                    >
                      {exam.name}
                    </h3>
                  </div>

                  <p
                    className="m-0 text-sm leading-relaxed"
                    style={{ color: "var(--pl-ink-soft, #5d5562)" }}
                  >
                    {exam.overview}
                  </p>

                  <ul className="m-0 p-0 list-none flex flex-col gap-2">
                    {exam.prepFocus.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-xs sm:text-sm"
                        style={{ color: "var(--pl-ink, #231c26)" }}
                      >
                        <CheckCircle2
                          className="w-4 h-4 shrink-0 mt-0.5"
                          style={{ color: "var(--pl-honey-deep, #d9911e)" }}
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div
                className="px-6 py-4 flex flex-wrap items-center justify-between gap-3"
                style={{
                  background: "var(--pl-mist, #f4f3f1)",
                  borderTop: "1px solid var(--pl-line, #e4e1dd)",
                }}
              >
                <div className="flex flex-wrap gap-1.5">
                  {exam.subjects.map((sub) => (
                    <Link
                      key={sub.href}
                      href={sub.href}
                      className="px-2.5 py-1 rounded-full text-xs font-medium"
                      style={{
                        textDecoration: "none",
                        background: "var(--pl-paper, #ffffff)",
                        color: "var(--pl-ink, #231c26)",
                        border: "1px solid var(--pl-line, #e4e1dd)",
                      }}
                    >
                      {sub.label}
                    </Link>
                  ))}
                </div>

                <Link
                  href="/free-demo"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold"
                  style={{
                    color: "var(--pl-ink, #231c26)",
                    textDecoration: "none",
                  }}
                >
                  Book free demo <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. READY TO START + 3 PREP TIPS (Teachable "Ready to become..." honey/mist section) */}
      <section
        style={{
          background: "var(--pl-honey-soft, #fdf1d8)",
          borderTop: "1px solid var(--pl-line, #e4e1dd)",
          borderBottom: "1px solid var(--pl-line, #e4e1dd)",
          paddingBlock: "clamp(64px, 8vw, 96px)",
        }}
      >
        <div className="pl-container flex flex-col gap-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-xl">
              <h2
                className="pl-display m-0 mb-2"
                style={{ fontSize: "clamp(1.85rem, 3.6vw, 2.75rem)", lineHeight: 1.08 }}
              >
                Ready to build a winning exam routine?
              </h2>
              <p className="pl-body m-0 text-[15px]">
                Three proven habits our top rankers follow alongside their 1-on-1 mentors.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link href="/free-demo" className="pl-btn">
                Book free 1-on-1 demo
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/pyqs" className="pl-btn pl-btn-ghost">
                Practice PYQs
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {PREP_TIPS.map((tip) => (
              <div
                key={tip.n}
                className="rounded-2xl p-6 flex flex-col gap-3"
                style={{
                  background: "var(--pl-paper, #ffffff)",
                  border: "1px solid var(--pl-line, #e4e1dd)",
                }}
              >
                <span
                  className="font-mono text-xs font-bold"
                  style={{ color: "var(--pl-honey-deep, #d9911e)" }}
                >
                  {tip.n}
                </span>
                <h3
                  className="pl-display m-0 text-xl font-normal"
                  style={{ color: "var(--pl-ink, #231c26)" }}
                >
                  {tip.title}
                </h3>
                <p
                  className="m-0 text-sm leading-relaxed"
                  style={{ color: "var(--pl-ink-soft, #5d5562)" }}
                >
                  {tip.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FAQ ACCORDION (Teachable "Frequently asked questions" section) */}
      <section className="pl-container max-w-3xl" style={{ paddingBlock: "clamp(64px, 8vw, 96px)" }}>
        <h2
          className="pl-display m-0 mb-8 text-center"
          style={{ fontSize: "clamp(1.75rem, 3.2vw, 2.4rem)", lineHeight: 1.12 }}
        >
          Frequently asked questions
        </h2>

        <div className="flex flex-col">
          {EXAM_FAQS.map((item, idx) => {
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
      </section>
    </div>
  );
}
