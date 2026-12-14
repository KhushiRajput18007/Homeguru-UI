"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";

type CategoryOption =
  | "All"
  | "School education"
  | "Languages"
  | "Music & Dance"
  | "Coding & AI"
  | "Competitive Exams"
  | "Arts & Crafts"
  | "Health & Fitness";

interface TutorItem {
  slug: string;
  name: string;
  subject: string;
  category: Exclude<CategoryOption, "All">;
  boards: string;
  languages: string[];
  experience: string;
  experienceYears: number;
  rating: string;
  price: number;
  online: boolean;
  city: string;
  bio: string;
}

const TUTORS: TutorItem[] = [
  {
    slug: "kanchan-dorvy",
    name: "Kanchan Dorvy",
    subject: "Maths",
    category: "School education",
    boards: "CBSE, ICSE, State Board",
    languages: ["English", "Hindi"],
    experience: "8 yrs",
    experienceYears: 8,
    rating: "4.9",
    price: 450,
    online: true,
    city: "Pune",
    bio: "Specialised in Class 6–12 Mathematics, algebra, trigonometry, and board exam mastery with visual step-by-step problem solving.",
  },
  {
    slug: "jyothi-v-pillai",
    name: "Jyothi V Pillai",
    subject: "Maths",
    category: "School education",
    boards: "CBSE, ICSE, IB",
    languages: ["English", "Kannada", "Hindi"],
    experience: "12 yrs",
    experienceYears: 12,
    rating: "4.9",
    price: 850,
    online: true,
    city: "Bangalore",
    bio: "M.Sc Mathematics specialist helping Class 8–12, IB, and JEE foundation students master calculus, algebra, and Olympiad problems.",
  },
  {
    slug: "arjun-mehta",
    name: "Arjun Mehta",
    subject: "Maths",
    category: "Competitive Exams",
    boards: "JEE, CBSE, IGCSE",
    languages: ["English", "Hindi", "Punjabi"],
    experience: "5 yrs",
    experienceYears: 5,
    rating: "4.8",
    price: 550,
    online: true,
    city: "Delhi",
    bio: "IIT graduate mentoring Class 9–12 & JEE Main aspirants on speed techniques, coordinate geometry, and calculus.",
  },
  {
    slug: "rohit-verma",
    name: "Rohit Verma",
    subject: "Maths",
    category: "School education",
    boards: "CBSE, State Board",
    languages: ["Hindi", "English"],
    experience: "2 yrs",
    experienceYears: 2,
    rating: "4.7",
    price: 250,
    online: true,
    city: "Jaipur",
    bio: "Friendly foundational Maths tutor for Classes 1–8 focusing on clear basics, homework support, and mental maths.",
  },
  {
    slug: "dushyant-diwakar",
    name: "Dushyant Diwakar",
    subject: "Physics",
    category: "Competitive Exams",
    boards: "CBSE, JEE, NEET",
    languages: ["English", "Hindi"],
    experience: "9 yrs",
    experienceYears: 9,
    rating: "4.9",
    price: 650,
    online: true,
    city: "Delhi",
    bio: "IIT alumnus teaching conceptual Physics for Class 11–12, JEE Main & Advanced, and NEET aspirants.",
  },
  {
    slug: "raghav-iyer",
    name: "Raghav Iyer",
    subject: "Physics",
    category: "School education",
    boards: "ICSE, CBSE, IB",
    languages: ["English", "Tamil"],
    experience: "6 yrs",
    experienceYears: 6,
    rating: "4.8",
    price: 450,
    online: true,
    city: "Chennai",
    bio: "Focuses on mechanics, electromagnetism, and numerical problem solving with interactive whiteboard simulations.",
  },
  {
    slug: "sandhya-goyal",
    name: "Sandhya Goyal",
    subject: "Chemistry",
    category: "Competitive Exams",
    boards: "CBSE, NEET, JEE",
    languages: ["English", "Hindi"],
    experience: "11 yrs",
    experienceYears: 11,
    rating: "4.8",
    price: 600,
    online: true,
    city: "Jaipur",
    bio: "Organic, Inorganic & Physical Chemistry expert simplifying reaction mechanisms for board and medical entrance exams.",
  },
  {
    slug: "sneha-chatterjee",
    name: "Sneha Chatterjee",
    subject: "Chemistry",
    category: "School education",
    boards: "CBSE, ICSE, IGCSE",
    languages: ["English", "Bengali", "Hindi"],
    experience: "4 yrs",
    experienceYears: 4,
    rating: "4.9",
    price: 350,
    online: true,
    city: "Kolkata",
    bio: "Builds strong fundamentals in stoichiometry, chemical bonding, and organic chemistry for Classes 9–12.",
  },
  {
    slug: "nausheen-joshi",
    name: "Nausheen Joshi",
    subject: "Biology",
    category: "Competitive Exams",
    boards: "NEET, CBSE, ICSE",
    languages: ["English", "Telugu", "Hindi"],
    experience: "10 yrs",
    experienceYears: 10,
    rating: "4.9",
    price: 550,
    online: true,
    city: "Hyderabad",
    bio: "Dedicated NEET Biology & Class 11–12 Zoology/Botany mentor with structured NCERT line-by-line mastery plans.",
  },
  {
    slug: "simran-sundaray",
    name: "Simran Sundaray",
    subject: "English",
    category: "Languages",
    boards: "CBSE, ICSE, IELTS",
    languages: ["English", "Hindi"],
    experience: "8 yrs",
    experienceYears: 8,
    rating: "5.0",
    price: 420,
    online: true,
    city: "Mumbai",
    bio: "Certified Spoken English, IELTS, and Literature coach focused on fluency, grammar, and academic writing.",
  },
  {
    slug: "nikhil-sunam",
    name: "Nikhil Sunam",
    subject: "Coding",
    category: "Coding & AI",
    boards: "Python, AI, Web Dev, CBSE CS",
    languages: ["English", "Hindi"],
    experience: "7 yrs",
    experienceYears: 7,
    rating: "4.9",
    price: 750,
    online: true,
    city: "Pune",
    bio: "Software engineer & AI mentor teaching Python, Machine Learning basics, Web Development, and CBSE Computer Science.",
  },
  {
    slug: "ananya-kulkarni",
    name: "Ananya Kulkarni",
    subject: "Music",
    category: "Music & Dance",
    boards: "Hindustani Vocal, Guitar, Piano",
    languages: ["English", "Hindi"],
    experience: "9 yrs",
    experienceYears: 9,
    rating: "4.9",
    price: 480,
    online: true,
    city: "Mumbai",
    bio: "Trained classical vocalist & instrumentalist guiding beginners and Trinity/Gandharva exam learners 1-on-1.",
  },
  {
    slug: "prakash-sharma",
    name: "Prakash Sharma",
    subject: "Hindi",
    category: "Languages",
    boards: "CBSE, ICSE, Spoken Hindi",
    languages: ["Hindi", "English", "Punjabi"],
    experience: "10 yrs",
    experienceYears: 10,
    rating: "4.9",
    price: 290,
    online: true,
    city: "Lucknow",
    bio: "Experienced Hindi grammar, literature, and conversational Hindi tutor for school students and NRIs.",
  },
  {
    slug: "kavita-rao",
    name: "Kavita Rao",
    subject: "Arts & Crafts",
    category: "Arts & Crafts",
    boards: "Sketching, Watercolour, Digital Art",
    languages: ["English", "Hindi", "Kannada"],
    experience: "5 yrs",
    experienceYears: 5,
    rating: "4.9",
    price: 350,
    online: true,
    city: "Bangalore",
    bio: "Fine arts educator helping kids and teens build drawing, painting, and creative portfolio skills 1-on-1.",
  },
  {
    slug: "aditya-nair",
    name: "Aditya Nair",
    subject: "Yoga & Fitness",
    category: "Health & Fitness",
    boards: "Yoga, Mindfulness, Posture",
    languages: ["English", "Hindi", "Tamil"],
    experience: "6 yrs",
    experienceYears: 6,
    rating: "4.9",
    price: 400,
    online: true,
    city: "Chennai",
    bio: "Certified yoga & wellness coach guiding students and families through daily mobility, breathwork, and focus routines.",
  },
];

