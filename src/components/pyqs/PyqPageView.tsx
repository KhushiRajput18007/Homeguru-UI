"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronRight,
  Download,
  Eye,
  Home,
  Link2,
  Share2,
  ThumbsDown,
  ThumbsUp,
  X,
} from "lucide-react";
import {
  PYQ_CATEGORIES,
  slugifyExam,
  type ExamPaperItem,
  type ExamPyqProfile,
} from "@/data/pyqsData";

interface PyqPageViewProps {
  profile: ExamPyqProfile;
}

const TOC_ITEMS = [
  { id: "exam-highlights", label: "Exam Overview & Highlights" },
  { id: "latest-updates", label: "Latest Updates & Notification" },
  { id: "solved-papers", label: "Last 10 Years Question Papers" },
  { id: "benefits", label: "Benefits of Solving PYQs" },
  { id: "syllabus-weightage", label: "Syllabus & Chapter-wise Weightage" },
  { id: "faqs", label: "Frequently Asked Questions" },
  { id: "conclusion", label: "Conclusion" },
];

export default function PyqPageView({ profile }: PyqPageViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>(profile.category);
  const [activeSubjectIdx, setActiveSubjectIdx] = useState<number>(0);
  const [helpfulVote, setHelpfulVote] = useState<"yes" | "no" | null>(null);
  const [tocOpen, setTocOpen] = useState<boolean>(true);
  const [activeTocId, setActiveTocId] = useState<string>("exam-highlights");
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [examBrowserOpen, setExamBrowserOpen] = useState<boolean>(false);

  const categoryNames = Object.keys(PYQ_CATEGORIES);
  const examsInSelectedCategory = PYQ_CATEGORIES[selectedCategory] || [];
  const siblingExams = PYQ_CATEGORIES[profile.category] || [];
  const activeWeightage = profile.weightage[activeSubjectIdx] || profile.weightage[0];

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      const pct = maxScroll > 0 ? Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100)) : 0;
      setScrollProgress(pct);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = TOC_ITEMS.map((item) => item.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0 || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible?.target?.id) {
          setActiveTocId(visible.target.id);
        }
      },
      { rootMargin: "-110px 0px -60% 0px", threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [profile.slug]);

  const handleCopyAnchor = (id?: string) => {
    if (typeof window === "undefined") return;
    const url = id
      ? `${window.location.origin}${window.location.pathname}#${id}`
      : window.location.href;
    navigator.clipboard?.writeText(url).catch(() => {});
    const key = id || "share";
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey(null), 1800);
  };

  const highlightRows: [string, string][] = [
    ["Name of the Examination", profile.name],
    ["Full Form", profile.fullForm],
    ["Conducting Body", profile.conductingBody],
    ["Mode of Exam", profile.mode],
    ["Subjects Covered", profile.subjects],
    ["Time Limit", profile.timeLimit],
    ["Total Questions", profile.totalQuestions],
    ["Question Pattern", profile.questionPattern],
    ["Maximum Marks", profile.totalMarks],
    ["Marks per Question", profile.marksPerQuestion],
    ["Negative Marking", profile.negativeMarking],
    ["Courses / Purpose", profile.coursesOffered],
  ];

  const faqs = [
    {
      q: `Where can I practice ${profile.name} last 10 years question papers with solutions?`,
      a: `You can explore year-wise ${profile.name} previous year question papers directly in the table above on HomeGuru. Each year entry links to interactive practice sets and 1-on-1 tutor walkthroughs.`,
    },
    {
      q: `How many years of ${profile.name} PYQs should I solve before the exam?`,
      a: `Solving at least the last 8 to 10 years of ${profile.name} papers gives you complete familiarity with recurring question patterns, difficulty trends, and time management under real exam conditions.`,
    },
    {
      q: `Are ${profile.name} chapter-wise weightage trends reliable for preparation?`,
      a: `Yes. Reviewing chapter-wise weightage helps you prioritize high-yield topics first while ensuring complete coverage of the ${profile.subjects} syllabus.`,
    },
    {
      q: `Can I get a 1-on-1 tutor to review my ${profile.name} mock and PYQ mistakes?`,
      a: `Yes! You can book a free 1-on-1 demo session on HomeGuru where a verified subject specialist reviews your solved papers, identifies conceptual gaps, and builds a personalized score-improvement plan.`,
    },
    {
      q: `What is the marking scheme for ${profile.name}?`,
      a: `${profile.name} carries ${profile.totalMarks} total marks (${profile.marksPerQuestion}) with ${profile.negativeMarking}.`,
    },
  ];

  const activeTocIndex = Math.max(
    0,
    TOC_ITEMS.findIndex((item) => item.id === activeTocId)
  );

  const featuredPaper = profile.papers[0];
  const [previewPaper, setPreviewPaper] = useState<ExamPaperItem | null>(null);

  const handleDownloadPaper = (paper: ExamPaperItem) => {
    const weightageHtml = profile.weightage
      .map(
        (sub) => `
          <h3>${sub.subject}</h3>
          <table>
            <thead><tr><th>Chapter / Topic</th><th>Questions</th><th>Marks</th></tr></thead>
            <tbody>
              ${sub.chapters
                .map((c) => `<tr><td>${c.topic}</td><td>${c.questions}</td><td>${c.marks}</td></tr>`)
                .join("")}
            </tbody>
          </table>
        `
      )
      .join("");

    const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>${paper.title} (${paper.year}) — HomeGuru</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; color: #181716; max-width: 820px; margin: 40px auto; padding: 0 20px; line-height: 1.55; }
    h1 { color: #1e3162; margin-bottom: 4px; }
    .meta { color: #f47523; font-weight: 600; margin-bottom: 20px; }
    .grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px 20px; background: #f9f8f6; padding: 16px; border-radius: 8px; margin-bottom: 24px; }
    table { width: 100%; border-collapse: collapse; margin-bottom: 20px; font-size: 14px; }
    th, td { border: 1px solid #e4e1dd; padding: 8px 10px; text-align: left; }
    th { background: #fff1e6; }
    .footer { margin-top: 32px; font-size: 12px; color: #6b6966; border-top: 1px solid #e4e1dd; padding-top: 12px; }
  </style>
</head>
<body>
  <h1>${paper.title}</h1>
  <div class="meta">${profile.name} (${profile.fullForm}) · Year ${paper.year} · ${paper.sessions}</div>
  <div class="grid">
    <div><strong>Conducting Body:</strong> ${profile.conductingBody}</div>
    <div><strong>Mode:</strong> ${profile.mode}</div>
    <div><strong>Duration:</strong> ${profile.timeLimit}</div>
    <div><strong>Total Questions:</strong> ${profile.totalQuestions}</div>
    <div><strong>Total Marks:</strong> ${profile.totalMarks}</div>
    <div><strong>Marking Scheme:</strong> ${profile.marksPerQuestion} (${profile.negativeMarking})</div>
  </div>
  <h2>Subjects &amp; Chapter-wise Weightage</h2>
  ${weightageHtml}
  <div class="footer">Generated by HomeGuru PYQs · Practice 1-on-1 with verified tutors at homeguru.in</div>
</body>
</html>`;

    const blob = new Blob([html], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${profile.slug}-${paper.year}-question-paper.html`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <main
      className="pl flex-1"
      style={{
        background: "var(--pl-paper, #ffffff)",
        color: "var(--pl-ink, #231c26)",
        minHeight: "100vh",
      }}
    >
      {/* Reading Progress Bar */}
      <div
        role="progressbar"
        aria-label="Reading progress"
        aria-valuenow={Math.round(scrollProgress)}
        aria-valuemin={0}
        aria-valuemax={100}
        style={{
          position: "fixed",
          top: "61px",
          left: 0,
          right: 0,
          height: "3px",
          background: "rgba(244, 117, 35, 0.14)",
          zIndex: 9999,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${scrollProgress}%`,
            background: "var(--pl-honey-deep, #f47523)",
            transition: "width 0.1s linear",
          }}
        />
      </div>

      {/* Hero / Header Banner */}
      <section
        style={{
          paddingTop: "clamp(88px, 9vw, 114px)",
          paddingBottom: "clamp(24px, 3.5vw, 36px)",
          background:
            "linear-gradient(135deg, #fff1e6 0%, #f4f3f1 55%, #ffffff 100%)",
          borderBottom: "1px solid var(--pl-line, #e4e1dd)",
        }}
      >
        <div className="max-w-[1140px] mx-auto px-4 sm:px-6 flex flex-col gap-4">
          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs font-medium"
            style={{ color: "var(--pl-ink-soft, #5d5562)" }}
          >
            <Link
              href="/"
              className="inline-flex items-center gap-1 transition-colors"
              style={{ color: "var(--pl-ink-soft, #5d5562)", textDecoration: "none" }}
            >
              <Home size={13} aria-hidden="true" />
              <span>Home</span>
            </Link>
            <ChevronRight size={13} aria-hidden="true" />
            <Link
              href="/pyqs"
              className="transition-colors"
              style={{ color: "var(--pl-ink-soft, #5d5562)", textDecoration: "none" }}
            >
              PYQs
            </Link>
            <ChevronRight size={13} aria-hidden="true" />
            <span className="uppercase tracking-wide text-[11px]">{profile.category}</span>
            <ChevronRight size={13} aria-hidden="true" />
            <span style={{ color: "var(--pl-ink, #231c26)", fontWeight: 600 }}>
              {profile.name} Previous Year Question Papers PDF With Solutions
            </span>
          </nav>

          {/* Bold H1 & 1-line Summary */}
          <div className="flex flex-col gap-2.5 max-w-4xl">
            <h1
              className="pl-display m-0 font-normal tracking-tight"
              style={{
                color: "var(--pl-ink, #231c26)",
                fontSize: "clamp(1.75rem, 3.4vw, 2.65rem)",
                lineHeight: 1.15,
              }}
            >
              {profile.name} Previous Year Question Papers PDF with Solutions (Last 10 Years)
            </h1>
            <p
              className="m-0 text-sm sm:text-[15px] leading-relaxed"
              style={{ color: "var(--pl-ink-soft, #5d5562)" }}
            >
              {profile.introLead}
            </p>
          </div>

          {/* Author & Action Row */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2.5">
                <div
                  aria-hidden="true"
                  className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
                  style={{
                    background: "var(--pl-ink, #231c26)",
                    color: "var(--pl-paper, #ffffff)",
                  }}
                >
                  HG
                </div>
                <span
                  className="text-xs sm:text-sm font-medium"
                  style={{ color: "var(--pl-ink-soft, #5d5562)" }}
                >
                  HomeGuru Academic Team{" "}
                  <span style={{ color: "var(--pl-ink-faint, #8c8591)" }} className="mx-1">
                    |
                  </span>{" "}
                  Verified {profile.category} Archive
                </span>
              </div>

              <Link
                href="/free-demo"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium transition-colors"
                style={{
                  textDecoration: "none",
                  background: "var(--pl-paper, #ffffff)",
                  border: "1px solid var(--pl-line, #e4e1dd)",
                  color: "var(--pl-ink, #231c26)",
                }}
              >
                <span
                  aria-hidden="true"
                  className="w-2 h-2 rounded-full inline-block"
                  style={{ background: "var(--pl-honey-deep, #f47523)" }}
                />
                1-on-1 PYQ Doubt Solving
              </Link>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setExamBrowserOpen((v) => !v)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer transition-colors"
                style={{
                  background: "var(--pl-paper, #ffffff)",
                  border: "1px solid var(--pl-line, #e4e1dd)",
                  color: "var(--pl-ink, #231c26)",
                }}
              >
                <span>Switch Exam ({profile.name})</span>
                <ChevronDown
                  size={14}
                  style={{
                    transform: examBrowserOpen ? "rotate(180deg)" : "rotate(0deg)",
                    transition: "transform 0.2s ease",
                  }}
                />
              </button>

              <button
                type="button"
                onClick={() => handleCopyAnchor()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer transition-colors"
                style={{
                  background: "var(--pl-paper, #ffffff)",
                  border: "1px solid var(--pl-line, #e4e1dd)",
                  color: "var(--pl-ink, #231c26)",
                }}
              >
                {copiedKey === "share" ? <Check size={13} /> : <Share2 size={13} />}
                <span>{copiedKey === "share" ? "Copied" : "Share"}</span>
              </button>
            </div>
          </div>

          {/* Collapsible Exam Switcher Drawer */}
          {examBrowserOpen && (
            <div
              className="mt-2 p-4 rounded-xl shadow-sm flex flex-col gap-3"
              style={{
                background: "var(--pl-paper, #ffffff)",
                border: "1px solid var(--pl-line, #e4e1dd)",
              }}
            >
              <div className="flex flex-wrap gap-1.5">
                {categoryNames.map((cat) => {
                  const active = cat === selectedCategory;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className="px-3 py-1 rounded-full text-xs font-semibold cursor-pointer transition-colors"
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
              <div className="flex flex-wrap gap-1.5">
                {examsInSelectedCategory.map((exam) => {
                  const isCurrent = exam === profile.name;
                  return (
                    <Link
                      key={exam}
                      href={`/pyqs/${slugifyExam(exam)}`}
                      className="px-2.5 py-1 rounded-md text-xs font-medium"
                      style={{
                        textDecoration: "none",
                        background: isCurrent
                          ? "var(--pl-honey-soft, #fff1e6)"
                          : "var(--pl-paper, #ffffff)",
                        color: "var(--pl-ink, #231c26)",
                        border: isCurrent
                          ? "1px solid var(--pl-honey-deep, #f47523)"
                          : "1px solid var(--pl-line, #e4e1dd)",
                        fontWeight: isCurrent ? 700 : 500,
                      }}
                    >
                      {exam}
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Main Two-Column Content */}
      <section className="max-w-[1140px] mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-7 items-start">
          {/* LEFT MAIN ARTICLE COLUMN */}
          <div className="flex-1 min-w-0 flex flex-col gap-8">
            {/* 1. Featured 16:9 Thumbnail Banner */}
            <div
              className="rounded-xl overflow-hidden p-6 sm:p-8 flex flex-col justify-between gap-5"
              style={{
                background:
                  "linear-gradient(135deg, #fff1e6 0%, #f4f3f1 60%, #ffffff 100%)",
                color: "var(--pl-ink, #231c26)",
                border: "1px solid var(--pl-line, #e4e1dd)",
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold"
                  style={{
                    background: "var(--pl-paper, #ffffff)",
                    color: "var(--pl-honey-deep, #f47523)",
                    border: "1px solid var(--pl-line, #e4e1dd)",
                  }}
                >
                  {profile.category} · Solved PYQ Archive
                </span>
                <span
                  className="text-xs font-medium"
                  style={{ color: "var(--pl-ink-soft, #5d5562)" }}
                >
                  {profile.conductingBody}
                </span>
              </div>

              <div className="flex flex-col gap-2">
                <h2
                  className="pl-display m-0 font-normal tracking-tight"
                  style={{
                    color: "var(--pl-ink, #231c26)",
                    fontSize: "clamp(1.4rem, 2.7vw, 2.1rem)",
                    lineHeight: 1.18,
                  }}
                >
                  {profile.name} Previous Year Question Papers{" "}
                  <span style={{ color: "var(--pl-honey-deep, #f47523)" }}>With Solutions</span>
                </h2>
                <p
                  className="m-0 text-xs sm:text-sm max-w-2xl"
                  style={{ color: "var(--pl-ink-soft, #5d5562)" }}
                >
                  {profile.totalQuestions} · {profile.totalMarks} · {profile.timeLimit} ·{" "}
                  {profile.mode}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/free-demo"
                  className="pl-btn pl-btn-honey"
                  style={{ textDecoration: "none" }}
                >
                  <span>Book Free 1-on-1 PYQ Demo</span>
                  <ArrowRight size={15} />
                </Link>
                <a
                  href="#solved-papers"
                  className="pl-btn pl-btn-ghost"
                  style={{ textDecoration: "none" }}
                >
                  View 10-Year Papers
                </a>
              </div>
            </div>

            {/* 2. Exam Overview Table (#exam-highlights) */}
            <section id="exam-highlights" className="scroll-mt-24 flex flex-col gap-3">
              <div className="flex items-center gap-2 group">
                <h2
                  className="pl-display m-0 text-xl sm:text-2xl font-normal"
                  style={{ color: "var(--pl-ink, #231c26)" }}
                >
                  {profile.name} Previous Year Question Papers Overview
                </h2>
                <button
                  type="button"
                  aria-label="Copy link to this section"
                  onClick={() => handleCopyAnchor("exam-highlights")}
                  className="p-1 rounded cursor-pointer transition-colors"
                  style={{ color: "var(--pl-ink-faint, #8c8591)" }}
                >
                  {copiedKey === "exam-highlights" ? <Check size={15} /> : <Link2 size={15} />}
                </button>
              </div>
              <p
                className="m-0 text-sm sm:text-[15px] leading-relaxed"
                style={{ color: "var(--pl-ink-soft, #5d5562)" }}
              >
                {profile.introDetail}
              </p>

              <div
                className="overflow-x-auto rounded-xl"
                style={{ border: "1px solid var(--pl-ink, #231c26)" }}
              >
                <table className="w-full border-collapse text-sm">
                  <thead>
                    <tr style={{ background: "var(--pl-honey-soft, #fff1e6)" }}>
                      <th
                        colSpan={2}
                        className="px-4 py-3 text-center font-bold"
                        style={{
                          color: "var(--pl-ink, #231c26)",
                          borderBottom: "1px solid var(--pl-line, #e4e1dd)",
                        }}
                      >
                        {profile.name} Previous Year Question Papers Overview
                      </th>
                    </tr>
                    <tr style={{ background: "var(--pl-mist, #f4f3f1)" }}>
                      <th
                        className="px-4 py-2.5 text-center font-bold w-[40%]"
                        style={{
                          color: "var(--pl-ink, #231c26)",
                          borderBottom: "1px solid var(--pl-line, #e4e1dd)",
                          borderRight: "1px solid var(--pl-line, #e4e1dd)",
                        }}
                      >
                        Detail
                      </th>
                      <th
                        className="px-4 py-2.5 text-center font-bold"
                        style={{
                          color: "var(--pl-ink, #231c26)",
                          borderBottom: "1px solid var(--pl-line, #e4e1dd)",
                        }}
                      >
                        Information
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {highlightRows.map(([label, value], idx) => (
                      <tr
                        key={label}
                        style={{
                          background:
                            idx % 2 === 0
                              ? "var(--pl-paper, #ffffff)"
                              : "var(--pl-mist, #f4f3f1)",
                        }}
                      >
                        <td
                          className="px-4 py-2.5 text-center font-semibold"
                          style={{
                            color: "var(--pl-ink, #231c26)",
                            borderTop: "1px solid var(--pl-line, #e4e1dd)",
                            borderRight: "1px solid var(--pl-line, #e4e1dd)",
                          }}
                        >
                          {label}
                        </td>
                        <td
                          className="px-4 py-2.5 text-center"
                          style={{
                            color: "var(--pl-ink-soft, #5d5562)",
                            borderTop: "1px solid var(--pl-line, #e4e1dd)",
                          }}
                        >
                          {value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="flex justify-center pt-2">
                <Link
                  href="/practice"
                  className="pl-btn"
                  style={{ textDecoration: "none" }}
                >
                  Explore {profile.name} Interactive Practice
                </Link>
              </div>
            </section>

            {/* 3. Latest Updates & Callout (#latest-updates) */}
            <section id="latest-updates" className="scroll-mt-24 flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <h2
                  className="pl-display m-0 text-xl sm:text-2xl font-normal"
                  style={{ color: "var(--pl-ink, #231c26)" }}
                >
                  {profile.name} Latest Updates &amp; Exam Alerts
                </h2>
                <button
                  type="button"
                  aria-label="Copy link to this section"
                  onClick={() => handleCopyAnchor("latest-updates")}
                  className="p-1 rounded cursor-pointer transition-colors"
                  style={{ color: "var(--pl-ink-faint, #8c8591)" }}
                >
                  {copiedKey === "latest-updates" ? <Check size={15} /> : <Link2 size={15} />}
                </button>
              </div>

              <ul
                className="m-0 pl-5 flex flex-col gap-2 text-sm sm:text-[15px]"
                style={{ color: "var(--pl-ink-soft, #5d5562)" }}
              >
                {profile.latestUpdates.map((item) => (
                  <li key={item.label} className="leading-relaxed">
                    <span
                      className="font-semibold"
                      style={{ color: "var(--pl-ink, #231c26)" }}
                    >
                      Access Here:{" "}
                    </span>
                    <Link
                      href={item.href}
                      className="font-semibold hover:underline"
                      style={{ color: "var(--pl-honey-deep, #f47523)" }}
                    >
                      {item.label}
                    </Link>{" "}
                    — {item.detail}
                  </li>
                ))}
              </ul>

              <p className="m-0 text-sm" style={{ color: "var(--pl-ink-soft, #5d5562)" }}>
                <span className="font-bold" style={{ color: "var(--pl-ink, #231c26)" }}>
                  Also Read:{" "}
                </span>
                <Link
                  href="/free-demo"
                  className="font-semibold hover:underline"
                  style={{ color: "var(--pl-honey-deep, #f47523)" }}
                >
                  {profile.calloutText}
                </Link>
              </p>
            </section>

            {/* 4. Featured Paper Card + 10-Year Solved Papers Table (#solved-papers) */}
            <section id="solved-papers" className="scroll-mt-24 flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <h2
                  className="pl-display m-0 text-xl sm:text-2xl font-normal"
                  style={{ color: "var(--pl-ink, #231c26)" }}
                >
                  {profile.name} Last 10 Years Question Papers With Solutions
                </h2>
                <button
                  type="button"
                  aria-label="Copy link to this section"
                  onClick={() => handleCopyAnchor("solved-papers")}
                  className="p-1 rounded cursor-pointer transition-colors"
                  style={{ color: "var(--pl-ink-faint, #8c8591)" }}
                >
                  {copiedKey === "solved-papers" ? <Check size={15} /> : <Link2 size={15} />}
                </button>
              </div>

              {/* Featured Practice Banner Card */}
              {featuredPaper && (
                <div
                  className="rounded-xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  style={{
                    background:
                      "radial-gradient(circle at 88% 50%, rgba(244, 117, 35, 0.16) 0%, transparent 45%), linear-gradient(120deg, #fff1e6 0%, #f4f3f1 65%, #ffffff 100%)",
                    border: "1px solid var(--pl-line, #e4e1dd)",
                  }}
                >
                  <div className="flex flex-col gap-1">
                    <h4
                      className="m-0 text-base sm:text-lg font-bold"
                      style={{ color: "var(--pl-ink, #231c26)" }}
                    >
                      {featuredPaper.title}
                    </h4>
                    <p
                      className="m-0 text-xs sm:text-sm"
                      style={{ color: "var(--pl-ink-soft, #5d5562)" }}
                    >
                      {featuredPaper.sessions} · Detailed Step-by-Step Solutions
                    </p>
                  </div>
                  <Link
                    href="/practice"
                    className="pl-btn pl-btn-honey shrink-0"
                    style={{ textDecoration: "none" }}
                  >
                    Practice Now
                  </Link>
                </div>
              )}

              {/* Year-wise Question Papers Table */}
              <div
                className="overflow-x-auto rounded-xl"
                style={{ border: "1px solid var(--pl-ink, #231c26)" }}
              >
                <table className="w-full border-collapse text-sm">
                  <thead>
                    <tr style={{ background: "var(--pl-honey-soft, #fff1e6)" }}>
                      <th
                        colSpan={3}
                        className="px-4 py-3 text-center font-bold"
                        style={{
                          color: "var(--pl-ink, #231c26)",
                          borderBottom: "1px solid var(--pl-line, #e4e1dd)",
                        }}
                      >
                        {profile.name} Last 10 Years Question Papers &amp; Solutions
                      </th>
                    </tr>
                    <tr style={{ background: "var(--pl-mist, #f4f3f1)" }}>
                      <th
                        className="px-4 py-2.5 text-center font-bold w-[20%]"
                        style={{
                          color: "var(--pl-ink, #231c26)",
                          borderBottom: "1px solid var(--pl-line, #e4e1dd)",
                          borderRight: "1px solid var(--pl-line, #e4e1dd)",
                        }}
                      >
                        Year
                      </th>
                      <th
                        className="px-4 py-2.5 text-center font-bold"
                        style={{
                          color: "var(--pl-ink, #231c26)",
                          borderBottom: "1px solid var(--pl-line, #e4e1dd)",
                          borderRight: "1px solid var(--pl-line, #e4e1dd)",
                        }}
                      >
                        Question Paper &amp; Sessions
                      </th>
                      <th
                        className="px-4 py-2.5 text-center font-bold w-[32%]"
                        style={{
                          color: "var(--pl-ink, #231c26)",
                          borderBottom: "1px solid var(--pl-line, #e4e1dd)",
                        }}
                      >
                        View / Download Paper
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {profile.papers.map((paper, idx) => (
                      <tr
                        key={paper.year}
                        style={{
                          background:
                            idx % 2 === 0
                              ? "var(--pl-paper, #ffffff)"
                              : "var(--pl-mist, #f4f3f1)",
                        }}
                      >
                        <td
                          className="px-4 py-2.5 text-center font-bold"
                          style={{
                            color: "var(--pl-ink, #231c26)",
                            borderTop: "1px solid var(--pl-line, #e4e1dd)",
                            borderRight: "1px solid var(--pl-line, #e4e1dd)",
                          }}
                        >
                          {paper.year}
                        </td>
                        <td
                          className="px-4 py-2.5 text-center"
                          style={{
                            color: "var(--pl-ink, #231c26)",
                            borderTop: "1px solid var(--pl-line, #e4e1dd)",
                            borderRight: "1px solid var(--pl-line, #e4e1dd)",
                          }}
                        >
                          <div className="font-medium">{paper.title}</div>
                          <div
                            className="text-xs"
                            style={{ color: "var(--pl-ink-faint, #8c8591)" }}
                          >
                            {paper.sessions}
                          </div>
                        </td>
                        <td
                          className="px-4 py-2.5 text-center"
                          style={{ borderTop: "1px solid var(--pl-line, #e4e1dd)" }}
                        >
                          <div className="inline-flex flex-wrap items-center justify-center gap-3">
                            <button
                              type="button"
                              onClick={() => setPreviewPaper(paper)}
                              className="inline-flex items-center gap-1.5 font-semibold hover:underline cursor-pointer bg-transparent border-0 p-0"
                              style={{ color: "var(--pl-honey-deep, #f47523)" }}
                            >
                              <Eye size={14} />
                              View Paper
                            </button>
                            <span style={{ color: "var(--pl-line, #e4e1dd)" }}>|</span>
                            <button
                              type="button"
                              onClick={() => handleDownloadPaper(paper)}
                              className="inline-flex items-center gap-1.5 font-semibold hover:underline cursor-pointer bg-transparent border-0 p-0"
                              style={{ color: "var(--pl-ink, #231c26)" }}
                            >
                              <Download size={14} />
                              Download Paper
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="flex justify-center pt-2">
                <Link
                  href="/free-demo"
                  className="pl-btn"
                  style={{ textDecoration: "none" }}
                >
                  Book Free {profile.name} 1-on-1 Doubt Session
                </Link>
              </div>
            </section>

            {/* 5. Benefits of Solving PYQs (#benefits) */}
            <section id="benefits" className="scroll-mt-24 flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <h2
                  className="pl-display m-0 text-xl sm:text-2xl font-normal"
                  style={{ color: "var(--pl-ink, #231c26)" }}
                >
                  Benefits of Solving Last 10 Years {profile.name} Question Papers
                </h2>
                <button
                  type="button"
                  aria-label="Copy link to this section"
                  onClick={() => handleCopyAnchor("benefits")}
                  className="p-1 rounded cursor-pointer transition-colors"
                  style={{ color: "var(--pl-ink-faint, #8c8591)" }}
                >
                  {copiedKey === "benefits" ? <Check size={15} /> : <Link2 size={15} />}
                </button>
              </div>
              <p
                className="m-0 text-sm sm:text-[15px]"
                style={{ color: "var(--pl-ink-soft, #5d5562)" }}
              >
                Practising {profile.name} previous year papers helps aspirants build accuracy,
                speed, and exam-day confidence:
              </p>
              <ul
                className="m-0 pl-5 flex flex-col gap-2 text-sm sm:text-[15px]"
                style={{ color: "var(--pl-ink-soft, #5d5562)" }}
              >
                {profile.benefits.map((benefit) => (
                  <li key={benefit} className="leading-relaxed">
                    {benefit}
                  </li>
                ))}
              </ul>
            </section>

            {/* 6. Syllabus & Chapter-wise Weightage (#syllabus-weightage) */}
            {profile.weightage.length > 0 && (
              <section id="syllabus-weightage" className="scroll-mt-24 flex flex-col gap-4">
                <div className="flex items-center gap-2">
                  <h2
                    className="pl-display m-0 text-xl sm:text-2xl font-normal"
                    style={{ color: "var(--pl-ink, #231c26)" }}
                  >
                    {profile.name} Syllabus with Chapter-wise Weightage
                  </h2>
                  <button
                    type="button"
                    aria-label="Copy link to this section"
                    onClick={() => handleCopyAnchor("syllabus-weightage")}
                    className="p-1 rounded cursor-pointer transition-colors"
                    style={{ color: "var(--pl-ink-faint, #8c8591)" }}
                  >
                    {copiedKey === "syllabus-weightage" ? (
                      <Check size={15} />
                    ) : (
                      <Link2 size={15} />
                    )}
                  </button>
                </div>

                {profile.weightage.length > 1 && (
                  <div className="flex flex-wrap gap-2">
                    {profile.weightage.map((subj, idx) => {
                      const active = idx === activeSubjectIdx;
                      return (
                        <button
                          key={subj.subject}
                          type="button"
                          onClick={() => setActiveSubjectIdx(idx)}
                          className="px-4 py-2 rounded-full text-xs sm:text-sm font-semibold cursor-pointer transition-colors"
                          style={{
                            background: active
                              ? "var(--pl-ink, #231c26)"
                              : "var(--pl-mist, #f4f3f1)",
                            color: active
                              ? "var(--pl-paper, #ffffff)"
                              : "var(--pl-ink, #231c26)",
                            border: active
                              ? "1px solid var(--pl-ink, #231c26)"
                              : "1px solid var(--pl-line, #e4e1dd)",
                          }}
                        >
                          {subj.subject}
                        </button>
                      );
                    })}
                  </div>
                )}

                {activeWeightage && (
                  <div
                    className="overflow-x-auto rounded-xl"
                    style={{ border: "1px solid var(--pl-ink, #231c26)" }}
                  >
                    <table className="w-full border-collapse text-sm">
                      <thead>
                        <tr style={{ background: "var(--pl-honey-soft, #fff1e6)" }}>
                          <th
                            colSpan={3}
                            className="px-4 py-3 text-center font-bold"
                            style={{
                              color: "var(--pl-ink, #231c26)",
                              borderBottom: "1px solid var(--pl-line, #e4e1dd)",
                            }}
                          >
                            {activeWeightage.subject} Chapter-wise Weightage ({profile.name})
                          </th>
                        </tr>
                        <tr style={{ background: "var(--pl-mist, #f4f3f1)" }}>
                          <th
                            className="px-4 py-2.5 text-center font-bold"
                            style={{
                              color: "var(--pl-ink, #231c26)",
                              borderBottom: "1px solid var(--pl-line, #e4e1dd)",
                              borderRight: "1px solid var(--pl-line, #e4e1dd)",
                            }}
                          >
                            Topic / Chapter
                          </th>
                          <th
                            className="px-4 py-2.5 text-center font-bold w-36"
                            style={{
                              color: "var(--pl-ink, #231c26)",
                              borderBottom: "1px solid var(--pl-line, #e4e1dd)",
                              borderRight: "1px solid var(--pl-line, #e4e1dd)",
                            }}
                          >
                            Questions
                          </th>
                          <th
                            className="px-4 py-2.5 text-center font-bold w-32"
                            style={{
                              color: "var(--pl-ink, #231c26)",
                              borderBottom: "1px solid var(--pl-line, #e4e1dd)",
                            }}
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
                                idx % 2 === 0
                                  ? "var(--pl-paper, #ffffff)"
                                  : "var(--pl-mist, #f4f3f1)",
                            }}
                          >
                            <td
                              className="px-4 py-2.5 text-center font-medium"
                              style={{
                                color: "var(--pl-ink, #231c26)",
                                borderTop: "1px solid var(--pl-line, #e4e1dd)",
                                borderRight: "1px solid var(--pl-line, #e4e1dd)",
                              }}
                            >
                              {row.topic}
                            </td>
                            <td
                              className="px-4 py-2.5 text-center"
                              style={{
                                color: "var(--pl-ink-soft, #5d5562)",
                                borderTop: "1px solid var(--pl-line, #e4e1dd)",
                                borderRight: "1px solid var(--pl-line, #e4e1dd)",
                              }}
                            >
                              {row.questions}
                            </td>
                            <td
                              className="px-4 py-2.5 text-center font-semibold"
                              style={{
                                color: "var(--pl-ink, #231c26)",
                                borderTop: "1px solid var(--pl-line, #e4e1dd)",
                              }}
                            >
                              {row.marks}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            )}

            {/* 7. FAQ Accordion (#faqs) */}
            <section id="faqs" className="scroll-mt-24 flex flex-col gap-4">
              <h2
                className="pl-display m-0 text-center text-xl sm:text-2xl font-normal"
                style={{ color: "var(--pl-ink, #231c26)" }}
              >
                {profile.name} Previous Year Question Papers FAQs
              </h2>

              <div className="flex flex-col gap-2.5">
                {faqs.map((faq, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div key={faq.q} className="w-full">
                      <button
                        type="button"
                        onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left cursor-pointer transition-colors"
                        style={{
                          background: isOpen
                            ? "var(--pl-honey-soft, #fff1e6)"
                            : "var(--pl-mist, #f4f3f1)",
                          borderRadius: isOpen ? "0.65rem 0.65rem 0 0" : "0.65rem",
                          border: "1px solid var(--pl-line, #e4e1dd)",
                        }}
                      >
                        <h3
                          className="m-0 text-sm sm:text-[15px] font-semibold"
                          style={{ color: "var(--pl-ink, #231c26)" }}
                        >
                          {faq.q}
                        </h3>
                        <ChevronDown
                          size={18}
                          className="shrink-0"
                          style={{
                            color: "var(--pl-ink, #231c26)",
                            transform: isOpen ? "rotate(-180deg)" : "rotate(0deg)",
                            transition: "transform 0.2s ease",
                          }}
                        />
                      </button>
                      {isOpen && (
                        <div
                          className="px-4 py-3.5 text-sm leading-relaxed"
                          style={{
                            background: "var(--pl-paper, #ffffff)",
                            color: "var(--pl-ink-soft, #5d5562)",
                            border: "1px solid var(--pl-line, #e4e1dd)",
                            borderTop: "none",
                            borderRadius: "0 0 0.65rem 0.65rem",
                          }}
                        >
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* 8. 1-on-1 Promo Card */}
            <div
              className="rounded-xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6"
              style={{
                background:
                  "linear-gradient(135deg, #fff1e6 0%, #f4f3f1 55%, #ffffff 100%)",
                border: "1px solid var(--pl-line, #e4e1dd)",
              }}
            >
              <div className="flex flex-col gap-3 max-w-lg">
                <h3
                  className="pl-display m-0 text-xl sm:text-2xl font-normal"
                  style={{ color: "var(--pl-ink, #231c26)" }}
                >
                  Master {profile.name} PYQs with 1-on-1 Live Guidance!
                </h3>
                <ul
                  className="m-0 p-0 list-none flex flex-col gap-2 text-sm"
                  style={{ color: "var(--pl-ink-soft, #5d5562)" }}
                >
                  {[
                    "Live 1-on-1 paper discussion with verified subject experts",
                    "Adaptive chapter-wise practice & Guru AI error analysis",
                    "Flexible hourly scheduling starting at ₹199/hr",
                  ].map((point) => (
                    <li key={point} className="flex items-center gap-2">
                      <span
                        className="w-5 h-5 rounded-full inline-flex items-center justify-center shrink-0"
                        style={{
                          background: "var(--pl-honey-deep, #f47523)",
                          color: "var(--pl-paper, #ffffff)",
                        }}
                      >
                        <Check size={12} />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-1 flex flex-wrap gap-3">
                  <Link
                    href="/free-demo"
                    className="pl-btn pl-btn-honey"
                    style={{ textDecoration: "none" }}
                  >
                    Book Free Demo
                    <ArrowRight size={15} />
                  </Link>
                  <Link
                    href="/flashcards"
                    className="pl-btn pl-btn-ghost"
                    style={{ textDecoration: "none" }}
                  >
                    Try Flashcards
                  </Link>
                </div>
              </div>
            </div>

            {/* 9. Conclusion + Helpful Feedback (#conclusion) */}
            <section
              id="conclusion"
              className="scroll-mt-24 rounded-xl p-5 sm:p-6 flex flex-col gap-4"
              style={{
                border: "1px solid var(--pl-line, #e4e1dd)",
                background: "var(--pl-mist, #f4f3f1)",
              }}
            >
              <div className="flex flex-col gap-2">
                <h2
                  className="pl-display m-0 text-lg sm:text-xl font-normal"
                  style={{ color: "var(--pl-ink, #231c26)" }}
                >
                  Conclusion
                </h2>
                <p
                  className="m-0 text-sm leading-relaxed"
                  style={{ color: "var(--pl-ink-soft, #5d5562)" }}
                >
                  {profile.conclusion}
                </p>
              </div>

              <div
                className="flex flex-wrap items-center justify-between gap-4 pt-3"
                style={{ borderTop: "1px solid var(--pl-line, #e4e1dd)" }}
              >
                <div
                  className="flex items-center gap-2 text-xs"
                  style={{ color: "var(--pl-ink-soft, #5d5562)" }}
                >
                  <span>Is this page helpful?</span>
                  <button
                    type="button"
                    aria-label="Yes, helpful"
                    onClick={() => setHelpfulVote("yes")}
                    className="p-1.5 rounded-md cursor-pointer"
                    style={{
                      border:
                        helpfulVote === "yes"
                          ? "1px solid var(--pl-honey-deep, #f47523)"
                          : "1px solid var(--pl-line, #e4e1dd)",
                      background:
                        helpfulVote === "yes"
                          ? "var(--pl-honey-soft, #fff1e6)"
                          : "var(--pl-paper, #ffffff)",
                      color: "var(--pl-ink, #231c26)",
                    }}
                  >
                    <ThumbsUp size={14} />
                  </button>
                  <button
                    type="button"
                    aria-label="No, not helpful"
                    onClick={() => setHelpfulVote("no")}
                    className="p-1.5 rounded-md cursor-pointer"
                    style={{
                      border:
                        helpfulVote === "no"
                          ? "1px solid var(--pl-honey-deep, #f47523)"
                          : "1px solid var(--pl-line, #e4e1dd)",
                      background:
                        helpfulVote === "no"
                          ? "var(--pl-honey-soft, #fff1e6)"
                          : "var(--pl-paper, #ffffff)",
                      color: "var(--pl-ink, #231c26)",
                    }}
                  >
                    <ThumbsDown size={14} />
                  </button>
                  {helpfulVote && (
                    <span
                      className="font-semibold"
                      style={{ color: "var(--pl-honey-deep, #f47523)" }}
                    >
                      Thanks for your feedback!
                    </span>
                  )}
                </div>

                <Link
                  href="/find-tutor"
                  className="pl-btn"
                  style={{ padding: "9px 18px", fontSize: "0.82rem", textDecoration: "none" }}
                >
                  <span>Find a {profile.name} Tutor</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </section>
          </div>

          {/* RIGHT STICKY SIDEBAR (360px) */}
          <aside className="w-full lg:w-[360px] shrink-0 flex flex-col gap-5 lg:sticky lg:top-24">
            {/* Table of Content Card (Timeline Stepper) */}
            <div
              className="rounded-xl overflow-hidden"
              style={{
                border: "1px solid var(--pl-line, #e4e1dd)",
                background: "var(--pl-paper, #ffffff)",
              }}
            >
              <button
                type="button"
                onClick={() => setTocOpen((v) => !v)}
                aria-expanded={tocOpen}
                className="w-full px-4 py-3 flex items-center justify-between text-left cursor-pointer"
                style={{
                  background: "var(--pl-honey-soft, #fff1e6)",
                  borderBottom: tocOpen ? "1px solid var(--pl-line, #e4e1dd)" : "none",
                }}
              >
                <span
                  className="text-sm font-bold"
                  style={{ color: "var(--pl-ink, #231c26)" }}
                >
                  Table of Content
                </span>
                <ChevronDown
                  size={16}
                  style={{
                    color: "var(--pl-ink, #231c26)",
                    transform: tocOpen ? "rotate(180deg)" : "rotate(0deg)",
                    transition: "transform 0.2s ease",
                  }}
                />
              </button>

              {tocOpen && (
                <div
                  id="side-toc-list"
                  className="p-4 overflow-y-auto"
                  style={{ maxHeight: "400px" }}
                >
                  <ul className="m-0 p-0 list-none flex flex-col">
                    {TOC_ITEMS.map((item, idx) => {
                      const isActive = item.id === activeTocId;
                      const isPassed = idx <= activeTocIndex;
                      const isLast = idx === TOC_ITEMS.length - 1;
                      return (
                        <li
                          key={item.id}
                          className="relative pl-5 pb-3.5 last:pb-0"
                          style={{
                            borderLeft: isLast
                              ? "2px solid transparent"
                              : isPassed
                              ? "2px solid var(--pl-honey-deep, #f47523)"
                              : "2px dotted var(--pl-line, #e4e1dd)",
                          }}
                        >
                          <span
                            aria-hidden="true"
                            style={{
                              position: "absolute",
                              left: "-5px",
                              top: "5px",
                              width: "8px",
                              height: "8px",
                              borderRadius: "999px",
                              background: isActive
                                ? "var(--pl-honey-deep, #f47523)"
                                : isPassed
                                ? "var(--pl-ink, #231c26)"
                                : "var(--pl-line, #e4e1dd)",
                            }}
                          />
                          <a
                            href={`#${item.id}`}
                            onClick={() => setActiveTocId(item.id)}
                            className="text-[13px] leading-snug block transition-colors"
                            style={{
                              textDecoration: isActive ? "underline" : "none",
                              textDecorationColor: "var(--pl-honey-deep, #f47523)",
                              color: isActive
                                ? "var(--pl-ink, #231c26)"
                                : "var(--pl-ink-soft, #5d5562)",
                              fontWeight: isActive ? 700 : 500,
                            }}
                          >
                            {item.label}
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </div>

            {/* Sidebar 1-on-1 Prep Card */}
            <div
              className="rounded-xl p-5 flex flex-col gap-3"
              style={{
                background: "var(--pl-ink, #231c26)",
                color: "var(--pl-paper, #ffffff)",
              }}
            >
              <span
                className="text-[11px] font-semibold uppercase tracking-wider"
                style={{ color: "var(--pl-honey, #f47523)" }}
              >
                1-on-1 Exam Prep
              </span>
              <h3 className="pl-display m-0 text-lg font-normal text-white">
                Master {profile.name} PYQs Live
              </h3>
              <p className="m-0 text-xs text-white/80 leading-relaxed">
                Get a verified HomeGuru tutor to solve past papers with you live and fix
                weak chapters fast.
              </p>
              <Link
                href="/free-demo"
                className="pl-btn pl-btn-honey w-full"
                style={{
                  justifyContent: "center",
                  padding: "10px 16px",
                  fontSize: "0.84rem",
                  textDecoration: "none",
                }}
              >
                <span>Book Free Demo</span>
                <ArrowRight size={14} />
              </Link>
            </div>

            {/* More Category Exams */}
            <div
              className="rounded-xl p-4 flex flex-col gap-3"
              style={{
                border: "1px solid var(--pl-line, #e4e1dd)",
                background: "var(--pl-mist, #f4f3f1)",
              }}
            >
              <h3
                className="m-0 text-sm font-bold"
                style={{ color: "var(--pl-ink, #231c26)" }}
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
                      className="px-2.5 py-1 rounded text-xs font-medium"
                      style={{
                        textDecoration: "none",
                        background: active
                          ? "var(--pl-honey-soft, #fff1e6)"
                          : "var(--pl-paper, #ffffff)",
                        border: active
                          ? "1px solid var(--pl-honey-deep, #f47523)"
                          : "1px solid var(--pl-line, #e4e1dd)",
                        color: "var(--pl-ink, #231c26)",
                        fontWeight: active ? 700 : 500,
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

      {/* View Paper Modal */}
      {previewPaper && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${previewPaper.title} preview`}
          onClick={() => setPreviewPaper(null)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 10000,
            background: "rgba(24, 23, 22, 0.55)",
            backdropFilter: "blur(4px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 16,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-2xl p-6 shadow-2xl max-h-[85vh] overflow-y-auto"
            style={{
              background: "var(--pl-paper, #ffffff)",
              border: "1px solid var(--pl-line, #e4e1dd)",
              color: "var(--pl-ink, #231c26)",
            }}
          >
            <div className="flex items-start justify-between gap-4 pb-4" style={{ borderBottom: "1px solid var(--pl-line, #e4e1dd)" }}>
              <div>
                <span
                  className="inline-block px-2.5 py-0.5 rounded text-xs font-bold mb-2"
                  style={{ background: "var(--pl-honey-soft, #fff1e6)", color: "#f47523" }}
                >
                  {profile.name} · {previewPaper.year}
                </span>
                <h3 className="m-0 text-lg sm:text-xl font-bold">{previewPaper.title}</h3>
                <p className="m-0 mt-1 text-xs sm:text-sm" style={{ color: "var(--pl-ink-soft, #5d5562)" }}>
                  {previewPaper.sessions}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close paper preview"
                onClick={() => setPreviewPaper(null)}
                className="p-1.5 rounded-lg cursor-pointer"
                style={{ border: "1px solid var(--pl-line, #e4e1dd)", background: "transparent" }}
              >
                <X size={18} />
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 my-4 text-xs sm:text-sm">
              <div className="p-3 rounded-lg" style={{ background: "var(--pl-mist, #f4f3f1)" }}>
                <div style={{ color: "var(--pl-ink-faint, #8c8591)" }}>Duration</div>
                <div className="font-semibold">{profile.timeLimit}</div>
              </div>
              <div className="p-3 rounded-lg" style={{ background: "var(--pl-mist, #f4f3f1)" }}>
                <div style={{ color: "var(--pl-ink-faint, #8c8591)" }}>Questions</div>
                <div className="font-semibold">{profile.totalQuestions}</div>
              </div>
              <div className="p-3 rounded-lg" style={{ background: "var(--pl-mist, #f4f3f1)" }}>
                <div style={{ color: "var(--pl-ink-faint, #8c8591)" }}>Total Marks</div>
                <div className="font-semibold">{profile.totalMarks}</div>
              </div>
            </div>

            <div className="text-xs sm:text-sm mb-5" style={{ color: "var(--pl-ink-soft, #5d5562)" }}>
              <p className="m-0 mb-2">
                <strong style={{ color: "var(--pl-ink, #231c26)" }}>Subjects:</strong> {profile.subjects}
              </p>
              <p className="m-0">
                <strong style={{ color: "var(--pl-ink, #231c26)" }}>Marking Scheme:</strong> {profile.marksPerQuestion} ({profile.negativeMarking})
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3 pt-4" style={{ borderTop: "1px solid var(--pl-line, #e4e1dd)" }}>
              <Link
                href="/practice"
                className="px-4 py-2 rounded-lg text-sm font-semibold"
                style={{
                  border: "1px solid var(--pl-line, #e4e1dd)",
                  color: "var(--pl-ink, #231c26)",
                  textDecoration: "none",
                }}
              >
                Practice Online
              </Link>
              <button
                type="button"
                onClick={() => handleDownloadPaper(previewPaper)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold cursor-pointer border-0"
                style={{ background: "#f47523", color: "#ffffff" }}
              >
                <Download size={15} />
                Download Paper
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
