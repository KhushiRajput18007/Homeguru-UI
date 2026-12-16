"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Minus,
  Sparkles,
  Star,
  Target,
  Users,
  Video,
  X,
} from "lucide-react";

const COMPARISON_ROWS = [
  {
    feature: "Personalised curriculum",
    homeguru: "Tailored to your board, syllabus & pace",
    apps: "Fixed, one-size-fits-all path",
  },
  {
    feature: "Live doubt resolution",
    homeguru: "Instant answers & step-by-step guidance",
    apps: "Automated hints only",
  },
  {
    feature: "Accountability & consistency",
    homeguru: "Dedicated tutor & scheduled 1-on-1 classes",
    apps: "Easy to skip or abandon",
  },
  {
    feature: "Active speaking & problem solving",
    homeguru: "Real-time dialogue & whiteboard practice",
    apps: "Passive tapping & multiple choice",
  },
  {
    feature: "Exam & board alignment",
    homeguru: "CBSE, ICSE, IB, IGCSE, JEE, NEET & SAT",
    apps: "Generic global content",
  },
  {
    feature: "Between-class AI tools",
    homeguru: "Included (GuruAI flashcards, PYQs & timer)",
    apps: "App exercises only",
  },
];

const OUTCOMES = [
  {
    Icon: Video,
    title: "Live human feedback",
    body: "Tutors spot where a student hesitates, adapt explanations on the fly, and correct mistakes immediately.",
  },
  {
    Icon: Target,
    title: "Built around your syllabus",
    body: "Lessons align directly with upcoming school tests, board exams, or skill milestones—never generic drills.",
  },
  {
    Icon: Users,
    title: "Accountability that sticks",
    body: "A real mentor waiting in class builds steady study habits and far higher completion rates than solo apps.",
  },
  {
    Icon: Sparkles,
    title: "1-on-1 + smart AI practice",
    body: "Combine live human tutoring with GuruAI flashcards, PYQ drills, and study timetables between sessions.",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "We tried three different learning apps for months, and my son still froze on Maths word problems. Within four weeks of 1-on-1 HomeGuru classes, his confidence completely turned around.",
    name: "Priya Nair",
    role: "Parent · Class 9 CBSE, Bengaluru",
  },
  {
    quote:
      "Apps taught me basic vocabulary, but I couldn't hold a real conversation. Practicing 1-on-1 with a live HomeGuru tutor made speaking natural in just two months.",
    name: "Aarav Kulkarni",
    role: "Spoken English & IELTS Learner, Pune",
  },
  {
    quote:
      "Having a dedicated mentor who adjusts every session to my weak Physics chapters is worlds apart from watching recorded videos alone.",
    name: "Diya Sharma",
    role: "JEE Aspirant, Jaipur",
  },
  {
    quote:
      "The flexibility to schedule around school and extracurriculars—while getting real progress updates—made HomeGuru an easy choice over self-study apps.",
    name: "Sandeep Malhotra",
    role: "Parent · IGCSE Grade 10, Gurugram",
  },
];

const RESOURCES = [
  {
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=80",
    tag: "Live Classroom",
    title: "Interactive 1-on-1 sessions built for focus",
    body: "Two-way video, shared digital whiteboard, and real-time problem solving tailored to a single student.",
    href: "/find-tutor",
    cta: "Find a tutor",
  },
  {
    image:
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=900&q=80",
    tag: "Smart Practice",
    title: "Reinforce every class with GuruAI & PYQs",
    body: "Pair live mentorship with flashcards, previous-year questions, and focus timers between lessons.",
    href: "/pyqs",
    cta: "Explore study tools",
  },
  {
    image:
      "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=900&q=80",
    tag: "Verified Mentors",
    title: "10,000+ vetted specialists across 100+ subjects",
    body: "From school boards and competitive exams to coding, languages, and music—matched in 24 hours.",
    href: "/subjects",
    cta: "Browse subjects",
  },
];

