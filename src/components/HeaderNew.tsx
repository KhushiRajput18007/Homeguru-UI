"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";

const CATEGORIES = ["Academic", "Non-Academic", "Languages", "Competitive Exams"];
const BOARDS = ["CBSE", "ICSE", "IB", "IGCSE", "State Board"];

const ACADEMIC_DATA: Record<string, Record<string, string[]>> = {
  CBSE: {
    "Grade 1-2": ["Mathematics", "English", "EVS", "Hindi", "GK", "Art & Craft", "Moral Science"],
    "Grade 3-5": ["Mathematics", "English", "EVS", "Hindi", "Science", "Social Studies", "GK", "Computer Basics", "Sanskrit"],
    "Grade 6-8": ["Mathematics", "Science", "Social Science", "English", "Hindi", "Sanskrit", "Computer Science", "French", "German", "Art Education", "Physical Education"],
    "Grade 9-10": ["Mathematics", "Science", "Social Science", "English", "Hindi", "Sanskrit", "Computer Science", "IT", "French", "German", "Home Science", "Painting", "Music"],
    "Grade 11 Science": ["Mathematics", "Physics", "Chemistry", "Biology", "Computer Science", "IP", "Physical Education", "English", "Biotechnology"],
    "Grade 11 Commerce": ["Accountancy", "Business Studies", "Economics", "Mathematics", "IP", "English", "Entrepreneurship", "Physical Education"],
    "Grade 11 Humanities": ["History", "Geography", "Political Science", "Psychology", "Sociology", "Economics", "English", "Hindi", "Philosophy", "Fine Arts"],
    "Grade 12 Science": ["Mathematics", "Physics", "Chemistry", "Biology", "Computer Science", "IP", "Physical Education", "English", "Biotechnology"],
    "Grade 12 Commerce": ["Accountancy", "Business Studies", "Economics", "Mathematics", "IP", "English", "Entrepreneurship", "Physical Education"],
    "Grade 12 Humanities": ["History", "Geography", "Political Science", "Psychology", "Sociology", "Economics", "English", "Hindi", "Philosophy", "Fine Arts"],
  },
  ICSE: {
    "Grade 1-3": ["English", "Mathematics", "EVS", "Hindi", "GK", "Art", "Computer Studies", "Moral Science"],
    "Grade 4-5": ["English", "Mathematics", "Science", "Social Studies", "Hindi", "Computer Studies", "GK", "Art", "2nd Language"],
    "Grade 6-8": ["Mathematics", "Physics", "Chemistry", "Biology", "History & Civics", "Geography", "English", "Hindi", "Computer Applications", "French", "Art"],
    "Grade 9-10": ["Mathematics", "Physics", "Chemistry", "Biology", "History & Civics", "Geography", "Computer Applications", "Economics", "Commercial Studies", "English Language", "English Literature", "Hindi", "Environmental Science"],
    "Grade 11-12 (ISC) Science": ["Mathematics", "Physics", "Chemistry", "Biology", "Computer Science", "Biotechnology", "Electronics", "English"],
    "Grade 11-12 (ISC) Commerce": ["Accounts", "Commerce", "Economics", "Business Studies", "Mathematics", "Computer Science", "English"],
    "Grade 11-12 (ISC) Arts": ["History", "Geography", "Political Science", "Sociology", "Psychology", "Economics", "English", "Hindi", "Elective English"],
  },
  IB: {
    "PYP (Year 1-5)": ["Language Arts", "Mathematics", "Science", "Social Studies", "Arts", "Personal & Social Education", "Physical Education"],
    "MYP (Year 6-8)": ["English", "Mathematics", "Sciences", "Individuals & Societies", "Arts", "Design", "Physical & Health Education", "French", "Spanish"],
    "MYP (Year 9-10)": ["English", "Mathematics", "Biology", "Chemistry", "Physics", "History", "Geography", "Economics", "Visual Arts", "Design Technology", "Computer Science"],
    "DP (Year 11-12) Group 1-3": ["English A Literature", "English A Language & Literature", "French B", "Spanish B", "Hindi B", "Economics", "History", "Psychology", "Business Management", "Geography", "Global Politics"],
    "DP (Year 11-12) Group 4-6": ["Biology", "Chemistry", "Physics", "Computer Science", "Environmental Systems", "Mathematics AA", "Mathematics AI", "Visual Arts", "Film", "Music", "Theatre", "Extended Essay", "Theory of Knowledge"],
    "AP Courses": ["AP Biology", "AP Chemistry", "AP Physics 1 & 2", "AP Physics C", "AP Calculus AB & BC", "AP Statistics", "AP Computer Science A", "AP Computer Science Principles", "AP Macroeconomics", "AP Microeconomics", "AP Psychology", "AP World History", "AP US History", "AP English Language", "AP English Literature"],
  },
  IGCSE: {
    "Lower Secondary (Year 7-8)": ["English", "Mathematics", "Science", "History", "Geography", "Art & Design", "ICT", "French", "Spanish", "Music"],
    "IGCSE (Year 9-10)": ["Mathematics", "Additional Mathematics", "Physics", "Chemistry", "Biology", "Combined Science", "History", "Geography", "Economics", "Business Studies", "Accounting", "English Language", "English Literature", "Computer Science", "ICT", "Art & Design", "French", "Spanish", "Music"],
    "AS Level (Year 11)": ["Mathematics", "Further Mathematics", "Physics", "Chemistry", "Biology", "Economics", "Business", "Accounting", "Psychology", "Sociology", "History", "Geography", "English Language", "Computer Science", "Law"],
    "A Level (Year 12)": ["Mathematics", "Further Mathematics", "Physics", "Chemistry", "Biology", "Economics", "Business", "Accounting", "Psychology", "Sociology", "History", "Geography", "English Literature", "Computer Science", "Law", "Media Studies"],
  },
  "State Board": {
    Maharashtra: ["Mathematics", "Science", "Social Science", "English", "Hindi", "Marathi", "History", "Geography", "Algebra", "Geometry"],
    Karnataka: ["Mathematics", "Science", "Social Science", "English", "Kannada", "Hindi", "Physics", "Chemistry", "Biology"],
    "Tamil Nadu": ["Mathematics", "Science", "Social Science", "English", "Tamil", "Physics", "Chemistry", "Biology", "Computer Science", "Commerce"],
    Kerala: ["Mathematics", "Physics", "Chemistry", "Biology", "Social Science", "English", "Malayalam", "Hindi", "IT"],
    "West Bengal": ["Mathematics", "Physical Science", "Life Science", "History", "Geography", "English", "Bengali", "Hindi"],
    Rajasthan: ["Mathematics", "Science", "Social Science", "English", "Hindi", "Sanskrit", "Computer", "Drawing"],
    "UP Board": ["Mathematics", "Science", "Social Science", "English", "Hindi", "Sanskrit", "Commerce", "Agriculture"],
    Gujarat: ["Mathematics", "Science", "Social Science", "English", "Gujarati", "Hindi", "Sanskrit", "Computer"],
  },
};

const NON_ACADEMIC_SKILLS = [
  "Music (Vocal)", "Music (Instrumental)", "Guitar", "Piano", "Tabla", "Dance",
  "Yoga & Meditation", "Chess", "Abacus", "Vedic Maths", "Art & Drawing", "Digital Art",
  "Photography", "Coding (Python)", "Coding (Scratch)", "Web Development", "App Development",
  "Public Speaking", "Creative Writing", "Calligraphy", "Robotics", "Video Editing",
  "Graphic Design", "Cooking",
];

const FOREIGN_LANGUAGES = [
  "English (Speaking)", "English (IELTS/TOEFL)", "German", "French", "Spanish",
  "Russian", "Chinese (Mandarin)", "Japanese", "Korean", "Arabic", "Italian", "Portuguese",
];

const REGIONAL_LANGUAGES = [
  "Hindi", "Tamil", "Punjabi", "Sanskrit", "Kannada", "Urdu", "Marathi", "Telugu",
  "Bengali", "Gujarati", "Malayalam", "Odia", "Assamese", "Nepali", "Sindhi", "Kashmiri",
];

const EXAMS_DATA: Record<string, string[]> = {
  Engineering: ["JEE Mains", "JEE Advanced", "BITSAT", "VITEEE", "MHT CET", "WBJEE", "SRMJEEE", "COMEDK", "KCET", "AP EAMCET", "TS EAMCET", "GATE"],
  Medical: ["NEET UG", "NEET PG", "JIPMER", "AIIMS", "FMGE", "NEET SS"],
  Law: ["CLAT", "AILET", "LSAT India", "DU LLB", "MH CET Law", "KLEE", "AP LAWCET"],
  "Commerce & MBA": ["CAT", "MAT", "XAT", "SNAP", "NMAT", "CMAT", "IPMAT", "CUET PG", "CA Foundation", "CS Foundation", "CMA"],
  "Civil Services": ["UPSC CSE (Prelims)", "UPSC CSE (Mains)", "UPSC IFS", "State PSC", "IAS Interview Prep"],
  "Government Jobs": ["SSC CGL", "SSC CHSL", "SSC MTS", "NDA", "CDS", "AFCAT", "Bank PO (SBI/IBPS)", "Bank Clerk", "RBI Grade B", "Railway RRB NTPC", "Railway Group D", "DRDO", "ISRO"],
  "Study Abroad": ["IELTS", "TOEFL", "GRE", "GMAT", "SAT", "ACT", "PTE", "Duolingo English", "MCAT", "LSAT (US)"],
  "School Olympiads": ["IMO", "NSO", "IEO", "NTSE", "KVPY", "Science Olympiad", "Math Olympiad", "SOF", "ASSET", "Unified Cyber Olympiad"],
  Teaching: ["CTET", "PTET", "State TET", "UGC NET", "CSIR NET", "SLET"],
  "Design & Architecture": ["NATA", "JEE Paper 2", "NID", "NIFT", "UCEED", "CEED"],
};

