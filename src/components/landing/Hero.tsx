import React from "react";
import Link from "next/link";

const AUDIENCES = [
  "School, grades 1–12 · every board",
  "JEE, NEET & Olympiads",
  "IELTS & study abroad",
  "Music, coding & 100+ skills",
];

const STUDENT_AVATARS = [
  "https://img.freepik.com/free-photo/portrait-young-indian-girl_23-2150913044.jpg",
  "https://img.freepik.com/free-photo/young-bearded-man-with-striped-shirt_273609-5677.jpg",
  "https://img.freepik.com/free-photo/portrait-smiling-young-woman_23-2149155767.jpg",
  "https://img.freepik.com/free-photo/close-up-portrait-young-indian-man-with-beard_155003-21680.jpg",
];

export default function Hero() {
  return (
    <section id="top" className="pl" style={{ paddingTop: "clamp(56px, 8vw, 104px)" }}>
      <div className="pl-container">
        <div className="grid md:grid-cols-12 gap-10 md:gap-6 items-end">
          <div className="md:col-span-7">
            <p className="pl-kicker pl-rise" style={{ margin: 0, marginBottom: 22 }}>
              One student. One tutor. No distractions.
            </p>
            <h1
              className="pl-display pl-rise-2"
              style={{
                margin: 0,
                maxWidth: "17ch",
                fontSize: "clamp(2.35rem, 4.6vw, 3.9rem)",
              }}
            >
              Learn anything, 1 <span style={{ color: "#f47523" }}>on</span> 1 with the right tutor.
            </h1>
          </div>

          <div className="md:col-span-5 pl-rise-3 flex flex-col gap-5 md:pb-2">
            <p className="pl-body" style={{ margin: 0, maxWidth: "44ch", fontSize: "1.0625rem" }}>
              HomeGuru is a personalised learning platform for every age and every goal. We match
              you with verified tutors for private online classes — and keep practice, revision
              and progress in the same place.
            </p>

            <div className="flex flex-wrap gap-2">
              {AUDIENCES.map((a) => (
                <span key={a} className="pl-chip">
                  <span className="pl-tag-dot" aria-hidden="true" />
                  {a}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <Link href="/find-tutor" className="pl-btn">
                Find your tutor
                <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path
                    d="M2.5 8H13.5M13.5 8L8 2.5M13.5 8L8 13.5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
              <Link href="/free-demo" className="pl-btn pl-btn-ghost">
                Book a free demo
              </Link>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center">
                {STUDENT_AVATARS.map((src, idx) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={idx}
                    src={src}
                    alt=""
                    width={30}
                    height={30}
                    loading="lazy"
                    style={{
                      width: 30,
                      height: 30,
                      borderRadius: "50%",
                      border: "2px solid var(--pl-paper)",
                      objectFit: "cover",
                      zIndex: 4 - idx,
                      position: "relative",
                      marginRight: idx < 3 ? -8 : 0,
                    }}
                  />
                ))}
              </div>
              <p className="pl-body-faint" style={{ margin: 0, fontSize: "0.875rem" }}>
                Loved by <strong style={{ color: "var(--pl-ink)", fontWeight: 600 }}>30,000+</strong>{" "}
                learners · 4.9 average rating
              </p>
            </div>
          </div>
        </div>

        {/* Product view — one calm, flat window, the way Plenora shows its workspace */}
        <div className="pl-rise-3" style={{ marginTop: "clamp(40px, 6vw, 72px)" }}>
          <div
            className="pl-img-frame"
            style={{
              position: "relative",
              padding: "clamp(12px, 2vw, 18px)",
              boxShadow: "0 30px 60px -30px rgba(35, 28, 38, 0.18)",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/desktop.webp"
              alt="The HomeGuru learning workspace: live 1-on-1 class, practice and progress in one place"
              width={1920}
              height={1080}
              fetchPriority="high"
              style={{ display: "block", width: "100%", height: "auto", borderRadius: 12 }}
            />

            <div
              className="pl-tag"
              style={{ position: "absolute", top: "6%", left: "4%", display: "none" }}
            >
              <span className="pl-tag-dot" aria-hidden="true" />
              <strong>1-on-1 session</strong> in progress
            </div>
          </div>

          <div
            className="flex flex-wrap justify-center gap-2.5"
            style={{ marginTop: 18 }}
          >
            <span className="pl-tag">
              <span className="pl-tag-dot" aria-hidden="true" />
              <strong>Live class</strong> · whiteboard &amp; screen share
            </span>
            <span className="pl-tag">
              <span className="pl-tag-dot" aria-hidden="true" />
              <strong>Guru AI</strong> · doubts solved in-session
            </span>
            <span className="pl-tag">
              <span className="pl-tag-dot" aria-hidden="true" />
              <strong>Progress</strong> · tracked after every lesson
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