const TOP_TUTORS_SIDEBAR_STATS = [
  { label: "Active Tutors", value: "10,000+", icon: "👥" },
  { label: "Students Taught", value: "30,000+", icon: "🎓" },
  { label: "Subjects Covered", value: "100+", icon: "📚" },
  { label: "Avg. Rating", value: "4.8 / 5.0", icon: "★" },
];

const SIDEBAR_TESTIMONIALS = [
  {
    name: "Ronak V.",
    time: "4 months ago",
    quote: "I scored 94% in class 12th. Forever grateful to HomeGuru!",
  },
  {
    name: "Kishan C.",
    time: "a year ago",
    quote: "HomeGuru gave me an opportunity to take up my passion for teaching.",
  },
  {
    name: "Bhagyashri T.",
    time: "a year ago",
    quote: "I could get tutors for all subjects in one single place.",
  },
  {
    name: "Fahad K.",
    time: "4 months ago",
    quote: "Taking 1-1 online classes from HomeGuru improved me so much.",
  },
];

const QUICK_TRY_CHIPS = [
  { label: "Maths under ₹500 · CBSE", query: "Maths" },
  { label: "Physics · IIT-JEE", query: "Physics" },
  { label: "Chemistry · Class 12", query: "Chemistry" },
  { label: "Biology · NEET", query: "Biology" },
  { label: "Coding & Python", query: "Coding" },
  { label: "English & Grammar", query: "English" },
  { label: "हिंदी Maths Tutor करीब ₹500 में", query: "Hindi" },
];

