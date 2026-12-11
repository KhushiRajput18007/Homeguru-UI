"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BLOG_POSTS } from "@/lib/blogsData";

interface TutorPreview {
  slug: string;
  name: string;
  img?: string;
  subjects?: string[];
  rating?: string;
  exp?: string;
  lang?: string;
  city?: string;
  desc?: string;
  price?: string;
  students?: string;
  sessions?: string;
  reviewsCount?: string;
}

const KNOWN_TUTORS: Record<string, TutorPreview> = {
  "kanchan-dorvy": {
    slug: "kanchan-dorvy",
    name: "Kanchan Dorvy",
    subjects: ["Mathematics", "CBSE", "ICSE", "State Board"],
    rating: "4.9",
    exp: "8 yrs",
    lang: "English, Hindi, Marathi",
    city: "Pune",
    price: "₹450",
    students: "140+",
    sessions: "920+",
    reviewsCount: "48",
    desc: "Passionate Mathematics tutor focused on simplifying concepts through interactive learning, practical examples, and personalised teaching methods. I aim to build strong fundamentals, confidence, and a positive learning approach in every student.",
  },
  "jyothi-v-pillai": {
    slug: "jyothi-v-pillai",
    name: "Jyothi V Pillai",
    subjects: ["Mathematics", "CBSE", "ICSE", "IB"],
    rating: "4.9",
    exp: "12 yrs",
    lang: "English, Kannada, Hindi",
    city: "Bangalore",
    price: "₹850",
    students: "210+",
    sessions: "1,400+",
    reviewsCount: "64",
    desc: "M.Sc Mathematics specialist helping Class 8–12, IB, and JEE foundation students master calculus, algebra, and Olympiad problems.",
  },
  "rohit-sadanandan": {
    slug: "rohit-sadanandan",
    name: "Rohit Sadanandan",
    subjects: ["General", "Mathematics", "Schooling"],
    rating: "4.8",
    exp: "8 yrs",
    lang: "Hindi, Malayalam, English, Kannada",
    city: "Bangalore",
    price: "₹500",
    students: "110+",
    sessions: "640+",
    reviewsCount: "36",
    desc: "Passionate tutor focused on simplifying concepts through interactive learning, practical examples, and personalised teaching methods. I aim to build strong fundamentals, confidence, and a positive learning approach in every student.",
  },
  "arjun-mehta": {
    slug: "arjun-mehta",
    name: "Arjun Mehta",
    subjects: ["Mathematics", "JEE", "CBSE", "IGCSE"],
    rating: "4.8",
    exp: "5 yrs",
    lang: "English, Hindi, Punjabi",
    city: "Delhi",
    price: "₹550",
    students: "85+",
    sessions: "510+",
    reviewsCount: "29",
    desc: "IIT graduate mentoring Class 9–12 & JEE Main aspirants on speed techniques, coordinate geometry, and calculus.",
  },
  "dushyant-diwakar": {
    slug: "dushyant-diwakar",
    name: "Dushyant Diwakar",
    subjects: ["Physics", "CBSE", "JEE", "NEET"],
    rating: "4.9",
    exp: "9 yrs",
    lang: "English, Hindi",
    city: "Delhi",
    price: "₹650",
    students: "175+",
    sessions: "1,120+",
    reviewsCount: "52",
    desc: "IIT alumnus teaching conceptual Physics for Class 11–12, JEE Main & Advanced, and NEET aspirants.",
  },
  "sandhya-goyal": {
    slug: "sandhya-goyal",
    name: "Sandhya Goyal",
    subjects: ["Chemistry", "CBSE", "NEET", "JEE"],
    rating: "4.8",
    exp: "11 yrs",
    lang: "English, Hindi",
    city: "Jaipur",
    price: "₹600",
    students: "160+",
    sessions: "980+",
    reviewsCount: "44",
    desc: "Organic, Inorganic & Physical Chemistry expert simplifying reaction mechanisms for board and medical entrance exams.",
  },
  "nausheen-joshi": {
    slug: "nausheen-joshi",
    name: "Nausheen Joshi",
    subjects: ["Biology", "NEET", "CBSE", "ICSE"],
    rating: "4.9",
    exp: "10 yrs",
    lang: "English, Telugu, Hindi",
    city: "Hyderabad",
    price: "₹550",
    students: "150+",
    sessions: "890+",
    reviewsCount: "41",
    desc: "Dedicated NEET Biology & Class 11–12 Zoology/Botany mentor with structured NCERT line-by-line mastery plans.",
  },
  "simran-sundaray": {
    slug: "simran-sundaray",
    name: "Simran Sundaray",
    subjects: ["English", "CBSE", "ICSE", "IELTS"],
    rating: "5.0",
    exp: "8 yrs",
    lang: "English, Hindi",
    city: "Mumbai",
    price: "₹420",
    students: "130+",
    sessions: "760+",
    reviewsCount: "39",
    desc: "Certified Spoken English, IELTS, and Literature coach focused on fluency, grammar, and academic writing.",
  },
  "nikhil-sunam": {
    slug: "nikhil-sunam",
    name: "Nikhil Sunam",
    subjects: ["Coding & AI", "Python", "Web Dev", "CBSE CS"],
    rating: "4.9",
    exp: "7 yrs",
    lang: "English, Hindi",
    city: "Pune",
    price: "₹750",
    students: "95+",
    sessions: "610+",
    reviewsCount: "31",
    desc: "Software engineer & AI mentor teaching Python, Machine Learning basics, Web Development, and CBSE Computer Science.",
  },
  "ananya-kulkarni": {
    slug: "ananya-kulkarni",
    name: "Ananya Kulkarni",
    subjects: ["Music", "Hindustani Vocal", "Guitar", "Piano"],
    rating: "4.9",
    exp: "9 yrs",
    lang: "English, Hindi",
    city: "Mumbai",
    price: "₹480",
    students: "115+",
    sessions: "740+",
    reviewsCount: "35",
    desc: "Trained classical vocalist & instrumentalist guiding beginners and Trinity/Gandharva exam learners 1-on-1.",
  },
};

