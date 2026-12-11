"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { BLOG_POSTS } from "@/lib/blogsData";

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

const TOP_TUTORS_SIDEBAR = [
  { name: "Rohit Sadanandan", subtitle: "Schooling", slug: "rohit-sadanandan", subject: "Maths", boards: "CBSE, ICSE", rating: "4.9", exp: "8 yrs", price: 450 },
  { name: "Madhu Sharma", subtitle: "Hindi CBSE Grade 1-2", slug: "madhu-sharma", subject: "Hindi", boards: "CBSE Grade 1-2", rating: "4.9", exp: "7 yrs", price: 350 },
  { name: "Kajal Siddhu", subtitle: "Schooling", slug: "kajal-siddhu", subject: "Science", boards: "CBSE, ICSE", rating: "4.8", exp: "6 yrs", price: 400 },
  { name: "Sandhya Nair", subtitle: "English Speaking, Languages", slug: "sandhya-nair", subject: "English", boards: "Spoken English, IELTS", rating: "5.0", exp: "9 yrs", price: 499 },
];

const SIDEBAR_TESTIMONIALS = [
  {
    name: "Ronak V.",
    quote: "I scored 94% in class 12th. Forever grateful to HomeGuru!",
  },
  {
    name: "Kishan C.",
    quote: "HomeGuru gave me an opportunity to take up my passion for teaching.",
  },
  {
    name: "Bhagyashri T.",
    quote: "I could get tutors for all subjects in one single place.",
  },
  {
    name: "Fahad K.",
    quote: "Taking 1-1 online classes from HomeGuru improved me so much.",
  },
  {
    name: "Kajal S.",
    quote: "HomeGuru has actually brought so much confidence in me.",
  },
  {
    name: "Seema V.",
    quote: "I found the best tutor for my child on this platform.",
  },
];

const PLATFORM_STATS = [
  { label: "Active Tutors", value: "10,000+" },
  { label: "Students Taught", value: "30,000+" },
  { label: "Subjects Covered", value: "100+" },
  { label: "Avg. Rating", value: "4.8 / 5.0" },
];

const SUBJECT_PILLS = [
  "All",
  "Maths",
  "Physics",
  "Chemistry",
  "Biology",
  "English",
  "Coding",
  "Music",
  "Hindi",
];

const CATEGORY_OPTIONS: { label: string; value: CategoryOption }[] = [
  { label: "All", value: "All" },
  { label: "School education", value: "School education" },
  { label: "Languages", value: "Languages" },
  { label: "Music & Dance", value: "Music & Dance" },
  { label: "Coding & AI", value: "Coding & AI" },
  { label: "Competitive Exams", value: "Competitive Exams" },
  { label: "Arts & Crafts", value: "Arts & Crafts" },
  { label: "Health & Fitness", value: "Health & Fitness" },
];

const LANGUAGE_OPTIONS = [
  { label: "Any", value: "Any" },
  { label: "English", value: "English" },
  { label: "Hindi", value: "Hindi" },
  { label: "Tamil", value: "Tamil" },
  { label: "Telugu", value: "Telugu" },
  { label: "Kannada", value: "Kannada" },
  { label: "Bengali", value: "Bengali" },
  { label: "Punjabi", value: "Punjabi" },
];

const BUDGET_OPTIONS = [
  { label: "Any Budget", value: "any" },
  { label: "Under ₹300", value: "under-300" },
  { label: "₹300 – ₹500", value: "300-500" },
  { label: "₹500 – ₹800", value: "500-800" },
  { label: "Above ₹800", value: "above-800" },
];

const EXPERIENCE_OPTIONS = [
  { label: "Any Experience", value: "any" },
  { label: "1+ years", value: "1+" },
  { label: "3+ years", value: "3+" },
  { label: "5+ years", value: "5+" },
  { label: "10+ years", value: "10+" },
];

interface FilterDropdownProps<T extends string> {
  label: string;
  value: T;
  defaultValue: T;
  options: { label: string; value: T }[];
  isOpen: boolean;
  onToggle: () => void;
  onSelect: (val: T) => void;
}