const SIDEBAR_CARD_STYLE: React.CSSProperties = {
  background: "#ffffff",
  border: "1px solid #e5e7eb",
  borderRadius: 14,
  padding: 16,
};

export default function FindTutorClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || searchParams.get("subject") || "";

  const [query, setQuery] = useState(initialQuery);
  const [subjectFilter, setSubjectFilter] = useState<string>("All");
  const [boardFilter, setBoardFilter] = useState<string>("All");
  const [gradeFilter, setGradeFilter] = useState<string>("All");
  const [streamFilter, setStreamFilter] = useState<string>("All");
  const [maxRate, setMaxRate] = useState<string>("any");
  const [sortBy, setSortBy] = useState<string>("recommended");
  const [showMobileFilters, setShowMobileFilters] = useState<boolean>(true);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const pageSize = 9;

  const activeFilterCount =
    (subjectFilter !== "All" ? 1 : 0) +
    (boardFilter !== "All" ? 1 : 0) +
    (gradeFilter !== "All" ? 1 : 0) +
    (streamFilter !== "All" ? 1 : 0) +
    (maxRate !== "any" ? 1 : 0) +
    (sortBy !== "recommended" ? 1 : 0);

  const subjectOptions = useMemo(() => {
    const unique = Array.from(new Set(TUTORS.map((t) => t.subject)));
    return ["All", ...unique];
  }, []);

  const boardOptions = ["All", "CBSE", "ICSE", "IB", "IGCSE", "State Board", "JEE", "NEET"];
  const gradeOptions = ["All", "Class 1-5", "Class 6-8", "Class 9-10", "Class 11-12", "Competitive"];
  const streamOptions = [
    "All",
    "School education",
    "Competitive Exams",
    "Coding & AI",
    "Languages",
    "Music & Dance",
    "Arts & Crafts",
    "Health & Fitness",
  ];

  const filteredTutors = useMemo(() => {
    const q = query.toLowerCase().trim();
    const list = TUTORS.filter((t) => {
      if (subjectFilter !== "All" && t.subject.toLowerCase() !== subjectFilter.toLowerCase()) {
        return false;
      }
      if (boardFilter !== "All" && !t.boards.toLowerCase().includes(boardFilter.toLowerCase())) {
        return false;
      }
      if (streamFilter !== "All" && t.category !== streamFilter) {
        return false;
      }
      if (maxRate === "under-400" && t.price > 400) return false;
      if (maxRate === "under-600" && t.price > 600) return false;
      if (maxRate === "under-800" && t.price > 800) return false;

      if (q) {
        const hay = `${t.name} ${t.subject} ${t.category} ${t.boards} ${t.city} ${t.languages.join(" ")} ${t.bio}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === "price-asc") return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") return [...list].sort((a, b) => b.price - a.price);
    if (sortBy === "rating-desc") return [...list].sort((a, b) => parseFloat(b.rating) - parseFloat(a.rating));
    if (sortBy === "exp-desc") return [...list].sort((a, b) => b.experienceYears - a.experienceYears);
    return list;
  }, [query, subjectFilter, boardFilter, streamFilter, maxRate, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredTutors.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedTutors = filteredTutors.slice((safePage - 1) * pageSize, safePage * pageSize);

  const resetFilters = () => {
    setQuery("");
    setSubjectFilter("All");
    setBoardFilter("All");
    setGradeFilter("All");
    setStreamFilter("All");
    setMaxRate("any");
    setSortBy("recommended");
    setCurrentPage(1);
  };

  const openTutorProfile = (t: TutorItem) => {
    try {
      sessionStorage.setItem(
        "hg_tutor_preview",
        JSON.stringify({
          slug: t.slug,
          name: t.name,
          subjects: [t.subject, ...t.boards.split(",").map((s) => s.trim())],
          rating: t.rating,
          exp: t.experience,
          lang: t.languages.join(", "),
          desc: t.bio,
          price: `₹${t.price}`,
        })
      );
    } catch {
      // ignore storage errors
    }
    router.push(`/teacher/${t.slug}`);
  };

  return (
    <main
      className="pl"
      style={{
        fontFamily:
          'var(--font-site-sans), "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif',
        background: "#fafaf9",
        minHeight: "100vh",
      }}
    >
      {/* ── Top Header + Search + 6-Dropdown Filter Bar (matching Video 1) ── */}
      <section
        style={{
          background: "#ffffff",
          borderBottom: "1px solid #e5e7eb",
          paddingTop: "clamp(84px, 8vw, 108px)",
          paddingBottom: 24,
        }}
      >
        <div
          style={{
            maxWidth: 1360,
            marginInline: "auto",
            paddingInline: "clamp(16px, 3vw, 32px)",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 18 }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 7,
                padding: "4px 10px",
                borderRadius: 999,
                border: "1px solid #e5e7eb",
                background: "#ffffff",
                width: "fit-content",
                fontSize: "0.6875rem",
                fontWeight: 600,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                color: "#4b5563",
              }}
            >
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#22c55e" }} />
              1-on-1 Private Mentoring Directory
            </div>

            <h1
              style={{
                margin: 0,
                fontWeight: 600,
                fontSize: "clamp(1.75rem, 3vw, 2.4rem)",
                lineHeight: 1.12,
                letterSpacing: "-0.03em",
                color: "#111111",
              }}
            >
              Find Your Tutor
            </h1>

            <p style={{ margin: 0, fontSize: "0.925rem", color: "#52525b" }}>
              Book free or ₹99 trial demos and structured monthly plans with background-verified educators.
            </p>
          </div>

          {/* Search Input */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              background: "#ffffff",
              border: "1px solid #d1d5db",
              borderRadius: 10,
              padding: "6px 14px",
              marginBottom: 12,
            }}
          >
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#9ca3af"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              style={{ flexShrink: 0 }}
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search by subject, board, grade, tutor name, or natural request (e.g. CBSE Class 10 Maths under ₹500)..."
              style={{
                flex: 1,
                border: "none",
                background: "transparent",
                padding: "8px 2px",
                fontSize: "0.9rem",
                outline: "none",
                color: "#111111",
              }}
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setCurrentPage(1);
                }}
                style={{
                  background: "#f3f4f6",
                  border: "none",
                  borderRadius: 6,
                  color: "#4b5563",
                  padding: "4px 10px",
                  fontSize: "0.75rem",
                  fontWeight: 500,
                  cursor: "pointer",
                }}
              >
                Clear
              </button>
            )}
          </div>

          {/* Responsive 1-line horizontal scroll styles for mobile Try chips & Filters */}
          <style>{`
            .hg-try-row, .hg-filter-row {
              display: flex;
              flex-wrap: nowrap;
              overflow-x: auto;
              -webkit-overflow-scrolling: touch;
              scrollbar-width: none;
              padding-bottom: 2px;
            }
            .hg-try-row::-webkit-scrollbar, .hg-filter-row::-webkit-scrollbar {
              display: none;
            }
            .hg-filter-row.hg-filter-hidden {
              display: none;
            }
            .hg-filter-item {
              min-width: 132px;
              flex-shrink: 0;
            }
            @media (min-width: 768px) {
              .hg-try-row {
                flex-wrap: wrap;
                overflow-x: visible;
              }
            }
            @media (min-width: 1024px) {
              .hg-filter-row,
              .hg-filter-row.hg-filter-hidden {
                display: grid !important;
                grid-template-columns: repeat(6, minmax(0, 1fr));
                gap: 12px;
                overflow-x: visible;
              }
              .hg-filter-item {
                min-width: 0;
              }
            }
          `}</style>

          {/* Try: Quick Suggestion Chips (1-line horizontal scroll on mobile, wrap on desktop) */}
          <div className="hg-try-row" style={{ alignItems: "center", gap: 8, marginBottom: 14 }}>
            <span style={{ fontSize: "0.76rem", color: "#6b7280", fontWeight: 500, flexShrink: 0 }}>Try:</span>
            {QUICK_TRY_CHIPS.map((chip) => (
              <button
                key={chip.label}
                type="button"
                onClick={() => {
                  setQuery(chip.query);
                  setCurrentPage(1);
                }}
                style={{
                  padding: "5px 11px",
                  borderRadius: 999,
                  border: "1px solid #e5e7eb",
                  background: "#fafaf9",
                  color: "#374151",
                  fontSize: "0.74rem",
                  fontWeight: 500,
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                  flexShrink: 0,
                }}
              >
                {chip.label}
              </button>
            ))}
          </div>

          {/* Mobile Filters Option Toggle + Reset */}
          <div className="flex lg:hidden items-center justify-between gap-2 mb-3">
            <button
              type="button"
              onClick={() => setShowMobileFilters((v) => !v)}
              aria-expanded={showMobileFilters}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 7,
                padding: "7px 13px",
                borderRadius: 999,
                border: "1px solid #d1d5db",
                background: showMobileFilters ? "#111111" : "#ffffff",
                color: showMobileFilters ? "#ffffff" : "#111111",
                fontSize: "0.78rem",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="4" y1="21" x2="4" y2="14" />
                <line x1="4" y1="10" x2="4" y2="3" />
                <line x1="12" y1="21" x2="12" y2="12" />
                <line x1="12" y1="8" x2="12" y2="3" />
                <line x1="20" y1="21" x2="20" y2="16" />
                <line x1="20" y1="12" x2="20" y2="3" />
                <line x1="1" y1="14" x2="7" y2="14" />
                <line x1="9" y1="8" x2="15" y2="8" />
                <line x1="17" y1="16" x2="23" y2="16" />
              </svg>
              <span>Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ""}</span>
            </button>

            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: "0.75rem", color: "#6b7280" }}>
                {filteredTutors.length} tutors
              </span>
              {activeFilterCount > 0 && (
                <button
                  type="button"
                  onClick={resetFilters}
                  style={{
                    background: "none",
                    border: "none",
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    color: "#d9911e",
                    cursor: "pointer",
                  }}
                >
                  Reset
                </button>
              )}
            </div>
          </div>

          {/* 6-Column Filter Bar (1-line horizontal scroll on mobile, 6-col grid on desktop) */}
          <div className={`hg-filter-row gap-3 ${showMobileFilters ? "" : "hg-filter-hidden"}`}>
            {[
              {
                label: "SUBJECT",
                value: subjectFilter,
                onChange: (v: string) => {
                  setSubjectFilter(v);
                  setCurrentPage(1);
                },
                options: subjectOptions.map((s) => ({ value: s, label: s === "All" ? "All Subjects" : s })),
              },
              {
                label: "BOARD",
                value: boardFilter,
                onChange: (v: string) => {
                  setBoardFilter(v);
                  setCurrentPage(1);
                },
                options: boardOptions.map((b) => ({ value: b, label: b === "All" ? "All Boards" : b })),
              },
              {
                label: "GRADE",
                value: gradeFilter,
                onChange: (v: string) => {
                  setGradeFilter(v);
                  setCurrentPage(1);
                },
                options: gradeOptions.map((g) => ({ value: g, label: g === "All" ? "All Grades" : g })),
              },
              {
                label: "STREAM",
                value: streamFilter,
                onChange: (v: string) => {
                  setStreamFilter(v);
                  setCurrentPage(1);
                },
                options: streamOptions.map((st) => ({ value: st, label: st === "All" ? "All Streams" : st })),
              },
              {
                label: "MAX RATE",
                value: maxRate,
                onChange: (v: string) => {
                  setMaxRate(v);
                  setCurrentPage(1);
                },
                options: [
                  { value: "any", label: "Any Budget" },
                  { value: "under-400", label: "Under ₹400/hr" },
                  { value: "under-600", label: "Under ₹600/hr" },
                  { value: "under-800", label: "Under ₹800/hr" },
                ],
              },
              {
                label: "SORT BY",
                value: sortBy,
                onChange: (v: string) => setSortBy(v),
                options: [
                  { value: "recommended", label: "Recommended" },
                  { value: "price-asc", label: "Price: Low to High" },
                  { value: "price-desc", label: "Price: High to Low" },
                  { value: "rating-desc", label: "Rating: High to Low" },
                  { value: "exp-desc", label: "Experience: High to Low" },
                ],
              },
            ].map((f) => (
              <div key={f.label} className="hg-filter-item">
                <label
                  style={{
                    display: "block",
                    fontSize: "0.65rem",
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    color: "#6b7280",
                    marginBottom: 5,
                  }}
                >
                  {f.label}
                </label>
                <select
                  value={f.value}
                  onChange={(e) => f.onChange(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "8px 10px",
                    borderRadius: 8,
                    border: "1px solid #d1d5db",
                    background: "#ffffff",
                    fontSize: "0.82rem",
                    color: "#111111",
                    fontWeight: 500,
                    outline: "none",
                  }}
                >
                  {f.options.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Main Content: Left Sidebar (Video 2) + Tutor Cards Grid (Video 1) ── */}
      <div
        id="tutor-results"
        style={{
          maxWidth: 1360,
          marginInline: "auto",
          padding: "24px clamp(16px, 3vw, 32px) 64px",
        }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-6">
          {/* ── LEFT SIDEBAR (exact 4 cards from Video 2) ── */}
          <aside className="lg:col-span-3 flex flex-col gap-4 order-2 lg:order-1">
            {/* 1. Welcome to HomeGuru YT Video */}
            <div style={SIDEBAR_CARD_STYLE}>
              <div
                style={{
                  borderRadius: 10,
                  overflow: "hidden",
                  aspectRatio: "16 / 9",
                  background: "#111111",
                  marginBottom: 10,
                }}
              >
                <iframe
                  src="https://www.youtube.com/embed/LUMoX0TeUbU"
                  title="Welcome to HomeGuru — See how 1-on-1 tutoring works"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  style={{ width: "100%", height: "100%", border: "none", display: "block" }}
                />
              </div>
              <h2 style={{ margin: 0, fontSize: "0.92rem", fontWeight: 600, color: "#111111" }}>
                Welcome to HomeGuru
              </h2>
              <p style={{ margin: "2px 0 0", fontSize: "0.76rem", color: "#6b7280" }}>
                See how 1-on-1 tutoring works
              </p>
            </div>

            {/* 2. Platform Stats */}
            <div style={SIDEBAR_CARD_STYLE}>
              <h2 style={{ margin: "0 0 14px", fontSize: "0.92rem", fontWeight: 600, color: "#111111" }}>
                Platform Stats
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
                {TOP_TUTORS_SIDEBAR_STATS.map((stat) => (
                  <div
                    key={stat.label}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      fontSize: "0.82rem",
                    }}
                  >
                    <span style={{ color: "#4b5563", display: "flex", alignItems: "center", gap: 7 }}>
                      <span aria-hidden="true">{stat.icon}</span>
                      {stat.label}
                    </span>
                    <strong style={{ color: "#111111", fontWeight: 600 }}>{stat.value}</strong>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. Become a Tutor */}
            <div style={SIDEBAR_CARD_STYLE}>
              <h2 style={{ margin: "0 0 6px", fontSize: "0.92rem", fontWeight: 600, color: "#111111" }}>
                Become a Tutor 🎓
              </h2>
              <p style={{ margin: "0 0 14px", fontSize: "0.8rem", lineHeight: 1.5, color: "#6b7280" }}>
                Share your expertise and earn on your own schedule.
              </p>
              <Link
                href="/become-a-tutor"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "100%",
                  padding: "10px 14px",
                  borderRadius: 10,
                  border: "1px solid #e5e7eb",
                  background: "#fafaf9",
                  color: "#111111",
                  fontSize: "0.82rem",
                  fontWeight: 600,
                  textDecoration: "none",
                }}
              >
                Apply Now →
              </Link>
            </div>

            {/* 4. Testimonials */}
            <div style={SIDEBAR_CARD_STYLE}>
              <h2 style={{ margin: "0 0 14px", fontSize: "0.92rem", fontWeight: 600, color: "#111111" }}>
                Testimonials
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {SIDEBAR_TESTIMONIALS.map((rev) => (
                  <div
                    key={rev.name}
                    style={{
                      paddingBottom: 12,
                      borderBottom: "1px solid #f3f4f6",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                      <strong style={{ fontSize: "0.8rem", color: "#111111" }}>{rev.name}</strong>
                      <span style={{ fontSize: "0.7rem", color: "#9ca3af" }}>{rev.time}</span>
                    </div>
                    <p style={{ margin: "0 0 4px", fontSize: "0.78rem", lineHeight: 1.45, color: "#4b5563" }}>
                      &ldquo;{rev.quote}&rdquo;
                    </p>
                    <span style={{ fontSize: "0.72rem", color: "#d9911e", letterSpacing: 1 }}>
                      ★★★★★
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </aside>

          {/* ── RIGHT TUTOR CARDS GRID (exact Card UI from Video 1) ── */}
          <div className="lg:col-span-9 flex flex-col gap-5 order-1 lg:order-2">
            {paginatedTutors.length === 0 ? (
              <div
                style={{
                  textAlign: "center",
                  padding: "56px 20px",
                  borderRadius: 16,
                  border: "1px solid #e5e7eb",
                  background: "#ffffff",
                }}
              >
                <p style={{ margin: "0 0 12px", fontSize: "1rem", color: "#111111", fontWeight: 500 }}>
                  No tutors matched those exact filters.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  style={{
                    padding: "10px 22px",
                    borderRadius: 999,
                    border: "none",
                    background: "#111111",
                    color: "#ffffff",
                    fontSize: "0.84rem",
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  Show All Tutors
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                  {paginatedTutors.map((t) => {
                    const boardList = t.boards
                      .split(",")
                      .map((b) => b.trim())
                      .filter(Boolean);

                    return (
                      <article
                        key={t.slug}
                        onClick={() => openTutorProfile(t)}
                        style={{
                          background: "#ffffff",
                          border: "1px solid #e5e7eb",
                          borderRadius: 16,
                          padding: "18px",
                          display: "flex",
                          flexDirection: "column",
                          justifyContent: "space-between",
                          gap: 14,
                          cursor: "pointer",
                          transition: "border-color 0.2s ease, box-shadow 0.2s ease",
                        }}
                      >
                        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                          {/* Top Row: Avatar + Name + Verified Badge */}
                          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 8 }}>
                            <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
                              <div
                                style={{
                                  width: 42,
                                  height: 42,
                                  borderRadius: "50%",
                                  background: "#f3f4f6",
                                  border: "1px solid #e5e7eb",
                                  color: "#111111",
                                  fontWeight: 700,
                                  fontSize: "0.92rem",
                                  display: "grid",
                                  placeItems: "center",
                                  flexShrink: 0,
                                }}
                              >
                                {t.name
                                  .split(" ")
                                  .slice(0, 2)
                                  .map((n) => n[0])
                                  .join("")}
                              </div>
                              <div style={{ minWidth: 0 }}>
                                <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                                  <h2
                                    style={{
                                      margin: 0,
                                      fontSize: "0.95rem",
                                      fontWeight: 700,
                                      color: "#111111",
                                      whiteSpace: "nowrap",
                                      overflow: "hidden",
                                      textOverflow: "ellipsis",
                                    }}
                                  >
                                    {t.name}
                                  </h2>
                                  <span
                                    title="Verified Tutor"
                                    style={{
                                      display: "inline-flex",
                                      alignItems: "center",
                                      justifyContent: "center",
                                      width: 15,
                                      height: 15,
                                      borderRadius: "50%",
                                      background: "#0284c7",
                                      color: "#ffffff",
                                      fontSize: 9,
                                      fontWeight: 800,
                                      flexShrink: 0,
                                    }}
                                  >
                                    ✓
                                  </span>
                                </div>
                                <div style={{ fontSize: "0.73rem", color: "#6b7280", marginTop: 2 }}>
                                  📍 {t.city} · {t.experience} exp
                                </div>
                              </div>
                            </div>

                            <span
                              style={{
                                padding: "3px 9px",
                                borderRadius: 999,
                                border: "1px solid #e5e7eb",
                                background: "#ffffff",
                                fontSize: "0.68rem",
                                fontWeight: 600,
                                color: "#374151",
                                flexShrink: 0,
                              }}
                            >
                              Verified
                            </span>
                          </div>

                          {/* Degree / Live Online / Intro Badges */}
                          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 6 }}>
                            <span
                              style={{
                                fontSize: "0.7rem",
                                fontWeight: 500,
                                padding: "3px 8px",
                                borderRadius: 6,
                                background: "#f3f4f6",
                                color: "#374151",
                              }}
                            >
                              🎓 {t.category}
                            </span>
                            <span
                              style={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: 5,
                                fontSize: "0.7rem",
                                fontWeight: 500,
                                padding: "3px 8px",
                                borderRadius: 6,
                                background: "#f3f4f6",
                                color: "#374151",
                              }}
                            >
                              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#22c55e" }} />
                              100% Live Online
                            </span>
                            <span
                              style={{
                                fontSize: "0.7rem",
                                fontWeight: 500,
                                padding: "3px 8px",
                                borderRadius: 6,
                                background: "#f3f4f6",
                                color: "#374151",
                              }}
                            >
                              ★ {t.rating}
                            </span>
                          </div>

                          {/* 2-Line Bio */}
                          <p
                            style={{
                              margin: 0,
                              fontSize: "0.78rem",
                              lineHeight: 1.5,
                              color: "#4b5563",
                              display: "-webkit-box",
                              WebkitLineClamp: 2,
                              WebkitBoxOrient: "vertical",
                              overflow: "hidden",
                              minHeight: 36,
                            }}
                          >
                            {t.bio}
                          </p>

                          {/* SUBJECTS & HOURLY RATES */}
                          <div>
                            <div
                              style={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                marginBottom: 6,
                              }}
                            >
                              <span
                                style={{
                                  fontSize: "0.64rem",
                                  fontWeight: 700,
                                  letterSpacing: "0.06em",
                                  color: "#6b7280",
                                  textTransform: "uppercase",
                                }}
                              >
                                Subjects &amp; Hourly Rates ({boardList.length})
                              </span>
                              <span style={{ fontSize: "0.66rem", color: "#9ca3af" }}>Swipe →</span>
                            </div>

                            <div
                              style={{
                                display: "flex",
                                gap: 6,
                                overflowX: "auto",
                                paddingBottom: 2,
                              }}
                            >
                              {boardList.map((b) => (
                                <span
                                  key={b}
                                  style={{
                                    flexShrink: 0,
                                    padding: "5px 9px",
                                    borderRadius: 6,
                                    border: "1px solid #e5e7eb",
                                    background: "#fafaf9",
                                    fontSize: "0.71rem",
                                    color: "#111111",
                                    whiteSpace: "nowrap",
                                  }}
                                >
                                  <strong>{t.subject}</strong> · {b} · <strong>₹{t.price}/hr</strong>
                                </span>
                              ))}
                            </div>

                            <div style={{ fontSize: "0.7rem", color: "#6b7280", marginTop: 7 }}>
                              🕒 Demo &amp; weekly slots open
                            </div>
                          </div>
                        </div>

                        {/* Bottom Footer: STARTS FROM + View & Book → */}
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            gap: 10,
                            paddingTop: 12,
                            borderTop: "1px solid #f3f4f6",
                          }}
                        >
                          <div>
                            <div
                              style={{
                                fontSize: "0.62rem",
                                fontWeight: 700,
                                letterSpacing: "0.06em",
                                color: "#9ca3af",
                                textTransform: "uppercase",
                              }}
                            >
                              Starts from
                            </div>
                            <div style={{ fontSize: "1.05rem", fontWeight: 700, color: "#111111", lineHeight: 1.2 }}>
                              ₹{t.price}{" "}
                              <span style={{ fontSize: "0.74rem", fontWeight: 500, color: "#6b7280" }}>
                                / hr
                              </span>
                            </div>
                          </div>

                          <Link
                            href={`/teacher/${t.slug}`}
                            onClick={(e) => {
                              e.stopPropagation();
                              openTutorProfile(t);
                            }}
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: 6,
                              padding: "9px 16px",
                              borderRadius: 999,
                              background: "#111111",
                              color: "#ffffff",
                              fontSize: "0.78rem",
                              fontWeight: 600,
                              textDecoration: "none",
                              whiteSpace: "nowrap",
                            }}
                          >
                            View &amp; Book →
                          </Link>
                        </div>
                      </article>
                    );
                  })}
                </div>

                {/* Pagination Bar matching Video 1 */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    paddingTop: 12,
                  }}
                >
                  <span style={{ fontSize: "0.78rem", color: "#6b7280" }}>
                    Page {safePage} of {totalPages}
                  </span>

                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <button
                      type="button"
                      disabled={safePage <= 1}
                      onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                      style={{
                        width: 32,
                        height: 32,
                        borderRadius: "50%",
                        border: "1px solid #e5e7eb",
                        background: "#ffffff",
                        color: safePage <= 1 ? "#d1d5db" : "#111111",
                        cursor: safePage <= 1 ? "default" : "pointer",
                      }}
                    >
                      ‹
                    </button>
                    {Array.from({ length: totalPages }).map((_, idx) => {
                      const pageNum = idx + 1;
                      const active = pageNum === safePage;
                      return (
                        <button
                          key={pageNum}
                          type="button"
                          onClick={() => setCurrentPage(pageNum)}
                          style={{
                            width: 32,
                            height: 32,
                            borderRadius: "50%",
                            border: active ? "1px solid #111111" : "1px solid #e5e7eb",
                            background: active ? "#111111" : "#ffffff",
                            color: active ? "#ffffff" : "#111111",
                            fontSize: "0.78rem",
                            fontWeight: 600,
                            cursor: "pointer",
                          }}
                        >
                          {pageNum}
                        </button>
                      );
                    })}
                    <button
                      type="button"
                      disabled={safePage >= totalPages}
                      onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                      style={{
                        width: 32,
                        height: 32,
                        borderRadius: "50%",
                        border: "1px solid #e5e7eb",
                        background: "#ffffff",
                        color: safePage >= totalPages ? "#d1d5db" : "#111111",
                        cursor: safePage >= totalPages ? "default" : "pointer",
                      }}
                    >
                      ›
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
