"use client";

import React, { useEffect, useRef, useState } from "react";
import { Star, MessageSquareHeart, CheckCircle2, Check } from "lucide-react";

type ReviewerRole = "Student" | "Parent" | "Tutor";

interface CommunityReview {
  quote: string;
  name: string;
  role: ReviewerRole;
  subject?: string;
  avatar: string;
  stars: number;
  time: string;
}

const INITIAL_REVIEWS: CommunityReview[] = [
  {
    quote:
      "I scored 94% in class 12th and I would be forever grateful to HomeGuru for helping me build such a strong foundation. HomeGuru provides one of the best tutors I have met as a student.",
    name: "Ronak Vaishya",
    role: "Student",
    subject: "Class 12 Boards",
    avatar: "",
    stars: 5,
    time: "4 months ago",
  },
  {
    quote:
      "Very Happy with HomeGuru Tutor, platform and councillor. Choosing an offline tutor in Bangalore was very difficult. But when I found HomeGuru I could get tutors for all the subjects in one single place. I can see progressive changes in my son.",
    name: "Bhagyashri T.",
    role: "Parent",
    subject: "All Subjects · Bangalore",
    avatar:
      "https://lh3.googleusercontent.com/a/ACg8ocJa1ydBpE2onmksqk_Wee9hmkZoOJaHCBVAkqlCQlz1xC25Vw=s56-c-rp-mo-br100",
    stars: 5,
    time: "a year ago",
  },
  {
    quote:
      "HomeGuru played an important role in shaping my career. It gave me an opportunity to take up my passion for teaching as a full time profession. I take multiple classes on HomeGuru as per my convenience.",
    name: "Kishan Chauhan",
    role: "Tutor",
    subject: "Full-time Educator",
    avatar: "",
    stars: 5,
    time: "4 months ago",
  },
  {
    quote:
      "I've had a wonderful experience teaching on HomeGuru. The platform is thoughtfully designed to connect passionate educators with students who are genuinely eager to learn. It offers flexibility in scheduling sessions and a transparent system for payment.",
    name: "Jigeesha Kadam",
    role: "Tutor",
    subject: "Online 1-on-1",
    avatar: "",
    stars: 5,
    time: "a year ago",
  },
  {
    quote:
      "Currently I'm in tenth grade and was facing difficulties in science and maths. Through HomeGuru I took 1 demo class and amazing — taking 1-1 online classes from HomeGuru I improved so much.",
    name: "Fahad Khan",
    role: "Student",
    subject: "Class 10 · Maths & Science",
    avatar: "",
    stars: 5,
    time: "4 months ago",
  },
  {
    quote:
      "HomeGuru has actually brought so much confidence in me. After joining as a student, tutors helped me in maths through 1 to 1 online sessions. Thanks to them I gained so much confidence and improvement.",
    name: "Kajal Sharma",
    role: "Student",
    subject: "Mathematics",
    avatar: "",
    stars: 5,
    time: "4 months ago",
  },
  {
    quote:
      "As a Mathematics and Science teacher for Grades 9 to 12, my experience with HomeGuru has been extremely positive. The platform provides a seamless interface for online teaching and helps me connect with eager students.",
    name: "Shilp Joshi",
    role: "Tutor",
    subject: "Maths & Science · Grades 9–12",
    avatar: "",
    stars: 5,
    time: "a year ago",
  },
  {
    quote:
      "I found HomeGuru through an ad and decided to give it a try. This trial was worth every penny. I found the best tutor for my child on this app and there's no going back.",
    name: "Seema Vaishya",
    role: "Parent",
    subject: "1-on-1 Tutoring",
    avatar: "",
    stars: 5,
    time: "4 months ago",
  },
  {
    quote:
      "HomeGuru has been a game changer for me. As a HomeGuru tutor, I can say it is the best platform if you want to earn by just sitting at the comfort of your home.",
    name: "Subhash Ratnakar",
    role: "Tutor",
    subject: "Online Educator",
    avatar: "",
    stars: 4,
    time: "4 months ago",
  },
  {
    quote:
      "It's an amazing tutoring platform with top class faculty for science. I enrolled my daughter and the tutor helped her achieve wonderful improvements in her subject knowledge.",
    name: "Gauri Singh",
    role: "Parent",
    subject: "Science",
    avatar: "",
    stars: 4,
    time: "4 months ago",
  },
  {
    quote:
      "I have been studying at HomeGuru since two years and I am glad that I'm a part of it! Best tutors and very knowledgeable! Excellent tutoring with top quality resources.",
    name: "Pikaso Pepe",
    role: "Student",
    subject: "2-Year Learner",
    avatar: "",
    stars: 5,
    time: "4 months ago",
  },
  {
    quote:
      "HomeGuru provides excellent teachers based on your need. The counsellor provides demos with the teacher until we are satisfied and also takes feedback time to time. If a teacher is not teaching good they immediately provide other teachers.",
    name: "Deepika Srivastava",
    role: "Parent",
    subject: "Counselor-Matched Tutoring",
    avatar:
      "https://lh3.googleusercontent.com/a-/ALV-UjVLO4nA3jY3XUr8cvM08bCaBTEfX55Of02YH5oFgd2bb61GxPIJpg=s56-c-rp-mo-br100",
    stars: 5,
    time: "a year ago",
  },
];

