"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronRight,
  FileText,
  GraduationCap,
  Layers,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
} from "lucide-react";
import {
  PYQ_CATEGORIES,
  slugifyExam,
  type ExamPyqProfile,
} from "@/data/pyqsData";

interface PyqPageViewProps {
  profile: ExamPyqProfile;
}

const QUICK_JUMP_LINKS = [
  { label: "Exam Info", href: "#exam-highlights" },
  { label: "10-Year Papers", href: "#solved-papers" },
  { label: "Benefits", href: "#benefits" },
  { label: "Syllabus & Weightage", href: "#syllabus-weightage" },
  { label: "Practice", href: "/practice" },
  { label: "Flashcards", href: "/flashcards" },
];

const RELATED_RESOURCES = [
  {
    title: "1-on-1 Coaching",
    subtitle: "Live PYQ doubt solving",
    href: "/free-demo",
    icon: GraduationCap,
  },
  {
    title: "Practice Path",
    subtitle: "Adaptive topic drills",
    href: "/practice",
    icon: Sparkles,
  },
  {
    title: "Flashcards",
    subtitle: "Spaced repetition",
    href: "/flashcards",
    icon: Layers,
  },
  {
    title: "Quiz Arena",
    subtitle: "Timed MCQ practice",
    href: "/quiz",
    icon: BookOpen,
  },
  {
    title: "All Exams",
    subtitle: "80+ exam guides",
    href: "/exams",
    icon: FileText,
  },
];