const FAQS = [
  {
    q: "What’s the benefit of HomeGuru’s 1-on-1 classes over using self-study apps?",
    a: "Self-learning apps can be a helpful supplement, but they rarely drive consistent progress or real concept mastery on their own. With HomeGuru, each student gets a dedicated human tutor who brings structure, live doubt-clearing, and personalised explanations tailored to how they learn.",
  },
  {
    q: "How does HomeGuru keep students accountable compared to self-paced apps?",
    a: "With an app, it is easy to skip days or lose momentum when topics get tough. HomeGuru’s 1-on-1 classes pair students with a real mentor and a consistent schedule. If a student is stuck, the tutor notices immediately and adjusts the pace to keep them engaged.",
  },
  {
    q: "Can a live HomeGuru tutor really make a difference compared to automated exercises?",
    a: "Yes. Automated apps cannot see *why* a student is making a mistake or adapt a concept using a different analogy in real time. Live dialogue, immediate feedback, and personalised pacing build genuine confidence that passive tapping cannot replicate.",
  },
  {
    q: "My child already uses self-learning apps. Can HomeGuru complement them?",
    a: "Absolutely. Many students use HomeGuru alongside their favourite practice tools. You get the best of both worlds: live 1-on-1 instruction with an expert tutor, plus built-in flashcards, PYQ practice, and study timetables to reinforce every lesson.",
  },
];