const WHY_REVIEW_ITEMS = [
  "Guides parents & students toward the right 1-on-1 tutor",
  "Shares real outcomes like board exam readiness and concept clarity",
  "Helps families book a free demo with confidence",
  "Recognizes dedicated teachers for every lesson they deliver",
  "Helps standout educators reach more eager learners",
  "Sharpens counselor matching based on honest student feedback",
  "Enables fast tutor replacements whenever a match isn't clicking",
  "Builds community transparency with verified student, parent & tutor stories",
];

const HELPFUL_PROMPTS = [
  {
    step: "1",
    title: "Subject & Learning Goal",
    desc: "Mention the class, board, or skill (e.g., Class 10 Maths, JEE Physics, Spoken English) so similar learners can relate.",
  },
  {
    step: "2",
    title: "Teaching Style & Clarity",
    desc: "Share how your tutor explained tough topics, handled doubts, and whether sessions felt structured and punctual.",
  },
  {
    step: "3",
    title: "Confidence & Results",
    desc: "Tell others what changed after joining—better grades, stronger fundamentals, or more confidence in class.",
  },
];

function GoogleBadgeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 512 512" style={{ flexShrink: 0 }}>
      <g fill="none" fillRule="evenodd">
        <path
          d="M482.56 261.36c0-16.73-1.5-32.83-4.29-48.27H256v91.29h127.01c-5.47 29.5-22.1 54.49-47.09 71.23v59.21h76.27c44.63-41.09 70.37-101.59 70.37-173.46z"
          fill="#4285f4"
        />
        <path
          d="M256 492c63.72 0 117.14-21.13 156.19-57.18l-76.27-59.21c-21.13 14.16-48.17 22.53-79.92 22.53-61.47 0-113.49-41.51-132.05-97.3H45.1v61.15c38.83 77.13 118.64 130.01 210.9 130.01z"
          fill="#34a853"
        />
        <path
          d="M123.95 300.84c-4.72-14.16-7.4-29.29-7.4-44.84s2.68-30.68 7.4-44.84V150.01H45.1C29.12 181.87 20 217.92 20 256c0 38.08 9.12 74.13 25.1 105.99l78.85-61.15z"
          fill="#fbbc05"
        />
        <path
          d="M256 113.86c34.65 0 65.76 11.91 90.22 35.29l67.69-67.69C373.03 43.39 319.61 20 256 20c-92.25 0-172.07 52.89-210.9 130.01l78.85 61.15c18.56-55.78 70.59-97.3 132.05-97.3z"
          fill="#ea4335"
        />
      </g>
    </svg>
  );
}

function StarRow({ count, size = 14 }: { count: number; size?: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={size}
          fill={i < count ? "#d9911e" : "#e4e1dd"}
          color={i < count ? "#d9911e" : "#e4e1dd"}
        />
      ))}
    </div>
  );
}