const MORE_ITEMS = [
  { label: "Blogs", href: "/blogs" },
  { label: "Educational News", href: "/educational-news" },
  { label: "PYQs", href: "/pyqs" },
  { label: "Quiz", href: "/quiz" },
  { label: "Practice", href: "/practice" },
  { label: "Study Path", href: "/study-path" },
  { label: "Smart Time Table", href: "/study-timetable" },
  { label: "Flash Cards", href: "/flashcards" },
  { label: "Focus Time", href: "/focus-time" },
] as const;

const FLASHCARD_EXCLUDED_CLASSES = new Set([
  "Grade 1-2",
  "Grade 3-5",
  "Grade 6-8",
  "Grade 1-3",
  "Grade 4-5",
  "PYP (Year 1-5)",
  "MYP (Year 6-8)",
  "Lower Secondary (Year 7-8)",
]);

const DUMMY_EDU_NEWS = [
  {
    date: "Dec 2026",
    tag: "CBSE",
    title: "CBSE Releases 2026–27 Sample Papers & Competency-Based Question Guidelines",
    summary: "Updated marking schemes and case-study weightage announced for Classes 10 and 12.",
  },
  {
    date: "Dec 2026",
    tag: "JEE / NEET",
    title: "NTA Publishes Tentative 2027 Exam Calendar for JEE Main & NEET UG",
    summary: "Check registration windows, syllabus clarifications, and admit card timelines.",
  },
  {
    date: "Nov 2026",
    tag: "Curriculum",
    title: "NEP 2020 Skill & AI Literacy Modules Expanded Across Indian School Boards",
    summary: "Practical problem-solving and interdisciplinary assessments rolling out for Grades 6–12.",
  },
];

interface BlogPost {
  slug: string;
  title: string;
  date: string;
  tags?: string[];
  coverImage?: string;
  published?: boolean;
}

interface HeaderNewProps {
  latestBlogTitle?: string;
  latestBlogHref?: string;
  latestBlogImage?: string;
  showProfile?: boolean;
  userPoints?: number;
  userName?: string;
  transparentLogo?: boolean;
}

function CaretDownIcon({
  size = 11,
  className = "",
  style,
}: {
  size?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      fill="currentColor"
      viewBox="0 0 256 256"
      className={className}
      style={style}
    >
      <path d="M216.49,104.49l-80,80a12,12,0,0,1-17,0l-80-80a12,12,0,0,1,17-17L128,159l71.51-71.52a12,12,0,0,1,17,17Z" />
    </svg>
  );
}

function PhoneIcon({
  size = 15,
  style,
}: {
  size?: number;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      fill="currentColor"
      viewBox="0 0 256 256"
      style={style}
    >
      <path d="M222.37,158.46l-47.11-21.11-.13-.06a16,16,0,0,0-15.17,1.4,8.12,8.12,0,0,0-.75.56L134.87,160c-15.42-7.49-31.34-23.29-38.83-38.51l20.78-24.71c.2-.25.39-.5.57-.77a16,16,0,0,0,1.32-15.06l0-.12L97.54,33.64a16,16,0,0,0-16.62-9.52A56.26,56.26,0,0,0,32,80c0,79.4,64.6,144,144,144a56.26,56.26,0,0,0,55.88-48.92A16,16,0,0,0,222.37,158.46ZM176,208A128.14,128.14,0,0,1,48,80,40.2,40.2,0,0,1,82.87,40a.61.61,0,0,0,0,.12l21,47L83.2,111.86a6.13,6.13,0,0,0-.57.77,16,16,0,0,0-1,15.7c9.06,18.53,27.73,37.06,46.46,46.11a16,16,0,0,0,15.75-1.14,8.44,8.44,0,0,0,.74-.56L168.89,152l47,21.05h0s.08,0,.11,0A40.21,40.21,0,0,1,176,208Z" />
    </svg>
  );
}