export default function OneOnOneClient() {
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const visibleQuotes = [
    TESTIMONIALS[quoteIdx % TESTIMONIALS.length],
    TESTIMONIALS[(quoteIdx + 1) % TESTIMONIALS.length],
  ];

  return (
    <div className="cmp-root">
      {/* ═══════════════════════════════════════════════════════════════════
          1. SPLIT HERO (Preply-style comparison hero)
      ═══════════════════════════════════════════════════════════════════ */}
      <section className="cmp-hero">
        <div className="cmp-container">
          <div className="cmp-breadcrumb">
            <Link href="/">HomeGuru</Link>
            <span>›</span>
            <span>HomeGuru 1-on-1 vs Self-Learning Apps</span>
          </div>

          <div className="cmp-hero-grid">
            <div className="cmp-hero-copy">
              <div className="cmp-pill-badge">
                <Sparkles className="w-3.5 h-3.5" />
                <span>1-on-1 Human Tutoring vs Self-Paced Apps</span>
              </div>

              <h1 className="cmp-hero-title">
                From self-paced to results-driven. Compare HomeGuru 1-on-1 with
                self-learning apps
              </h1>

              <p className="cmp-hero-sub">
                Self-learning apps are great for quick exposure, but real mastery
                requires live guidance. See how dedicated 1-on-1 tutoring helps
                students learn faster, stay accountable, and build lasting
                confidence.
              </p>

              <div className="cmp-hero-actions">
                <Link href="/free-demo" className="cmp-btn-primary">
                  Book a free demo
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/find-tutor" className="cmp-btn-secondary">
                  Find your tutor
                </Link>
              </div>

              <div className="cmp-hero-trust">
                <span className="cmp-stars">
                  <Star className="w-4 h-4 fill-[#f59e0b] text-[#f59e0b]" />
                  <strong>4.9/5</strong> average rating
                </span>
                <span>·</span>
                <span>10,000+ verified tutors</span>
                <span>·</span>
                <span>100+ subjects</span>
              </div>
            </div>

            <div className="cmp-hero-media">
              <div className="cmp-hero-img-wrap">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img loading="lazy" decoding="async"
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80"
                  alt="Student and tutor collaborating in a 1-on-1 online learning session"
                />
              </div>
              <div className="cmp-floating-stat">
                <span className="cmp-floating-num">2×</span>
                <span className="cmp-floating-txt">
                  faster concept mastery vs solo app study
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          2. TRUST BAR
      ═══════════════════════════════════════════════════════════════════ */}
      <section className="cmp-trust-strip">
        <div className="cmp-container cmp-trust-inner">
          <p className="cmp-trust-label">
            Trusted by <strong>30,000+ students &amp; parents</strong> across
            boards &amp; competitive exams
          </p>
          <div className="cmp-trust-badges">
            <span>CBSE</span>
            <span>ICSE</span>
            <span>IB &amp; IGCSE</span>
            <span>JEE &amp; NEET</span>
            <span>SAT &amp; IELTS</span>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          3. WHY 1-ON-1 GOES FURTHER (2-Column Outcomes)
      ═══════════════════════════════════════════════════════════════════ */}
      <section className="cmp-section">
        <div className="cmp-container">
          <div className="cmp-section-head">
            <h2>
              How HomeGuru 1-on-1 learning helps students go further than
              self-learning apps
            </h2>
            <p>
              Apps give you streaks and automated quizzes. A dedicated human
              tutor gives you real understanding, personalised pacing, and
              someone invested in your progress.
            </p>
          </div>

          <div className="cmp-outcomes-grid">
            {OUTCOMES.map(({ Icon, title, body }) => (
              <div key={title} className="cmp-outcome-card">
                <div className="cmp-outcome-icon">
                  <Icon className="w-5 h-5" />
                </div>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          4. SIDE-BY-SIDE COMPARISON CARDS + TABLE
      ═══════════════════════════════════════════════════════════════════ */}
      <section className="cmp-section cmp-section-tinted">
        <div className="cmp-container">
          <div className="cmp-cards-grid">
            {/* HomeGuru 1-on-1 Card */}
            <div className="cmp-card cmp-card--highlight">
              <div className="cmp-card-badge">Recommended for real results</div>
              <h2>HomeGuru 1-on-1: Real progress, not just practice</h2>
              <p className="cmp-card-lead">
                Live, personalised instruction matched to your child&apos;s
                board, pace, and learning style.
              </p>
              <ul className="cmp-check-list">
                <li>
                  <Check className="w-4 h-4 cmp-icon-ok" />
                  <span>
                    Dedicated 1-on-1 tutor who adapts every lesson in real time
                  </span>
                </li>
                <li>
                  <Check className="w-4 h-4 cmp-icon-ok" />
                  <span>
                    Instant doubt resolution on a live interactive whiteboard
                  </span>
                </li>
                <li>
                  <Check className="w-4 h-4 cmp-icon-ok" />
                  <span>
                    Aligned with CBSE, ICSE, IB, IGCSE, JEE, NEET &amp; skills
                  </span>
                </li>
                <li>
                  <Check className="w-4 h-4 cmp-icon-ok" />
                  <span>
                    Scheduled accountability so students never fall behind
                  </span>
                </li>
                <li>
                  <Check className="w-4 h-4 cmp-icon-ok" />
                  <span>
                    Includes GuruAI flashcards, PYQs &amp; study timetable tools
                  </span>
                </li>
              </ul>
              <Link href="/free-demo" className="cmp-btn-primary cmp-btn-full">
                Book a free 1-on-1 demo
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Self-Learning Apps Card */}
            <div className="cmp-card cmp-card--muted">
              <div className="cmp-card-badge cmp-card-badge--muted">
                Solo self-study
              </div>
              <h2>Self-learning apps: Great for exposure, not real progress</h2>
              <p className="cmp-card-lead">
                Useful for casual revision, but limited when students hit tough
                concepts or exam pressure.
              </p>
              <ul className="cmp-check-list">
                <li>
                  <X className="w-4 h-4 cmp-icon-no" />
                  <span>
                    Fixed, one-size-fits-all videos and automated quizzes
                  </span>
                </li>
                <li>
                  <X className="w-4 h-4 cmp-icon-no" />
                  <span>
                    No live teacher to explain <em>why</em> an answer is wrong
                  </span>
                </li>
                <li>
                  <X className="w-4 h-4 cmp-icon-no" />
                  <span>
                    High drop-off rates once initial novelty wears off
                  </span>
                </li>
                <li>
                  <Minus className="w-4 h-4 cmp-icon-mid" />
                  <span>
                    Minimal alignment with specific school tests or weak areas
                  </span>
                </li>
                <li>
                  <Minus className="w-4 h-4 cmp-icon-mid" />
                  <span>
                    Passive screen tapping instead of active problem solving
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Detailed Feature Comparison Table */}
          <div className="cmp-table-wrap">
            <table className="cmp-table">
              <thead>
                <tr>
                  <th>What matters for learning</th>
                  <th className="cmp-th-hg">HomeGuru 1-on-1</th>
                  <th>Self-Learning Apps</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature}>
                    <td className="cmp-td-feat">{row.feature}</td>
                    <td className="cmp-td-hg">
                      <span className="cmp-td-inline">
                        <Check className="w-4 h-4 cmp-icon-ok" />
                        {row.homeguru}
                      </span>
                    </td>
                    <td className="cmp-td-app">{row.apps}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          5. UPGRADE EASILY (Image + 3 Steps)
      ═══════════════════════════════════════════════════════════════════ */}
      <section className="cmp-section">
        <div className="cmp-container cmp-upgrade-grid">
          <div className="cmp-upgrade-img">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img loading="lazy" decoding="async"
              src="https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=1000&q=80"
              alt="Student learning online with a dedicated mentor"
            />
          </div>

          <div className="cmp-upgrade-copy">
            <h2>
              Already using self-learning tools? Upgrade easily to HomeGuru
            </h2>
            <p className="cmp-upgrade-sub">
              Keep the study habits you like and add real human mentorship in
              three simple steps.
            </p>

            <div className="cmp-steps">
              <div className="cmp-step">
                <span className="cmp-step-num">01</span>
                <div>
                  <h3>Tell us your subject, board &amp; goals</h3>
                  <p>
                    Share what your child is studying—whether school academics,
                    competitive exams, languages, or skills.
                  </p>
                </div>
              </div>
              <div className="cmp-step">
                <span className="cmp-step-num">02</span>
                <div>
                  <h3>Meet your matched tutor in a free demo</h3>
                  <p>
                    We pair you with a verified specialist within 24 hours so
                    you can experience their teaching style first.
                  </p>
                </div>
              </div>
              <div className="cmp-step">
                <span className="cmp-step-num">03</span>
                <div>
                  <h3>Build real momentum every week</h3>
                  <p>
                    Combine live 1-on-1 classes with built-in flashcards, PYQs,
                    and progress tracking.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          6. TESTIMONIALS CAROUSEL
      ═══════════════════════════════════════════════════════════════════ */}
      <section className="cmp-section cmp-section-tinted">
        <div className="cmp-container">
          <div className="cmp-quotes-head">
            <h2>
              What families say when switching from apps to HomeGuru 1-on-1
            </h2>
            <div className="cmp-quotes-nav">
              <button
                type="button"
                aria-label="Previous testimonials"
                className="cmp-circle-btn"
                onClick={() =>
                  setQuoteIdx(
                    (prev) =>
                      (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
                  )
                }
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Next testimonials"
                className="cmp-circle-btn"
                onClick={() =>
                  setQuoteIdx((prev) => (prev + 1) % TESTIMONIALS.length)
                }
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="cmp-quotes-grid">
            {visibleQuotes.map((item) => (
              <div key={item.name} className="cmp-quote-card">
                <div className="cmp-quote-stars" aria-label="5 out of 5 stars">
                  {[0, 1, 2, 3, 4].map((s) => (
                    <Star
                      key={s}
                      className="w-3.5 h-3.5 fill-[#f59e0b] text-[#f59e0b]"
                    />
                  ))}
                </div>
                <p className="cmp-quote-text">&ldquo;{item.quote}&rdquo;</p>
                <div className="cmp-quote-author">
                  <div className="cmp-quote-avatar">{item.name.charAt(0)}</div>
                  <div>
                    <div className="cmp-quote-name">{item.name}</div>
                    <div className="cmp-quote-role">{item.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          7. EVERYTHING YOU NEED (3-Card Visual Grid)
      ═══════════════════════════════════════════════════════════════════ */}
      <section className="cmp-section">
        <div className="cmp-container">
          <div className="cmp-section-head">
            <h2>Everything you need for confident 1-on-1 learning</h2>
            <p>
              Explore how HomeGuru brings live tutoring and smart study tools
              together under one roof.
            </p>
          </div>

          <div className="cmp-res-grid">
            {RESOURCES.map((item) => (
              <Link key={item.title} href={item.href} className="cmp-res-card">
                <div className="cmp-res-img">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img loading="lazy" decoding="async" src={item.image} alt={item.title} />
                </div>
                <div className="cmp-res-body">
                  <span className="cmp-res-tag">{item.tag}</span>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                  <span className="cmp-res-cta">
                    {item.cta} <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          8. FAQ ACCORDION
      ═══════════════════════════════════════════════════════════════════ */}
      <section className="cmp-section cmp-section-tinted">
        <div className="cmp-container cmp-faq-wrap">
          <h2 className="cmp-faq-title">
            FAQs on HomeGuru 1-on-1 classes vs self-learning apps
          </h2>

          <div className="cmp-faq-list">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="cmp-faq-item">
                  <button
                    type="button"
                    className="cmp-faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 cmp-faq-chevron${isOpen ? " open" : ""}`}
                    />
                  </button>
                  {isOpen && <p className="cmp-faq-answer">{item.a}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          9. BOTTOM CTA BANNER
      ═══════════════════════════════════════════════════════════════════ */}
      <section className="cmp-section">
        <div className="cmp-container">
          <div className="cmp-cta-banner">
            <div>
              <h2>Ready to move from self-paced to real progress?</h2>
              <p>
                Book a free 1-on-1 demo class and get matched with a verified
                HomeGuru tutor in 24 hours.
              </p>
            </div>
            <div className="cmp-cta-btns">
              <Link href="/free-demo" className="cmp-btn-light">
                Book a free demo
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/find-tutor" className="cmp-btn-outline-light">
                Browse tutors
              </Link>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .cmp-root {
          background: #ffffff;
          color: #121117;
          min-height: 100vh;
        }

        .cmp-container {
          max-width: 1160px;
          margin-inline: auto;
          padding-inline: 24px;
        }

        /* ── HERO ──────────────────────────────────────────────────────── */
        .cmp-hero {
          background: #f7f5f2;
          padding-top: clamp(96px, 11vw, 132px);
          padding-bottom: clamp(48px, 6vw, 76px);
          border-bottom: 1px solid rgba(18, 17, 23, 0.06);
        }

        .cmp-breadcrumb {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          color: #6b6973;
          margin-bottom: 24px;
        }

        .cmp-breadcrumb a {
          color: #121117;
          font-weight: 500;
          text-decoration: none;
        }

        .cmp-hero-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
          gap: clamp(32px, 5vw, 64px);
          align-items: center;
        }

        .cmp-pill-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 5px 12px;
          border-radius: 999px;
          background: #ffffff;
          border: 1px solid rgba(18, 17, 23, 0.1);
          font-size: 12.5px;
          font-weight: 600;
          color: #293763;
          margin-bottom: 18px;
        }

        .cmp-hero-title {
          margin: 0 0 16px;
          font-size: clamp(2.1rem, 4vw, 3.15rem);
          font-weight: 700;
          line-height: 1.08;
          letter-spacing: -0.03em;
          color: #121117;
        }

        .cmp-hero-sub {
          margin: 0 0 28px;
          font-size: 16.5px;
          line-height: 1.55;
          color: #4d4c56;
          max-width: 540px;
        }

        .cmp-hero-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-bottom: 22px;
        }

        .cmp-btn-primary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 13px 24px;
          border-radius: 10px;
          background: #121117;
          color: #ffffff;
          font-size: 14.5px;
          font-weight: 600;
          text-decoration: none;
          transition: background 0.18s ease, transform 0.18s ease;
        }

        .cmp-btn-primary:hover {
          background: #293763;
          transform: translateY(-1px);
        }

        .cmp-btn-full {
          width: 100%;
          margin-top: auto;
        }

        .cmp-btn-secondary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 13px 24px;
          border-radius: 10px;
          border: 1.5px solid rgba(18, 17, 23, 0.18);
          background: #ffffff;
          color: #121117;
          font-size: 14.5px;
          font-weight: 600;
          text-decoration: none;
          transition: border-color 0.18s ease, transform 0.18s ease;
        }

        .cmp-btn-secondary:hover {
          border-color: #121117;
          transform: translateY(-1px);
        }

        .cmp-hero-trust {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          color: #5b5963;
        }

        .cmp-stars {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          color: #121117;
        }

        .cmp-hero-media {
          position: relative;
        }

        .cmp-hero-img-wrap {
          border-radius: 16px;
          overflow: hidden;
          border: 1px solid rgba(18, 17, 23, 0.08);
          box-shadow: 0 24px 54px rgba(18, 17, 23, 0.1);
          background: #e9e6df;
        }

        .cmp-hero-img-wrap img {
          width: 100%;
          aspect-ratio: 4 / 3;
          object-fit: cover;
          display: block;
        }

        .cmp-floating-stat {
          position: absolute;
          left: -18px;
          bottom: 20px;
          background: #ffffff;
          border: 1px solid rgba(18, 17, 23, 0.08);
          border-radius: 12px;
          padding: 12px 16px;
          box-shadow: 0 14px 32px rgba(18, 17, 23, 0.12);
          display: flex;
          align-items: center;
          gap: 10px;
          max-width: 240px;
        }

        .cmp-floating-num {
          font-size: 1.5rem;
          font-weight: 700;
          color: #293763;
          line-height: 1;
        }

        .cmp-floating-txt {
          font-size: 12px;
          line-height: 1.35;
          color: #4d4c56;
          font-weight: 500;
        }

        /* ── TRUST STRIP ───────────────────────────────────────────────── */
        .cmp-trust-strip {
          padding-block: 24px;
          border-bottom: 1px solid rgba(18, 17, 23, 0.07);
          background: #ffffff;
        }

        .cmp-trust-inner {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
        }

        .cmp-trust-label {
          margin: 0;
          font-size: 14px;
          color: #5b5963;
        }

        .cmp-trust-badges {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }

        .cmp-trust-badges span {
          padding: 6px 14px;
          border-radius: 999px;
          background: #f7f5f2;
          font-size: 12.5px;
          font-weight: 600;
          color: #2c2b33;
        }

        /* ── SECTIONS ──────────────────────────────────────────────────── */
        .cmp-section {
          padding-block: clamp(56px, 7vw, 88px);
        }

        .cmp-section-tinted {
          background: #f7f5f2;
        }

        .cmp-section-head {
          max-width: 680px;
          margin-bottom: 40px;
        }

        .cmp-section-head h2 {
          margin: 0 0 12px;
          font-size: clamp(1.65rem, 3vw, 2.3rem);
          font-weight: 700;
          line-height: 1.15;
          letter-spacing: -0.025em;
          color: #121117;
        }

        .cmp-section-head p {
          margin: 0;
          font-size: 15.5px;
          line-height: 1.6;
          color: #4d4c56;
        }

        /* ── OUTCOMES ──────────────────────────────────────────────────── */
        .cmp-outcomes-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 20px;
        }

        .cmp-outcome-card {
          padding: 24px;
          border-radius: 14px;
          border: 1px solid rgba(18, 17, 23, 0.08);
          background: #ffffff;
        }

        .cmp-outcome-icon {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          background: #fdf1d8;
          color: #9e6508;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 16px;
        }

        .cmp-outcome-card h3 {
          margin: 0 0 8px;
          font-size: 16px;
          font-weight: 600;
          color: #121117;
        }

        .cmp-outcome-card p {
          margin: 0;
          font-size: 14px;
          line-height: 1.55;
          color: #5b5963;
        }

        /* ── COMPARISON CARDS & TABLE ──────────────────────────────────── */
        .cmp-cards-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 24px;
          margin-bottom: 36px;
        }

        .cmp-card {
          border-radius: 16px;
          padding: clamp(24px, 3vw, 34px);
          background: #ffffff;
          display: flex;
          flex-direction: column;
        }

        .cmp-card--highlight {
          border: 2px solid #293763;
          box-shadow: 0 20px 44px rgba(41, 55, 99, 0.08);
        }

        .cmp-card--muted {
          border: 1px solid rgba(18, 17, 23, 0.1);
          background: #fcfbfa;
        }

        .cmp-card-badge {
          align-self: flex-start;
          padding: 4px 10px;
          border-radius: 999px;
          background: rgba(41, 55, 99, 0.1);
          color: #293763;
          font-size: 12px;
          font-weight: 600;
          margin-bottom: 14px;
        }

        .cmp-card-badge--muted {
          background: rgba(18, 17, 23, 0.06);
          color: #5b5963;
        }

        .cmp-card h2 {
          margin: 0 0 10px;
          font-size: 1.35rem;
          font-weight: 700;
          line-height: 1.25;
          letter-spacing: -0.02em;
          color: #121117;
        }

        .cmp-card-lead {
          margin: 0 0 22px;
          font-size: 14.5px;
          line-height: 1.5;
          color: #5b5963;
        }

        .cmp-check-list {
          list-style: none;
          margin: 0 0 24px;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 13px;
        }

        .cmp-check-list li {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          font-size: 14.5px;
          line-height: 1.45;
          color: #2c2b33;
        }

        .cmp-icon-ok {
          color: #10b981;
          flex-shrink: 0;
          margin-top: 2px;
        }

        .cmp-icon-no {
          color: #ef4444;
          flex-shrink: 0;
          margin-top: 2px;
        }

        .cmp-icon-mid {
          color: #8b8994;
          flex-shrink: 0;
          margin-top: 2px;
        }

        .cmp-table-wrap {
          border-radius: 14px;
          border: 1px solid rgba(18, 17, 23, 0.1);
          background: #ffffff;
          overflow-x: auto;
        }

        .cmp-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
          font-size: 14px;
        }

        .cmp-table th,
        .cmp-table td {
          padding: 16px 20px;
          border-bottom: 1px solid rgba(18, 17, 23, 0.07);
        }

        .cmp-table th {
          font-weight: 700;
          color: #121117;
          background: #faf9f7;
        }

        .cmp-th-hg {
          color: #293763 !important;
          background: rgba(41, 55, 99, 0.04) !important;
        }

        .cmp-td-feat {
          font-weight: 600;
          color: #121117;
        }

        .cmp-td-hg {
          background: rgba(41, 55, 99, 0.02);
          color: #121117;
          font-weight: 500;
        }

        .cmp-td-inline {
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }

        .cmp-td-app {
          color: #6b6973;
        }

        /* ── UPGRADE 3-STEPS ───────────────────────────────────────────── */
        .cmp-upgrade-grid {
          display: grid;
          grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
          gap: clamp(32px, 5vw, 64px);
          align-items: center;
        }

        .cmp-upgrade-img {
          border-radius: 16px;
          overflow: hidden;
          border: 1px solid rgba(18, 17, 23, 0.08);
          box-shadow: 0 18px 40px rgba(18, 17, 23, 0.08);
        }

        .cmp-upgrade-img img {
          width: 100%;
          aspect-ratio: 4 / 3;
          object-fit: cover;
          display: block;
        }

        .cmp-upgrade-copy h2 {
          margin: 0 0 12px;
          font-size: clamp(1.65rem, 3vw, 2.2rem);
          font-weight: 700;
          line-height: 1.15;
          letter-spacing: -0.025em;
        }

        .cmp-upgrade-sub {
          margin: 0 0 28px;
          font-size: 15.5px;
          color: #4d4c56;
        }

        .cmp-steps {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .cmp-step {
          display: flex;
          gap: 16px;
          align-items: flex-start;
        }

        .cmp-step-num {
          width: 34px;
          height: 34px;
          border-radius: 999px;
          background: #293763;
          color: #ffffff;
          font-size: 12.5px;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .cmp-step h3 {
          margin: 0 0 4px;
          font-size: 15.5px;
          font-weight: 600;
          color: #121117;
        }

        .cmp-step p {
          margin: 0;
          font-size: 14px;
          line-height: 1.5;
          color: #5b5963;
        }

        /* ── TESTIMONIALS ──────────────────────────────────────────────── */
        .cmp-quotes-head {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 16px;
          margin-bottom: 28px;
        }

        .cmp-quotes-head h2 {
          margin: 0;
          max-width: 620px;
          font-size: clamp(1.6rem, 2.8vw, 2.15rem);
          font-weight: 700;
          line-height: 1.15;
          letter-spacing: -0.02em;
        }

        .cmp-quotes-nav {
          display: flex;
          gap: 8px;
        }

        .cmp-circle-btn {
          width: 38px;
          height: 38px;
          border-radius: 999px;
          border: 1px solid rgba(18, 17, 23, 0.14);
          background: #ffffff;
          color: #121117;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }

        .cmp-quotes-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 20px;
        }

        .cmp-quote-card {
          background: #ffffff;
          border: 1px solid rgba(18, 17, 23, 0.08);
          border-radius: 14px;
          padding: 28px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .cmp-quote-stars {
          display: flex;
          gap: 3px;
        }

        .cmp-quote-text {
          margin: 0;
          font-size: 15px;
          line-height: 1.6;
          color: #2c2b33;
        }

        .cmp-quote-author {
          margin-top: auto;
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .cmp-quote-avatar {
          width: 36px;
          height: 36px;
          border-radius: 999px;
          background: #fdf1d8;
          color: #9e6508;
          font-weight: 700;
          font-size: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .cmp-quote-name {
          font-size: 14px;
          font-weight: 600;
          color: #121117;
        }

        .cmp-quote-role {
          font-size: 12.5px;
          color: #6b6973;
        }

        /* ── RESOURCES 3-GRID ──────────────────────────────────────────── */
        .cmp-res-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 22px;
        }

        .cmp-res-card {
          border-radius: 14px;
          overflow: hidden;
          border: 1px solid rgba(18, 17, 23, 0.08);
          background: #ffffff;
          text-decoration: none;
          color: inherit;
          display: flex;
          flex-direction: column;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .cmp-res-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 16px 36px rgba(18, 17, 23, 0.08);
        }

        .cmp-res-img img {
          width: 100%;
          height: 190px;
          object-fit: cover;
          display: block;
        }

        .cmp-res-body {
          padding: 20px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .cmp-res-tag {
          font-size: 11.5px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: #293763;
          margin-bottom: 8px;
        }

        .cmp-res-body h3 {
          margin: 0 0 8px;
          font-size: 16.5px;
          font-weight: 600;
          line-height: 1.3;
          color: #121117;
        }

        .cmp-res-body p {
          margin: 0 0 16px;
          font-size: 14px;
          line-height: 1.5;
          color: #5b5963;
        }

        .cmp-res-cta {
          margin-top: auto;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 13.5px;
          font-weight: 600;
          color: #121117;
        }

        /* ── FAQ ───────────────────────────────────────────────────────── */
        .cmp-faq-wrap {
          max-width: 820px;
        }

        .cmp-faq-title {
          margin: 0 0 28px;
          font-size: clamp(1.6rem, 2.8vw, 2.15rem);
          font-weight: 700;
          letter-spacing: -0.02em;
        }

        .cmp-faq-list {
          border-top: 1px solid rgba(18, 17, 23, 0.1);
        }

        .cmp-faq-item {
          border-bottom: 1px solid rgba(18, 17, 23, 0.1);
        }

        .cmp-faq-trigger {
          width: 100%;
          padding-block: 20px;
          background: transparent;
          border: none;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          text-align: left;
          font-size: 16px;
          font-weight: 600;
          color: #121117;
          cursor: pointer;
        }

        .cmp-faq-chevron {
          flex-shrink: 0;
          transition: transform 0.2s ease;
        }

        .cmp-faq-chevron.open {
          transform: rotate(180deg);
        }

        .cmp-faq-answer {
          margin: 0 0 20px;
          font-size: 14.5px;
          line-height: 1.65;
          color: #4d4c56;
        }

        /* ── BOTTOM CTA ────────────────────────────────────────────────── */
        .cmp-cta-banner {
          border-radius: 18px;
          background: #121117;
          color: #ffffff;
          padding: clamp(32px, 5vw, 52px);
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
        }

        .cmp-cta-banner h2 {
          margin: 0 0 8px;
          font-size: clamp(1.5rem, 2.6vw, 2rem);
          font-weight: 700;
          letter-spacing: -0.02em;
        }

        .cmp-cta-banner p {
          margin: 0;
          font-size: 15px;
          color: rgba(255, 255, 255, 0.78);
        }

        .cmp-cta-btns {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
        }

        .cmp-btn-light {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 13px 22px;
          border-radius: 10px;
          background: #ffffff;
          color: #121117;
          font-size: 14px;
          font-weight: 600;
          text-decoration: none;
        }

        .cmp-btn-outline-light {
          display: inline-flex;
          align-items: center;
          padding: 13px 22px;
          border-radius: 10px;
          border: 1px solid rgba(255, 255, 255, 0.28);
          color: #ffffff;
          font-size: 14px;
          font-weight: 600;
          text-decoration: none;
        }

        @media (max-width: 960px) {
          .cmp-hero-grid,
          .cmp-cards-grid,
          .cmp-upgrade-grid,
          .cmp-quotes-grid {
            grid-template-columns: 1fr;
          }

          .cmp-outcomes-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .cmp-res-grid {
            grid-template-columns: 1fr;
          }

          .cmp-floating-stat {
            left: 12px;
            bottom: 12px;
          }
        }

        @media (max-width: 560px) {
          .cmp-outcomes-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