function FilterDropdown<T extends string>({
  label,
  value,
  defaultValue,
  options,
  isOpen,
  onToggle,
  onSelect,
}: FilterDropdownProps<T>) {
  const isFiltered = value !== defaultValue;
  const activeOption = options.find((o) => o.value === value);
  const displayLabel = isFiltered && activeOption ? activeOption.label : label;
  const highlighted = isOpen || isFiltered;

  return (
    <div style={{ position: "relative" }}>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
          padding: "8px 14px",
          borderRadius: 999,
          border: highlighted
            ? "1px solid var(--pl-honey-deep)"
            : "1px solid rgba(17, 17, 17, 0.14)",
          background: highlighted ? "var(--pl-honey-soft)" : "#ffffff",
          color: highlighted ? "var(--pl-honey-deep)" : "#111111",
          fontSize: "0.8125rem",
          fontWeight: highlighted ? 600 : 500,
          cursor: "pointer",
          whiteSpace: "nowrap",
          transition: "all 0.18s ease",
        }}
      >
        <span>{displayLabel}</span>
        <svg
          width="13"
          height="13"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
          style={{
            transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform 0.2s ease",
          }}
        >
          <path
            d="M4 6l4 4 4-4"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {isOpen && (
        <div
          role="listbox"
          style={{
            position: "absolute",
            top: "calc(100% + 8px)",
            left: 0,
            zIndex: 50,
            minWidth: 230,
            maxHeight: 300,
            overflowY: "auto",
            background: "#ffffff",
            border: "1px solid rgba(17, 17, 17, 0.09)",
            borderRadius: 16,
            padding: 8,
            boxShadow: "0 14px 36px rgba(17, 17, 17, 0.11)",
            display: "flex",
            flexDirection: "column",
            gap: 2,
          }}
        >
          {options.map((opt) => {
            const selected = opt.value === value;
            return (
              <button
                key={opt.value}
                type="button"
                role="option"
                aria-selected={selected}
                onClick={() => onSelect(opt.value)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 12,
                  width: "100%",
                  textAlign: "left",
                  padding: "10px 14px",
                  borderRadius: 10,
                  border: "none",
                  background: selected ? "var(--pl-honey-soft)" : "transparent",
                  color: selected ? "var(--pl-honey-deep)" : "#111111",
                  fontWeight: selected ? 600 : 400,
                  fontSize: "0.875rem",
                  cursor: "pointer",
                  transition: "background 0.15s ease",
                }}
                onMouseEnter={(e) => {
                  if (!selected) e.currentTarget.style.background = "#f5f5f4";
                }}
                onMouseLeave={(e) => {
                  if (!selected) e.currentTarget.style.background = "transparent";
                }}
              >
                <span>{opt.label}</span>
                {selected && (
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path
                      d="M3.5 8.5L6.5 11.5L12.5 5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

const SIDEBAR_CARD_STYLE: React.CSSProperties = {
  background: "#ffffff",
  border: "1px solid rgba(17, 17, 17, 0.08)",
  borderRadius: 14,
  padding: 16,
};

export default function FindTutorClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || searchParams.get("subject") || "";

  const [query, setQuery] = useState(initialQuery);
  const [selectedSubject, setSelectedSubject] = useState("All");
  const [category, setCategory] = useState<CategoryOption>("All");
  const [language, setLanguage] = useState("Any");
  const [budget, setBudget] = useState("any");
  const [onlineOnly, setOnlineOnly] = useState(false);
  const [experience, setExperience] = useState("any");
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  const filterBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (filterBarRef.current && !filterBarRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const filteredTutors = useMemo(() => {
    const q = query.toLowerCase().trim();
    return TUTORS.filter((t) => {
      if (selectedSubject !== "All" && t.subject.toLowerCase() !== selectedSubject.toLowerCase()) {
        return false;
      }
      if (category !== "All" && t.category !== category) {
        return false;
      }
      if (language !== "Any" && !t.languages.includes(language)) {
        return false;
      }
      if (budget === "under-300" && t.price >= 300) return false;
      if (budget === "300-500" && (t.price < 300 || t.price > 500)) return false;
      if (budget === "500-800" && (t.price < 500 || t.price > 800)) return false;
      if (budget === "above-800" && t.price <= 800) return false;
      if (onlineOnly && !t.online) return false;
      if (experience === "1+" && t.experienceYears < 1) return false;
      if (experience === "3+" && t.experienceYears < 3) return false;
      if (experience === "5+" && t.experienceYears < 5) return false;
      if (experience === "10+" && t.experienceYears < 10) return false;

      if (q) {
        const hay = `${t.name} ${t.subject} ${t.category} ${t.boards} ${t.city} ${t.languages.join(" ")} ${t.bio}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [query, selectedSubject, category, language, budget, onlineOnly, experience]);

  const openTutorProfile = (t: {
    slug: string;
    name: string;
    subject: string;
    boards: string;
    rating: string;
    experience?: string;
    exp?: string;
    languages?: string[];
    bio?: string;
    price: number;
  }) => {
    try {
      sessionStorage.setItem(
        "hg_tutor_preview",
        JSON.stringify({
          slug: t.slug,
          name: t.name,
          subjects: [t.subject, ...t.boards.split(",").map((s) => s.trim())],
          rating: t.rating,
          exp: t.experience || t.exp || "5+ yrs",
          lang: t.languages ? t.languages.join(", ") : "English, Hindi",
          desc: t.bio || `${t.name} is a verified 1-on-1 educator on HomeGuru.`,
          price: `₹${t.price}`,
        })
      );
    } catch {
      // ignore storage errors
    }
    router.push(`/teacher/${t.slug}`);
  };

  const resetFilters = () => {
    setQuery("");
    setSelectedSubject("All");
    setCategory("All");
    setLanguage("Any");
    setBudget("any");
    setOnlineOnly(false);
    setExperience("any");
    setOpenMenu(null);
  };

  const todaysBlogs = BLOG_POSTS.slice(0, 4);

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
      {/* ── Hero Section matching Landing Page HeroPlenora UI ── */}
      <section
        style={{
          background: "var(--pl-paper)",
          borderBottom: "1px solid rgba(17, 17, 17, 0.08)",
          paddingTop: "clamp(96px, 11vw, 136px)",
          paddingBottom: "clamp(32px, 4.5vw, 48px)",
          textAlign: "center",
        }}
      >
        <div className="pl-container">
          <div
            style={{
              maxWidth: 820,
              margin: "0 auto",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "clamp(14px, 2vw, 20px)",
            }}
          >
            {/* Top bordered uppercase badge matching landing page hero */}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "7px 14px",
                borderRadius: 6,
                background: "#ffffff",
                border: "1px solid rgba(17, 17, 17, 0.14)",
                fontSize: "0.6875rem",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "#4a4a4a",
                fontWeight: 500,
                lineHeight: 1.3,
              }}
            >
              AI-powered search across thousands of verified tutors
            </div>

            {/* Clean sans-serif display headline matching landing page hero */}
            <h1
              style={{
                margin: 0,
                fontWeight: 400,
                fontSize: "clamp(2rem, 4.7vw, 3.85rem)",
                lineHeight: 1.07,
                letterSpacing: "-0.035em",
                color: "#111111",
              }}
            >
              Find your perfect Tutor.
            </h1>

            <p
              className="pl-body"
              style={{
                margin: 0,
                maxWidth: 560,
                fontSize: "clamp(0.95rem, 1.4vw, 1.05rem)",
                lineHeight: 1.6,
              }}
            >
              Search in any language — Hindi, Tamil, Telugu, English, Kannada, Bengali &amp; more.
            </p>

            {/* Search Box */}
            <div
              style={{
                width: "100%",
                maxWidth: 720,
                display: "flex",
                flexWrap: "wrap",
                gap: 8,
                background: "#ffffff",
                border: "1px solid rgba(17, 17, 17, 0.14)",
                borderRadius: 12,
                padding: 6,
                marginTop: 4,
              }}
            >
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search subject, board, exam or language (e.g., Maths, NEET, Hindi)..."
                style={{
                  flex: 1,
                  minWidth: 200,
                  border: "none",
                  background: "transparent",
                  padding: "10px 14px",
                  fontSize: "0.9375rem",
                  outline: "none",
                  color: "#111111",
                }}
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  style={{
                    background: "transparent",
                    border: "none",
                    color: "#6b6b6b",
                    padding: "0 10px",
                    fontSize: "0.8125rem",
                    cursor: "pointer",
                  }}
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById("tutor-results");
                  el?.scrollIntoView({ behavior: "smooth" });
                }}
                className="pl-btn"
                style={{ borderRadius: 8 }}
              >
                Find Tutors
              </button>
            </div>

            {/* Subject Pills: Maths, Physics, Chemistry, Biology, English, Coding, Music, Hindi */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                gap: 8,
                marginTop: 4,
              }}
            >
              {SUBJECT_PILLS.map((sub) => {
                const isActive = selectedSubject === sub;
                return (
                  <button
                    key={sub}
                    type="button"
                    onClick={() => setSelectedSubject(sub)}
                    style={{
                      padding: "8px 16px",
                      borderRadius: 999,
                      fontSize: "0.8125rem",
                      fontWeight: 500,
                      cursor: "pointer",
                      border: isActive
                        ? "1px solid #111111"
                        : "1px solid rgba(17, 17, 17, 0.14)",
                      background: isActive ? "#111111" : "#ffffff",
                      color: isActive ? "#ffffff" : "#4a4a4a",
                      transition: "all 0.2s ease",
                    }}
                  >
                    {sub}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── 3-Column Directory Layout matching reference video ── */}
      <div
        id="tutor-results"
        style={{
          maxWidth: 1380,
          marginInline: "auto",
          padding: "clamp(24px, 3.5vw, 40px) clamp(16px, 3vw, 32px) clamp(56px, 7vw, 88px)",
        }}
      >
        <div
          className="grid grid-cols-1 lg:grid-cols-12 items-start"
          style={{ gap: 22 }}
        >
          {/* ── LEFT SIDEBAR: Welcome Video, Platform Stats, Become a Tutor, Testimonials ── */}
          <aside className="lg:col-span-3 flex flex-col gap-4 order-2 lg:order-1">
            {/* 1. Welcome to HomeGuru YT Video */}
            <div style={SIDEBAR_CARD_STYLE}>
              <div
                style={{
                  borderRadius: 10,
                  overflow: "hidden",
                  aspectRatio: "16 / 9",
                  background: "#111111",
                  marginBottom: 12,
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
              <h2 style={{ margin: 0, fontSize: "0.95rem", fontWeight: 600, color: "#111111" }}>
                Welcome to HomeGuru
              </h2>
              <p style={{ margin: "3px 0 0", fontSize: "0.78rem", color: "#6b6b6b" }}>
                See how 1-on-1 tutoring works
              </p>
            </div>

            {/* 2. Platform Stats */}
            <div style={SIDEBAR_CARD_STYLE}>
              <h2 style={{ margin: "0 0 14px", fontSize: "0.95rem", fontWeight: 600, color: "#111111" }}>
                Platform Stats
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
                {PLATFORM_STATS.map((stat) => (
                  <div
                    key={stat.label}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      fontSize: "0.84rem",
                    }}
                  >
                    <span style={{ color: "#52525b" }}>{stat.label}</span>
                    <strong style={{ color: "#111111", fontWeight: 600 }}>{stat.value}</strong>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. Become a Tutor CTA */}
            <div style={SIDEBAR_CARD_STYLE}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
                <h2 style={{ margin: 0, fontSize: "0.95rem", fontWeight: 600, color: "#111111" }}>
                  Become a Tutor
                </h2>
                <span style={{ fontSize: "0.9rem", color: "#6b6b6b" }} aria-hidden="true">↗</span>
              </div>
              <p style={{ margin: "0 0 14px", fontSize: "0.8125rem", lineHeight: 1.5, color: "#6b6b6b" }}>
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
                  borderRadius: 8,
                  border: "1px solid rgba(17, 17, 17, 0.14)",
                  background: "#fafaf9",
                  color: "#111111",
                  fontSize: "0.8125rem",
                  fontWeight: 600,
                  textDecoration: "none",
                }}
              >
                Apply Now →
              </Link>
            </div>

            {/* 4. Testimonials */}
            <div style={SIDEBAR_CARD_STYLE}>
              <h2 style={{ margin: "0 0 14px", fontSize: "0.95rem", fontWeight: 600, color: "#111111" }}>
                Testimonials
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {SIDEBAR_TESTIMONIALS.map((rev) => (
                  <div
                    key={rev.name}
                    style={{
                      paddingBottom: 12,
                      borderBottom: "1px solid rgba(17, 17, 17, 0.06)",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
                      <strong style={{ fontSize: "0.8125rem", color: "#111111" }}>{rev.name}</strong>
                      <span style={{ fontSize: "0.72rem", color: "var(--pl-honey-deep)", letterSpacing: 1 }}>
                        ★★★★★
                      </span>
                    </div>
                    <p style={{ margin: 0, fontSize: "0.78rem", lineHeight: 1.5, color: "#52525b" }}>
                      &ldquo;{rev.quote}&rdquo;
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </aside>

          {/* ── CENTER COLUMN: Filter Bar + Tutor List ── */}
          <div className="lg:col-span-6 flex flex-col gap-4 order-1 lg:order-2">
            {/* Custom Pill Filters Bar */}
            <div
              ref={filterBarRef}
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 10,
                padding: "12px 14px",
                borderRadius: 14,
                border: "1px solid rgba(17, 17, 17, 0.08)",
                background: "#ffffff",
              }}
            >
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8 }}>
                <FilterDropdown
                  label="Category"
                  value={category}
                  defaultValue="All"
                  options={CATEGORY_OPTIONS}
                  isOpen={openMenu === "category"}
                  onToggle={() => setOpenMenu(openMenu === "category" ? null : "category")}
                  onSelect={(val) => {
                    setCategory(val);
                    setOpenMenu(null);
                  }}
                />

                <FilterDropdown
                  label="Language"
                  value={language}
                  defaultValue="Any"
                  options={LANGUAGE_OPTIONS}
                  isOpen={openMenu === "language"}
                  onToggle={() => setOpenMenu(openMenu === "language" ? null : "language")}
                  onSelect={(val) => {
                    setLanguage(val);
                    setOpenMenu(null);
                  }}
                />

                <FilterDropdown
                  label="Budget"
                  value={budget}
                  defaultValue="any"
                  options={BUDGET_OPTIONS}
                  isOpen={openMenu === "budget"}
                  onToggle={() => setOpenMenu(openMenu === "budget" ? null : "budget")}
                  onSelect={(val) => {
                    setBudget(val);
                    setOpenMenu(null);
                  }}
                />

                <button
                  type="button"
                  onClick={() => {
                    setOnlineOnly((prev) => !prev);
                    setOpenMenu(null);
                  }}
                  style={{
                    padding: "8px 14px",
                    borderRadius: 999,
                    border: onlineOnly
                      ? "1px solid var(--pl-honey-deep)"
                      : "1px solid rgba(17, 17, 17, 0.14)",
                    background: onlineOnly ? "var(--pl-honey-soft)" : "#ffffff",
                    color: onlineOnly ? "var(--pl-honey-deep)" : "#111111",
                    fontSize: "0.8125rem",
                    fontWeight: onlineOnly ? 600 : 500,
                    cursor: "pointer",
                    whiteSpace: "nowrap",
                    transition: "all 0.18s ease",
                  }}
                >
                  Online
                </button>

                <FilterDropdown
                  label="Experience"
                  value={experience}
                  defaultValue="any"
                  options={EXPERIENCE_OPTIONS}
                  isOpen={openMenu === "experience"}
                  onToggle={() => setOpenMenu(openMenu === "experience" ? null : "experience")}
                  onSelect={(val) => {
                    setExperience(val);
                    setOpenMenu(null);
                  }}
                />
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ fontSize: "0.78rem", color: "#6b6b6b" }}>
                  <strong style={{ color: "#111111" }}>{filteredTutors.length}</strong> tutors
                </span>
                <button
                  type="button"
                  onClick={resetFilters}
                  style={{
                    background: "none",
                    border: "none",
                    color: "#111111",
                    fontSize: "0.78rem",
                    fontWeight: 500,
                    textDecoration: "underline",
                    cursor: "pointer",
                  }}
                >
                  Reset
                </button>
              </div>
            </div>

            {/* Tutor Cards Stack */}
            {filteredTutors.length === 0 ? (
              <div
                style={{
                  textAlign: "center",
                  padding: "48px 20px",
                  borderRadius: 14,
                  border: "1px solid rgba(17, 17, 17, 0.08)",
                  background: "#ffffff",
                }}
              >
                <p style={{ margin: "0 0 12px", fontSize: "1rem", color: "#111111", fontWeight: 500 }}>
                  No tutors matched those exact filters.
                </p>
                <button type="button" onClick={resetFilters} className="pl-btn">
                  Show All Tutors
                </button>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {filteredTutors.map((t) => (
                  <div
                    key={t.slug}
                    onClick={() => openTutorProfile(t)}
                    className="pl-card"
                    style={{
                      padding: "20px",
                      borderRadius: 14,
                      border: "1px solid rgba(17, 17, 17, 0.08)",
                      background: "#ffffff",
                      cursor: "pointer",
                    }}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      {/* Left: Avatar + Details */}
                      <div style={{ display: "flex", alignItems: "flex-start", gap: 14, flex: 1, minWidth: 0 }}>
                        <div
                          style={{
                            width: 52,
                            height: 52,
                            borderRadius: "50%",
                            background: "#f4f4f3",
                            border: "1px solid rgba(17, 17, 17, 0.08)",
                            color: "#111111",
                            fontWeight: 600,
                            fontSize: "1.1rem",
                            display: "grid",
                            placeItems: "center",
                            flexShrink: 0,
                          }}
                        >
                          {t.name[0]}
                        </div>

                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 8, marginBottom: 6 }}>
                            <h2 style={{ margin: 0, fontSize: "1.05rem", fontWeight: 600, color: "#111111" }}>
                              {t.name}
                            </h2>
                            <span
                              style={{
                                fontSize: "0.6875rem",
                                fontWeight: 600,
                                color: "#065f46",
                                background: "#ecfdf5",
                                border: "1px solid #a7f3d0",
                                padding: "2px 8px",
                                borderRadius: 6,
                              }}
                            >
                              ✓ Verified
                            </span>
                          </div>

                          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 8 }}>
                            <span
                              style={{
                                fontSize: "0.72rem",
                                fontWeight: 600,
                                padding: "3px 9px",
                                borderRadius: 6,
                                background: "var(--pl-honey-soft)",
                                color: "var(--pl-honey-deep)",
                              }}
                            >
                              {t.subject}
                            </span>
                            <span
                              style={{
                                fontSize: "0.72rem",
                                padding: "3px 9px",
                                borderRadius: 6,
                                background: "#f4f4f3",
                                color: "#111111",
                              }}
                            >
                              {t.boards}
                            </span>
                          </div>

                          <p style={{ margin: "0 0 8px", fontSize: "0.78rem", color: "#6b6b6b" }}>
                            ★ {t.rating} · {t.experience} · {t.languages.join(", ")} · {t.city}
                          </p>

                          <p className="pl-body" style={{ margin: 0, fontSize: "0.84rem", lineHeight: 1.55 }}>
                            {t.bio}
                          </p>
                        </div>
                      </div>

                      {/* Right: Price + Book Demo */}
                      <div
                        className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-2 shrink-0 pt-3 sm:pt-0 border-t sm:border-t-0 border-black/5"
                      >
                        <div style={{ textAlign: "right" }}>
                          <div style={{ fontSize: "1.25rem", fontWeight: 700, color: "#111111", lineHeight: 1.1 }}>
                            ₹{t.price}
                          </div>
                          <div style={{ fontSize: "0.72rem", color: "#6b6b6b" }}>per session</div>
                        </div>

                        <Link
                          href={`/free-demo?tutor=${encodeURIComponent(t.name)}`}
                          onClick={(e) => e.stopPropagation()}
                          className="pl-btn pl-btn-ghost"
                          style={{
                            padding: "9px 20px",
                            fontSize: "0.8125rem",
                            fontWeight: 600,
                            whiteSpace: "nowrap",
                            background: "#ffffff",
                            color: "#111111",
                            border: "1px solid rgba(17, 17, 17, 0.18)",
                            borderRadius: 999,
                          }}
                        >
                          Book Demo
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* ── RIGHT SIDEBAR: Today's Blogs + Top Tutors ── */}
          <aside className="lg:col-span-3 flex flex-col gap-4 order-3">
            {/* 1. Today's Blogs */}
            <div style={SIDEBAR_CARD_STYLE}>
              <h2 style={{ margin: "0 0 14px", fontSize: "0.95rem", fontWeight: 600, color: "#111111" }}>
                Today&apos;s Blogs
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {todaysBlogs.map((blog) => (
                  <Link
                    key={blog.slug}
                    href={`/blogs/${blog.slug}`}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 10,
                      textDecoration: "none",
                      paddingBottom: 12,
                      borderBottom: "1px solid rgba(17, 17, 17, 0.06)",
                    }}
                  >
                    <span
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: 7,
                        background: "#f4f4f3",
                        color: "#111111",
                        fontSize: "0.72rem",
                        fontWeight: 700,
                        display: "grid",
                        placeItems: "center",
                        flexShrink: 0,
                        marginTop: 2,
                      }}
                    >
                      H
                    </span>
                    <div>
                      <span style={{ display: "block", fontSize: "0.7rem", color: "#8c8591", marginBottom: 2 }}>
                        HomeGuru · {blog.category}
                      </span>
                      <span style={{ fontSize: "0.825rem", fontWeight: 500, color: "#111111", lineHeight: 1.35 }}>
                        {blog.title}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
              <Link
                href="/blogs"
                style={{
                  display: "inline-block",
                  marginTop: 12,
                  fontSize: "0.8125rem",
                  fontWeight: 600,
                  color: "var(--pl-honey-deep)",
                  textDecoration: "none",
                }}
              >
                Show more →
              </Link>
            </div>

            {/* 2. Top Tutors */}
            <div style={SIDEBAR_CARD_STYLE}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
                <h2 style={{ margin: 0, fontSize: "0.95rem", fontWeight: 600, color: "#111111" }}>
                  Top Tutors
                </h2>
                <span style={{ fontSize: "0.85rem", color: "var(--pl-honey-deep)" }} aria-hidden="true">★</span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {TOP_TUTORS_SIDEBAR.map((tt) => (
                  <button
                    key={tt.slug}
                    type="button"
                    onClick={() => openTutorProfile(tt)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      width: "100%",
                      textAlign: "left",
                      background: "transparent",
                      border: "none",
                      borderBottom: "1px solid rgba(17, 17, 17, 0.06)",
                      padding: "0 0 10px",
                      cursor: "pointer",
                    }}
                  >
                    <span
                      style={{
                        width: 34,
                        height: 34,
                        borderRadius: "50%",
                        background: "#f4f4f3",
                        border: "1px solid rgba(17, 17, 17, 0.08)",
                        color: "#111111",
                        fontWeight: 600,
                        fontSize: "0.82rem",
                        display: "grid",
                        placeItems: "center",
                        flexShrink: 0,
                      }}
                    >
                      {tt.name[0]}
                    </span>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: "0.84rem", fontWeight: 600, color: "#111111" }}>
                        {tt.name}
                      </div>
                      <div style={{ fontSize: "0.74rem", color: "#6b6b6b", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                        {tt.subtitle}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