export default function ReviewsClient() {
  const [reviews, setReviews] = useState<CommunityReview[]>(INITIAL_REVIEWS);
  const [roleFilter, setRoleFilter] = useState<"All" | ReviewerRole>("All");

  // Interactive Review Form State
  const [name, setName] = useState("");
  const [role, setRole] = useState<ReviewerRole>("Student");
  const [subject, setSubject] = useState("");
  const [stars, setStars] = useState(5);
  const [quote, setQuote] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const tipsSectionRef = useRef<HTMLDivElement>(null);
  const [tipsProgress, setTipsProgress] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setTipsProgress(1);
      return;
    }

    let raf = 0;
    const updateProgress = () => {
      raf = 0;
      const el = tipsSectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Starts staggered when entering bottom (vh * 0.95) and aligns cleanly by vh * 0.35
      const raw = (vh * 0.95 - rect.top) / (vh * 0.6);
      const clamped = Math.max(0, Math.min(1, raw));
      setTipsProgress(clamped);
    };

    updateProgress();
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(updateProgress);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const filteredReviews =
    roleFilter === "All" ? reviews : reviews.filter((r) => r.role === roleFilter);

  const counts = {
    All: reviews.length,
    Student: reviews.filter((r) => r.role === "Student").length,
    Parent: reviews.filter((r) => r.role === "Parent").length,
    Tutor: reviews.filter((r) => r.role === "Tutor").length,
  };

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !quote.trim()) return;

    const newReview: CommunityReview = {
      name: name.trim(),
      role,
      subject: subject.trim() || "1-on-1 Online Classes",
      stars,
      quote: quote.trim(),
      avatar: "",
      time: "Just now",
    };

    setReviews((prev) => [newReview, ...prev]);
    setName("");
    setSubject("");
    setQuote("");
    setStars(5);
    setSubmitted(true);
    setRoleFilter("All");
  }

  return (
    <div
      className="w-full overflow-x-hidden"
      style={{ display: "flex", flexDirection: "column", gap: "clamp(40px, 7vw, 88px)" }}
    >
      {/* 1. Hero / Trust Overview */}
      <section className="flex flex-col items-center text-center gap-5 sm:gap-6">
        <div
          className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full text-xs font-medium font-matter"
          style={{
            background: "var(--pl-mist)",
            border: "1px solid var(--pl-line)",
            color: "var(--pl-ink)",
          }}
        >
          <GoogleBadgeIcon />
          <span>4.6 / 5 Verified Rating on Google</span>
        </div>

        <h1
          className="font-season-mix tracking-tight"
          style={{
            fontSize: "clamp(28px, 5.2vw, 60px)",
            lineHeight: 1.08,
            color: "var(--pl-ink)",
            maxWidth: "780px",
          }}
        >
          Why reviews matter — and what our community says.
        </h1>

        <p
          className="font-matter text-sm sm:text-base md:text-lg leading-relaxed"
          style={{ color: "var(--pl-ink-soft)", maxWidth: "640px" }}
        >
          Finding the right 1-on-1 tutor starts with trust. Read honest stories from students,
          parents, and educators on HomeGuru—and see how sharing your own experience helps
          every learner find their best match.
        </p>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-1 w-full sm:w-auto">
          <a
            href="#write-review"
            className="font-matter inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-opacity hover:opacity-90 w-full sm:w-auto"
            style={{
              background: "var(--pl-ink)",
              color: "#ffffff",
              textDecoration: "none",
            }}
          >
            <MessageSquareHeart size={16} />
            Write a Review
          </a>
          <a
            href="https://maps.app.goo.gl/5CL2xmRbKaGU1Uyy5"
            target="_blank"
            rel="noopener noreferrer"
            className="font-matter inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-colors w-full sm:w-auto"
            style={{
              background: "#ffffff",
              color: "var(--pl-ink)",
              border: "1px solid var(--pl-line)",
              textDecoration: "none",
            }}
          >
            <GoogleBadgeIcon />
            Review us on Google →
          </a>
        </div>
      </section>

      {/* 2. Why Leave a Review? — matching reference screenshot */}
      <section className="flex flex-col gap-10 sm:gap-14">
        <div
          className="w-full rounded-[20px] px-5 sm:px-8 md:px-12 py-10 sm:py-14 md:py-16"
          style={{
            background: "#f3f3f2",
            boxSizing: "border-box",
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] items-center gap-6 lg:gap-0">
            {/* Left Heading + Horizontal Connector Line & Dot */}
            <div className="flex items-end gap-4 min-w-0">
              <h2
                className="font-season-mix"
                style={{
                  margin: 0,
                  fontSize: "clamp(2rem, 3.6vw, 3rem)",
                  lineHeight: 1.06,
                  letterSpacing: "-0.03em",
                  color: "#1c1917",
                  fontWeight: 400,
                }}
              >
                Why review
                <br />
                on HomeGuru?
              </h2>
              <div
                aria-hidden="true"
                className="hidden lg:flex items-center flex-1 mb-2.5 min-w-[32px]"
              >
                <div style={{ flex: 1, height: "1px", background: "#1c1917" }} />
                <div
                  style={{
                    width: "8px",
                    height: "8px",
                    borderRadius: "999px",
                    background: "#1c1917",
                    marginRight: "-4px",
                    position: "relative",
                    zIndex: 2,
                  }}
                />
              </div>
            </div>

            {/* Right White Checklist Card */}
            <div
              className="min-w-0 w-full"
              style={{
                background: "#ffffff",
                borderRadius: "10px",
                padding: "clamp(14px, 2.5vw, 24px) clamp(18px, 3vw, 30px)",
                boxShadow: "0 2px 16px rgba(17, 17, 17, 0.03)",
              }}
            >
              <ul className="m-0 p-0 list-none flex flex-col">
                {WHY_REVIEW_ITEMS.map((item, idx) => (
                  <li
                    key={item}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "14px",
                      padding: "13px 2px",
                      borderBottom:
                        idx === WHY_REVIEW_ITEMS.length - 1
                          ? "none"
                          : "1px solid #d4d4d2",
                    }}
                  >
                    <span
                      aria-hidden="true"
                      style={{
                        width: "22px",
                        height: "22px",
                        borderRadius: "999px",
                        border: "1.25px solid #3f3f46",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        color: "#1c1917",
                      }}
                    >
                      <Check size={12} strokeWidth={2} />
                    </span>
                    <span
                      className="font-matter"
                      style={{
                        fontSize: "0.9375rem",
                        color: "#27272a",
                        lineHeight: 1.45,
                      }}
                    >
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* 3. What Makes a Helpful Review? — staggered up/down boxes that align on scroll */}
        <div ref={tipsSectionRef} className="pt-4 sm:pt-6 pb-8 sm:pb-12 flex flex-col gap-8 sm:gap-10">
          <div className="flex flex-col gap-2">
            <h3
              className="font-season-mix tracking-tight"
              style={{
                fontSize: "clamp(26px, 3.6vw, 42px)",
                color: "var(--pl-ink)",
                lineHeight: 1.12,
                margin: 0,
              }}
            >
              What makes a review genuinely helpful?
            </h3>
            <p className="font-matter text-sm sm:text-base m-0" style={{ color: "var(--pl-ink-soft)" }}>
              Instead of a one-line comment, a few specific details help future families the most:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {HELPFUL_PROMPTS.map((p, idx) => {
              // Alternate up/down offsets (-34px, +48px, -34px) that converge to 0px as you scroll down
              const initialOffset = idx % 2 === 0 ? -34 : 48;
              const yOffset = initialOffset * (1 - tipsProgress);
              return (
                <div
                  key={p.step}
                  className="group p-6 sm:p-7 flex flex-col gap-5"
                  style={{
                    background: "#f3f3f2",
                    borderRadius: "8px",
                    minHeight: "230px",
                    transform: `translate3d(0, ${yOffset.toFixed(1)}px, 0)`,
                    transition: "transform 0.08s linear, background-color 0.25s ease",
                    willChange: "transform",
                  }}
                >
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105"
                    style={{
                      background: "#1c1917",
                      color: "#ffffff",
                    }}
                  >
                    <Check size={16} strokeWidth={2.5} />
                  </div>

                  <div className="flex flex-col gap-2.5">
                    <h4
                      className="font-season-mix text-xl sm:text-[22px] leading-snug m-0"
                      style={{ color: "#1c1917", fontWeight: 400 }}
                    >
                      {p.title}
                    </h4>
                    <p
                      className="font-matter text-sm leading-relaxed m-0"
                      style={{ color: "#52525b" }}
                    >
                      {p.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Filterable All-Reviews Grid */}
      <section id="all-reviews" className="flex flex-col gap-5 sm:gap-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h2
              className="font-season-mix tracking-tight"
              style={{ fontSize: "clamp(24px, 3vw, 36px)", color: "var(--pl-ink)" }}
            >
              All Verified Community Reviews
            </h2>
            <p className="font-matter text-xs sm:text-sm" style={{ color: "var(--pl-ink-soft)" }}>
              Filter by role to see perspectives from students, parents, and tutors.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {(["All", "Student", "Parent", "Tutor"] as const).map((tab) => {
              const active = roleFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setRoleFilter(tab)}
                  className="font-matter px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs font-semibold transition-all cursor-pointer"
                  style={{
                    background: active ? "var(--pl-ink)" : "#ffffff",
                    color: active ? "#ffffff" : "var(--pl-ink-soft)",
                    border: active ? "1px solid var(--pl-ink)" : "1px solid var(--pl-line)",
                  }}
                >
                  {tab === "All" ? "All" : `${tab}s`} ({counts[tab]})
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {filteredReviews.map((review, idx) => {
            const initials = review.name
              .split(" ")
              .map((w) => w[0])
              .join("")
              .slice(0, 2)
              .toUpperCase();

            return (
              <article
                key={`${review.name}-${idx}`}
                className="flex flex-col justify-between gap-5 p-5 sm:p-6 min-w-0"
                style={{
                  background: "#ffffff",
                  border: "1px solid var(--pl-line)",
                  borderRadius: "20px",
                }}
              >
                <div className="flex flex-col gap-3 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <StarRow count={review.stars} />
                    <span
                      className="font-matter inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium shrink-0"
                      style={{
                        background: "var(--pl-mist)",
                        color: "var(--pl-ink-soft)",
                      }}
                    >
                      <CheckCircle2 size={11} />
                      Verified {review.role}
                    </span>
                  </div>
                  <p
                    className="font-matter text-sm leading-relaxed break-words"
                    style={{ color: "var(--pl-ink)" }}
                  >
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>

                <div
                  className="flex items-center gap-3 pt-4"
                  style={{ borderTop: "1px solid var(--pl-line)" }}
                >
                  {review.avatar ? (
                    <img loading="lazy" decoding="async"
                      src={review.avatar}
                      alt={review.name}
                      className="w-9 h-9 rounded-full object-cover shrink-0"
                    />
                  ) : (
                    <div
                      className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 font-matter text-xs font-bold text-white"
                      style={{
                        background: "linear-gradient(135deg, #E07B2A, #231c26)",
                      }}
                    >
                      {initials}
                    </div>
                  )}
                  <div className="flex flex-col min-w-0">
                    <span
                      className="font-matter text-sm font-semibold truncate"
                      style={{ color: "var(--pl-ink)" }}
                    >
                      {review.name}
                    </span>
                    <span className="font-matter text-xs truncate" style={{ color: "var(--pl-ink-faint)" }}>
                      {review.subject ? `${review.subject} · ` : ""}
                      {review.time}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 6. Share Your Experience (Interactive Review Form) */}
      <section
        id="write-review"
        className="p-5 sm:p-6 md:p-10"
        style={{
          background: "var(--pl-mist)",
          border: "1px solid var(--pl-line)",
          borderRadius: "24px",
        }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          <div className="lg:col-span-5 flex flex-col gap-3 sm:gap-4">
            <span
              className="font-matter text-xs font-semibold uppercase tracking-[0.18em]"
              style={{ color: "var(--pl-honey-deep)" }}
            >
              Share Your Story
            </span>
            <h2
              className="font-season-mix tracking-tight"
              style={{ fontSize: "clamp(24px, 3.2vw, 36px)", color: "var(--pl-ink)", lineHeight: 1.15 }}
            >
              Learned or taught with HomeGuru?
            </h2>
            <p className="font-matter text-sm md:text-base leading-relaxed" style={{ color: "var(--pl-ink-soft)" }}>
              Your feedback helps parents pick the right mentor, encourages our tutors, and
              guides our academic counselors. Add your review below or post directly on Google.
            </p>
            <div className="pt-1">
              <a
                href="https://maps.app.goo.gl/5CL2xmRbKaGU1Uyy5"
                target="_blank"
                rel="noopener noreferrer"
                className="font-matter inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold w-full sm:w-auto"
                style={{
                  background: "#ffffff",
                  color: "var(--pl-ink)",
                  border: "1px solid var(--pl-line)",
                  textDecoration: "none",
                }}
              >
                <GoogleBadgeIcon />
                Post on Google Reviews →
              </a>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 p-4 sm:p-6 md:p-8 flex flex-col gap-4 min-w-0 w-full"
            style={{
              background: "#ffffff",
              borderRadius: "20px",
              border: "1px solid var(--pl-line)",
            }}
          >
            {submitted && (
              <div
                className="p-3.5 rounded-xl font-matter text-xs sm:text-sm flex items-center gap-2"
                style={{
                  background: "var(--pl-honey-soft)",
                  color: "var(--pl-ink)",
                  border: "1px solid var(--pl-honey)",
                }}
              >
                <CheckCircle2 size={16} color="#d9911e" className="shrink-0" />
                <span>
                  Thank you! Your review has been added to the community list above.
                </span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5 font-matter text-xs font-semibold min-w-0" style={{ color: "var(--pl-ink)" }}>
                Your Name
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Aarav Mehta"
                  className="w-full min-w-0 px-3.5 py-2.5 rounded-xl text-sm font-normal outline-none"
                  style={{ border: "1px solid var(--pl-line)", background: "#ffffff", color: "var(--pl-ink)" }}
                />
              </label>

              <label className="flex flex-col gap-1.5 font-matter text-xs font-semibold min-w-0" style={{ color: "var(--pl-ink)" }}>
                I am a
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as ReviewerRole)}
                  className="w-full min-w-0 px-3.5 py-2.5 rounded-xl text-sm font-normal outline-none"
                  style={{ border: "1px solid var(--pl-line)", background: "#ffffff", color: "var(--pl-ink)" }}
                >
                  <option value="Student">Student</option>
                  <option value="Parent">Parent</option>
                  <option value="Tutor">Tutor</option>
                </select>
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start sm:items-center">
              <label className="flex flex-col gap-1.5 font-matter text-xs font-semibold min-w-0" style={{ color: "var(--pl-ink)" }}>
                Subject / Grade (Optional)
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g. Class 10 Maths, Guitar"
                  className="w-full min-w-0 px-3.5 py-2.5 rounded-xl text-sm font-normal outline-none"
                  style={{ border: "1px solid var(--pl-line)", background: "#ffffff", color: "var(--pl-ink)" }}
                />
              </label>

              <div className="flex flex-col gap-1.5 font-matter text-xs font-semibold" style={{ color: "var(--pl-ink)" }}>
                <span>Rating</span>
                <div className="flex items-center gap-1.5 py-1.5">
                  {[1, 2, 3, 4, 5].map((value) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setStars(value)}
                      aria-label={`Rate ${value} stars`}
                      className="p-1 cursor-pointer bg-transparent border-0"
                    >
                      <Star
                        size={20}
                        fill={value <= stars ? "#d9911e" : "#e4e1dd"}
                        color={value <= stars ? "#d9911e" : "#e4e1dd"}
                      />
                    </button>
                  ))}
                  <span className="text-xs font-normal ml-1" style={{ color: "var(--pl-ink-faint)" }}>
                    {stars} / 5
                  </span>
                </div>
              </div>
            </div>

            <label className="flex flex-col gap-1.5 font-matter text-xs font-semibold min-w-0" style={{ color: "var(--pl-ink)" }}>
              Your Review
              <textarea
                required
                rows={4}
                value={quote}
                onChange={(e) => setQuote(e.target.value)}
                placeholder="Share what subject you took, how your tutor taught, and the progress you noticed..."
                className="w-full min-w-0 px-3.5 py-2.5 rounded-xl text-sm font-normal outline-none resize-y"
                style={{ border: "1px solid var(--pl-line)", background: "#ffffff", color: "var(--pl-ink)" }}
              />
            </label>

            <div className="flex justify-end pt-1">
              <button
                type="submit"
                className="font-matter w-full sm:w-auto px-6 py-2.5 rounded-full text-sm font-semibold cursor-pointer transition-opacity hover:opacity-90 border-0"
                style={{ background: "var(--pl-ink)", color: "#ffffff" }}
              >
                Submit Review
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