const SIMILAR_TUTORS = [
  { name: "Madhu Sharma", slug: "madhu-sharma", subtitle: "Hindi CBSE Grade 1-2 · ₹500/hr", rating: "4.5", subject: "Hindi" },
  { name: "Kajal Siddhu", slug: "kajal-siddhu", subtitle: "General · ₹500/hr", rating: "4.5", subject: "Schooling" },
  { name: "Sandhya Nair", slug: "sandhya-nair", subtitle: "English (Speaking), Languages · ₹500/hr", rating: "4.5", subject: "English" },
];

const CARD_STYLE: React.CSSProperties = {
  background: "#ffffff",
  border: "1px solid rgba(17, 17, 17, 0.08)",
  borderRadius: 14,
  padding: 18,
};

const MONTH_NAMES = [
  "JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE",
  "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER",
];

const TIME_SLOTS = ["4:00 PM", "5:30 PM", "7:00 PM"];

export default function TeacherProfileClient({
  slug,
  fallbackName,
}: {
  slug: string;
  fallbackName: string;
}) {
  const router = useRouter();
  const known = KNOWN_TUTORS[slug];

  const [tutor, setTutor] = useState<TutorPreview>(
    known || {
      slug,
      name: fallbackName,
      subjects: ["1-on-1 Online Classes", "CBSE / ICSE / IB"],
      rating: "4.9",
      exp: "6+ yrs",
      lang: "English, Hindi",
      city: "India (Online)",
      price: "₹500",
      students: "90+",
      sessions: "520+",
      reviewsCount: "28",
      desc: `${fallbackName} is a verified 1-on-1 educator on HomeGuru delivering personalised online lessons, structured concept clarity, and regular exam practice tailored to each student's pace and goals.`,
    }
  );

  const [following, setFollowing] = useState(false);
  const [activeTab, setActiveTab] = useState<"about" | "credentials" | "reviews">("about");
  const [calMonth, setCalMonth] = useState(11); // December
  const [calYear, setCalYear] = useState(2026);
  const [selectedDay, setSelectedDay] = useState(11);
  const [selectedSlot, setSelectedSlot] = useState("5:30 PM");
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [studentName, setStudentName] = useState("");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("hg_tutor_preview");
      if (!raw) return;
      const parsed = JSON.parse(raw) as TutorPreview;
      if (parsed && parsed.slug === slug) {
        setTutor((prev) => ({
          ...prev,
          ...parsed,
          subjects:
            parsed.subjects && parsed.subjects.length > 0
              ? Array.from(new Set(parsed.subjects))
              : prev.subjects,
          desc: parsed.desc || prev.desc,
        }));
      }
    } catch {
      // ignore storage errors
    }
  }, [slug]);

  const firstName = tutor.name.split(" ")[0] || "Tutor";
  const primarySubject = tutor.subjects?.[0] || "1-on-1";
  const languagesList = (tutor.lang || "English, Hindi")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
  const firstWeekday = (new Date(calYear, calMonth, 1).getDay() + 6) % 7; // Monday = 0

  const handlePrevMonth = () => {
    if (calMonth === 0) {
      setCalMonth(11);
      setCalYear((y) => y - 1);
    } else {
      setCalMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (calMonth === 11) {
      setCalMonth(0);
      setCalYear((y) => y + 1);
    } else {
      setCalMonth((m) => m + 1);
    }
  };

  const handleBookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  const todaysBlogs = BLOG_POSTS.slice(0, 3);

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
      <div
        style={{
          maxWidth: 1360,
          marginInline: "auto",
          padding: "clamp(84px, 9vw, 112px) clamp(16px, 3vw, 32px) clamp(56px, 7vw, 88px)",
        }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* ── LEFT SIDEBAR: Meet Tutor Video + Book a Session Calendar ── */}
          <aside className="lg:col-span-3 flex flex-col gap-4 order-2 lg:order-1">
            {/* Meet Tutor Video */}
            <div style={CARD_STYLE}>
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
                  title={`Meet ${tutor.name}`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  style={{ width: "100%", height: "100%", border: "none", display: "block" }}
                />
              </div>
              <h2 style={{ margin: 0, fontSize: "0.95rem", fontWeight: 600, color: "#111111" }}>
                Meet {tutor.name}
              </h2>
              <p style={{ margin: "3px 0 0", fontSize: "0.78rem", color: "#6b6b6b" }}>
                Watch intro video · {primarySubject} Tutor
              </p>
            </div>

            {/* Book a Session Calendar */}
            <div style={CARD_STYLE}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--pl-honey-deep)" strokeWidth="1.9" aria-hidden="true">
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <path d="M16 2v4M8 2v4M3 10h18" />
                </svg>
                <h2 style={{ margin: 0, fontSize: "0.95rem", fontWeight: 600, color: "#111111" }}>
                  Book a Session
                </h2>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 12,
                  fontSize: "0.78rem",
                  fontWeight: 600,
                  letterSpacing: "0.06em",
                  color: "#111111",
                }}
              >
                <button
                  type="button"
                  onClick={handlePrevMonth}
                  aria-label="Previous month"
                  style={{ background: "none", border: "none", cursor: "pointer", padding: "4px 8px", color: "#6b6b6b" }}
                >
                  ‹
                </button>
                <span>
                  {MONTH_NAMES[calMonth]} {calYear}
                </span>
                <button
                  type="button"
                  onClick={handleNextMonth}
                  aria-label="Next month"
                  style={{ background: "none", border: "none", cursor: "pointer", padding: "4px 8px", color: "#6b6b6b" }}
                >
                  ›
                </button>
              </div>

              {/* Weekday Headers */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(7, 1fr)",
                  textAlign: "center",
                  fontSize: "0.68rem",
                  fontWeight: 600,
                  color: "#8c8591",
                  marginBottom: 6,
                }}
              >
                {["MO", "TU", "WE", "TH", "FR", "SA", "SU"].map((d) => (
                  <span key={d}>{d}</span>
                ))}
              </div>

              {/* Calendar Grid */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(7, 1fr)",
                  gap: 2,
                  textAlign: "center",
                }}
              >
                {Array.from({ length: firstWeekday }).map((_, i) => (
                  <span key={`empty-${i}`} />
                ))}
                {Array.from({ length: daysInMonth }).map((_, idx) => {
                  const day = idx + 1;
                  const isSelected = day === selectedDay;
                  return (
                    <button
                      key={day}
                      type="button"
                      onClick={() => setSelectedDay(day)}
                      style={{
                        height: 30,
                        borderRadius: 8,
                        border: "none",
                        background: isSelected ? "var(--pl-ink)" : "transparent",
                        color: isSelected ? "#ffffff" : "#111111",
                        fontSize: "0.78rem",
                        fontWeight: isSelected ? 600 : 400,
                        cursor: "pointer",
                      }}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>

              {/* Time Slots */}
              <div style={{ marginTop: 14, borderTop: "1px solid rgba(17,17,17,0.06)", paddingTop: 12 }}>
                <p style={{ margin: "0 0 8px", fontSize: "0.74rem", color: "#6b6b6b", fontWeight: 500 }}>
                  Available slots ({selectedDay} {MONTH_NAMES[calMonth].slice(0, 3)}):
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {TIME_SLOTS.map((slot) => {
                    const active = slot === selectedSlot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => {
                          setSelectedSlot(slot);
                          setShowBookingForm(true);
                        }}
                        style={{
                          padding: "5px 10px",
                          borderRadius: 6,
                          border: active
                            ? "1px solid var(--pl-honey-deep)"
                            : "1px solid rgba(17,17,17,0.12)",
                          background: active ? "var(--pl-honey-soft)" : "#ffffff",
                          color: active ? "var(--pl-honey-deep)" : "#111111",
                          fontSize: "0.74rem",
                          fontWeight: 500,
                          cursor: "pointer",
                        }}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </aside>

          {/* ── CENTER COLUMN: Profile Header, Stats, Tabs (About/Credentials/Reviews), Similar Tutors ── */}
          <div className="lg:col-span-6 flex flex-col gap-4 order-1 lg:order-2">
            {/* Profile Hero Card */}
            <div style={{ ...CARD_STYLE, padding: 0, overflow: "hidden" }}>
              {/* Top Banner */}
              <div
                style={{
                  height: 112,
                  background: "linear-gradient(135deg, #f4f4f3 0%, #eae9e6 100%)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderBottom: "1px solid rgba(17,17,17,0.06)",
                }}
              >
                <span
                  style={{
                    fontSize: "1.65rem",
                    fontWeight: 700,
                    letterSpacing: "0.14em",
                    color: "rgba(17, 17, 17, 0.12)",
                    userSelect: "none",
                  }}
                >
                  HOMEGURU
                </span>
              </div>

              <div style={{ padding: "0 clamp(18px, 3vw, 26px) 22px" }}>
                {/* Overlapping Avatar */}
                <div style={{ marginTop: -38, marginBottom: 14 }}>
                  {tutor.img ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={tutor.img}
                      alt={tutor.name}
                      referrerPolicy="no-referrer"
                      style={{
                        width: 76,
                        height: 76,
                        borderRadius: "50%",
                        objectFit: "cover",
                        border: "3px solid #ffffff",
                        boxShadow: "0 4px 14px rgba(0,0,0,0.1)",
                      }}
                    />
                  ) : (
                    <div
                      style={{
                        width: 76,
                        height: 76,
                        borderRadius: "50%",
                        background: "#111111",
                        border: "3px solid #ffffff",
                        boxShadow: "0 4px 14px rgba(0,0,0,0.1)",
                        color: "#ffffff",
                        fontSize: 26,
                        fontWeight: 600,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      {tutor.name[0] || "H"}
                    </div>
                  )}
                </div>

                {/* Name + Badges */}
                <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 8, marginBottom: 4 }}>
                  <h1
                    style={{
                      margin: 0,
                      fontWeight: 600,
                      fontSize: "clamp(1.45rem, 2.5vw, 1.85rem)",
                      letterSpacing: "-0.025em",
                      color: "#111111",
                    }}
                  >
                    {tutor.name}
                  </h1>
                  <span
                    title="Verified"
                    aria-label="Verified"
                    style={{
                      width: 18,
                      height: 18,
                      borderRadius: "50%",
                      background: "#16a34a",
                      color: "#ffffff",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <svg width="11" height="11" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path d="M3.5 8.5L6.5 11.5L12.5 5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <span
                    style={{
                      fontSize: "0.72rem",
                      fontWeight: 600,
                      padding: "2px 10px",
                      borderRadius: 999,
                      background: "var(--pl-honey-soft)",
                      color: "var(--pl-honey-deep)",
                    }}
                  >
                    Expert
                  </span>
                </div>

                <p style={{ margin: "0 0 14px", fontSize: "0.84rem", color: "#6b6b6b" }}>
                  @{slug} · {primarySubject} Tutor
                </p>

                {/* Follow + Book Trial */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 16 }}>
                  <button
                    type="button"
                    onClick={() => setFollowing((p) => !p)}
                    className={following ? "pl-btn" : "pl-btn pl-btn-ghost"}
                    style={{ padding: "8px 18px", fontSize: "0.84rem" }}
                  >
                    {following ? "Following ✓" : "Follow"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowBookingForm(true)}
                    className="pl-btn pl-btn-ghost"
                    style={{ padding: "8px 18px", fontSize: "0.84rem" }}
                  >
                    Book Trial
                  </button>
                </div>

                {/* Bio */}
                <p className="pl-body" style={{ margin: "0 0 14px", fontSize: "0.9rem", lineHeight: 1.65 }}>
                  {tutor.desc}
                </p>

                {/* Meta row */}
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "6px 18px",
                    fontSize: "0.8rem",
                    color: "#6b6b6b",
                    paddingBottom: 16,
                    borderBottom: "1px solid rgba(17,17,17,0.08)",
                  }}
                >
                  <span>📍 {tutor.city || "India"}</span>
                  <span>⏱ Responds &lt; 2 hours</span>
                  <span>📅 Joined 2024</span>
                </div>

                {/* 4-Column Stats */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
                    gap: 8,
                    paddingBlock: 16,
                    textAlign: "center",
                    borderBottom: "1px solid rgba(17,17,17,0.08)",
                  }}
                >
                  {[
                    { label: "Students", val: tutor.students || "100+" },
                    { label: "Sessions", val: tutor.sessions || "600+" },
                    { label: "Reviews", val: tutor.reviewsCount || "32" },
                    { label: "Rating", val: `★ ${tutor.rating || "4.9"}` },
                  ].map((s) => (
                    <div key={s.label}>
                      <div style={{ fontSize: "1.1rem", fontWeight: 700, color: "#111111" }}>{s.val}</div>
                      <div style={{ fontSize: "0.74rem", color: "#6b6b6b" }}>{s.label}</div>
                    </div>
                  ))}
                </div>

                {/* Tag Pills */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, paddingTop: 14 }}>
                  {["Dedicated", "Conceptual", "Student-Focused"].map((tag) => (
                    <span
                      key={tag}
                      style={{
                        fontSize: "0.76rem",
                        fontWeight: 500,
                        padding: "5px 12px",
                        borderRadius: 999,
                        background: "#f4f4f3",
                        color: "#111111",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Tabs Card: About | Credentials | Reviews */}
            <div style={CARD_STYLE}>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3, 1fr)",
                  borderBottom: "1px solid rgba(17,17,17,0.08)",
                  marginBottom: 18,
                }}
              >
                {(
                  [
                    { id: "about", label: "About" },
                    { id: "credentials", label: "Credentials" },
                    { id: "reviews", label: "Reviews" },
                  ] as const
                ).map((tab) => {
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      style={{
                        padding: "10px 8px",
                        background: "none",
                        border: "none",
                        borderBottom: active ? "2px solid #111111" : "2px solid transparent",
                        fontSize: "0.875rem",
                        fontWeight: active ? 600 : 500,
                        color: active ? "#111111" : "#6b6b6b",
                        cursor: "pointer",
                      }}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {activeTab === "about" && (
                <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                  <div>
                    <h3 style={{ margin: "0 0 8px", fontSize: "1rem", fontWeight: 600, color: "#111111" }}>
                      About me
                    </h3>
                    <p className="pl-body" style={{ margin: 0, fontSize: "0.9rem", lineHeight: 1.65 }}>
                      {tutor.desc}
                    </p>
                  </div>

                  <div>
                    <h3 style={{ margin: "0 0 10px", fontSize: "0.95rem", fontWeight: 600, color: "#111111" }}>
                      🎓 Specialties
                    </h3>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                      {(tutor.subjects || []).map((sub) => (
                        <span
                          key={sub}
                          style={{
                            fontSize: "0.8rem",
                            padding: "5px 12px",
                            borderRadius: 6,
                            background: "#f4f4f3",
                            color: "#111111",
                            fontWeight: 500,
                          }}
                        >
                          {sub}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 style={{ margin: "0 0 10px", fontSize: "0.95rem", fontWeight: 600, color: "#111111" }}>
                      🗣 I speak
                    </h3>
                    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                      {languagesList.map((lang, idx) => (
                        <div
                          key={lang}
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            fontSize: "0.85rem",
                            paddingBottom: 6,
                            borderBottom: "1px solid rgba(17,17,17,0.05)",
                          }}
                        >
                          <span style={{ fontWeight: 500, color: "#111111" }}>{lang}</span>
                          <span style={{ color: "#6b6b6b" }}>
                            {idx < 2 ? "Native / Fluent" : "Conversational"}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 style={{ margin: "0 0 10px", fontSize: "0.95rem", fontWeight: 600, color: "#111111" }}>
                      Quick highlights
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {[
                        "Several years experience",
                        "Expert in teaching",
                        "Online sessions",
                        "Verified Tutor",
                      ].map((h) => (
                        <div
                          key={h}
                          style={{
                            padding: "12px 14px",
                            borderRadius: 10,
                            border: "1px solid rgba(17,17,17,0.08)",
                            background: "#fafaf9",
                            fontSize: "0.84rem",
                            fontWeight: 500,
                            color: "#111111",
                            display: "flex",
                            alignItems: "center",
                            gap: 8,
                          }}
                        >
                          <span style={{ color: "var(--pl-honey-deep)" }}>✓</span>
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "credentials" && (
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {[
                    { title: "Identity & Background Verified", note: "Completed HomeGuru KYC & document verification." },
                    { title: "Subject Qualification Passed", note: `Cleared ${primarySubject} pedagogy & problem-solving evaluation.` },
                    { title: "Live Demo Teaching Evaluated", note: `${tutor.exp || "6+ yrs"} of verified 1-on-1 teaching experience.` },
                  ].map((c) => (
                    <div
                      key={c.title}
                      style={{
                        padding: "14px 16px",
                        borderRadius: 10,
                        border: "1px solid rgba(17,17,17,0.08)",
                        background: "#fafaf9",
                      }}
                    >
                      <div style={{ fontSize: "0.9rem", fontWeight: 600, color: "#111111", marginBottom: 4 }}>
                        ✓ {c.title}
                      </div>
                      <div style={{ fontSize: "0.82rem", color: "#6b6b6b" }}>{c.note}</div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === "reviews" && (
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {[
                    {
                      author: "Aarav M. · Class 10 Student",
                      text: `${firstName} explains difficult concepts with real patience and breaks down every problem step by step.`,
                    },
                    {
                      author: "Priya S. · Parent",
                      text: "Regular weekly updates and focused 1-on-1 attention helped my child gain real confidence before board exams.",
                    },
                  ].map((r) => (
                    <div
                      key={r.author}
                      style={{
                        padding: "14px 16px",
                        borderRadius: 10,
                        background: "#fafaf9",
                        border: "1px solid rgba(17,17,17,0.06)",
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                        <strong style={{ fontSize: "0.84rem", color: "#111111" }}>{r.author}</strong>
                        <span style={{ fontSize: "0.75rem", color: "var(--pl-honey-deep)" }}>★★★★★</span>
                      </div>
                      <p style={{ margin: 0, fontSize: "0.84rem", color: "#52525b", lineHeight: 1.55 }}>
                        &ldquo;{r.text}&rdquo;
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Similar Tutors You May Like */}
            <div style={CARD_STYLE}>
              <h2 style={{ margin: "0 0 14px", fontSize: "1rem", fontWeight: 600, color: "#111111" }}>
                Similar tutors you may like
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {SIMILAR_TUTORS.map((st) => (
                  <div
                    key={st.slug}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 12,
                      paddingBottom: 12,
                      borderBottom: "1px solid rgba(17,17,17,0.06)",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 12, minWidth: 0 }}>
                      <span
                        style={{
                          width: 40,
                          height: 40,
                          borderRadius: "50%",
                          background: "#f4f4f3",
                          border: "1px solid rgba(17,17,17,0.08)",
                          color: "#111111",
                          fontWeight: 600,
                          fontSize: "0.9rem",
                          display: "grid",
                          placeItems: "center",
                          flexShrink: 0,
                        }}
                      >
                        {st.name[0]}
                      </span>
                      <div style={{ minWidth: 0 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: "0.875rem", fontWeight: 600, color: "#111111" }}>
                          <span>{st.name}</span>
                          <span
                            title="Verified"
                            aria-label="Verified"
                            style={{
                              width: 15,
                              height: 15,
                              borderRadius: "50%",
                              background: "#16a34a",
                              color: "#ffffff",
                              display: "inline-flex",
                              alignItems: "center",
                              justifyContent: "center",
                              flexShrink: 0,
                            }}
                          >
                            <svg width="9" height="9" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                              <path d="M3.5 8.5L6.5 11.5L12.5 5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          </span>
                        </div>
                        <div style={{ fontSize: "0.75rem", color: "#6b6b6b" }}>
                          {st.subtitle} · ★ {st.rating}
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => router.push(`/teacher/${st.slug}`)}
                      className="pl-btn pl-btn-ghost"
                      style={{ padding: "6px 14px", fontSize: "0.78rem" }}
                    >
                      View
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── RIGHT SIDEBAR: Book Trial Lesson + Quick Stats + Today's Blogs ── */}
          <aside className="lg:col-span-3 flex flex-col gap-4 order-3 lg:sticky" style={{ top: 88 }}>
            {/* Book Trial Lesson Card */}
            <div style={CARD_STYLE}>
              <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginBottom: 6 }}>
                <span style={{ fontSize: "1.65rem", fontWeight: 700, color: "#111111" }}>
                  {tutor.price || "₹500"}
                </span>
                <span style={{ fontSize: "0.8rem", color: "#6b6b6b" }}>/ 60-min lesson</span>
              </div>
              <p style={{ margin: "0 0 14px", fontSize: "0.8rem", color: "#059669", fontWeight: 600 }}>
                ✓ Free trial available
              </p>

              {submitted ? (
                <div
                  style={{
                    padding: "12px",
                    borderRadius: 8,
                    background: "#ecfdf5",
                    border: "1px solid #a7f3d0",
                    color: "#065f46",
                    fontSize: "0.8125rem",
                    lineHeight: 1.5,
                  }}
                >
                  <strong>Trial Booked!</strong> ({selectedDay} {MONTH_NAMES[calMonth].slice(0, 3)}, {selectedSlot})
                  <p style={{ margin: "4px 0 0" }}>
                    We&apos;ll call {phone} shortly to confirm your free session with {firstName}.
                  </p>
                </div>
              ) : showBookingForm ? (
                <form onSubmit={handleBookSubmit} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  <input
                    type="text"
                    required
                    placeholder="Student / Parent Name"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    style={{
                      padding: "10px 12px",
                      borderRadius: 8,
                      border: "1px solid rgba(17,17,17,0.14)",
                      fontSize: "0.84rem",
                      outline: "none",
                    }}
                  />
                  <input
                    type="tel"
                    required
                    placeholder="Phone / WhatsApp Number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    style={{
                      padding: "10px 12px",
                      borderRadius: 8,
                      border: "1px solid rgba(17,17,17,0.14)",
                      fontSize: "0.84rem",
                      outline: "none",
                    }}
                  />
                  <button type="submit" className="pl-btn" style={{ width: "100%", justifyContent: "center" }}>
                    Confirm Free Trial
                  </button>
                </form>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowBookingForm(true)}
                  className="pl-btn"
                  style={{ width: "100%", justifyContent: "center" }}
                >
                  Book Trial Lesson
                </button>
              )}

              <p style={{ margin: "10px 0 0", fontSize: "0.72rem", color: "#8c8591", textAlign: "center" }}>
                You won&apos;t be charged until you confirm
              </p>
            </div>

            {/* Quick Stats */}
            <div style={CARD_STYLE}>
              <h2 style={{ margin: "0 0 12px", fontSize: "0.95rem", fontWeight: 600, color: "#111111" }}>
                Quick stats
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: 10, fontSize: "0.82rem" }}>
                {[
                  { label: "Success rate", val: "95%" },
                  { label: "Response time", val: "< 2 hours" },
                  { label: "Sessions taught", val: tutor.sessions || "600+" },
                  { label: "Avg rating", val: `${tutor.rating || "4.9"} / 5.0` },
                ].map((s) => (
                  <div key={s.label} style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ color: "#6b6b6b" }}>{s.label}</span>
                    <strong style={{ color: "#111111" }}>{s.val}</strong>
                  </div>
                ))}
              </div>
            </div>

            {/* Today's Blogs */}
            <div style={CARD_STYLE}>
              <h2 style={{ margin: "0 0 12px", fontSize: "0.95rem", fontWeight: 600, color: "#111111" }}>
                Today&apos;s Blogs
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {todaysBlogs.map((b) => (
                  <Link
                    key={b.slug}
                    href={`/blogs/${b.slug}`}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 10,
                      textDecoration: "none",
                      paddingBottom: 10,
                      borderBottom: "1px solid rgba(17,17,17,0.06)",
                    }}
                  >
                    <span
                      style={{
                        width: 26,
                        height: 26,
                        borderRadius: 6,
                        background: "#f4f4f3",
                        color: "#111111",
                        fontSize: "0.7rem",
                        fontWeight: 700,
                        display: "grid",
                        placeItems: "center",
                        flexShrink: 0,
                      }}
                    >
                      H
                    </span>
                    <div>
                      <span style={{ display: "block", fontSize: "0.68rem", color: "#8c8591" }}>
                        {b.category}
                      </span>
                      <span style={{ fontSize: "0.8rem", fontWeight: 500, color: "#111111", lineHeight: 1.35 }}>
                        {b.title}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
              <Link
                href="/blogs"
                style={{
                  display: "inline-block",
                  marginTop: 10,
                  fontSize: "0.8rem",
                  fontWeight: 600,
                  color: "var(--pl-honey-deep)",
                  textDecoration: "none",
                }}
              >
                Show more →
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
