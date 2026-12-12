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

const LANGUAGE_FILTERS = [
  "English",
  "Hindi",
  "Tamil",
  "Telugu",
  "Kannada",
  "Bengali",
  "Punjabi",
];

const EXPERIENCE_FILTERS = [
  { label: "1+ yrs", value: 1 },
  { label: "3+ yrs", value: 3 },
  { label: "5+ yrs", value: 5 },
  { label: "10+ yrs", value: 10 },
];

const RATING_FILTERS = [
  { label: "4+", value: 4.0 },
  { label: "4.5+", value: 4.5 },
];

const FIND_TUTOR_FAQS = [
  {
    q: "How does the trial session work?",
    a: "Pick any tutor and click Book trial to choose a convenient time slot. Your first 1-on-1 session is a live trial so you can evaluate the tutor's teaching style before committing.",
  },
  {
    q: "How much do 1:1 sessions cost?",
    a: "Each tutor sets their own transparent per-session rate (starting from ₹200–₹850/session depending on subject and experience). You can filter by your exact price range in the left panel.",
  },
  {
    q: "How are tutors verified?",
    a: "Every HomeGuru tutor completes identity verification, academic credential checks, and a live teaching demo evaluation before their profile goes live.",
  },
  {
    q: "Can I reschedule a session?",
    a: "Yes. You can reschedule or switch tutors anytime with flexible slot adjustments and zero hidden penalties.",
  },
  {
    q: "What do I need to attend a session?",
    a: "Just a laptop, tablet, or phone with a stable internet connection. Our built-in live classroom includes HD video, a shared whiteboard, and screen sharing.",
  },
];

const SIDEBAR_CARD_STYLE: React.CSSProperties = {
  background: "#ffffff",
  border: "1px solid #e5e7eb",
  borderRadius: 14,
  padding: 16,
};

