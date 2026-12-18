"use client";

import { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";

const SAMPLE_TUTORS = [
  {
    slug: "jyothi-v-pillai-43d4a75e",
    name: "Jyothi V Pillai",
    subject: "Mathematics",
    boards: "CBSE, ICSE, IB",
    experience: "12+ yrs",
    rating: "4.9",
    price: 499,
    city: "Bangalore",
    bio: "M.Sc Mathematics specialist helping Class 8–12 and JEE foundation students master calculus, algebra, and problem solving.",
  },
  {
    slug: "dushyant-diwakar-aca5248a",
    name: "Dushyant Diwakar",
    subject: "Physics",
    boards: "CBSE, JEE, NEET",
    experience: "9+ yrs",
    rating: "4.9",
    price: 599,
    city: "Delhi",
    bio: "IIT alumnus teaching conceptual Physics for Class 11–12, JEE Main & Advanced, and NEET aspirants.",
  },
  {
    slug: "simran-sundaray-0dd123a5",
    name: "Simran Sundaray",
    subject: "English",
    boards: "CBSE, ICSE, IELTS",
    experience: "8+ yrs",
    rating: "5.0",
    price: 399,
    city: "Mumbai",
    bio: "Certified Spoken English, IELTS, and Literature coach focused on fluency, grammar, and academic writing.",
  },
  {
    slug: "nikhil-sunam-b6b14ecc",
    name: "Nikhil Sunam",
    subject: "Computer Science",
    boards: "CBSE, Python, Java",
    experience: "7+ yrs",
    rating: "4.9",
    price: 549,
    city: "Pune",
    bio: "Software engineer & coding mentor teaching Python, Java, Web Development, and CBSE Computer Science.",
  },
  {
    slug: "sandhya-goyal-ce573c8b",
    name: "Sandhya Goyal",
    subject: "Chemistry",
    boards: "CBSE, NEET, JEE",
    experience: "11+ yrs",
    rating: "4.8",
    price: 499,
    city: "Jaipur",
    bio: "Organic, Inorganic & Physical Chemistry expert simplifying complex reactions for board and medical entrance exams.",
  },
  {
    slug: "nausheen-joshi-e349e6e7",
    name: "Nausheen Joshi",
    subject: "Biology",
    boards: "NEET, CBSE, ICSE",
    experience: "10+ yrs",
    rating: "4.9",
    price: 449,
    city: "Hyderabad",
    bio: "Dedicated NEET Biology & Class 11–12 Zoology/Botany mentor with structured NCERT mastery plans.",
  },
];

const SUBJECTS = [
  "Mathematics",
  "Physics",
  "Chemistry",
  "Biology",
  "English",
  "Science",
  "Accountancy",
  "Economics",
  "Hindi",
  "Computer Science",
  "History",
  "Geography",
  "Social Science",
  "French",
  "Sanskrit",
  "Business Studies",
];

const CITIES = [
  "Delhi",
  "Mumbai",
  "Bangalore",
  "Hyderabad",
  "Chennai",
  "Kolkata",
  "Pune",
  "Ahmedabad",
  "Jaipur",
  "Jodhpur",
  "Lucknow",
  "Chandigarh",
  "Noida",
  "Gurgaon",
  "Indore",
  "Bhopal",
  "Patna",
  "Surat",
  "Kochi",
  "Dehradun",
];

export default function FindTutorClient() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || searchParams.get("subject") || "";
  const [query, setQuery] = useState(initialQuery);
  const [selectedSubject, setSelectedSubject] = useState("All");

  const filteredTutors = useMemo(() => {
    const q = query.toLowerCase().trim();
    return SAMPLE_TUTORS.filter((t) => {
      const matchSubject =
        selectedSubject === "All" || t.subject.toLowerCase() === selectedSubject.toLowerCase();
      const matchQuery =
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.subject.toLowerCase().includes(q) ||
        t.boards.toLowerCase().includes(q) ||
        t.city.toLowerCase().includes(q) ||
        t.bio.toLowerCase().includes(q);
      return matchSubject && matchQuery;
    });
  }, [query, selectedSubject]);

  return (
    <main style={{ fontFamily: "Matter, sans-serif", background: "#ffffff", minHeight: "100vh" }}>
      <section
        style={{
          background: "#fff",
          borderBottom: "1px solid #e4e1dd",
          padding: "120px 20px 44px",
        }}
      >
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <span
            style={{
              display: "inline-block",
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#231c26",
              background: "#fdf1d8",
              border: "1px solid #fdf1d8",
              padding: "5px 12px",
              borderRadius: 999,
              marginBottom: 14,
            }}
          >
            ✦ AI-powered search across thousands of verified tutors
          </span>
          <h1
            style={{
              fontFamily: "'Season Mix', Georgia, serif",
              fontSize: "clamp(28px, 4vw, 46px)",
              color: "#231c26",
              margin: "0 0 12px",
              fontWeight: 400,
              lineHeight: 1.12,
            }}
          >
            Find Your Perfect Tutor — <span style={{ color: "#231c26" }}>10,000+</span> Verified
            Expert Tutors Online
          </h1>
          <p style={{ fontSize: 15, color: "#5d5562", maxWidth: 680, margin: "0 0 24px", lineHeight: 1.7 }}>
            Search and book verified online tutors for any subject. CBSE, ICSE, IB, IGCSE, JEE,
            NEET, Music, Coding and more. Book a free demo now.
          </p>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 10,
              background: "#ffffff",
              border: "1px solid #e4e1dd",
              borderRadius: 18,
              padding: 8,
              maxWidth: 780,
            }}
          >
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search subject, board, exam or city (e.g., Class 10 Maths CBSE)..."
              style={{
                flex: 1,
                minWidth: 220,
                border: "none",
                background: "transparent",
                padding: "10px 14px",
                fontSize: 14.5,
                outline: "none",
                color: "#231c26",
              }}
            />
            <button
              type="button"
              onClick={() => {}}
              style={{
                background: "#231c26",
                color: "#fff",
                border: "none",
                borderRadius: 12,
                padding: "11px 22px",
                fontSize: 14,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Find Tutors
            </button>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 18 }}>
            {["All", "Mathematics", "Physics", "Chemistry", "Biology", "English", "Computer Science"].map(
              (sub) => (
                <button
                  key={sub}
                  type="button"
                  onClick={() => setSelectedSubject(sub)}
                  style={{
                    padding: "7px 14px",
                    borderRadius: 999,
                    fontSize: 13,
                    fontWeight: 500,
                    cursor: "pointer",
                    border: selectedSubject === sub ? "1px solid #231c26" : "1px solid #e4e1dd",
                    background: selectedSubject === sub ? "#fdf1d8" : "#fff",
                    color: selectedSubject === sub ? "#231c26" : "#5d5562",
                  }}
                >
                  {sub}
                </button>
              )
            )}
          </div>
        </div>
      </section>

      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          padding: "36px 20px 72px",
          display: "flex",
          flexDirection: "column",
          gap: 44,
        }}
      >
        {/* Matching Tutors */}
        <section>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
            <h2
              style={{
                fontFamily: "'Season Mix', Georgia, serif",
                fontSize: 24,
                color: "#231c26",
                margin: 0,
                fontWeight: 400,
              }}
            >
              Featured Verified Tutors ({filteredTutors.length})
            </h2>
            <a href="/free-demo" style={{ fontSize: 13.5, color: "#231c26", fontWeight: 600, textDecoration: "none" }}>
              Book Free Demo →
            </a>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(310px, 1fr))",
              gap: 16,
            }}
          >
            {filteredTutors.map((t) => (
              <div
                key={t.slug}
                style={{
                  background: "#fff",
                  border: "1px solid #e4e1dd",
                  borderRadius: 18,
                  padding: "22px 20px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: 14,
                }}
              >
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 10 }}>
                    <div>
                      <h3 style={{ fontSize: 16, fontWeight: 600, color: "#231c26", margin: "0 0 3px" }}>
                        {t.name}
                      </h3>
                      <p style={{ fontSize: 12.5, color: "#231c26", fontWeight: 600, margin: 0 }}>
                        {t.subject} • {t.boards}
                      </p>
                    </div>
                    <span
                      style={{
                        fontSize: 12,
                        fontWeight: 600,
                        background: "#FFFBEB",
                        color: "#B45309",
                        padding: "4px 9px",
                        borderRadius: 999,
                      }}
                    >
                      ★ {t.rating}
                    </span>
                  </div>
                  <p style={{ fontSize: 13, color: "#5d5562", margin: "12px 0 0", lineHeight: 1.6 }}>
                    {t.bio}
                  </p>
                </div>

                <div
                  style={{
                    borderTop: "1px solid #F1F5F9",
                    paddingTop: 12,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <div>
                    <span style={{ fontSize: 16, fontWeight: 700, color: "#231c26" }}>₹{t.price}</span>
                    <span style={{ fontSize: 12, color: "#8c8591" }}> / session • {t.experience}</span>
                  </div>
                  <a
                    href={`/teacher/${t.slug}`}
                    style={{
                      background: "#231c26",
                      color: "#fff",
                      fontSize: 12.5,
                      fontWeight: 600,
                      padding: "8px 14px",
                      borderRadius: 999,
                      textDecoration: "none",
                    }}
                  >
                    View Profile
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Browse Tutors by Subject */}
        <section>
          <h2
            style={{
              fontFamily: "'Season Mix', Georgia, serif",
              fontSize: 24,
              color: "#231c26",
              margin: "0 0 16px",
              fontWeight: 400,
            }}
          >
            Browse Tutors by Subject
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            {SUBJECTS.map((s) => (
              <a
                key={s}
                href={`/subjects/${s.toLowerCase().replace(/\s+/g, "-")}`}
                style={{
                  background: "#fff",
                  border: "1px solid #e4e1dd",
                  borderRadius: 999,
                  padding: "8px 15px",
                  fontSize: 13,
                  color: "#334155",
                  textDecoration: "none",
                }}
              >
                {s} Tutors
              </a>
            ))}
          </div>
        </section>

        {/* Find Tutors by City */}
        <section>
          <h2
            style={{
              fontFamily: "'Season Mix', Georgia, serif",
              fontSize: 24,
              color: "#231c26",
              margin: "0 0 16px",
              fontWeight: 400,
            }}
          >
            Find Tutors by City
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            {CITIES.map((c) => (
              <a
                key={c}
                href={`/mathematics-tutor-in-${c.toLowerCase()}`}
                style={{
                  background: "#fff",
                  border: "1px solid #e4e1dd",
                  borderRadius: 999,
                  padding: "8px 15px",
                  fontSize: 13,
                  color: "#334155",
                  textDecoration: "none",
                }}
              >
                Tutors in {c}
              </a>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