export default function HeaderNew({
  latestBlogTitle = "Latest from HomeGuru",
  latestBlogHref = "https://www.homeguruworld.com/blogs/",
  latestBlogImage = "",
  showProfile = false,
  userPoints = 1280,
  userName = "Swastik",
  transparentLogo = false,
}: HeaderNewProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("Academic");
  const [selectedBoard, setSelectedBoard] = useState<string | null>(null);
  const [selectedClass, setSelectedClass] = useState<string | null>(null);
  const [selectedExamType, setSelectedExamType] = useState<string | null>(null);
  const [moreItem, setMoreItem] = useState<string>("Blogs");
  const [moreCategory, setMoreCategory] = useState<string>("Academic");
  const [moreBoard, setMoreBoard] = useState<string | null>("CBSE");
  const [moreClass, setMoreClass] = useState<string | null>(null);
  const [moreExamType, setMoreExamType] = useState<string | null>("Engineering");
  const [pyqExamType, setPyqExamType] = useState<string>("Engineering");
  const [blogs, setBlogs] = useState<BlogPost[]>([]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    fetch("https://hg-cms-prod.s3.ap-south-1.amazonaws.com/blogs/blogs.json")
      .then((res) => res.json())
      .then((data: BlogPost[]) => setBlogs(data.filter((b) => b.published).slice(0, 3)))
      .catch(() => {});
  }, []);

  const openMenu = useCallback((menu: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    if (menu === "1on1") {
      setSelectedCategory("Academic");
      setSelectedBoard(null);
      setSelectedClass(null);
      setSelectedExamType(null);
    }
    if (menu === "more") {
      setMoreItem("Blogs");
      setMoreCategory("Academic");
      setMoreBoard("CBSE");
      setMoreClass(null);
      setMoreExamType("Engineering");
      setPyqExamType("Engineering");
    }
    setActiveMenu(menu);
  }, []);

  const scheduleClose = useCallback(() => {
    closeTimer.current = setTimeout(() => setActiveMenu(null), 200);
  }, []);

  const cancelClose = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  }, []);

  const fontMatter = "Matter, sans-serif";
  const itemStyle: React.CSSProperties = {
    display: "block",
    padding: "9px 12px",
    borderRadius: 8,
    textDecoration: "none",
    fontFamily: fontMatter,
    fontSize: 14,
    fontWeight: 400,
    color: "#1d1d1f",
    letterSpacing: "-0.01em",
    transition: "background 0.12s",
    cursor: "pointer",
    whiteSpace: "nowrap",
  };
  const labelStyle: React.CSSProperties = {
    fontFamily: fontMatter,
    fontSize: 11,
    fontWeight: 600,
    letterSpacing: "0.06em",
    textTransform: "uppercase",
    color: "#86868b",
    padding: "0 12px",
    marginBottom: 6,
    display: "block",
  };

  return (
    <>
      <style>{`
        .hg-shell {
          position: relative; z-index: 10000;
          transition: border-radius 0.4s cubic-bezier(0.16,1,0.3,1),
                      margin 0.4s cubic-bezier(0.16,1,0.3,1),
                      max-width 0.4s cubic-bezier(0.16,1,0.3,1),
                      border-color 0.4s cubic-bezier(0.16,1,0.3,1),
                      box-shadow 0.4s cubic-bezier(0.16,1,0.3,1),
                      background 0.4s cubic-bezier(0.16,1,0.3,1),
                      backdrop-filter 0.4s cubic-bezier(0.16,1,0.3,1),
                      border-bottom-color 0.4s cubic-bezier(0.16,1,0.3,1);
        }
        .hg-backdrop {
          position: fixed; inset: 0;
          background: rgba(0,0,0,0.18);
          backdrop-filter: blur(6px);
          -webkit-backdrop-filter: blur(6px);
          z-index: 9998; pointer-events: none;
        }
        .hg-nav-btn {
          display: inline-flex; align-items: center; gap: 4px;
          padding: 6px 14px; border-radius: 999px; border: none;
          background: transparent; cursor: pointer;
          font-family: Matter, sans-serif; font-weight: 500;
          font-size: 11.5px; letter-spacing: 0.06em;
          text-transform: uppercase;
          transition: background 0.15s, color 0.3s; white-space: nowrap;
        }
        .hg-nav-btn:hover, .hg-nav-btn.active { background: rgba(128,128,128,0.12); }
        .hg-nav-btn .chevron { opacity: 0.55; transition: transform 0.2s, opacity 0.2s; }
        .hg-nav-btn.active .chevron { transform: rotate(180deg); opacity: 0.8; }
        .hg-nav-link {
          display: inline-flex; align-items: center;
          padding: 6px 14px; border-radius: 999px;
          font-family: Matter, sans-serif; font-weight: 500;
          font-size: 11.5px; letter-spacing: 0.06em;
          text-transform: uppercase;
          text-decoration: none; transition: background 0.15s, color 0.3s; white-space: nowrap;
        }
        .hg-nav-link:hover { background: rgba(128,128,128,0.12); }
        .hg-unscrolled .hg-nav-btn,
        .hg-unscrolled .hg-nav-link { color: #fff; }
        .hg-scrolled .hg-nav-btn,
        .hg-scrolled .hg-nav-link { color: #1d1d1f; }
        .hg-hamburger { display: flex; }
        @media (min-width: 768px) {
          .hg-hamburger { display: none !important; }
        }
        .hg-panel {
          position: absolute; top: calc(100% + 1px);
          left: -1px; right: -1px; z-index: 10001;
          pointer-events: none; transform-origin: top center;
        }
        .hg-panel-inner {
          pointer-events: auto;
          background: rgba(255,255,255,0.92);
          backdrop-filter: blur(20px) saturate(180%);
          -webkit-backdrop-filter: blur(20px) saturate(180%);
          border-radius: 0 0 24px 24px;
          border-left: 1px solid rgba(255,255,255,0.5);
          border-right: 1px solid rgba(255,255,255,0.5);
          border-bottom: 1px solid rgba(0,0,0,0.06);
          box-shadow: 0 20px 60px rgba(0,0,0,0.10), 0 4px 16px rgba(0,0,0,0.05);
          overflow: hidden;
        }
        .hg-link:hover { background: #f5f5f7 !important; }
        .hg-card-link:hover { opacity: 0.92; }
      `}</style>

      <AnimatePresence>
        {activeMenu && (
          <motion.div
            className="hg-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            style={{ pointerEvents: "none" }}
          />
        )}
      </AnimatePresence>

      <header className="fixed top-0 right-0 left-0 z-[10000] w-full">
        <div
          className={`hg-shell mx-auto ${
            scrolled ? "hg-scrolled" : transparentLogo ? "hg-unscrolled" : "hg-scrolled"
          }${scrolled ? " max-w-width-mx" : ""}`}
          onMouseLeave={scheduleClose}
          style={{
            background: scrolled
              ? "rgba(255,255,255,0.72)"
              : transparentLogo
              ? "transparent"
              : "#fff",
            backdropFilter: scrolled ? "blur(20px) saturate(180%)" : "none",
            WebkitBackdropFilter: scrolled ? "blur(20px) saturate(180%)" : "none",
            borderTop: scrolled ? "1px solid rgba(255,255,255,0.5)" : "1px solid transparent",
            borderLeft: scrolled ? "1px solid rgba(255,255,255,0.5)" : "1px solid transparent",
            borderRight: scrolled ? "1px solid rgba(255,255,255,0.5)" : "1px solid transparent",
            borderBottom: "1px solid rgba(0,0,0,0.06)",
            borderRadius: activeMenu ? "24px 24px 0 0" : scrolled ? 28 : 0,
            boxShadow: scrolled
              ? "0 4px 30px rgba(0,0,0,0.08), 0 1px 3px rgba(0,0,0,0.04)"
              : "none",
            marginTop: scrolled ? 14 : 0,
            maxWidth: scrolled ? undefined : "100%",
          }}
        >
          <nav
            className="flex justify-between items-center py-3 pr-4 pl-6 w-full"
            style={{ overflow: "visible" }}
          >
            <a href="/" className="flex flex-1 items-center">
              <img
                src="/hg.png"
                alt="HomeGuru"
                style={{ height: "28px", width: "28px" }}
                className="md:hidden"
              />
              <img
                src="/logo.webp"
                alt="HomeGuru"
                style={{
                  height: "28px",
                  width: "auto",
                  filter: transparentLogo && !scrolled ? "brightness(0) invert(1)" : "none",
                  transition: "filter 0.3s",
                }}
                className="hidden md:block"
              />
            </a>

            <div className="hidden md:flex flex-2 justify-center items-center gap-1">
              <button
                className={`hg-nav-btn${activeMenu === "1on1" ? " active" : ""}`}
                onMouseEnter={() => openMenu("1on1")}
              >
                1 on 1 Classes <CaretDownIcon size={11} className="chevron" />
              </button>
              <a href="/become-a-tutor" className="hg-nav-link">
                Become a Tutor
              </a>
              <a href="/about-us" className="hg-nav-link">
                About
              </a>
              <a href="/rewards" className="hg-nav-link">
                Store
              </a>
              <button
                className={`hg-nav-btn${activeMenu === "more" ? " active" : ""}`}
                onMouseEnter={() => openMenu("more")}
              >
                More <CaretDownIcon size={11} className="chevron" />
              </button>
            </div>

            <div className="hidden md:flex flex-1 justify-end items-center gap-2.5">
              {showProfile ? (
                <div style={{ position: "relative" }}>
                  <button
                    onClick={() => setProfileOpen(!profileOpen)}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 10,
                      padding: "5px 14px 5px 6px",
                      borderRadius: 999,
                      background: "transparent",
                      border: "1px solid rgba(0,0,0,0.1)",
                      cursor: "pointer",
                      transition: "background 0.15s",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "#f5f5f7")}
                    onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                  >
                    <div
                      style={{
                        width: 32,
                        height: 32,
                        borderRadius: "50%",
                        background: "#F97316",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#fff",
                        fontFamily: fontMatter,
                        fontSize: 13,
                        fontWeight: 700,
                        flexShrink: 0,
                      }}
                    >
                      {userName.charAt(0).toUpperCase()}
                    </div>
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 5,
                        fontFamily: fontMatter,
                        fontSize: 13,
                        fontWeight: 600,
                        color: "#1d1d1f",
                        whiteSpace: "nowrap",
                      }}
                    >
                      <span
                        style={{
                          width: 14,
                          height: 14,
                          borderRadius: "50%",
                          background: "#F97316",
                          flexShrink: 0,
                        }}
                      />
                      {userPoints.toLocaleString()}
                    </span>
                    <CaretDownIcon
                      size={11}
                      style={{
                        opacity: 0.45,
                        transition: "transform 0.2s",
                        transform: profileOpen ? "rotate(180deg)" : "rotate(0)",
                      }}
                    />
                  </button>

                  <AnimatePresence>
                    {profileOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -6, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -6, scale: 0.97 }}
                        transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
                        style={{
                          position: "absolute",
                          top: "calc(100% + 8px)",
                          right: 0,
                          width: 240,
                          background: "#fff",
                          borderRadius: 16,
                          border: "1px solid rgba(0,0,0,0.08)",
                          boxShadow: "0 12px 40px rgba(0,0,0,0.12)",
                          overflow: "hidden",
                          zIndex: 10002,
                        }}
                      >
                        <div style={{ padding: "16px 16px 12px", borderBottom: "1px solid rgba(0,0,0,0.05)" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                            <div
                              style={{
                                width: 38,
                                height: 38,
                                borderRadius: "50%",
                                background: "#F97316",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                color: "#fff",
                                fontFamily: fontMatter,
                                fontSize: 15,
                                fontWeight: 700,
                                flexShrink: 0,
                              }}
                            >
                              {userName.charAt(0).toUpperCase()}
                            </div>
                            <div>
                              <p
                                style={{
                                  fontFamily: fontMatter,
                                  fontSize: 14,
                                  fontWeight: 600,
                                  color: "#1d1d1f",
                                  margin: 0,
                                  lineHeight: 1.3,
                                }}
                              >
                                {userName}
                              </p>
                              <p style={{ fontFamily: fontMatter, fontSize: 11, color: "#999", margin: 0 }}>
                                Student
                              </p>
                            </div>
                          </div>
                        </div>
                        <div
                          style={{
                            padding: "12px 16px",
                            borderBottom: "1px solid rgba(0,0,0,0.05)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                          }}
                        >
                          <span style={{ fontFamily: fontMatter, fontSize: 12, color: "#888", fontWeight: 500 }}>
                            GuruCoins
                          </span>
                          <span
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: 5,
                              fontFamily: fontMatter,
                              fontSize: 15,
                              fontWeight: 700,
                              color: "#F97316",
                            }}
                          >
                            <span
                              style={{
                                width: 14,
                                height: 14,
                                borderRadius: "50%",
                                background: "#F97316",
                                flexShrink: 0,
                              }}
                            />
                            {userPoints.toLocaleString()}
                          </span>
                        </div>
                        <div style={{ padding: "6px 8px" }}>
                          {[
                            { label: "My Rewards", href: "/rewards" },
                            { label: "My Sessions", href: "#" },
                            { label: "Settings", href: "#" },
                          ].map((item) => (
                            <a
                              key={item.label}
                              href={item.href}
                              className="hg-link"
                              style={{ ...itemStyle, fontSize: 13, padding: "9px 10px" }}
                              onMouseEnter={(e) => (e.currentTarget.style.background = "#f5f5f7")}
                              onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                            >
                              {item.label}
                            </a>
                          ))}
                        </div>
                        <div style={{ padding: "4px 8px 8px", borderTop: "1px solid rgba(0,0,0,0.05)" }}>
                          <a
                            href="/"
                            className="hg-link"
                            style={{ ...itemStyle, fontSize: 13, padding: "9px 10px", color: "#EF4444" }}
                            onMouseEnter={(e) => (e.currentTarget.style.background = "#FEF2F2")}
                            onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                          >
                            Sign Out
                          </a>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <>
                  <a href="/student-signup">
                    <button
                      style={{
                        fontFamily: fontMatter,
                        fontWeight: 600,
                        fontSize: 13,
                        padding: "9px 22px",
                        borderRadius: 999,
                        background: "#F97316",
                        color: "#fff",
                        border: "none",
                        cursor: "pointer",
                        letterSpacing: "-0.01em",
                        transition: "all 0.3s",
                        boxShadow: "0 2px 10px rgba(249,115,22,0.25)",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.boxShadow = "0 4px 16px rgba(249,115,22,0.35)";
                        e.currentTarget.style.transform = "scale(1.02)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.boxShadow = "0 2px 10px rgba(249,115,22,0.25)";
                        e.currentTarget.style.transform = "scale(1)";
                      }}
                    >
                      Get Started
                    </button>
                  </a>
                  <a href="https://app.homeguruworld.com/login?source=homeguruworld.com">
                    <button
                      style={{
                        fontFamily: fontMatter,
                        fontWeight: 500,
                        fontSize: 13,
                        padding: "9px 22px",
                        borderRadius: 999,
                        background: "transparent",
                        color: scrolled ? "#1d1d1f" : "#fff",
                        border: `1px solid ${scrolled ? "rgba(0,0,0,0.12)" : "rgba(255,255,255,0.5)"}`,
                        cursor: "pointer",
                        letterSpacing: "-0.01em",
                        transition: "all 0.2s",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = scrolled ? "#f5f5f7" : "rgba(255,255,255,0.15)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = "transparent";
                      }}
                    >
                      Login
                    </button>
                  </a>
                </>
              )}
            </div>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="hg-hamburger"
              aria-label="Toggle Menu"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 36,
                height: 36,
                border: "none",
                background: "none",
                cursor: "pointer",
                padding: 4,
                flexShrink: 0,
              }}
            >
              {mobileOpen ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  fill={scrolled ? "#1d1d1f" : "#fff"}
                  viewBox="0 0 256 256"
                >
                  <path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z" />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  fill={scrolled ? "#1d1d1f" : "#fff"}
                  viewBox="0 0 256 256"
                >
                  <path d="M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128ZM40,72H216a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16ZM216,184H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z" />
                </svg>
              )}
            </button>
          </nav>

          <AnimatePresence>
            {activeMenu === "1on1" && (
              <motion.div
                key="1on1"
                className="hg-panel"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                onMouseEnter={cancelClose}
                onMouseLeave={scheduleClose}
              >
                <div
                  className="hg-panel-inner"
                  style={{
                    display: "flex",
                    minHeight: 340,
                    background: "rgba(255,255,255,0.92)",
                    backdropFilter: "blur(20px) saturate(180%)",
                  }}
                >
                  <div
                    style={{
                      flex: "0 0 180px",
                      padding: "20px 0",
                      borderRight: "1px solid rgba(0,0,0,0.06)",
                    }}
                  >
                    <span style={labelStyle}>Explore</span>
                    {CATEGORIES.map((cat) => (
                      <div
                        key={cat}
                        onMouseEnter={() => {
                          setSelectedCategory(cat);
                          setSelectedBoard(null);
                          setSelectedClass(null);
                          setSelectedExamType(null);
                        }}
                        className="hg-link"
                        style={{
                          ...itemStyle,
                          fontSize: 13,
                          padding: "10px 20px",
                          background: selectedCategory === cat ? "#f5f5f7" : "transparent",
                          fontWeight: selectedCategory === cat ? 500 : 400,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                        }}
                      >
                        {cat}
                        <CaretDownIcon
                          size={10}
                          style={{ opacity: 0.3, transform: "rotate(-90deg)" }}
                        />
                      </div>
                    ))}
                  </div>

                  <div
                    style={{
                      flex: "0 0 200px",
                      padding: "20px 0",
                      borderRight: "1px solid rgba(0,0,0,0.06)",
                      overflowY: "auto",
                      maxHeight: 400,
                    }}
                  >
                    {selectedCategory === "Academic" && (
                      <>
                        <span style={labelStyle}>Boards</span>
                        {BOARDS.map((board) => (
                          <div
                            key={board}
                            onMouseEnter={() => {
                              setSelectedBoard(board);
                              setSelectedClass(null);
                            }}
                            className="hg-link"
                            style={{
                              ...itemStyle,
                              fontSize: 13,
                              padding: "10px 20px",
                              background: selectedBoard === board ? "#f5f5f7" : "transparent",
                              fontWeight: selectedBoard === board ? 500 : 400,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "space-between",
                            }}
                          >
                            {board}
                            <CaretDownIcon
                              size={10}
                              style={{ opacity: 0.3, transform: "rotate(-90deg)" }}
                            />
                          </div>
                        ))}
                      </>
                    )}

                    {selectedCategory === "Non-Academic" && (
                      <>
                        <span style={labelStyle}>Skills</span>
                        {NON_ACADEMIC_SKILLS.map((skill) => (
                          <a
                            key={skill}
                            href={`/find-tutor?q=${encodeURIComponent("I want a " + skill + " tutor")}`}
                            className="hg-link"
                            style={{ ...itemStyle, fontSize: 13, padding: "10px 20px" }}
                            onMouseEnter={(e) => (e.currentTarget.style.background = "#f5f5f7")}
                            onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                          >
                            {skill}
                          </a>
                        ))}
                      </>
                    )}

                    {selectedCategory === "Languages" && (
                      <>
                        <span style={labelStyle}>Foreign</span>
                        {FOREIGN_LANGUAGES.map((lang) => (
                          <a
                            key={lang}
                            href={`/find-tutor?q=${encodeURIComponent("I want a " + lang + " language tutor")}`}
                            className="hg-link"
                            style={{ ...itemStyle, fontSize: 13, padding: "10px 20px" }}
                            onMouseEnter={(e) => (e.currentTarget.style.background = "#f5f5f7")}
                            onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                          >
                            {lang}
                          </a>
                        ))}
                        <div style={{ height: 8 }} />
                        <span style={labelStyle}>Regional</span>
                        {REGIONAL_LANGUAGES.map((lang) => (
                          <a
                            key={lang}
                            href={`/find-tutor?q=${encodeURIComponent("I want a " + lang + " language tutor")}`}
                            className="hg-link"
                            style={{ ...itemStyle, fontSize: 13, padding: "10px 20px" }}
                            onMouseEnter={(e) => (e.currentTarget.style.background = "#f5f5f7")}
                            onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                          >
                            {lang}
                          </a>
                        ))}
                      </>
                    )}

                    {selectedCategory === "Competitive Exams" && (
                      <>
                        <span style={labelStyle}>Exam Type</span>
                        {Object.keys(EXAMS_DATA).map((examType) => (
                          <div
                            key={examType}
                            onMouseEnter={() => setSelectedExamType(examType)}
                            className="hg-link"
                            style={{
                              ...itemStyle,
                              fontSize: 13,
                              padding: "10px 20px",
                              background: selectedExamType === examType ? "#f5f5f7" : "transparent",
                              fontWeight: selectedExamType === examType ? 500 : 400,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "space-between",
                            }}
                          >
                            {examType}
                            <CaretDownIcon
                              size={10}
                              style={{ opacity: 0.3, transform: "rotate(-90deg)" }}
                            />
                          </div>
                        ))}
                      </>
                    )}
                  </div>

                  <div
                    style={{
                      flex: 1,
                      padding: "20px 0",
                      overflowY: "auto",
                      maxHeight: 400,
                    }}
                  >
                    {selectedCategory === "Academic" && selectedBoard && !selectedClass && (
                      <>
                        <span style={labelStyle}>{selectedBoard} Classes</span>
                        {Object.keys(ACADEMIC_DATA[selectedBoard]).map((cls) => (
                          <div
                            key={cls}
                            onClick={() => setSelectedClass(cls)}
                            className="hg-link"
                            style={{
                              ...itemStyle,
                              fontSize: 13,
                              padding: "10px 20px",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "space-between",
                            }}
                            onMouseEnter={(e) => (e.currentTarget.style.background = "#f5f5f7")}
                            onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                          >
                            {cls}
                            <CaretDownIcon
                              size={10}
                              style={{ opacity: 0.3, transform: "rotate(-90deg)" }}
                            />
                          </div>
                        ))}
                      </>
                    )}

                    {selectedCategory === "Academic" && selectedBoard && selectedClass && (
                      <>
                        <div
                          style={{
                            padding: "0 20px 8px",
                            display: "flex",
                            alignItems: "center",
                            gap: 6,
                          }}
                        >
                          <span
                            onClick={() => setSelectedClass(null)}
                            style={{
                              ...labelStyle,
                              cursor: "pointer",
                              color: "#F97316",
                              padding: 0,
                              marginBottom: 0,
                            }}
                          >
                            {selectedBoard}
                          </span>
                          <span style={{ color: "#ccc", fontSize: 11 }}>/</span>
                          <span style={{ ...labelStyle, padding: 0, marginBottom: 0 }}>
                            {selectedClass}
                          </span>
                        </div>
                        {ACADEMIC_DATA[selectedBoard][selectedClass]?.map((subj) => (
                          <a
                            key={subj}
                            href={`/find-tutor?q=${encodeURIComponent(
                              subj + " tutor for " + (selectedBoard || "") + " " + (selectedClass || "")
                            )}`}
                            className="hg-link"
                            style={{ ...itemStyle, fontSize: 13, padding: "10px 20px" }}
                            onMouseEnter={(e) => (e.currentTarget.style.background = "#f5f5f7")}
                            onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                          >
                            {subj}
                          </a>
                        ))}
                      </>
                    )}

                    {selectedCategory === "Academic" && !selectedBoard && (
                      <div
                        style={{
                          padding: "8px 20px",
                          display: "flex",
                          alignItems: "center",
                          height: "100%",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: 14,
                            width: "100%",
                            background: "#fafafa",
                            borderRadius: 16,
                            padding: "20px",
                            border: "1px solid rgba(0,0,0,0.07)",
                            boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
                          }}
                        >
                          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                            <img
                              src="/assets/spoken.png"
                              alt="School Education"
                              style={{
                                width: 48,
                                height: 48,
                                borderRadius: 10,
                                objectFit: "cover",
                                flexShrink: 0,
                                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                              }}
                            />
                            <div>
                              <p
                                style={{
                                  fontFamily: fontMatter,
                                  fontSize: 15,
                                  fontWeight: 600,
                                  color: "#1d1d1f",
                                  margin: 0,
                                  lineHeight: 1.3,
                                }}
                              >
                                School Education
                              </p>
                              <p
                                style={{
                                  fontFamily: fontMatter,
                                  fontSize: 11,
                                  color: "#86868b",
                                  margin: "2px 0 0",
                                }}
                              >
                                5 Boards · KG to 12th · All Streams
                              </p>
                            </div>
                          </div>
                          <p
                            style={{
                              fontFamily: fontMatter,
                              fontSize: 12,
                              color: "#6e6e73",
                              lineHeight: 1.6,
                              margin: 0,
                            }}
                          >
                            Select a board to explore classes and subjects. We cover CBSE, ICSE, IB, IGCSE &amp; State Boards with expert tutors for every grade and stream.
                          </p>
                          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                            {BOARDS.map((board) => (
                              <span
                                key={board}
                                onMouseEnter={() => {
                                  setSelectedBoard(board);
                                  setSelectedClass(null);
                                }}
                                style={{
                                  fontFamily: fontMatter,
                                  fontSize: 11,
                                  fontWeight: 500,
                                  padding: "5px 12px",
                                  borderRadius: 99,
                                  background: "#fff",
                                  border: "1px solid rgba(0,0,0,0.08)",
                                  color: "#555",
                                  cursor: "pointer",
                                  transition: "all 0.15s",
                                }}
                                onMouseLeave={(e) => {
                                  e.currentTarget.style.background = "#fff";
                                  e.currentTarget.style.color = "#555";
                                  e.currentTarget.style.borderColor = "rgba(0,0,0,0.08)";
                                }}
                              >
                                {board}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {selectedCategory === "Competitive Exams" && selectedExamType && (
                      <>
                        <span style={labelStyle}>{selectedExamType} Exams</span>
                        {EXAMS_DATA[selectedExamType]?.map((exam) => (
                          <a
                            key={exam}
                            href={`/find-tutor?q=${encodeURIComponent("I need a tutor for " + exam + " preparation")}`}
                            className="hg-link"
                            style={{ ...itemStyle, fontSize: 13, padding: "10px 20px" }}
                            onMouseEnter={(e) => (e.currentTarget.style.background = "#f5f5f7")}
                            onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                          >
                            {exam}
                          </a>
                        ))}
                      </>
                    )}

                    {selectedCategory === "Competitive Exams" && !selectedExamType && (
                      <div
                        style={{
                          padding: "8px 20px",
                          display: "flex",
                          alignItems: "center",
                          height: "100%",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: 14,
                            width: "100%",
                            background: "#fafafa",
                            borderRadius: 16,
                            padding: "20px",
                            border: "1px solid rgba(0,0,0,0.07)",
                            boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
                          }}
                        >
                          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                            <img
                              src="/assets/spoken.png"
                              alt="Competitive Exams"
                              style={{
                                width: 48,
                                height: 48,
                                borderRadius: 10,
                                objectFit: "cover",
                                flexShrink: 0,
                                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                              }}
                            />
                            <div>
                              <p
                                style={{
                                  fontFamily: fontMatter,
                                  fontSize: 15,
                                  fontWeight: 600,
                                  color: "#1d1d1f",
                                  margin: 0,
                                  lineHeight: 1.3,
                                }}
                              >
                                Competitive Exams
                              </p>
                              <p
                                style={{
                                  fontFamily: fontMatter,
                                  fontSize: 11,
                                  color: "#86868b",
                                  margin: "2px 0 0",
                                }}
                              >
                                7 Categories · 50+ Exams
                              </p>
                            </div>
                          </div>
                          <p
                            style={{
                              fontFamily: fontMatter,
                              fontSize: 12,
                              color: "#6e6e73",
                              lineHeight: 1.6,
                              margin: 0,
                            }}
                          >
                            Select an exam type to explore. We cover JEE, NEET, CLAT, UPSC, IELTS, SAT and many more with expert tutors.
                          </p>
                          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                            {Object.keys(EXAMS_DATA).map((examType) => (
                              <span
                                key={examType}
                                onMouseEnter={() => setSelectedExamType(examType)}
                                style={{
                                  fontFamily: fontMatter,
                                  fontSize: 11,
                                  fontWeight: 500,
                                  padding: "5px 12px",
                                  borderRadius: 99,
                                  background: "#fff",
                                  border: "1px solid rgba(0,0,0,0.08)",
                                  color: "#555",
                                  cursor: "pointer",
                                  transition: "all 0.15s",
                                }}
                                onMouseLeave={(e) => {
                                  e.currentTarget.style.background = "#fff";
                                  e.currentTarget.style.color = "#555";
                                  e.currentTarget.style.borderColor = "rgba(0,0,0,0.08)";
                                }}
                              >
                                {examType}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {selectedCategory === "Non-Academic" && (
                      <div
                        style={{
                          padding: "8px 20px",
                          display: "flex",
                          alignItems: "center",
                          height: "100%",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: 14,
                            width: "100%",
                            background: "#fafafa",
                            borderRadius: 16,
                            padding: "20px",
                            border: "1px solid rgba(0,0,0,0.07)",
                            boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
                          }}
                        >
                          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                            <img
                              src="/assets/spoken.png"
                              alt="Non-Academic"
                              style={{
                                width: 48,
                                height: 48,
                                borderRadius: 10,
                                objectFit: "cover",
                                flexShrink: 0,
                                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                              }}
                            />
                            <div>
                              <p
                                style={{
                                  fontFamily: fontMatter,
                                  fontSize: 15,
                                  fontWeight: 600,
                                  color: "#1d1d1f",
                                  margin: 0,
                                  lineHeight: 1.3,
                                }}
                              >
                                Non-Academic Skills
                              </p>
                              <p
                                style={{
                                  fontFamily: fontMatter,
                                  fontSize: 11,
                                  color: "#86868b",
                                  margin: "2px 0 0",
                                }}
                              >
                                {NON_ACADEMIC_SKILLS.length} Skills · 1-on-1 Sessions
                              </p>
                            </div>
                          </div>
                          <p
                            style={{
                              fontFamily: fontMatter,
                              fontSize: 12,
                              color: "#6e6e73",
                              lineHeight: 1.6,
                              margin: 0,
                            }}
                          >
                            Learn music, dance, yoga, chess, coding and more with expert tutors. Personalised sessions for every age and skill level.
                          </p>
                        </div>
                      </div>
                    )}

                    {selectedCategory === "Languages" && (
                      <div
                        style={{
                          padding: "8px 20px",
                          display: "flex",
                          alignItems: "center",
                          height: "100%",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: 14,
                            width: "100%",
                            background: "#fafafa",
                            borderRadius: 16,
                            padding: "20px",
                            border: "1px solid rgba(0,0,0,0.07)",
                            boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
                          }}
                        >
                          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                            <img
                              src="/assets/spoken.png"
                              alt="Languages"
                              style={{
                                width: 48,
                                height: 48,
                                borderRadius: 10,
                                objectFit: "cover",
                                flexShrink: 0,
                                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                              }}
                            />
                            <div>
                              <p
                                style={{
                                  fontFamily: fontMatter,
                                  fontSize: 15,
                                  fontWeight: 600,
                                  color: "#1d1d1f",
                                  margin: 0,
                                  lineHeight: 1.3,
                                }}
                              >
                                Language Learning
                              </p>
                              <p
                                style={{
                                  fontFamily: fontMatter,
                                  fontSize: 11,
                                  color: "#86868b",
                                  margin: "2px 0 0",
                                }}
                              >
                                {FOREIGN_LANGUAGES.length + REGIONAL_LANGUAGES.length}+ Languages · All Levels
                              </p>
                            </div>
                          </div>
                          <p
                            style={{
                              fontFamily: fontMatter,
                              fontSize: 12,
                              color: "#6e6e73",
                              lineHeight: 1.6,
                              margin: 0,
                            }}
                          >
                            Learn foreign and regional languages with native-speaking tutors. From spoken English to Sanskrit, French to Telugu.
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {activeMenu === "more" && (
              <motion.div
                key="more"
                className="hg-panel"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                onMouseEnter={cancelClose}
                onMouseLeave={scheduleClose}
              >
                <div
                  className="hg-panel-inner"
                  style={{
                    display: "flex",
                    minHeight: 340,
                    background: "rgba(255,255,255,0.92)",
                    backdropFilter: "blur(20px) saturate(180%)",
                  }}
                >
                  {/* Column 1: More Items */}
                  <div
                    style={{
                      flex: "0 0 190px",
                      padding: "20px 0",
                      borderRight: "1px solid rgba(0,0,0,0.06)",
                    }}
                  >
                    <span style={labelStyle}>More</span>
                    {MORE_ITEMS.map((item) => (
                      <a
                        key={item.label}
                        href={item.href}
                        onMouseEnter={() => {
                          setMoreItem(item.label);
                          if (
                            item.label === "Quiz" ||
                            item.label === "Practice" ||
                            item.label === "Flash Cards"
                          ) {
                            setMoreCategory("Academic");
                            setMoreBoard("CBSE");
                            setMoreClass(null);
                            setMoreExamType("Engineering");
                          }
                        }}
                        className="hg-link"
                        style={{
                          ...itemStyle,
                          fontSize: 13,
                          padding: "9px 20px",
                          background: moreItem === item.label ? "#f5f5f7" : "transparent",
                          fontWeight: moreItem === item.label ? 500 : 400,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                        }}
                      >
                        {item.label}
                        <CaretDownIcon
                          size={10}
                          style={{ opacity: 0.3, transform: "rotate(-90deg)" }}
                        />
                      </a>
                    ))}
                  </div>

                  {/* Right Side Content Based on Hovered More Item */}
                  {moreItem === "Blogs" && (
                    <div style={{ flex: 1, display: "flex" }}>
                      <div
                        style={{
                          flex: 1,
                          padding: "24px",
                          display: "flex",
                          alignItems: "center",
                          borderRight: "1px solid rgba(0,0,0,0.06)",
                        }}
                      >
                        <a
                          href={blogs[0]?.slug ? `/blogs/${blogs[0].slug}` : latestBlogHref}
                          className="hg-card-link"
                          style={{
                            textDecoration: "none",
                            display: "flex",
                            flexDirection: "column",
                            gap: 14,
                            width: "100%",
                            background: "#fafafa",
                            borderRadius: 16,
                            padding: "20px",
                            border: "1px solid rgba(0,0,0,0.07)",
                            boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
                            transition: "box-shadow 0.2s, transform 0.2s",
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.boxShadow = "0 8px 28px rgba(0,0,0,0.10)";
                            e.currentTarget.style.transform = "translateY(-1px)";
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.boxShadow = "0 2px 12px rgba(0,0,0,0.05)";
                            e.currentTarget.style.transform = "translateY(0)";
                          }}
                        >
                          <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                            {blogs[0]?.coverImage || latestBlogImage ? (
                              <img
                                src={blogs[0]?.coverImage || latestBlogImage}
                                alt={blogs[0]?.title || latestBlogTitle}
                                style={{
                                  width: 84,
                                  height: 84,
                                  borderRadius: 12,
                                  objectFit: "cover",
                                  flexShrink: 0,
                                  boxShadow: "0 2px 12px rgba(0,0,0,0.1)",
                                }}
                              />
                            ) : (
                              <div
                                style={{
                                  width: 84,
                                  height: 84,
                                  borderRadius: 12,
                                  flexShrink: 0,
                                  background: "#F5F5F5",
                                }}
                              />
                            )}
                            <div style={{ flex: 1, paddingTop: 2 }}>
                              <p
                                style={{
                                  fontFamily: fontMatter,
                                  fontSize: 15.5,
                                  fontWeight: 600,
                                  color: "#1d1d1f",
                                  lineHeight: 1.3,
                                  margin: "0 0 8px",
                                  letterSpacing: "-0.02em",
                                }}
                              >
                                {blogs[0]?.title || latestBlogTitle}
                              </p>
                              <span style={{ fontFamily: fontMatter, fontSize: 12, color: "#86868b" }}>
                                Latest Post
                              </span>
                            </div>
                          </div>
                          <p
                            style={{
                              fontFamily: fontMatter,
                              fontSize: 12.5,
                              color: "#6e6e73",
                              lineHeight: 1.6,
                              margin: 0,
                            }}
                          >
                            Stay updated with the latest news, tips, and stories from the HomeGuru community.
                          </p>
                        </a>
                      </div>

                      <div
                        style={{
                          flex: 1.35,
                          padding: "22px 24px 16px",
                          display: "flex",
                          flexDirection: "column",
                        }}
                      >
                        <span style={labelStyle}>Blog</span>
                        <div style={{ flex: 1, display: "flex", flexDirection: "column", marginTop: 6 }}>
                          {(blogs.length > 0
                            ? blogs
                            : [{ date: "", tags: ["Blog"], title: "Loading...", slug: "" }]
                          ).map((post, i) => (
                            <a
                              key={post.slug || i}
                              href={post.slug ? `/blogs/${post.slug}` : "/blogs"}
                              className="hg-link"
                              style={{
                                ...itemStyle,
                                whiteSpace: "normal",
                                padding: "10px 12px",
                                borderBottom: i < 2 ? "1px solid rgba(0,0,0,0.04)" : "none",
                              }}
                              onMouseEnter={(e) => (e.currentTarget.style.background = "#f5f5f7")}
                              onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                            >
                              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                                <span style={{ fontFamily: fontMatter, fontSize: 11, color: "#999" }}>
                                  {post.date}
                                </span>
                                <span
                                  style={{
                                    fontFamily: fontMatter,
                                    fontSize: 10,
                                    fontWeight: 500,
                                    padding: "2px 8px",
                                    borderRadius: 6,
                                    color: "#555",
                                    background: "#F5F5F5",
                                  }}
                                >
                                  {post.tags?.[0] || "Blog"}
                                </span>
                              </div>
                              <p
                                style={{
                                  fontFamily: fontMatter,
                                  fontSize: 13,
                                  fontWeight: 500,
                                  color: "#1d1d1f",
                                  margin: 0,
                                  lineHeight: 1.4,
                                }}
                              >
                                {post.title}
                              </p>
                            </a>
                          ))}
                        </div>
                        <a
                          href="/blogs"
                          style={{
                            fontFamily: fontMatter,
                            fontSize: 13,
                            fontWeight: 500,
                            color: "#F97316",
                            textDecoration: "none",
                            padding: "8px 12px",
                          }}
                        >
                          Read more →
                        </a>
                      </div>
                    </div>
                  )}

                  {moreItem === "Educational News" && (
                    <div style={{ flex: 1, display: "flex" }}>
                      <div
                        style={{
                          flex: 1,
                          padding: "24px",
                          display: "flex",
                          alignItems: "center",
                          borderRight: "1px solid rgba(0,0,0,0.06)",
                        }}
                      >
                        <a
                          href="/educational-news"
                          className="hg-card-link"
                          style={{
                            textDecoration: "none",
                            display: "flex",
                            flexDirection: "column",
                            gap: 12,
                            width: "100%",
                            background: "#fafafa",
                            borderRadius: 16,
                            padding: "20px",
                            border: "1px solid rgba(0,0,0,0.07)",
                            boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
                          }}
                        >
                          <span
                            style={{
                              fontFamily: fontMatter,
                              fontSize: 10.5,
                              fontWeight: 600,
                              color: "#F97316",
                              background: "#FFF3E8",
                              padding: "3px 9px",
                              borderRadius: 999,
                              width: "fit-content",
                            }}
                          >
                            Featured Update
                          </span>
                          <p
                            style={{
                              fontFamily: fontMatter,
                              fontSize: 15.5,
                              fontWeight: 600,
                              color: "#1d1d1f",
                              lineHeight: 1.35,
                              margin: 0,
                            }}
                          >
                            {DUMMY_EDU_NEWS[0].title}
                          </p>
                          <p
                            style={{
                              fontFamily: fontMatter,
                              fontSize: 12.5,
                              color: "#6e6e73",
                              lineHeight: 1.6,
                              margin: 0,
                            }}
                          >
                            {DUMMY_EDU_NEWS[0].summary}
                          </p>
                        </a>
                      </div>

                      <div
                        style={{
                          flex: 1.35,
                          padding: "22px 24px 16px",
                          display: "flex",
                          flexDirection: "column",
                        }}
                      >
                        <span style={labelStyle}>Latest Educational News</span>
                        <div style={{ flex: 1, display: "flex", flexDirection: "column", marginTop: 6 }}>
                          {DUMMY_EDU_NEWS.map((news, i) => (
                            <a
                              key={news.title}
                              href="/educational-news"
                              className="hg-link"
                              style={{
                                ...itemStyle,
                                whiteSpace: "normal",
                                padding: "10px 12px",
                                borderBottom: i < 2 ? "1px solid rgba(0,0,0,0.04)" : "none",
                              }}
                              onMouseEnter={(e) => (e.currentTarget.style.background = "#f5f5f7")}
                              onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                            >
                              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                                <span style={{ fontFamily: fontMatter, fontSize: 11, color: "#999" }}>
                                  {news.date}
                                </span>
                                <span
                                  style={{
                                    fontFamily: fontMatter,
                                    fontSize: 10,
                                    fontWeight: 500,
                                    padding: "2px 8px",
                                    borderRadius: 6,
                                    color: "#F97316",
                                    background: "#FFF3E8",
                                  }}
                                >
                                  {news.tag}
                                </span>
                              </div>
                              <p
                                style={{
                                  fontFamily: fontMatter,
                                  fontSize: 13,
                                  fontWeight: 500,
                                  color: "#1d1d1f",
                                  margin: 0,
                                  lineHeight: 1.4,
                                }}
                              >
                                {news.title}
                              </p>
                            </a>
                          ))}
                        </div>
                        <a
                          href="/educational-news"
                          style={{
                            fontFamily: fontMatter,
                            fontSize: 13,
                            fontWeight: 500,
                            color: "#F97316",
                            textDecoration: "none",
                            padding: "8px 12px",
                          }}
                        >
                          View all news →
                        </a>
                      </div>
                    </div>
                  )}

                  {moreItem === "PYQs" && (
                    <div style={{ flex: 1, display: "flex" }}>
                      <div
                        style={{
                          flex: "0 0 210px",
                          padding: "20px 0",
                          borderRight: "1px solid rgba(0,0,0,0.06)",
                          overflowY: "auto",
                          maxHeight: 400,
                        }}
                      >
                        <span style={labelStyle}>Exam Categories</span>
                        {Object.keys(EXAMS_DATA).map((examCat) => (
                          <div
                            key={examCat}
                            onMouseEnter={() => setPyqExamType(examCat)}
                            className="hg-link"
                            style={{
                              ...itemStyle,
                              fontSize: 13,
                              padding: "10px 20px",
                              background: pyqExamType === examCat ? "#f5f5f7" : "transparent",
                              fontWeight: pyqExamType === examCat ? 500 : 400,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "space-between",
                            }}
                          >
                            {examCat}
                            <CaretDownIcon
                              size={10}
                              style={{ opacity: 0.3, transform: "rotate(-90deg)" }}
                            />
                          </div>
                        ))}
                      </div>
                      <div style={{ flex: 1, padding: "20px 0", overflowY: "auto", maxHeight: 400 }}>
                        <span style={labelStyle}>{pyqExamType} Exams</span>
                        <div
                          style={{
                            display: "grid",
                            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                            gap: 2,
                            padding: "0 8px",
                          }}
                        >
                          {EXAMS_DATA[pyqExamType]?.map((exam) => (
                            <a
                              key={exam}
                              href={`/pyqs?exam=${encodeURIComponent(exam)}`}
                              className="hg-link"
                              style={{ ...itemStyle, fontSize: 13, padding: "9px 12px" }}
                              onMouseEnter={(e) => (e.currentTarget.style.background = "#f5f5f7")}
                              onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                            >
                              {exam}
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {(moreItem === "Quiz" || moreItem === "Practice" || moreItem === "Flash Cards") && (() => {
                    const baseRoute =
                      moreItem === "Quiz"
                        ? "/quiz"
                        : moreItem === "Practice"
                        ? "/practice"
                        : "/flashcards";
                    const isFlashCards = moreItem === "Flash Cards";
                    const classList =
                      moreCategory === "Academic" && moreBoard
                        ? Object.keys(ACADEMIC_DATA[moreBoard]).filter((cls) =>
                            isFlashCards ? !FLASHCARD_EXCLUDED_CLASSES.has(cls) : true
                          )
                        : [];

                    return (
                      <div style={{ flex: 1, display: "flex" }}>
                        {/* Col 2: Explore */}
                        <div
                          style={{
                            flex: "0 0 185px",
                            padding: "20px 0",
                            borderRight: "1px solid rgba(0,0,0,0.06)",
                          }}
                        >
                          <span style={labelStyle}>Explore</span>
                          {CATEGORIES.map((cat) => (
                            <div
                              key={cat}
                              onMouseEnter={() => {
                                setMoreCategory(cat);
                                setMoreBoard(cat === "Academic" ? "CBSE" : null);
                                setMoreClass(null);
                                setMoreExamType(cat === "Competitive Exams" ? "Engineering" : null);
                              }}
                              className="hg-link"
                              style={{
                                ...itemStyle,
                                fontSize: 13,
                                padding: "10px 20px",
                                background: moreCategory === cat ? "#f5f5f7" : "transparent",
                                fontWeight: moreCategory === cat ? 500 : 400,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                              }}
                            >
                              {cat}
                              <CaretDownIcon
                                size={10}
                                style={{ opacity: 0.3, transform: "rotate(-90deg)" }}
                              />
                            </div>
                          ))}
                        </div>

                        {/* Col 3: Boards / Skills / Languages / Exam Type */}
                        <div
                          style={{
                            flex: "0 0 190px",
                            padding: "20px 0",
                            borderRight: "1px solid rgba(0,0,0,0.06)",
                            overflowY: "auto",
                            maxHeight: 400,
                          }}
                        >
                          {moreCategory === "Academic" && (
                            <>
                              <span style={labelStyle}>Boards</span>
                              {BOARDS.map((board) => (
                                <div
                                  key={board}
                                  onMouseEnter={() => {
                                    setMoreBoard(board);
                                    setMoreClass(null);
                                  }}
                                  className="hg-link"
                                  style={{
                                    ...itemStyle,
                                    fontSize: 13,
                                    padding: "10px 20px",
                                    background: moreBoard === board ? "#f5f5f7" : "transparent",
                                    fontWeight: moreBoard === board ? 500 : 400,
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "space-between",
                                  }}
                                >
                                  {board}
                                  <CaretDownIcon
                                    size={10}
                                    style={{ opacity: 0.3, transform: "rotate(-90deg)" }}
                                  />
                                </div>
                              ))}
                            </>
                          )}

                          {moreCategory === "Non-Academic" && (
                            <>
                              <span style={labelStyle}>Skills</span>
                              {NON_ACADEMIC_SKILLS.map((skill) => (
                                <a
                                  key={skill}
                                  href={`${baseRoute}?category=Non-Academic&subject=${encodeURIComponent(skill)}`}
                                  className="hg-link"
                                  style={{ ...itemStyle, fontSize: 13, padding: "10px 20px" }}
                                  onMouseEnter={(e) => (e.currentTarget.style.background = "#f5f5f7")}
                                  onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                                >
                                  {skill}
                                </a>
                              ))}
                            </>
                          )}

                          {moreCategory === "Languages" && (
                            <>
                              <span style={labelStyle}>Foreign</span>
                              {FOREIGN_LANGUAGES.map((lang) => (
                                <a
                                  key={lang}
                                  href={`${baseRoute}?category=Languages&subject=${encodeURIComponent(lang)}`}
                                  className="hg-link"
                                  style={{ ...itemStyle, fontSize: 13, padding: "10px 20px" }}
                                  onMouseEnter={(e) => (e.currentTarget.style.background = "#f5f5f7")}
                                  onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                                >
                                  {lang}
                                </a>
                              ))}
                              <div style={{ height: 8 }} />
                              <span style={labelStyle}>Regional</span>
                              {REGIONAL_LANGUAGES.map((lang) => (
                                <a
                                  key={lang}
                                  href={`${baseRoute}?category=Languages&subject=${encodeURIComponent(lang)}`}
                                  className="hg-link"
                                  style={{ ...itemStyle, fontSize: 13, padding: "10px 20px" }}
                                  onMouseEnter={(e) => (e.currentTarget.style.background = "#f5f5f7")}
                                  onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                                >
                                  {lang}
                                </a>
                              ))}
                            </>
                          )}

                          {moreCategory === "Competitive Exams" && (
                            <>
                              <span style={labelStyle}>Exam Type</span>
                              {Object.keys(EXAMS_DATA).map((examType) => (
                                <div
                                  key={examType}
                                  onMouseEnter={() => setMoreExamType(examType)}
                                  className="hg-link"
                                  style={{
                                    ...itemStyle,
                                    fontSize: 13,
                                    padding: "10px 20px",
                                    background: moreExamType === examType ? "#f5f5f7" : "transparent",
                                    fontWeight: moreExamType === examType ? 500 : 400,
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "space-between",
                                  }}
                                >
                                  {examType}
                                  <CaretDownIcon
                                    size={10}
                                    style={{ opacity: 0.3, transform: "rotate(-90deg)" }}
                                  />
                                </div>
                              ))}
                            </>
                          )}
                        </div>

                        {/* Col 4: Classes / Subjects / Exams */}
                        <div style={{ flex: 1, padding: "20px 0", overflowY: "auto", maxHeight: 400 }}>
                          {moreCategory === "Academic" && moreBoard && !moreClass && (
                            <>
                              <span style={labelStyle}>
                                {moreBoard} {isFlashCards ? "Classes (9th+)" : "Classes"}
                              </span>
                              {classList.map((cls) => (
                                <div
                                  key={cls}
                                  onClick={() => setMoreClass(cls)}
                                  className="hg-link"
                                  style={{
                                    ...itemStyle,
                                    fontSize: 13,
                                    padding: "10px 20px",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "space-between",
                                  }}
                                  onMouseEnter={(e) => (e.currentTarget.style.background = "#f5f5f7")}
                                  onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                                >
                                  {cls}
                                  <CaretDownIcon
                                    size={10}
                                    style={{ opacity: 0.3, transform: "rotate(-90deg)" }}
                                  />
                                </div>
                              ))}
                            </>
                          )}

                          {moreCategory === "Academic" && moreBoard && moreClass && (
                            <>
                              <div
                                style={{
                                  padding: "0 20px 8px",
                                  display: "flex",
                                  alignItems: "center",
                                  gap: 6,
                                }}
                              >
                                <span
                                  onClick={() => setMoreClass(null)}
                                  style={{
                                    ...labelStyle,
                                    cursor: "pointer",
                                    color: "#F97316",
                                    padding: 0,
                                    marginBottom: 0,
                                  }}
                                >
                                  {moreBoard}
                                </span>
                                <span style={{ color: "#ccc", fontSize: 11 }}>/</span>
                                <span style={{ ...labelStyle, padding: 0, marginBottom: 0 }}>
                                  {moreClass}
                                </span>
                              </div>
                              {ACADEMIC_DATA[moreBoard][moreClass]?.map((subj) => (
                                <a
                                  key={subj}
                                  href={`${baseRoute}?board=${encodeURIComponent(moreBoard)}&class=${encodeURIComponent(moreClass)}&subject=${encodeURIComponent(subj)}`}
                                  className="hg-link"
                                  style={{ ...itemStyle, fontSize: 13, padding: "10px 20px" }}
                                  onMouseEnter={(e) => (e.currentTarget.style.background = "#f5f5f7")}
                                  onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                                >
                                  {subj}
                                </a>
                              ))}
                            </>
                          )}

                          {moreCategory === "Competitive Exams" && moreExamType && (
                            <>
                              <span style={labelStyle}>{moreExamType}</span>
                              {EXAMS_DATA[moreExamType]?.map((exam) => (
                                <a
                                  key={exam}
                                  href={`${baseRoute}?category=Competitive%20Exams&subject=${encodeURIComponent(exam)}`}
                                  className="hg-link"
                                  style={{ ...itemStyle, fontSize: 13, padding: "10px 20px" }}
                                  onMouseEnter={(e) => (e.currentTarget.style.background = "#f5f5f7")}
                                  onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                                >
                                  {exam}
                                </a>
                              ))}
                            </>
                          )}

                          {(moreCategory === "Non-Academic" || moreCategory === "Languages") && (
                            <div style={{ padding: "12px 24px" }}>
                              <p
                                style={{
                                  fontFamily: fontMatter,
                                  fontSize: 14,
                                  fontWeight: 600,
                                  color: "#1d1d1f",
                                  margin: "0 0 6px",
                                }}
                              >
                                {moreItem === "Practice"
                                  ? "Interactive Practice"
                                  : moreItem === "Flash Cards"
                                  ? "Active Recall Flash Cards"
                                  : "Topic-wise Quizzes"}
                              </p>
                              <p
                                style={{
                                  fontFamily: fontMatter,
                                  fontSize: 12.5,
                                  color: "#6e6e73",
                                  lineHeight: 1.5,
                                  margin: "0 0 14px",
                                }}
                              >
                                Select any skill or language on the left, or jump straight in.
                              </p>
                              <a
                                href={baseRoute}
                                style={{
                                  display: "inline-flex",
                                  alignItems: "center",
                                  gap: 6,
                                  fontFamily: fontMatter,
                                  fontSize: 13,
                                  fontWeight: 600,
                                  color: "#fff",
                                  background: "#F97316",
                                  padding: "9px 18px",
                                  borderRadius: 999,
                                  textDecoration: "none",
                                }}
                              >
                                Open {moreItem} →
                              </a>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })()}

                  {(moreItem === "Study Path" ||
                    moreItem === "Smart Time Table" ||
                    moreItem === "Focus Time") && (
                    <div
                      style={{
                        flex: 1,
                        padding: "28px 32px",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        gap: 12,
                      }}
                    >
                      <span style={{ ...labelStyle, padding: 0, marginBottom: 0 }}>
                        {moreItem === "Focus Time"
                          ? "Pomodoro & Calm Study Music"
                          : moreItem === "Smart Time Table"
                          ? "Daily Schedule Planner"
                          : "Guided Learning Roadmap"}
                      </span>
                      <h3
                        style={{
                          fontFamily: "Season Mix, sans-serif",
                          fontSize: 26,
                          fontWeight: 400,
                          color: "#111",
                          margin: 0,
                          lineHeight: 1.2,
                        }}
                      >
                        {moreItem === "Focus Time"
                          ? "Stay in deep focus with Pomodoro & calm ambient music."
                          : moreItem === "Smart Time Table"
                          ? "Balance classes, revision, and breaks with a smart timetable."
                          : "Follow a clear step-by-step study path tailored to your goal."}
                      </h3>
                      <p
                        style={{
                          fontFamily: fontMatter,
                          fontSize: 13.5,
                          color: "#6e6e73",
                          lineHeight: 1.6,
                          margin: 0,
                          maxWidth: 440,
                        }}
                      >
                        {moreItem === "Focus Time"
                          ? "Run 25-minute focus blocks with 5-minute breaks and gentle ambient study sounds."
                          : moreItem === "Smart Time Table"
                          ? "Organise your weekly subjects, homework, and exam prep without burnout."
                          : "Track syllabus milestones across CBSE, ICSE, IB, IGCSE, and competitive exams."}
                      </p>
                      <div style={{ marginTop: 6 }}>
                        <a
                          href={
                            moreItem === "Focus Time"
                              ? "/focus-time"
                              : moreItem === "Smart Time Table"
                              ? "/study-timetable"
                              : "/study-path"
                          }
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 8,
                            fontFamily: fontMatter,
                            fontSize: 13.5,
                            fontWeight: 600,
                            color: "#fff",
                            background: "#F97316",
                            padding: "10px 22px",
                            borderRadius: 999,
                            textDecoration: "none",
                          }}
                        >
                          {moreItem === "Focus Time"
                            ? "Launch Focus Timer →"
                            : moreItem === "Smart Time Table"
                            ? "Open Smart Time Table →"
                            : "Explore Study Path →"}
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.22, ease: "easeInOut" }}
                className="md:hidden overflow-hidden"
                style={{ borderTop: "1px solid rgba(0,0,0,0.06)" }}
              >
                <div
                  style={{
                    padding: "16px 20px 20px",
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                  }}
                >
                  {[
                    { label: "Find a Tutor", href: "/find-tutor" },
                    { label: "Become a Tutor", href: "/become-a-tutor" },
                    { label: "About", href: "/about-us" },
                    { label: "Store", href: "/rewards" },
                    { label: "Blogs", href: "/blogs" },
                    { label: "Educational News", href: "/educational-news" },
                    { label: "PYQs", href: "/pyqs" },
                    { label: "Quiz", href: "/quiz" },
                    { label: "Practice", href: "/practice" },
                    { label: "Study Path", href: "/study-path" },
                    { label: "Smart Time Table", href: "/study-timetable" },
                    { label: "Flash Cards", href: "/flashcards" },
                    { label: "Focus Time", href: "/focus-time" },
                  ].map(({ label, href }) => (
                    <a
                      key={label}
                      href={href}
                      onClick={() => setMobileOpen(false)}
                      style={{ ...itemStyle, fontSize: 15, padding: "10px 12px" }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = "#f5f5f7")}
                      onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                    >
                      {label}
                    </a>
                  ))}

                  <div
                    style={{
                      borderTop: "1px solid rgba(0,0,0,0.06)",
                      marginTop: 6,
                      paddingTop: 10,
                    }}
                  >
                    <p
                      style={{
                        fontFamily: fontMatter,
                        fontSize: 11,
                        fontWeight: 600,
                        color: "#86868b",
                        letterSpacing: "0.05em",
                        textTransform: "uppercase",
                        margin: "0 0 6px 12px",
                      }}
                    >
                      Having trouble?
                    </p>
                    <a
                      href="tel:+919001990019"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 7,
                        padding: "10px 12px",
                        borderRadius: 8,
                        textDecoration: "none",
                        fontFamily: fontMatter,
                        fontSize: 15,
                        fontWeight: 400,
                        color: "#1d1d1f",
                        letterSpacing: "-0.01em",
                        transition: "background 0.12s",
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = "#f5f5f7")}
                      onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                    >
                      <PhoneIcon size={15} style={{ opacity: 0.6, flexShrink: 0 }} />
                      Call +91 90019 90019
                    </a>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 12 }}>
                    {showProfile ? (
                      <>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 10,
                            padding: "8px 12px",
                            borderRadius: 12,
                            background: "#f5f5f7",
                          }}
                        >
                          <div
                            style={{
                              width: 34,
                              height: 34,
                              borderRadius: "50%",
                              background: "#F97316",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              color: "#fff",
                              fontFamily: fontMatter,
                              fontSize: 13,
                              fontWeight: 700,
                              flexShrink: 0,
                            }}
                          >
                            {userName.charAt(0).toUpperCase()}
                          </div>
                          <div style={{ flex: 1 }}>
                            <p
                              style={{
                                fontFamily: fontMatter,
                                fontSize: 14,
                                fontWeight: 600,
                                color: "#1d1d1f",
                                margin: 0,
                              }}
                            >
                              {userName}
                            </p>
                          </div>
                          <span
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: 4,
                              fontFamily: fontMatter,
                              fontSize: 13,
                              fontWeight: 700,
                              color: "#F97316",
                            }}
                          >
                            <span
                              style={{
                                width: 12,
                                height: 12,
                                borderRadius: "50%",
                                background: "#F97316",
                              }}
                            />
                            {userPoints.toLocaleString()}
                          </span>
                        </div>
                        <a href="/rewards">
                          <button
                            style={{
                              width: "100%",
                              fontFamily: fontMatter,
                              fontWeight: 500,
                              fontSize: 14,
                              padding: "11px 20px",
                              borderRadius: 999,
                              background: "#1d1d1f",
                              color: "#fff",
                              border: "none",
                              cursor: "pointer",
                            }}
                          >
                            My Rewards
                          </button>
                        </a>
                      </>
                    ) : (
                      <>
                        <a href="/student-signup">
                          <button
                            style={{
                              width: "100%",
                              fontFamily: fontMatter,
                              fontWeight: 500,
                              fontSize: 14,
                              padding: "11px 20px",
                              borderRadius: 999,
                              background: "#1d1d1f",
                              color: "#fff",
                              border: "none",
                              cursor: "pointer",
                            }}
                          >
                            Get Started
                          </button>
                        </a>
                        <a href="https://app.homeguruworld.com/login?source=homeguruworld.com">
                          <button
                            style={{
                              width: "100%",
                              fontFamily: fontMatter,
                              fontWeight: 500,
                              fontSize: 14,
                              padding: "11px 20px",
                              borderRadius: 999,
                              background: "transparent",
                              color: "#1d1d1f",
                              border: "1px solid rgba(0,0,0,0.15)",
                              cursor: "pointer",
                            }}
                          >
                            Login
                          </button>
                        </a>
                      </>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>
    </>
  );
}