export default function PyqPageView({ profile }: PyqPageViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>(profile.category);
  const [activeSubjectIdx, setActiveSubjectIdx] = useState<number>(0);
  const [helpfulVote, setHelpfulVote] = useState<"yes" | "no" | null>(null);

  const categoryNames = Object.keys(PYQ_CATEGORIES);
  const examsInSelectedCategory = PYQ_CATEGORIES[selectedCategory] || [];
  const siblingExams = PYQ_CATEGORIES[profile.category] || [];
  const activeWeightage = profile.weightage[activeSubjectIdx] || profile.weightage[0];

  const highlightRows: [string, string][] = [
    ["Name of the Examination", profile.name],
    ["Full Form", profile.fullForm],
    ["Conducting Body", profile.conductingBody],
    ["Mode", profile.mode],
    ["Subjects", profile.subjects],
    ["Time Limit", profile.timeLimit],
    ["Total Questions", profile.totalQuestions],
    ["Question Pattern", profile.questionPattern],
    ["Maximum Marks", profile.totalMarks],
    ["Marks per Question", profile.marksPerQuestion],
    ["Negative Marking", profile.negativeMarking],
    ["Courses / Purpose", profile.coursesOffered],
  ];

  return (
    <main
      className="pl flex-1"
      style={{
        background: "var(--pl-paper)",
        minHeight: "100vh",
      }}
    >
      {/* Top Breadcrumb + Header */}
      <section
        style={{
          paddingTop: "clamp(92px, 10vw, 124px)",
          paddingBottom: "clamp(24px, 3vw, 36px)",
          borderBottom: "1px solid var(--pl-line)",
          background: "var(--pl-paper)",
        }}
      >
        <div className="pl-container flex flex-col gap-5">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs"
            style={{ color: "var(--pl-ink-faint)" }}
          >
            <Link href="/" style={{ color: "var(--pl-ink-faint)", textDecoration: "none" }}>
              Home
            </Link>
            <ChevronRight size={12} aria-hidden="true" />
            <Link href="/pyqs" style={{ color: "var(--pl-ink-faint)", textDecoration: "none" }}>
              Previous Year Question Paper
            </Link>
            <ChevronRight size={12} aria-hidden="true" />
            <span style={{ color: "var(--pl-ink)", fontWeight: 500 }}>
              {profile.name} Last 10 Years Question Papers
            </span>
          </nav>

          {/* Category & Title */}
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-2">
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
                {profile.category} · PYQ Archive
              </span>
            </div>

            <h1
              className="pl-display"
              style={{
                margin: 0,
                fontSize: "clamp(1.85rem, 4vw, 3.1rem)",
                lineHeight: 1.08,
              }}
            >
              {profile.name} Last 10 Years Question Papers
            </h1>
          </div>

          {/* Quick Jump Sub-Navigation Strip (matches video sub-nav) */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <Link
              href="/free-demo"
              className="pl-btn pl-btn-honey"
              style={{ padding: "8px 16px", fontSize: "0.8125rem" }}
            >
              Book Online Demo
            </Link>
            {QUICK_JUMP_LINKS.map((item) =>
              item.href.startsWith("#") ? (
                <a
                  key={item.label}
                  href={item.href}
                  className="pl-btn pl-btn-ghost"
                  style={{ padding: "8px 14px", fontSize: "0.8125rem" }}
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  className="pl-btn pl-btn-ghost"
                  style={{ padding: "8px 14px", fontSize: "0.8125rem" }}
                >
                  {item.label}
                </Link>
              )
            )}
          </div>

          {/* All Exams Switcher Bar */}
          <div
            className="p-4 rounded-2xl"
            style={{
              background: "var(--pl-mist)",
              border: "1px solid var(--pl-line)",
            }}
          >
            <div className="flex flex-col gap-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="pl-kicker" style={{ fontSize: "0.6875rem" }}>
                  Browse PYQs by Exam Category
                </span>
                <span className="text-xs" style={{ color: "var(--pl-ink-soft)" }}>
                  Select any exam to view its 10-year papers &amp; chapter weightage
                </span>
              </div>

              {/* Category Pills */}
              <div className="flex flex-wrap gap-1.5">
                {categoryNames.map((cat) => {
                  const active = cat === selectedCategory;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      style={{
                        padding: "6px 12px",
                        borderRadius: 999,
                        fontSize: "0.78rem",
                        fontWeight: active ? 600 : 500,
                        cursor: "pointer",
                        border: active
                          ? "1px solid var(--pl-ink)"
                          : "1px solid var(--pl-line)",
                        background: active ? "var(--pl-ink)" : "var(--pl-paper)",
                        color: active ? "var(--pl-paper)" : "var(--pl-ink-soft)",
                        transition: "all 0.15s ease",
                      }}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              {/* Exam Links inside Selected Category */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {examsInSelectedCategory.map((exam) => {
                  const isCurrent = exam === profile.name;
                  return (
                    <Link
                      key={exam}
                      href={`/pyqs/${slugifyExam(exam)}`}
                      style={{
                        padding: "5px 11px",
                        borderRadius: 8,
                        fontSize: "0.78rem",
                        fontWeight: isCurrent ? 600 : 500,
                        textDecoration: "none",
                        border: isCurrent
                          ? "1px solid var(--pl-honey-deep)"
                          : "1px solid var(--pl-line)",
                        background: isCurrent
                          ? "var(--pl-honey-soft)"
                          : "var(--pl-paper)",
                        color: "var(--pl-ink)",
                      }}
                    >
                      {exam}
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main 2-Column Content */}
      <section className="pl-container" style={{ paddingBlock: "clamp(28px, 4vw, 48px)" }}>
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_310px] gap-8 items-start">
          {/* LEFT MAIN COLUMN */}
          <div className="flex flex-col gap-8 min-w-0">
            {/* 1. Hero Promo Banner */}
            <div
              className="rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5"
              style={{
                background: "var(--pl-ink)",
                color: "var(--pl-paper)",
                border: "1px solid var(--pl-ink)",
              }}
            >
              <div className="flex flex-col gap-2 max-w-xl">
                <span
                  className="pl-kicker"
                  style={{ color: "var(--pl-honey)", fontSize: "0.7rem" }}
                >
                  HomeGuru 1-on-1 Exam Mastery
                </span>
                <h2
                  className="pl-display"
                  style={{
                    margin: 0,
                    color: "var(--pl-paper)",
                    fontSize: "clamp(1.35rem, 2.5vw, 1.85rem)",
                  }}
                >
                  {profile.name} PYQ Mastery &amp; Guided Test Series
                </h2>
                <p
                  className="m-0 text-sm"
                  style={{ color: "rgba(255,255,255,0.78)", lineHeight: 1.6 }}
                >
                  Solve the last 10 years of {profile.name} papers with a dedicated 1-on-1 mentor
                  who reviews every mistake and builds your speed.
                </p>
              </div>
              <Link
                href="/free-demo"
                className="pl-btn pl-btn-honey shrink-0"
                style={{ justifyContent: "center" }}
              >
                Book Free Demo
                <ArrowRight size={15} />
              </Link>
            </div>

            {/* 2. Latest Updates Card */}
            <div
              className="pl-card p-5 sm:p-6 flex flex-col gap-3"
              style={{ background: "var(--pl-mist)" }}
            >
              <div className="flex items-center gap-2">
                <Calendar size={16} style={{ color: "var(--pl-honey-deep)" }} />
                <h3
                  className="m-0 text-base font-semibold"
                  style={{ color: "var(--pl-ink)" }}
                >
                  Latest Updates
                </h3>
              </div>
              <ul className="m-0 p-0 list-none flex flex-col gap-2.5">
                {profile.latestUpdates.map((item) => (
                  <li key={item.label} className="text-sm leading-relaxed">
                    <Link
                      href={item.href}
                      style={{
                        color: "var(--pl-ink)",
                        fontWeight: 600,
                        textDecoration: "underline",
                        textDecorationColor: "var(--pl-honey-deep)",
                        textUnderlineOffset: "3px",
                      }}
                    >
                      {item.label}:
                    </Link>{" "}
                    <span style={{ color: "var(--pl-ink-soft)" }}>{item.detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 3. Main Intro Section */}
            <article className="flex flex-col gap-4">
              <h2
                className="pl-display"
                style={{
                  margin: 0,
                  fontSize: "clamp(1.45rem, 2.6vw, 2rem)",
                }}
              >
                {profile.name} Last 10 Years Question Papers With Solutions PDF Download
              </h2>
              <p className="pl-body m-0 text-[0.975rem]">{profile.introLead}</p>
              <p className="pl-body m-0 text-[0.975rem]">{profile.introDetail}</p>

              {/* Callout Strip */}
              <div
                className="rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                style={{
                  background: "var(--pl-honey-soft)",
                  border: "1px solid rgba(217, 145, 30, 0.35)",
                }}
              >
                <p className="m-0 text-sm font-medium" style={{ color: "var(--pl-ink)" }}>
                  <span style={{ color: "var(--pl-honey-deep)", fontWeight: 700 }}>
                    Don&apos;t Miss Out:
                  </span>{" "}
                  {profile.calloutText}
                </p>
                <Link
                  href="/free-demo"
                  className="pl-btn-link shrink-0"
                  style={{ fontSize: "0.85rem" }}
                >
                  Get Free Plan →
                </Link>
              </div>
            </article>

            {/* 4. Related Courses & Study Tools */}
            <div className="flex flex-col gap-3">
              <h3
                className="m-0 text-base font-semibold"
                style={{ color: "var(--pl-ink)" }}
              >
                Related Courses &amp; Practice Tools
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                {RELATED_RESOURCES.map((res) => {
                  const Icon = res.icon;
                  return (
                    <Link
                      key={res.title}
                      href={res.href}
                      className="pl-card p-3.5 flex flex-col items-start gap-2 text-left"
                      style={{ textDecoration: "none" }}
                    >
                      <div
                        className="w-9 h-9 rounded-lg flex items-center justify-center"
                        style={{
                          background: "var(--pl-honey-soft)",
                          color: "var(--pl-honey-deep)",
                        }}
                      >
                        <Icon size={18} />
                      </div>
                      <div>
                        <div
                          className="text-sm font-semibold"
                          style={{ color: "var(--pl-ink)" }}
                        >
                          {res.title}
                        </div>
                        <div
                          className="text-xs"
                          style={{ color: "var(--pl-ink-faint)" }}
                        >
                          {res.subtitle}
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* 5. Book Your Free Demo Session Banner */}
            <div
              className="pl-card p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              style={{ background: "var(--pl-mist)" }}
            >
              <div className="flex flex-col gap-1">
                <span className="pl-kicker" style={{ fontSize: "0.68rem" }}>
                  1-on-1 Live Guidance
                </span>
                <h3
                  className="m-0 text-lg font-semibold"
                  style={{ color: "var(--pl-ink)" }}
                >
                  Book Your Free {profile.name} Demo Session
                </h3>
                <p className="m-0 text-sm" style={{ color: "var(--pl-ink-soft)" }}>
                  Get a personalized PYQ error analysis and score-improvement plan from an
                  expert tutor.
                </p>
              </div>
              <Link href="/free-demo" className="pl-btn shrink-0">
                Book free session
                <ArrowRight size={15} />
              </Link>
            </div>

            {/* 6. Key Highlights Table */}
            <section id="exam-highlights" className="flex flex-col gap-4 scroll-mt-24">
              <h2
                className="pl-display"
                style={{ margin: 0, fontSize: "clamp(1.4rem, 2.5vw, 1.9rem)" }}
              >
                Key Highlights of {profile.name} Exam Paper
              </h2>
              <div
                className="rounded-2xl overflow-hidden"
                style={{ border: "1px solid var(--pl-line)" }}
              >
                <table className="w-full border-collapse text-sm">
                  <tbody>
                    {highlightRows.map(([label, value], idx) => (
                      <tr
                        key={label}
                        style={{
                          background:
                            idx % 2 === 0 ? "var(--pl-paper)" : "var(--pl-mist)",
                          borderBottom:
                            idx === highlightRows.length - 1
                              ? "none"
                              : "1px solid var(--pl-line)",
                        }}
                      >
                        <th
                          scope="row"
                          className="text-left font-semibold px-4 py-3 w-[38%] sm:w-[34%] align-top"
                          style={{
                            color: "var(--pl-ink)",
                            borderRight: "1px solid var(--pl-line)",
                          }}
                        >
                          {label}
                        </th>
                        <td
                          className="px-4 py-3 align-top"
                          style={{ color: "var(--pl-ink-soft)" }}
                        >
                          {value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* 7. Last 10 Years Solved Papers List */}
            <section id="solved-papers" className="flex flex-col gap-4 scroll-mt-24">
              <div className="flex flex-col gap-1">
                <h2
                  className="pl-display"
                  style={{ margin: 0, fontSize: "clamp(1.4rem, 2.5vw, 1.9rem)" }}
                >
                  {profile.name} Last 10 Years Solved Papers
                </h2>
                <p className="pl-body m-0 text-sm">
                  Explore year-wise {profile.name} question papers with solutions, or book a
                  1-on-1 walkthrough for any paper.
                </p>
              </div>

              <div
                className="rounded-2xl overflow-hidden"
                style={{ border: "1px solid var(--pl-line)" }}
              >
                {profile.papers.map((paper, idx) => (
                  <div
                    key={paper.year}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-4 py-3.5"
                    style={{
                      background:
                        idx % 2 === 0 ? "var(--pl-paper)" : "var(--pl-mist)",
                      borderBottom:
                        idx === profile.papers.length - 1
                          ? "none"
                          : "1px solid var(--pl-line)",
                    }}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className="px-2.5 py-1 rounded-md text-xs font-semibold shrink-0"
                        style={{
                          background: "var(--pl-honey-soft)",
                          color: "var(--pl-ink)",
                          border: "1px solid rgba(217, 145, 30, 0.3)",
                        }}
                      >
                        {paper.year}
                      </span>
                      <div className="min-w-0">
                        <div
                          className="text-sm font-medium truncate"
                          style={{ color: "var(--pl-ink)" }}
                        >
                          {paper.title}
                        </div>
                        <div
                          className="text-xs"
                          style={{ color: "var(--pl-ink-faint)" }}
                        >
                          {paper.sessions}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <Link
                        href="/practice"
                        className="pl-btn-link"
                        style={{ fontSize: "0.8rem" }}
                      >
                        Practice
                      </Link>
                      <Link
                        href="/free-demo"
                        className="pl-btn pl-btn-ghost"
                        style={{ padding: "6px 12px", fontSize: "0.78rem" }}
                      >
                        1-on-1 Review
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 8. Benefits of Solving Last 10 Years Question Papers */}
            <section id="benefits" className="flex flex-col gap-3 scroll-mt-24">
              <h2
                className="pl-display"
                style={{ margin: 0, fontSize: "clamp(1.4rem, 2.5vw, 1.9rem)" }}
              >
                Benefits of Solving Last 10 Years {profile.name} Question Papers
              </h2>
              <p className="pl-body m-0 text-sm">
                Following are some of the key benefits you get from solving the last 10 years{" "}
                {profile.name} question papers:
              </p>
              <ul className="m-0 p-0 list-none flex flex-col gap-2.5 pt-1">
                {profile.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2.5 text-sm">
                    <CheckCircle2
                      size={17}
                      className="shrink-0 mt-0.5"
                      style={{ color: "var(--pl-honey-deep)" }}
                    />
                    <span className="pl-body">{benefit}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* 9. Syllabus with Chapter-wise Weightage */}
            {profile.weightage.length > 0 && (
              <section id="syllabus-weightage" className="flex flex-col gap-4 scroll-mt-24">
                <div className="flex flex-col gap-1">
                  <h2
                    className="pl-display"
                    style={{ margin: 0, fontSize: "clamp(1.4rem, 2.5vw, 1.9rem)" }}
                  >
                    {profile.name} Syllabus with Chapter-wise Weightage
                  </h2>
                  <p className="pl-body m-0 text-sm">
                    The tables below show the {profile.name} chapter-wise and section-wise
                    weightage based on recent paper trends.
                  </p>
                </div>

                {/* Subject Tabs if multiple subjects */}
                {profile.weightage.length > 1 && (
                  <div className="flex flex-wrap gap-2">
                    {profile.weightage.map((subj, idx) => {
                      const active = idx === activeSubjectIdx;
                      return (
                        <button
                          key={subj.subject}
                          type="button"
                          onClick={() => setActiveSubjectIdx(idx)}
                          className={active ? "pl-btn" : "pl-btn pl-btn-ghost"}
                          style={{ padding: "8px 16px", fontSize: "0.82rem" }}
                        >
                          {subj.subject}
                        </button>
                      );
                    })}
                  </div>
                )}

                {activeWeightage && (
                  <div className="flex flex-col gap-2">
                    <h3
                      className="m-0 text-base font-semibold"
                      style={{ color: "var(--pl-ink)" }}
                    >
                      {activeWeightage.subject} Chapter-wise Weightage for {profile.name}
                    </h3>
                    <div
                      className="rounded-2xl overflow-hidden"
                      style={{ border: "1px solid var(--pl-line)" }}
                    >
                      <table className="w-full border-collapse text-sm">
                        <thead>
                          <tr
                            style={{
                              background: "var(--pl-mist)",
                              borderBottom: "1px solid var(--pl-line)",
                            }}
                          >
                            <th
                              scope="col"
                              className="text-left font-semibold px-4 py-3"
                              style={{ color: "var(--pl-ink)" }}
                            >
                              Topic / Chapter
                            </th>
                            <th
                              scope="col"
                              className="text-center font-semibold px-4 py-3 w-32"
                              style={{ color: "var(--pl-ink)" }}
                            >
                              Number of Questions
                            </th>
                            <th
                              scope="col"
                              className="text-center font-semibold px-4 py-3 w-28"
                              style={{ color: "var(--pl-ink)" }}
                            >
                              Marks Allotted
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {activeWeightage.chapters.map((row, idx) => (
                            <tr
                              key={row.topic}
                              style={{
                                background:
                                  idx % 2 === 0 ? "var(--pl-paper)" : "var(--pl-mist)",
                                borderBottom:
                                  idx === activeWeightage.chapters.length - 1
                                    ? "none"
                                    : "1px solid var(--pl-line)",
                              }}
                            >
                              <td
                                className="px-4 py-2.5 font-medium"
                                style={{ color: "var(--pl-ink)" }}
                              >
                                {row.topic}
                              </td>
                              <td
                                className="px-4 py-2.5 text-center"
                                style={{ color: "var(--pl-ink-soft)" }}
                              >
                                {row.questions}
                              </td>
                              <td
                                className="px-4 py-2.5 text-center font-medium"
                                style={{ color: "var(--pl-ink)" }}
                              >
                                {row.marks}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </section>
            )}

            {/* 10. Conclusion + Helpful Feedback */}
            <section
              className="pl-card p-6 flex flex-col gap-4"
              style={{ background: "var(--pl-mist)" }}
            >
              <div className="flex flex-col gap-2">
                <h2
                  className="pl-display"
                  style={{ margin: 0, fontSize: "clamp(1.3rem, 2.2vw, 1.65rem)" }}
                >
                  Conclusion
                </h2>
                <p className="pl-body m-0 text-sm">{profile.conclusion}</p>
              </div>

              <div
                className="flex flex-wrap items-center justify-between gap-4 pt-3"
                style={{ borderTop: "1px solid var(--pl-line)" }}
              >
                <div className="flex items-center gap-2 text-xs" style={{ color: "var(--pl-ink-soft)" }}>
                  <span>Is this page helpful?</span>
                  <button
                    type="button"
                    aria-label="Yes, helpful"
                    onClick={() => setHelpfulVote("yes")}
                    className="p-1.5 rounded-lg cursor-pointer"
                    style={{
                      border: "1px solid var(--pl-line)",
                      background:
                        helpfulVote === "yes" ? "var(--pl-honey-soft)" : "var(--pl-paper)",
                      color: "var(--pl-ink)",
                    }}
                  >
                    <ThumbsUp size={14} />
                  </button>
                  <button
                    type="button"
                    aria-label="No, not helpful"
                    onClick={() => setHelpfulVote("no")}
                    className="p-1.5 rounded-lg cursor-pointer"
                    style={{
                      border: "1px solid var(--pl-line)",
                      background:
                        helpfulVote === "no" ? "var(--pl-honey-soft)" : "var(--pl-paper)",
                      color: "var(--pl-ink)",
                    }}
                  >
                    <ThumbsDown size={14} />
                  </button>
                  {helpfulVote && (
                    <span className="font-medium" style={{ color: "var(--pl-honey-deep)" }}>
                      Thanks for your feedback!
                    </span>
                  )}
                </div>

                <Link
                  href="/free-demo"
                  className="pl-btn"
                  style={{ padding: "9px 18px", fontSize: "0.82rem" }}
                >
                  Book 1-on-1 Tutor
                  <ArrowRight size={14} />
                </Link>
              </div>
            </section>
          </div>

          {/* RIGHT STICKY SIDEBAR */}
          <aside className="flex flex-col gap-5 lg:sticky lg:top-24">
            {/* Sidebar Promo Card */}
            <div
              className="rounded-2xl p-5 flex flex-col gap-3"
              style={{
                background: "var(--pl-ink)",
                color: "var(--pl-paper)",
              }}
            >
              <span
                className="pl-kicker"
                style={{ color: "var(--pl-honey)", fontSize: "0.65rem" }}
              >
                Personalized Prep
              </span>
              <h3
                className="pl-display m-0"
                style={{ color: "var(--pl-paper)", fontSize: "1.3rem", lineHeight: 1.15 }}
              >
                Master {profile.name} PYQs 1-on-1
              </h3>
              <p
                className="m-0 text-xs leading-relaxed"
                style={{ color: "rgba(255,255,255,0.78)" }}
              >
                Stuck on past paper questions? Get a verified HomeGuru tutor to solve papers
                with you live. Classes start at ₹199/hr.
              </p>
              <Link
                href="/free-demo"
                className="pl-btn pl-btn-honey w-full"
                style={{ justifyContent: "center", padding: "10px 16px", fontSize: "0.84rem" }}
              >
                Book Free Demo
                <ArrowRight size={14} />
              </Link>
            </div>

            {/* "[Exam] students also check" Card */}
            <div
              className="pl-card p-5 flex flex-col gap-3"
              style={{ background: "var(--pl-paper)" }}
            >
              <h3
                className="m-0 text-sm font-semibold"
                style={{ color: "var(--pl-ink)" }}
              >
                {profile.name} students also check
              </h3>
              <ul className="m-0 p-0 list-none flex flex-col gap-1.5">
                {[
                  { label: `${profile.name} Overview & Highlights`, href: "#exam-highlights" },
                  { label: `${profile.name} 10-Year Question Papers`, href: "#solved-papers" },
                  { label: `${profile.name} Syllabus & Weightage`, href: "#syllabus-weightage" },
                  { label: `${profile.name} Preparation Benefits`, href: "#benefits" },
                  { label: "Interactive Practice Path", href: "/practice" },
                  { label: "Spaced-Repetition Flashcards", href: "/flashcards" },
                  { label: "Study Timetable Builder", href: "/study-timetable" },
                  { label: "All Competitive Exams", href: "/exams" },
                ].map((link) => (
                  <li key={link.label}>
                    {link.href.startsWith("#") ? (
                      <a
                        href={link.href}
                        className="flex items-center justify-between py-1.5 text-xs font-medium transition-colors"
                        style={{
                          color: "var(--pl-ink-soft)",
                          textDecoration: "none",
                          borderBottom: "1px solid var(--pl-line)",
                        }}
                      >
                        <span>{link.label}</span>
                        <ChevronRight size={12} style={{ color: "var(--pl-ink-faint)" }} />
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="flex items-center justify-between py-1.5 text-xs font-medium transition-colors"
                        style={{
                          color: "var(--pl-ink-soft)",
                          textDecoration: "none",
                          borderBottom: "1px solid var(--pl-line)",
                        }}
                      >
                        <span>{link.label}</span>
                        <ChevronRight size={12} style={{ color: "var(--pl-ink-faint)" }} />
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* Sibling Exams in Category */}
            <div
              className="pl-card p-5 flex flex-col gap-3"
              style={{ background: "var(--pl-mist)" }}
            >
              <h3
                className="m-0 text-sm font-semibold"
                style={{ color: "var(--pl-ink)" }}
              >
                More {profile.category} PYQs
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {siblingExams.map((exam) => {
                  const active = exam === profile.name;
                  return (
                    <Link
                      key={exam}
                      href={`/pyqs/${slugifyExam(exam)}`}
                      style={{
                        padding: "5px 10px",
                        borderRadius: 8,
                        fontSize: "0.75rem",
                        fontWeight: active ? 600 : 500,
                        textDecoration: "none",
                        background: active ? "var(--pl-honey-soft)" : "var(--pl-paper)",
                        border: active
                          ? "1px solid var(--pl-honey-deep)"
                          : "1px solid var(--pl-line)",
                        color: "var(--pl-ink)",
                      }}
                    >
                      {exam}
                    </Link>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