function HeroAnimatedIllustration() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: "relative",
        width: "100%",
        maxWidth: 460,
        height: 290,
        marginInline: "auto",
      }}
    >
      {/* Soft warm backdrop blobs */}
      <div
        style={{
          position: "absolute",
          inset: "18px 24px 12px",
          borderRadius: 28,
          background: "linear-gradient(135deg, #fffbeb 0%, #fef3c7 52%, #f3f4f6 100%)",
          border: "1px solid rgba(217, 145, 30, 0.16)",
        }}
      />

      {/* Animated Teacher & Student 1-on-1 Scene */}
      <svg
        viewBox="0 0 420 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          position: "relative",
          zIndex: 2,
          width: "100%",
          height: "100%",
          overflow: "visible",
        }}
      >
        {/* Teacher Video Window (Left-Top) */}
        <g className="hg-float-slow">
          <rect
            x="48"
            y="26"
            width="162"
            height="118"
            rx="14"
            fill="#ffffff"
            stroke="#e5e7eb"
            strokeWidth="1.5"
          />
          <rect x="48" y="26" width="162" height="22" rx="14" fill="#111111" />
          <rect x="48" y="38" width="162" height="10" fill="#111111" />
          <circle cx="62" cy="37" r="3" fill="#d9911e" />
          <circle cx="72" cy="37" r="3" fill="#fbbf24" />
          <circle cx="82" cy="37" r="3" fill="#34d399" />
          <text x="158" y="40" fill="#ffffff" fontSize="8" fontWeight="600" fontFamily="sans-serif">
            LIVE 1:1
          </text>
          <circle className="hg-pulse-dot" cx="150" cy="37" r="3" fill="#22c55e" />

          {/* Whiteboard behind teacher */}
          <rect x="60" y="56" width="66" height="44" rx="5" fill="#fffbeb" stroke="#fde68a" />
          <path d="M68 68h32M68 77h24M68 86h40" stroke="#d9911e" strokeWidth="2" strokeLinecap="round" />

          {/* Teacher character */}
          <circle cx="162" cy="78" r="14" fill="#fde68a" stroke="#111111" strokeWidth="1.5" />
          <path d="M150 74c2-8 22-8 24 0" fill="#111111" />
          <circle cx="157" cy="79" r="1.5" fill="#111111" />
          <circle cx="167" cy="79" r="1.5" fill="#111111" />
          <path d="M158 84c2.5 2 5.5 2 8 0" stroke="#111111" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M138 122c0-13 10-22 24-22s24 9 24 22" fill="#111111" />
          {/* Animated pointing hand / pointer */}
          <g className="hg-wave-hand" style={{ transformOrigin: "138px 108px" }}>
            <path d="M138 108l-16-14" stroke="#111111" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="121" cy="93" r="3.5" fill="#d9911e" />
          </g>
          <rect x="60" y="126" width="54" height="10" rx="5" fill="#f3f4f6" />
          <text x="68" y="133.5" fill="#374151" fontSize="6.5" fontWeight="600" fontFamily="sans-serif">
            Verified Tutor
          </text>
        </g>

        {/* Connection Signal Arc between Teacher & Student */}
        <path
          d="M214 96 C236 96, 232 132, 248 136"
          stroke="#d9911e"
          strokeWidth="2"
          strokeDasharray="4 4"
          className="hg-dash-flow"
        />

        {/* Student at Laptop (Right-Bottom) */}
        <g className="hg-float-reverse">
          <rect
            x="212"
            y="124"
            width="162"
            height="112"
            rx="14"
            fill="#ffffff"
            stroke="#e5e7eb"
            strokeWidth="1.5"
          />
          <line x1="226" y1="220" x2="360" y2="220" stroke="#e5e7eb" strokeWidth="2" strokeLinecap="round" />
          <circle cx="294" cy="158" r="14" fill="#fed7aa" stroke="#111111" strokeWidth="1.5" />
          <path d="M281 154c3-10 23-10 26 0" fill="#231c26" />
          <circle cx="289" cy="159" r="1.5" fill="#111111" />
          <circle cx="299" cy="159" r="1.5" fill="#111111" />
          <path d="M290 164c2.5 2 5.5 2 8 0" stroke="#111111" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M270 198c0-13 10-22 24-22s24 9 24 22" fill="#d9911e" />
          <rect x="262" y="192" width="64" height="28" rx="4" fill="#111111" />
          <rect x="266" y="196" width="56" height="20" rx="2" fill="#fef3c7" />
          <rect x="252" y="218" width="84" height="4" rx="2" fill="#374151" />
          <g className="hg-bob-subtle">
            <rect x="228" y="198" width="20" height="22" rx="3" fill="#f3f4f6" stroke="#d1d5db" />
            <path d="M232 205h12M232 210h9" stroke="#6b7280" strokeWidth="1.5" strokeLinecap="round" />
          </g>
          <rect x="230" y="134" width="62" height="14" rx="7" fill="#ecfdf5" />
          <text x="239" y="143.5" fill="#065f46" fontSize="7" fontWeight="600" fontFamily="sans-serif">
            1-on-1 Student
          </text>
        </g>
      </svg>

      {/* Floating UI Cards (matching the video's top-right floating icon cards) */}
      <div
        className="hg-float-card-1"
        style={{
          position: "absolute",
          top: 12,
          right: 16,
          zIndex: 3,
          background: "#ffffff",
          border: "1px solid #e5e7eb",
          borderRadius: 12,
          padding: "8px 12px",
          boxShadow: "0 10px 24px rgba(17, 17, 17, 0.08)",
          display: "flex",
          alignItems: "center",
          gap: 8,
        }}
      >
        <span
          style={{
            width: 26,
            height: 26,
            borderRadius: 8,
            background: "#fef3c7",
            color: "#b45309",
            display: "grid",
            placeItems: "center",
            fontSize: 13,
          }}
        >
          ★
        </span>
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, color: "#111111", lineHeight: 1.2 }}>4.9 / 5.0</div>
          <div style={{ fontSize: 9.5, color: "#6b7280" }}>Verified Rating</div>
        </div>
      </div>

      <div
        className="hg-float-card-2"
        style={{
          position: "absolute",
          bottom: 20,
          left: 14,
          zIndex: 3,
          background: "#ffffff",
          border: "1px solid #e5e7eb",
          borderRadius: 12,
          padding: "8px 12px",
          boxShadow: "0 10px 24px rgba(17, 17, 17, 0.08)",
          display: "flex",
          alignItems: "center",
          gap: 8,
        }}
      >
        <span
          style={{
            width: 26,
            height: 26,
            borderRadius: 8,
            background: "#ecfdf5",
            color: "#059669",
            display: "grid",
            placeItems: "center",
            fontSize: 13,
            fontWeight: 700,
          }}
        >
          ✓
        </span>
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, color: "#111111", lineHeight: 1.2 }}>First Trial Free</div>
          <div style={{ fontSize: 9.5, color: "#6b7280" }}>10,000+ Tutors</div>
        </div>
      </div>
    </div>
  );
}

export default function FindTutorClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || searchParams.get("subject") || "";

  const [query, setQuery] = useState(initialQuery);
  const [subjectFilter, setSubjectFilter] = useState<string>("All");
  const [selectedLanguage, setSelectedLanguage] = useState<string>("Any");
  const [minExperience, setMinExperience] = useState<number>(0);
  const [minRating, setMinRating] = useState<number>(0);
  const [minPrice, setMinPrice] = useState<string>("");
  const [maxPrice, setMaxPrice] = useState<string>("");
  const [verifiedOnly, setVerifiedOnly] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<string>("recommended");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const subjectOptions = useMemo(() => {
    const unique = Array.from(new Set(TUTORS.map((t) => t.subject)));
    return ["All", ...unique];
  }, []);

  const browseSubjectCounts = useMemo(() => {
    const counts: { label: string; count: number; type: "category" | "subject" }[] = [];
    const categories = Array.from(new Set(TUTORS.map((t) => t.category)));
    categories.forEach((cat) => {
      counts.push({
        label: cat,
        count: TUTORS.filter((t) => t.category === cat).length,
        type: "category",
      });
    });
    const subjects = Array.from(new Set(TUTORS.map((t) => t.subject)));
    subjects.forEach((sub) => {
      counts.push({
        label: `${sub} tutors`,
        count: TUTORS.filter((t) => t.subject === sub).length,
        type: "subject",
      });
    });
    return counts;
  }, []);

  const filteredTutors = useMemo(() => {
    const q = query.toLowerCase().trim();
    const minP = minPrice.trim() ? Number(minPrice) : null;
    const maxP = maxPrice.trim() ? Number(maxPrice) : null;

    const list = TUTORS.filter((t) => {
      if (subjectFilter !== "All") {
        const matchSub = t.subject.toLowerCase() === subjectFilter.toLowerCase();
        const matchCat = t.category.toLowerCase() === subjectFilter.toLowerCase();
        if (!matchSub && !matchCat) return false;
      }
      if (selectedLanguage !== "Any" && !t.languages.includes(selectedLanguage)) {
        return false;
      }
      if (minExperience > 0 && t.experienceYears < minExperience) {
        return false;
      }
      if (minRating > 0 && parseFloat(t.rating) < minRating) {
        return false;
      }
      if (minP !== null && !Number.isNaN(minP) && t.price < minP) {
        return false;
      }
      if (maxP !== null && !Number.isNaN(maxP) && t.price > maxP) {
        return false;
      }
      if (verifiedOnly && !t.online) {
        return false;
      }
      if (q) {
        const hay = `${t.name} ${t.subject} ${t.category} ${t.boards} ${t.city} ${t.languages.join(" ")} ${t.bio}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.price - a.price);
    }
    if (sortBy === "rating-desc") {
      return [...list].sort((a, b) => parseFloat(b.rating) - parseFloat(a.rating));
    }
    if (sortBy === "exp-desc") {
      return [...list].sort((a, b) => b.experienceYears - a.experienceYears);
    }
    return list;
  }, [query, subjectFilter, selectedLanguage, minExperience, minRating, minPrice, maxPrice, verifiedOnly, sortBy]);

  const hasActiveFilters =
    query.trim() !== "" ||
    subjectFilter !== "All" ||
    selectedLanguage !== "Any" ||
    minExperience > 0 ||
    minRating > 0 ||
    minPrice.trim() !== "" ||
    maxPrice.trim() !== "" ||
    verifiedOnly;

  const resetFilters = () => {
    setQuery("");
    setSubjectFilter("All");
    setSelectedLanguage("Any");
    setMinExperience(0);
    setMinRating(0);
    setMinPrice("");
    setMaxPrice("");
    setVerifiedOnly(false);
    setSortBy("recommended");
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
      <style>{`
        @keyframes hgFloatSlow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        @keyframes hgFloatReverse {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(5px); }
        }
        @keyframes hgFloatCard1 {
          0%, 100% { transform: translate(0px, 0px); }
          50% { transform: translate(-4px, -7px); }
        }
        @keyframes hgFloatCard2 {
          0%, 100% { transform: translate(0px, 0px); }
          50% { transform: translate(4px, 6px); }
        }
        @keyframes hgWaveHand {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(-10deg); }
        }
        @keyframes hgPulseDot {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.55; transform: scale(1.25); }
        }
        @keyframes hgDashFlow {
          to { stroke-dashoffset: -16; }
        }
        .hg-float-slow { animation: hgFloatSlow 4.5s ease-in-out infinite; }
        .hg-float-reverse { animation: hgFloatReverse 5s ease-in-out infinite; }
        .hg-float-card-1 { animation: hgFloatCard1 4.2s ease-in-out infinite; }
        .hg-float-card-2 { animation: hgFloatCard2 4.8s ease-in-out infinite; }
        .hg-wave-hand { animation: hgWaveHand 2.4s ease-in-out infinite; }
        .hg-pulse-dot { animation: hgPulseDot 1.8s ease-in-out infinite; transform-origin: center; }
        .hg-dash-flow { animation: hgDashFlow 1.2s linear infinite; }
        .hg-bob-subtle { animation: hgFloatSlow 3.6s ease-in-out infinite; }
      `}</style>

      {/* ── Top Hero Section matching Video + Animated Teacher & Student Illustration ── */}
      <section
        style={{
          background: "#ffffff",
          borderBottom: "1px solid #e5e7eb",
          paddingTop: "clamp(88px, 9vw, 116px)",
          paddingBottom: "clamp(28px, 4vw, 44px)",
        }}
      >
        <div
          style={{
            maxWidth: 1280,
            marginInline: "auto",
            paddingInline: "clamp(16px, 3vw, 32px)",
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8">
            <div className="lg:col-span-7 flex flex-col items-start gap-4">
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "5px 12px",
                  borderRadius: 999,
                  background: "#fef3c7",
                  color: "#b45309",
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                }}
              >
                <span
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: "#d9911e",
                  }}
                />
                1:1 Live Sessions
              </div>

              <h1
                style={{
                  margin: 0,
                  fontWeight: 600,
                  fontSize: "clamp(1.85rem, 3.6vw, 2.75rem)",
                  lineHeight: 1.12,
                  letterSpacing: "-0.03em",
                  color: "#111111",
                  maxWidth: 580,
                }}
              >
                Find Online 1:1 Tutors for Your Exam Prep
              </h1>

              <p
                style={{
                  margin: 0,
                  fontSize: "0.975rem",
                  lineHeight: 1.6,
                  color: "#52525b",
                  maxWidth: 520,
                }}
              >
                Book a private video session at a time that suits you. Your first session with each
                tutor is a trial.
              </p>

              <div
                style={{
                  width: "100%",
                  maxWidth: 560,
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  background: "#ffffff",
                  border: "1px solid #d1d5db",
                  borderRadius: 12,
                  padding: "6px 12px",
                  marginTop: 4,
                  boxShadow: "0 2px 8px rgba(17, 17, 17, 0.04)",
                }}
              >
                <svg
                  width="18"
                  height="18"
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
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search by name, academy or subject..."
                  style={{
                    flex: 1,
                    border: "none",
                    background: "transparent",
                    padding: "8px 4px",
                    fontSize: "0.925rem",
                    outline: "none",
                    color: "#111111",
                  }}
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    style={{
                      background: "#f3f4f6",
                      border: "none",
                      borderRadius: 6,
                      color: "#4b5563",
                      padding: "4px 10px",
                      fontSize: "0.78rem",
                      fontWeight: 500,
                      cursor: "pointer",
                    }}
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <HeroAnimatedIllustration />
            </div>
          </div>
        </div>
      </section>

      {/* ── Main 2-Column Directory Layout matching Reference Video ── */}
      <div
        id="tutor-results"
        style={{
          maxWidth: 1280,
          marginInline: "auto",
          padding: "28px clamp(16px, 3vw, 32px) 64px",
        }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-6">
          {/* ── LEFT PANEL: YT Video first, then Filters ── */}
          <aside className="lg:col-span-3 flex flex-col gap-4">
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

            <div style={SIDEBAR_CARD_STYLE}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  paddingBottom: 12,
                  marginBottom: 16,
                  borderBottom: "1px solid #f3f4f6",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#374151"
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
                  <span style={{ fontSize: "0.925rem", fontWeight: 600, color: "#111111" }}>
                    Filters
                  </span>
                </div>
                {hasActiveFilters && (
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

              <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                <div>
                  <label
                    htmlFor="hg-subject-select"
                    style={{
                      display: "block",
                      fontSize: "0.8rem",
                      fontWeight: 600,
                      color: "#374151",
                      marginBottom: 8,
                    }}
                  >
                    Subject or exam
                  </label>
                  <select
                    id="hg-subject-select"
                    value={subjectFilter}
                    onChange={(e) => setSubjectFilter(e.target.value)}
                    style={{
                      width: "100%",
                      padding: "9px 10px",
                      borderRadius: 8,
                      border: "1px solid #d1d5db",
                      background: "#ffffff",
                      fontSize: "0.84rem",
                      color: "#111111",
                      outline: "none",
                    }}
                  >
                    {subjectOptions.map((sub) => (
                      <option key={sub} value={sub}>
                        {sub === "All" ? "All subjects" : sub}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <div style={{ fontSize: "0.8rem", fontWeight: 600, color: "#374151", marginBottom: 8 }}>
                    Language
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {LANGUAGE_FILTERS.map((lang) => {
                      const active = selectedLanguage === lang;
                      return (
                        <button
                          key={lang}
                          type="button"
                          onClick={() => setSelectedLanguage(active ? "Any" : lang)}
                          style={{
                            padding: "5px 11px",
                            borderRadius: 999,
                            fontSize: "0.76rem",
                            fontWeight: 500,
                            cursor: "pointer",
                            border: active ? "1px solid #111111" : "1px solid #e5e7eb",
                            background: active ? "#111111" : "#ffffff",
                            color: active ? "#ffffff" : "#374151",
                          }}
                        >
                          {lang}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: "0.8rem", fontWeight: 600, color: "#374151", marginBottom: 8 }}>
                    Teaching experience
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {EXPERIENCE_FILTERS.map((exp) => {
                      const active = minExperience === exp.value;
                      return (
                        <button
                          key={exp.value}
                          type="button"
                          onClick={() => setMinExperience(active ? 0 : exp.value)}
                          style={{
                            padding: "5px 11px",
                            borderRadius: 999,
                            fontSize: "0.76rem",
                            fontWeight: 500,
                            cursor: "pointer",
                            border: active ? "1px solid #111111" : "1px solid #e5e7eb",
                            background: active ? "#111111" : "#ffffff",
                            color: active ? "#ffffff" : "#374151",
                          }}
                        >
                          {exp.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: "0.8rem", fontWeight: 600, color: "#374151", marginBottom: 8 }}>
                    Rating
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {RATING_FILTERS.map((r) => {
                      const active = minRating === r.value;
                      return (
                        <button
                          key={r.value}
                          type="button"
                          onClick={() => setMinRating(active ? 0 : r.value)}
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 4,
                            padding: "5px 11px",
                            borderRadius: 999,
                            fontSize: "0.76rem",
                            fontWeight: 500,
                            cursor: "pointer",
                            border: active ? "1px solid #111111" : "1px solid #e5e7eb",
                            background: active ? "#111111" : "#ffffff",
                            color: active ? "#ffffff" : "#374151",
                          }}
                        >
                          <span style={{ color: active ? "#fbbf24" : "#d9911e" }}>★</span>
                          {r.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: "0.8rem", fontWeight: 600, color: "#374151", marginBottom: 8 }}>
                    Price per full session (₹)
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <input
                      type="number"
                      min={0}
                      placeholder="99"
                      value={minPrice}
                      onChange={(e) => setMinPrice(e.target.value)}
                      style={{
                        width: "100%",
                        padding: "7px 10px",
                        borderRadius: 8,
                        border: "1px solid #d1d5db",
                        fontSize: "0.8rem",
                        color: "#111111",
                        outline: "none",
                      }}
                    />
                    <span style={{ fontSize: "0.78rem", color: "#6b7280" }}>to</span>
                    <input
                      type="number"
                      min={0}
                      placeholder="999"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(e.target.value)}
                      style={{
                        width: "100%",
                        padding: "7px 10px",
                        borderRadius: 8,
                        border: "1px solid #d1d5db",
                        fontSize: "0.8rem",
                        color: "#111111",
                        outline: "none",
                      }}
                    />
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: "0.8rem", fontWeight: 600, color: "#374151", marginBottom: 8 }}>
                    Trust
                  </div>
                  <label
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      fontSize: "0.8rem",
                      color: "#4b5563",
                      cursor: "pointer",
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={verifiedOnly}
                      onChange={(e) => setVerifiedOnly(e.target.checked)}
                      style={{ width: 15, height: 15, accentColor: "#111111" }}
                    />
                    <span>Verified tutors only</span>
                  </label>
                </div>
              </div>
            </div>
          </aside>

          {/* ── RIGHT MAIN AREA: Count + Sort Bar + 2-Column Tutor Grid ── */}
          <div className="lg:col-span-9 flex flex-col gap-4">
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
              }}
            >
              <span style={{ fontSize: "0.84rem", color: "#4b5563", fontWeight: 500 }}>
                <strong style={{ color: "#111111" }}>{filteredTutors.length}</strong> tutors available
              </span>

              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: "0.82rem", color: "#6b7280" }}>Sort by</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  style={{
                    padding: "7px 12px",
                    borderRadius: 8,
                    border: "1px solid #d1d5db",
                    background: "#ffffff",
                    fontSize: "0.82rem",
                    color: "#111111",
                    fontWeight: 500,
                    outline: "none",
                  }}
                >
                  <option value="recommended">Recommended</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating-desc">Rating: High to Low</option>
                  <option value="exp-desc">Experience: High to Low</option>
                </select>
              </div>
            </div>

            {filteredTutors.length === 0 ? (
              <div
                style={{
                  textAlign: "center",
                  padding: "56px 20px",
                  borderRadius: 14,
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
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredTutors.map((t) => {
                  const boardTags = t.boards
                    .split(",")
                    .map((b) => b.trim())
                    .filter(Boolean);
                  const visibleBoardTags = boardTags.slice(0, 2);
                  const extraCount = Math.max(0, boardTags.length - 2);

                  return (
                    <article
                      key={t.slug}
                      onClick={() => openTutorProfile(t)}
                      style={{
                        background: "#ffffff",
                        border: "1px solid #e5e7eb",
                        borderRadius: 14,
                        padding: "18px 20px",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        gap: 14,
                        cursor: "pointer",
                        transition: "border-color 0.2s ease, box-shadow 0.2s ease",
                      }}
                    >
                      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                          <div style={{ position: "relative", flexShrink: 0 }}>
                            <div
                              style={{
                                width: 48,
                                height: 48,
                                borderRadius: 12,
                                background: "#f3f4f6",
                                border: "1px solid #e5e7eb",
                                color: "#111111",
                                fontWeight: 700,
                                fontSize: "1.05rem",
                                display: "grid",
                                placeItems: "center",
                              }}
                            >
                              {t.name
                                .split(" ")
                                .slice(0, 2)
                                .map((n) => n[0])
                                .join("")}
                            </div>
                            <span
                              title="Verified Online"
                              style={{
                                position: "absolute",
                                bottom: -2,
                                right: -2,
                                width: 12,
                                height: 12,
                                borderRadius: "50%",
                                background: "#22c55e",
                                border: "2px solid #ffffff",
                              }}
                            />
                          </div>

                          <div style={{ minWidth: 0, flex: 1 }}>
                            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                              <h2
                                style={{
                                  margin: 0,
                                  fontSize: "1rem",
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
                                  background: "#e0f2fe",
                                  color: "#0284c7",
                                  fontSize: 9,
                                  fontWeight: 800,
                                  flexShrink: 0,
                                }}
                              >
                                ✓
                              </span>
                            </div>

                            <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 2 }}>
                              <span style={{ fontSize: "0.78rem", color: "#d9911e", fontWeight: 700 }}>
                                ★ {t.rating}
                              </span>
                              <span style={{ fontSize: "0.74rem", color: "#6b7280" }}>
                                · Verified Tutor
                              </span>
                            </div>
                          </div>
                        </div>

                        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 6 }}>
                          <span
                            style={{
                              fontSize: "0.72rem",
                              fontWeight: 600,
                              padding: "3px 9px",
                              borderRadius: 6,
                              background: "#fef3c7",
                              color: "#92400e",
                            }}
                          >
                            {t.subject}
                          </span>
                          {visibleBoardTags.map((b) => (
                            <span
                              key={b}
                              style={{
                                fontSize: "0.72rem",
                                fontWeight: 500,
                                padding: "3px 9px",
                                borderRadius: 6,
                                background: "#f3f4f6",
                                color: "#374151",
                              }}
                            >
                              {b}
                            </span>
                          ))}
                          {extraCount > 0 && (
                            <span
                              style={{
                                fontSize: "0.72rem",
                                fontWeight: 500,
                                padding: "3px 7px",
                                borderRadius: 6,
                                background: "#f3f4f6",
                                color: "#6b7280",
                              }}
                            >
                              +{extraCount}
                            </span>
                          )}
                        </div>

                        <div style={{ display: "flex", flexDirection: "column", gap: 4, fontSize: "0.78rem", color: "#4b5563" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                            <span aria-hidden="true">🏛️</span>
                            <span>{t.category}</span>
                          </div>
                          <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                            <span aria-hidden="true">📍</span>
                            <span>{t.city}, India</span>
                          </div>
                          <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                            <span aria-hidden="true">🌐</span>
                            <span>{t.languages.join(", ")}</span>
                          </div>
                          <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                            <span aria-hidden="true">🎓</span>
                            <span>{t.experience} teaching</span>
                          </div>
                        </div>

                        <p
                          style={{
                            margin: 0,
                            fontSize: "0.8rem",
                            lineHeight: 1.5,
                            color: "#6b7280",
                            display: "-webkit-box",
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: "vertical",
                            overflow: "hidden",
                          }}
                        >
                          {t.bio}
                        </p>
                      </div>

                      <div style={{ display: "flex", flexDirection: "column", gap: 12, paddingTop: 12, borderTop: "1px solid #f3f4f6" }}>
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
                          <div style={{ fontSize: "0.82rem", color: "#4b5563" }}>
                            Trial from{" "}
                            <strong style={{ fontSize: "1.1rem", fontWeight: 700, color: "#111111" }}>
                              ₹{t.price}
                            </strong>
                          </div>
                          <span
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: 4,
                              padding: "4px 10px",
                              borderRadius: 999,
                              background: "#fffbeb",
                              border: "1px solid #fde68a",
                              color: "#92400e",
                              fontSize: "0.7rem",
                              fontWeight: 600,
                            }}
                          >
                            🎁 First session is a trial
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-2.5">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              openTutorProfile(t);
                            }}
                            style={{
                              padding: "9px 12px",
                              borderRadius: 10,
                              border: "1px solid #d1d5db",
                              background: "#ffffff",
                              color: "#111111",
                              fontSize: "0.82rem",
                              fontWeight: 600,
                              cursor: "pointer",
                            }}
                          >
                            View profile
                          </button>

                          <Link
                            href={`/free-demo?tutor=${encodeURIComponent(t.name)}`}
                            onClick={(e) => e.stopPropagation()}
                            style={{
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              padding: "9px 12px",
                              borderRadius: 10,
                              background: "#d9911e",
                              color: "#ffffff",
                              fontSize: "0.82rem",
                              fontWeight: 600,
                              textDecoration: "none",
                            }}
                          >
                            Book trial
                          </Link>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── Bottom Sections matching Video (Info + How it works + Browse by subject + FAQs) ── */}
      <section
        style={{
          background: "#ffffff",
          borderTop: "1px solid #e5e7eb",
          padding: "48px clamp(16px, 3vw, 32px)",
        }}
      >
        <div
          style={{
            maxWidth: 1280,
            marginInline: "auto",
            display: "flex",
            flexDirection: "column",
            gap: 52,
          }}
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-4">
              <h2 style={{ margin: 0, fontSize: "1.35rem", fontWeight: 700, color: "#111111", lineHeight: 1.3 }}>
                Online 1:1 tutoring on HomeGuru
              </h2>
            </div>
            <div className="md:col-span-8">
              <p style={{ margin: 0, fontSize: "0.925rem", lineHeight: 1.7, color: "#4b5563" }}>
                HomeGuru tutors teach live, private video classes for school subjects, languages, coding,
                and competitive exam preparation. Every tutor card shows the tutor&apos;s subjects, boards,
                languages, ratings, and transparent per-session pricing, so you can compare tutors before
                you book. Choose a convenient slot and start with a trial session.
              </p>
            </div>
          </div>

          <div>
            <h2 style={{ margin: "0 0 20px", fontSize: "1.35rem", fontWeight: 700, color: "#111111" }}>
              How it works
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                {
                  step: "STEP 1",
                  title: "Browse and filter",
                  desc: "Compare tutors by subject, price, language, experience, and ratings.",
                  icon: "🔍",
                },
                {
                  step: "STEP 2",
                  title: "Book a trial session",
                  desc: "Pick a time that suits you with your preferred verified tutor.",
                  icon: "📅",
                },
                {
                  step: "STEP 3",
                  title: "Keep learning",
                  desc: "Continue 1-on-1 live classes with interactive whiteboard and Guru AI.",
                  icon: "🚀",
                },
              ].map((s) => (
                <div
                  key={s.step}
                  style={{
                    background: "#fafaf9",
                    border: "1px solid #e5e7eb",
                    borderRadius: 14,
                    padding: "20px",
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 14,
                  }}
                >
                  <span
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 10,
                      background: "#fef3c7",
                      display: "grid",
                      placeItems: "center",
                      fontSize: 16,
                      flexShrink: 0,
                    }}
                  >
                    {s.icon}
                  </span>
                  <div>
                    <div
                      style={{
                        fontSize: "0.7rem",
                        fontWeight: 700,
                        letterSpacing: "0.06em",
                        color: "#6b7280",
                        marginBottom: 4,
                      }}
                    >
                      {s.step}
                    </div>
                    <h3 style={{ margin: "0 0 4px", fontSize: "0.95rem", fontWeight: 700, color: "#111111" }}>
                      {s.title}
                    </h3>
                    <p style={{ margin: 0, fontSize: "0.82rem", color: "#4b5563", lineHeight: 1.55 }}>
                      {s.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 style={{ margin: "0 0 16px", fontSize: "1.35rem", fontWeight: 700, color: "#111111" }}>
              Browse tutors by exam or subject
            </h2>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {browseSubjectCounts.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => {
                    const clean = item.label.replace(/\s+tutors$/i, "");
                    setSubjectFilter(clean);
                    document.getElementById("tutor-results")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "7px 14px",
                    borderRadius: 999,
                    border: "1px solid #e5e7eb",
                    background: "#ffffff",
                    color: "#111111",
                    fontSize: "0.8rem",
                    fontWeight: 500,
                    cursor: "pointer",
                  }}
                >
                  <span>{item.label}</span>
                  <span
                    style={{
                      padding: "1px 7px",
                      borderRadius: 999,
                      background: "#fef3c7",
                      color: "#92400e",
                      fontSize: "0.72rem",
                      fontWeight: 700,
                    }}
                  >
                    {item.count}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-4">
              <h2 style={{ margin: 0, fontSize: "1.35rem", fontWeight: 700, color: "#111111", lineHeight: 1.3 }}>
                Frequently asked questions
              </h2>
            </div>
            <div className="md:col-span-8">
              {FIND_TUTOR_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    style={{
                      borderTop: "1px solid #e5e7eb",
                      borderBottom: idx === FIND_TUTOR_FAQS.length - 1 ? "1px solid #e5e7eb" : undefined,
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      style={{
                        width: "100%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 16,
                        padding: "16px 4px",
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        textAlign: "left",
                        fontSize: "0.925rem",
                        fontWeight: 600,
                        color: "#111111",
                      }}
                    >
                      <span>{faq.q}</span>
                      <span
                        style={{
                          transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                          transition: "transform 0.2s ease",
                          fontSize: "0.85rem",
                          color: "#6b7280",
                        }}
                      >
                        ▾
                      </span>
                    </button>
                    {isOpen && (
                      <p style={{ margin: 0, padding: "0 4px 16px", fontSize: "0.85rem", color: "#4b5563", lineHeight: 1.65 }}>
                        {faq.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
