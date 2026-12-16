"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight } from "lucide-react";

/* ───────────────────────────────────────────────────────────────────────────
   1. MATRIX / DOTTED GLOBE (Fixed rectilinear pill-grid, inverse-projected
      onto a rotating sphere with charcoal land, soft gray ocean, & color dots)
─────────────────────────────────────────────────────────────────────────── */
const LAND_POLYGONS: Array<Array<[number, number]>> = [
  // North America
  [[-168, 65], [-145, 70], [-105, 72], [-80, 62], [-64, 48], [-74, 36], [-81, 25], [-89, 21], [-84, 10], [-92, 14], [-104, 20], [-112, 28], [-122, 38], [-126, 49], [-148, 60]],
  // Greenland
  [[-52, 60], [-40, 62], [-20, 72], [-24, 81], [-56, 80], [-60, 70]],
  // South America
  [[-79, 10], [-65, 11], [-50, 2], [-35, -6], [-39, -18], [-48, -28], [-58, -38], [-67, -54], [-74, -46], [-72, -30], [-78, -12], [-81, -4]],
  // UK & Ireland
  [[-10, 51], [-5, 50], [1, 52], [-2, 58], [-8, 57]],
  // Europe
  [[-9, 36], [5, 38], [15, 38], [26, 40], [32, 46], [42, 52], [45, 65], [28, 71], [10, 64], [5, 58], [-5, 50], [-9, 43]],
  // Africa
  [[-17, 15], [-6, 35], [10, 37], [32, 31], [43, 12], [51, 11], [42, -2], [40, -14], [34, -26], [20, -35], [15, -24], [12, -8], [8, 4], [-8, 5], [-16, 12]],
  // Madagascar
  [[44, -25], [49, -12], [50, -16], [47, -25]],
  // Asia
  [[28, 42], [42, 42], [52, 26], [58, 22], [68, 24], [77, 8], [86, 21], [96, 16], [104, 2], [109, 18], [121, 30], [129, 41], [141, 52], [160, 62], [176, 66], [140, 72], [105, 75], [70, 72], [50, 65], [40, 50]],
  // Japan
  [[130, 31], [139, 35], [145, 44], [138, 40]],
  // Indonesia / SE Asia islands
  [[96, 4], [116, 2], [118, -8], [104, -7]],
  // Australia
  [[114, -22], [128, -14], [142, -11], [153, -26], [148, -38], [136, -35], [122, -34], [114, -28]],
];

const ACCENT_COLORS = [
  "#5bc0eb", // cyan
  "#f5a623", // amber
  "#52b788", // green
  "#e573b5", // pink
  "#8b80f9", // periwinkle
  "#f7d046", // yellow
];

function pointInPolygon(lon: number, lat: number, poly: Array<[number, number]>): boolean {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0];
    const yi = poly[i][1];
    const xj = poly[j][0];
    const yj = poly[j][1];
    const intersect = yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi + 1e-9) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

function isLand(lonDeg: number, latDeg: number): boolean {
  const lon = ((lonDeg + 540) % 360) - 180;
  for (const poly of LAND_POLYGONS) {
    if (pointInPolygon(lon, latDeg, poly)) return true;
  }
  return false;
}

function MatrixGlobe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const size = 264;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    canvas.style.width = `${size}px`;
    canvas.style.height = `${size}px`;

    const radius = size * 0.47;
    const cx = size / 2;
    const cy = size / 2;

    // Fixed rectilinear grid matching video (~37 cols x 33 rows)
    const stepX = 6.6;
    const stepY = 7.4;
    const pillW = 3.6;
    const pillH = 5.2;

    let rotation = 0.25;
    let rafId = 0;

    const render = (now: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size, size);

      rotation += 0.0045;
      const shimmerBucket = Math.floor(now / 1400);

      for (let py = cy - radius; py <= cy + radius; py += stepY) {
        for (let px = cx - radius; px <= cx + radius; px += stepX) {
          const nx = (px - cx) / radius;
          const ny = -(py - cy) / radius;
          const r2 = nx * nx + ny * ny;

          if (r2 > 0.98) continue;

          const nz = Math.sqrt(Math.max(0, 1 - r2));
          const lat = Math.asin(ny);
          const lon = Math.atan2(nx, nz) - rotation;

          const latDeg = (lat * 180) / Math.PI;
          const lonDeg = (lon * 180) / Math.PI;

          // Edge vignette fade near sphere horizon
          const rimFade = Math.min(1, 0.42 + nz * 0.72);

          if (isLand(lonDeg, latDeg)) {
            // Deterministic per-coordinate hash for scattered accent color pills
            const lonBin = Math.floor((lonDeg + 180) / 5);
            const latBin = Math.floor((latDeg + 90) / 5);
            const hash = Math.abs(Math.sin(lonBin * 12.9898 + latBin * 78.233 + shimmerBucket * 0.13) * 43758.5453);
            const frac = hash - Math.floor(hash);

            if (frac < 0.065) {
              const color = ACCENT_COLORS[Math.floor(frac * 1000) % ACCENT_COLORS.length];
              ctx.globalAlpha = Math.min(1, rimFade * 0.95);
              ctx.fillStyle = color;
            } else {
              ctx.globalAlpha = rimFade;
              ctx.fillStyle = "#3a3937";
            }
          } else {
            ctx.globalAlpha = rimFade * 0.9;
            ctx.fillStyle = "#e6e4e0";
          }

          ctx.beginPath();
          ctx.roundRect(px - pillW / 2, py - pillH / 2, pillW, pillH, 0.9);
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 24,
      }}
    >
      <canvas
        ref={canvasRef}
        aria-label="Global HomeGuru learning network"
        role="img"
      />
    </div>
  );
}

/* ───────────────────────────────────────────────────────────────────────────
   2. SCRAMBLE HERO HEADLINE (Colorful letter-scramble entrance like video)
─────────────────────────────────────────────────────────────────────────── */
const SCRAMBLE_COLORS = ["#e05d44", "#3b82f6", "#10b981", "#f59e0b", "#8b5cf6"];
const SCRAMBLE_CHARS = "abcdefghijklmnopqrstuvwxyz";

function ScrambleHeadline({ lines }: { lines: string[] }) {
  const fullText = lines.join("\n");
  const [chars, setChars] = useState<Array<{ ch: string; color: string | null }>>(() =>
    fullText.split("").map((ch) => ({ ch, color: null }))
  );

  useEffect(() => {
    const target = fullText.split("");
    const totalFrames = 26;
    let frame = 0;

    const interval = setInterval(() => {
      frame += 1;
      const progress = frame / totalFrames;

      setChars(
        target.map((ch, idx) => {
          if (ch === " " || ch === "\n") return { ch, color: null };
          const charThreshold = (idx / target.length) * 0.72;
          if (progress >= charThreshold + 0.28) {
            return { ch, color: null };
          }
          if (progress >= charThreshold) {
            const randCh = SCRAMBLE_CHARS[(idx * 7 + frame * 3) % SCRAMBLE_CHARS.length];
            const color = SCRAMBLE_COLORS[(idx + frame) % SCRAMBLE_COLORS.length];
            return { ch: randCh, color };
          }
          return { ch, color: null };
        })
      );

      if (frame >= totalFrames) {
        clearInterval(interval);
        setChars(target.map((ch) => ({ ch, color: null })));
      }
    }, 34);

    return () => clearInterval(interval);
  }, [fullText]);

  let cursor = 0;
  return (
    <h1 className="about-hero-serif">
      {lines.map((line, lineIdx) => {
        const lineStart = cursor;
        cursor += line.length + 1;
        return (
          <React.Fragment key={lineIdx}>
            {line.split("").map((_, i) => {
              const item = chars[lineStart + i] || { ch: line[i], color: null };
              return (
                <span
                  key={i}
                  className="about-hero-serif-char"
                  style={item.color ? { color: item.color } : undefined}
                >
                  {item.ch}
                </span>
              );
            })}
            {lineIdx < lines.length - 1 && <br />}
          </React.Fragment>
        );
      })}
    </h1>
  );
}

/* ───────────────────────────────────────────────────────────────────────────
   3. CONTENT DATA (HomeGuru authentic content mapped to video's exact layout)
─────────────────────────────────────────────────────────────────────────── */
const STATS = [
  { label: "Verified Tutors", value: "10,000+" },
  { label: "Students Taught", value: "30,000+" },
  { label: "1-on-1 Hours Completed", value: "300,000+" },
];

const TESTIMONIALS = [
  {
    quote:
      "My daughter went from dreading maths to looking forward to every session. HomeGuru matched her with a tutor who actually understood how she thinks.",
    name: "Ananya Sharma",
    role: "Parent, Class 10 CBSE",
  },
  {
    quote:
      "Having one-on-one guidance tailored to my weak topics in Organic Chemistry changed my JEE prep completely. Every hour felt focused and personal.",
    name: "Rohan Mehta",
    role: "JEE Aspirant, Bengaluru",
  },
  {
    quote:
      "Teaching on HomeGuru lets me focus on what matters most — understanding each student deeply without the noise of crowded batches.",
    name: "Dr. Kavita Nair",
    role: "Senior Physics Mentor",
  },
  {
    quote:
      "From IB Economics to spoken French, we found exceptional mentors in one place with flexible scheduling across time zones.",
    name: "Meera Krishnan",
    role: "Parent, Dubai",
  },
];

const PILLARS = [
  {
    title: "Right Match, Not Random Match",
    meta: "Personalised pairing · Learning style, board & pace",
    href: "/find-tutor",
  },
  {
    title: "One-on-One Live Learning",
    meta: "Dedicated attention · Zero crowded batches",
    href: "/one-on-one-classes",
  },
  {
    title: "Global Access to Mentors",
    meta: "CBSE, ICSE, IB, IGCSE · Competitive exams & skills",
    href: "/subjects",
  },
  {
    title: "Beyond School Academics",
    meta: "Languages, coding, music & real-world skills",
    href: "/how-it-works",
  },
  {
    title: "Teach With HomeGuru",
    meta: "Join 10,000+ verified educators worldwide",
    href: "/become-a-tutor",
  },
];

const PRINCIPLES = [
  {
    title: "Right match first",
    body: "A great teacher for one student isn't automatically right for another. We match on pedagogy, pace, and personality.",
  },
  {
    title: "One-on-one by default",
    body: "Students shouldn't have to compete for attention in a batch of fifty. Every class is built around one learner.",
  },
  {
    title: "Three decades of pedagogy",
    body: "Rooted in 30+ years of real classroom and mentoring experience, refined for how students learn today.",
  },
  {
    title: "Technology that serves",
    body: "From smart matching to GuruAI study tools, technology removes friction so human mentorship shines.",
  },
  {
    title: "High signal, no theatre",
    body: "We care about real understanding, steady confidence, and measurable progress — never flashy gimmicks.",
  },
  {
    title: "Global, yet personal",
    body: "Connecting learners across India, the Middle East, UK, and beyond with vetted subject specialists.",
  },
];

const BENEFITS = [
  {
    title: "1-on-1 Live Classes",
    body: "Interactive whiteboard, screen sharing, and undivided mentor focus in every session.",
  },
  {
    title: "Verified & Vetted Tutors",
    body: "Every tutor goes through subject evaluation, demo teaching, and background checks.",
  },
  {
    title: "Free Demo Before You Commit",
    body: "Meet your matched tutor in a free trial class to make sure the chemistry is right.",
  },
  {
    title: "Built-in Study Workspace",
    body: "Flashcards, focus timer, PYQ practice, and personalised study timetables included.",
  },
];

const LIFE_PHOTOS = [
  { src: "/assets/life-team.jpg", alt: "HomeGuru team with 100,000+ Teaching Experts banner", rotate: -3.5 },
  { src: "/assets/life-founder-stage.jpg", alt: "Vikram Ahuja speaking at HomeGuru event", rotate: 3 },
  { src: "/assets/founders.webp", alt: "Vikram Ahuja and Vansh Ahuja, Founders of HomeGuru", rotate: -2 },
];

const RECOGNITIONS = [
  { src: "/dpiitstartupindia.png", alt: "DPIIT Startup India", label: "Startup India" },
  { src: "/istart_logo.png", alt: "iStart Rajasthan", label: "iStart Rajasthan" },
  { src: "/nvidiainception.png", alt: "NVIDIA Inception Program", label: "NVIDIA Inception" },
];

/* ───────────────────────────────────────────────────────────────────────────
   4. MAIN ABOUT US COMPONENT
─────────────────────────────────────────────────────────────────────────── */
export default function AboutUsClient() {
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [lifeIdx, setLifeIdx] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 520);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const visibleQuotes = [
    TESTIMONIALS[quoteIdx % TESTIMONIALS.length],
    TESTIMONIALS[(quoteIdx + 1) % TESTIMONIALS.length],
  ];

  return (
    <div className="about-v2-root">
      {/* ═══════════════════════════════════════════════════════════════════
          HERO: Dotted Globe + Scramble Serif Headline + Subtitle
      ═══════════════════════════════════════════════════════════════════ */}
      <section className="about-hero">
        <div className="about-hero-inner">
          <MatrixGlobe />

          <Link href="/how-it-works" className="about-eyebrow-pill">
            <span>About HomeGuru · Personalised 1-on-1 Learning</span>
            <ArrowRight className="w-3 h-3" />
          </Link>

          <ScrambleHeadline
            lines={["Every student deserves", "the right teacher"]}
          />

          <p className="about-hero-sub">
            We help students make their next leap — from finding the right 1-on-1
            mentor to building lasting confidence across every subject.{" "}
            <Link href="/find-tutor" className="about-inline-link">
              Find your tutor.
            </Link>
          </p>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          FULL-BLEED / WIDE FOUNDER & CO-FOUNDER IMAGE
      ═══════════════════════════════════════════════════════════════════ */}
      <section className="about-banner-wrap">
        <div className="about-banner-frame">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img loading="lazy" decoding="async"
            src="/assets/founders.webp"
            alt="Vikram Ahuja (Founder) and Vansh Ahuja (Co-Founder) of HomeGuru"
            className="about-banner-img"
          />
          <div className="about-banner-overlay">
            <div className="about-banner-caption">
              <span className="about-banner-kicker">Founders</span>
              <p className="about-banner-names">
                Vikram Ahuja &amp; Vansh Ahuja
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          WHY WE'RE BUILDING THIS (2-Column Editorial Story)
      ═══════════════════════════════════════════════════════════════════ */}
      <section className="about-section">
        <div className="about-container about-two-col">
          <div className="about-col-left">
            <h2 className="about-col-label">Why we&apos;re building this</h2>
          </div>

          <div className="about-col-right about-prose">
            <p className="about-lead">
              Education is one of the most important foundations in a student&apos;s
              life, yet finding the right teacher is still left to chance. Crowded
              coaching batches teach to the average. Random tutor directories
              leave parents guessing.
            </p>
            <p>
              After spending over three decades in education, Vikram Ahuja saw the
              same pattern repeat across classrooms and tutoring centres: students
              trying harder, yet not moving forward — not because they lacked
              ability, but because they lacked the right guidance.
            </p>
            <p>
              He understood something simple, yet powerful. When the match is
              right, everything changes. Confidence returns, concepts click, and
              learning stops feeling like a chore.
            </p>
            <p>
              Now, with his son Vansh Ahuja joining as Co-Founder, the vision has
              grown stronger and sharper. Bringing together three decades of
              educational depth and a modern approach to technology, they are
              building HomeGuru into a global 1-on-1 learning platform designed for
              how students actually learn.
            </p>
            <p className="about-prose-strong">
              Every student learns differently. That&apos;s what we&apos;re here for.
            </p>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          OUR SUCCESS SO FAR (Big Tabular Numbers)
      ═══════════════════════════════════════════════════════════════════ */}
      <section className="about-section">
        <div className="about-container">
          <div className="about-stats-header">
            <h2 className="about-col-label">Our success so far</h2>
          </div>

          <div className="about-stats-list">
            {STATS.map((item) => (
              <div key={item.label} className="about-stat-row">
                <span className="about-stat-label">{item.label}</span>
                <span className="about-stat-value">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          VOICES / TESTIMONIALS CAROUSEL
      ═══════════════════════════════════════════════════════════════════ */}
      <section className="about-section">
        <div className="about-container">
          <div className="about-quotes-grid">
            {visibleQuotes.map((item) => (
              <div key={item.name} className="about-quote-card">
                <p className="about-quote-text">&ldquo;{item.quote}&rdquo;</p>
                <div className="about-quote-author">
                  <div className="about-quote-avatar" aria-hidden="true">
                    {item.name.charAt(0)}
                  </div>
                  <div>
                    <div className="about-quote-name">{item.name}</div>
                    <div className="about-quote-role">{item.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="about-quotes-nav">
            <button
              type="button"
              onClick={() =>
                setQuoteIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
              }
              aria-label="Previous testimonials"
              className="about-circle-btn"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setQuoteIdx((prev) => (prev + 1) % TESTIMONIALS.length)}
              aria-label="Next testimonials"
              className="about-circle-btn"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          WHAT WE DO (Clean Link List)
      ═══════════════════════════════════════════════════════════════════ */}
      <section className="about-section">
        <div className="about-container about-two-col">
          <div className="about-col-left">
            <h2 className="about-col-label">What we do</h2>
          </div>

          <div className="about-col-right">
            <div className="about-list">
              {PILLARS.map((item) => (
                <Link key={item.title} href={item.href} className="about-list-row">
                  <div>
                    <div className="about-list-title">{item.title}</div>
                    <div className="about-list-meta">{item.meta}</div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 about-list-arrow" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          HOW WE WORK + 2-COL PRINCIPLES
      ═══════════════════════════════════════════════════════════════════ */}

      <section className="about-section">
        <div className="about-container about-two-col">
          <div className="about-col-left">
            <h2 className="about-col-label">How we work</h2>
          </div>

          <div className="about-col-right">
            <div className="about-prose" style={{ marginBottom: 48 }}>
              <p className="about-lead">
                We combine 30+ years of educational experience with modern
                matching and live learning tools — built by people who care
                deeply about how students actually understand.
              </p>
              <p>
                Instead of treating every learner the same, we start with the
                student: their board, goals, pace, and comfort. Then we pair
                them with a verified tutor who fits.
              </p>
            </div>

            <div className="about-principles-grid">
              {PRINCIPLES.map((p) => (
                <div key={p.title} className="about-principle-card">
                  <h3 className="about-principle-title">{p.title}</h3>
                  <p className="about-principle-body">{p.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          WHAT EVERY STUDENT GETS (Benefits & Perks Layout)
      ═══════════════════════════════════════════════════════════════════ */}
      <section className="about-section">
        <div className="about-container about-two-col">
          <div className="about-col-left">
            <h2 className="about-col-label">What every student gets</h2>
          </div>

          <div className="about-col-right">
            <p className="about-lead" style={{ marginBottom: 32 }}>
              Great learning happens when students feel supported, understood, and
              free from guesswork.
            </p>

            <div className="about-benefits-list">
              {BENEFITS.map((b) => (
                <div key={b.title} className="about-benefit-row">
                  <div className="about-benefit-title">{b.title}</div>
                  <div className="about-benefit-body">{b.body}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          LIFE AT HOMEGURU (Gradient Headline + Centered Stacked Photo Deck)
      ═══════════════════════════════════════════════════════════════════ */}
      <section className="about-section about-life-section">
        <div className="about-container">
          <h2 className="about-life-title">Life at HomeGuru</h2>

          <div
            className="about-photo-stack"
            role="button"
            tabIndex={0}
            aria-label="Cycle through HomeGuru life photos"
            onClick={() => setLifeIdx((prev) => (prev + 1) % LIFE_PHOTOS.length)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setLifeIdx((prev) => (prev + 1) % LIFE_PHOTOS.length);
              }
            }}
          >
            {LIFE_PHOTOS.map((photo, idx) => {
              const offset = (idx - lifeIdx + LIFE_PHOTOS.length) % LIFE_PHOTOS.length;
              const isFront = offset === 0;
              const zIndex = LIFE_PHOTOS.length - offset;
              const rot = isFront ? -1.5 : photo.rotate;
              const shiftX = offset === 0 ? 0 : offset === 1 ? 10 : -10;
              const shiftY = offset * 6;
              return (
                <div
                  key={photo.src}
                  className={`about-stack-card${isFront ? " is-front" : ""}`}
                  style={{
                    transform: `translate(${shiftX}px, ${shiftY}px) rotate(${rot}deg) scale(${isFront ? 1 : 1 - offset * 0.03})`,
                    zIndex,
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img loading="lazy" decoding="async" src={photo.src} alt={photo.alt} />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          RECOGNISED & BACKED BY (Logo Grid)
      ═══════════════════════════════════════════════════════════════════ */}
      <section className="about-section about-section-last">
        <div className="about-container about-two-col">
          <div className="about-col-left">
            <h2 className="about-col-label">Recognised &amp; backed by</h2>
          </div>

          <div className="about-col-right">
            <p className="about-prose-p" style={{ marginBottom: 28 }}>
              HomeGuru is built by Navchetna Technologies and recognised by
              national startup and AI ecosystems as we scale personalised 1-on-1
              education globally.
            </p>

            <div className="about-logo-grid">
              {RECOGNITIONS.map((logo) => (
                <div key={logo.label} className="about-logo-box">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={logo.src} alt={logo.alt} />
                </div>
              ))}
            </div>

            <div className="about-cta-row">
              <Link href="/find-tutor" className="about-btn-primary">
                Find your Tutor
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/become-a-tutor" className="about-btn-secondary">
                Become a Tutor
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Floating Back to Top Pill */}
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="about-back-to-top"
          aria-label="Back to top"
        >
          <ArrowUp className="w-3.5 h-3.5" />
          <span>Back to top</span>
        </button>
      )}

      <style>{`
        .about-v2-root {
          background: #f9f8f6;
          color: #181716;
          min-height: 100vh;
          overflow-x: hidden;
        }

        .about-container {
          max-width: 1120px;
          margin-inline: auto;
          padding-inline: 24px;
        }

        /* ── HERO ─────────────────────────────────────────────────────── */
        .about-hero {
          padding-top: clamp(96px, 11vw, 136px);
          padding-bottom: clamp(48px, 6vw, 72px);
          padding-inline: 24px;
          text-align: center;
        }

        .about-hero-inner {
          max-width: 720px;
          margin-inline: auto;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .about-eyebrow-pill {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 5px 12px;
          border-radius: 999px;
          background: rgba(24, 23, 22, 0.045);
          border: 1px solid rgba(24, 23, 22, 0.08);
          color: #575552;
          font-size: 12.5px;
          font-weight: 500;
          letter-spacing: -0.01em;
          text-decoration: none;
          margin-bottom: 20px;
          transition: background 0.2s ease, color 0.2s ease;
        }

        .about-eyebrow-pill:hover {
          background: rgba(24, 23, 22, 0.08);
          color: #181716;
        }

        .about-hero-serif,
        .about-hero-serif-char {
          font-family: "Season Mix", Georgia, "Times New Roman", serif !important;
        }

        .about-hero-serif {
          margin: 0 0 18px;
          font-weight: 400;
          font-size: clamp(2.4rem, 4.8vw, 3.65rem);
          line-height: 1.08;
          letter-spacing: -0.03em;
          color: #181716;
        }

        .about-hero-sub {
          margin: 0;
          max-width: 520px;
          font-size: 15.5px;
          line-height: 1.55;
          letter-spacing: -0.005em;
          color: #6b6966;
        }

        .about-inline-link {
          color: #181716;
          text-decoration: underline;
          text-underline-offset: 3px;
          text-decoration-color: rgba(24, 23, 22, 0.35);
        }

        .about-inline-link:hover {
          text-decoration-color: #181716;
        }

        /* ── WIDE BANNER ──────────────────────────────────────────────── */
        .about-banner-wrap {
          max-width: 1280px;
          margin-inline: auto;
          padding-inline: 24px;
        }

        .about-banner-frame {
          position: relative;
          width: 100%;
          height: clamp(320px, 48vw, 560px);
          border-radius: 6px;
          overflow: hidden;
          background: #ebe8e2;
        }

        .about-banner-frame--sm {
          height: clamp(320px, 46vw, 580px);
        }

        .about-banner-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 22%;
          display: block;
        }

        .about-banner-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to top,
            rgba(20, 18, 16, 0.55) 0%,
            rgba(20, 18, 16, 0.12) 38%,
            transparent 70%
          );
          display: flex;
          align-items: flex-end;
          padding: clamp(20px, 3vw, 36px);
        }

        .about-banner-caption {
          color: #ffffff;
        }

        .about-banner-kicker {
          display: block;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          opacity: 0.8;
          margin-bottom: 4px;
        }

        .about-banner-names {
          margin: 0;
          font-size: clamp(1rem, 1.8vw, 1.25rem);
          font-weight: 500;
          letter-spacing: -0.015em;
        }

        /* ── SECTIONS & 2-COL GRID ────────────────────────────────────── */
        .about-section {
          padding-block: clamp(64px, 8vw, 108px);
        }

        .about-section-last {
          padding-bottom: clamp(88px, 10vw, 136px);
        }

        .about-two-col {
          display: grid;
          grid-template-columns: minmax(0, 0.36fr) minmax(0, 0.64fr);
          gap: clamp(28px, 5vw, 80px);
          align-items: start;
        }

        .about-col-label {
          margin: 0;
          font-size: 17px;
          font-weight: 500;
          line-height: 1.4;
          letter-spacing: -0.015em;
          color: #181716;
        }

        .about-prose {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .about-lead {
          margin: 0;
          font-size: clamp(1.125rem, 1.8vw, 1.3125rem);
          line-height: 1.45;
          letter-spacing: -0.015em;
          color: #181716;
          font-weight: 400;
        }

        .about-prose p:not(.about-lead),
        .about-prose-p {
          margin: 0;
          font-size: 15px;
          line-height: 1.65;
          letter-spacing: -0.005em;
          color: #575552;
        }

        .about-prose-strong {
          color: #181716 !important;
          font-weight: 500;
        }

        /* ── STATS ────────────────────────────────────────────────────── */
        .about-stats-header {
          margin-bottom: 24px;
        }

        .about-stats-list {
          border-top: 1px solid rgba(24, 23, 22, 0.08);
        }

        .about-stat-row {
          display: grid;
          grid-template-columns: minmax(0, 0.36fr) minmax(0, 0.64fr);
          gap: clamp(24px, 5vw, 80px);
          align-items: center;
          padding-block: clamp(22px, 3vw, 34px);
          border-bottom: 1px solid rgba(24, 23, 22, 0.08);
        }

        .about-stat-label {
          font-size: 14.5px;
          color: #6b6966;
          letter-spacing: -0.005em;
        }

        .about-stat-value {
          font-size: clamp(2.35rem, 5vw, 3.85rem);
          font-weight: 400;
          line-height: 1;
          letter-spacing: -0.035em;
          font-variant-numeric: tabular-nums;
          color: #181716;
        }

        /* ── QUOTES CAROUSEL ──────────────────────────────────────────── */
        .about-quotes-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 20px;
        }

        .about-quote-card {
          background: #ffffff;
          border: 1px solid rgba(24, 23, 22, 0.07);
          border-radius: 10px;
          padding: clamp(24px, 3vw, 32px);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 24px;
        }

        .about-quote-text {
          margin: 0;
          font-size: 15.5px;
          line-height: 1.55;
          letter-spacing: -0.01em;
          color: #181716;
        }

        .about-quote-author {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .about-quote-avatar {
          width: 36px;
          height: 36px;
          border-radius: 999px;
          background: #f1efe9;
          color: #181716;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 14px;
          font-weight: 600;
          flex-shrink: 0;
        }

        .about-quote-name {
          font-size: 14px;
          font-weight: 500;
          color: #181716;
        }

        .about-quote-role {
          font-size: 12.5px;
          color: #6b6966;
        }

        .about-quotes-nav {
          display: flex;
          justify-content: flex-end;
          gap: 8px;
          margin-top: 16px;
        }

        .about-circle-btn {
          width: 34px;
          height: 34px;
          border-radius: 999px;
          border: 1px solid rgba(24, 23, 22, 0.12);
          background: #ffffff;
          color: #181716;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background 0.18s ease, border-color 0.18s ease;
        }

        .about-circle-btn:hover {
          background: #f1efe9;
          border-color: rgba(24, 23, 22, 0.25);
        }

        /* ── LIST ROWS (What we do) ───────────────────────────────────── */
        .about-list {
          border-top: 1px solid rgba(24, 23, 22, 0.08);
        }

        .about-list-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding-block: 18px;
          border-bottom: 1px solid rgba(24, 23, 22, 0.08);
          text-decoration: none;
          color: inherit;
          transition: padding-inline 0.2s ease;
        }

        .about-list-row:hover {
          padding-inline: 6px;
        }

        .about-list-title {
          font-size: 16px;
          font-weight: 500;
          letter-spacing: -0.015em;
          color: #181716;
          margin-bottom: 3px;
        }

        .about-list-meta {
          font-size: 13.5px;
          color: #6b6966;
        }

        .about-list-arrow {
          color: #6b6966;
          flex-shrink: 0;
          transition: transform 0.2s ease, color 0.2s ease;
        }

        .about-list-row:hover .about-list-arrow {
          transform: translate(2px, -2px);
          color: #181716;
        }

        /* ── PRINCIPLES GRID ──────────────────────────────────────────── */
        .about-principles-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 32px 40px;
        }

        .about-principle-title {
          margin: 0 0 8px;
          font-size: 15.5px;
          font-weight: 600;
          letter-spacing: -0.015em;
          color: #181716;
        }

        .about-principle-body {
          margin: 0;
          font-size: 14px;
          line-height: 1.6;
          color: #6b6966;
        }

        /* ── BENEFITS LIST ────────────────────────────────────────────── */
        .about-benefits-list {
          border-top: 1px solid rgba(24, 23, 22, 0.08);
        }

        .about-benefit-row {
          padding-block: 20px;
          border-bottom: 1px solid rgba(24, 23, 22, 0.08);
        }

        .about-benefit-title {
          font-size: 15.5px;
          font-weight: 500;
          letter-spacing: -0.01em;
          color: #181716;
          margin-bottom: 4px;
        }

        .about-benefit-body {
          font-size: 14px;
          line-height: 1.55;
          color: #6b6966;
        }

        /* ── LIFE AT HOMEGURU (Centered Stacked Deck) ─────────────────── */
        .about-life-section {
          text-align: center;
          padding-block: clamp(72px, 9vw, 120px);
        }

        .about-life-title {
          margin: 0 0 clamp(36px, 5vw, 56px);
          font-size: clamp(2rem, 3.6vw, 2.75rem);
          font-weight: 500;
          letter-spacing: -0.03em;
          background: linear-gradient(90deg, #e05d44 0%, #d9911e 35%, #3b82f6 70%, #10b981 100%);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          display: inline-block;
        }

        .about-photo-stack {
          position: relative;
          width: min(440px, 88vw);
          height: clamp(260px, 34vw, 340px);
          margin-inline: auto;
          cursor: pointer;
          user-select: none;
        }

        .about-stack-card {
          position: absolute;
          inset: 0;
          border-radius: 4px;
          overflow: hidden;
          box-shadow: 0 18px 44px rgba(24, 23, 22, 0.16);
          transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.35s ease;
          background: #eae7e0;
        }

        .about-photo-stack:hover .about-stack-card.is-front {
          box-shadow: 0 24px 56px rgba(24, 23, 22, 0.22);
        }

        .about-stack-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          display: block;
        }

        /* ── LOGO GRID & CTA ──────────────────────────────────────────── */
        .about-logo-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 12px;
          margin-bottom: 36px;
        }

        .about-logo-box {
          height: 84px;
          border: 1px solid rgba(24, 23, 22, 0.08);
          border-radius: 6px;
          background: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 16px;
        }

        .about-logo-box img {
          max-height: 36px;
          max-width: 100%;
          object-fit: contain;
          filter: grayscale(100%) contrast(1.05);
          opacity: 0.78;
          transition: opacity 0.2s ease, filter 0.2s ease;
        }

        .about-logo-box:hover img {
          filter: grayscale(0%);
          opacity: 1;
        }

        .about-cta-row {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
        }

        .about-btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 12px 24px;
          border-radius: 999px;
          background: #181716;
          color: #ffffff;
          font-size: 14px;
          font-weight: 500;
          text-decoration: none;
          transition: background 0.2s ease, transform 0.2s ease;
        }

        .about-btn-primary:hover {
          background: #33302e;
          transform: translateY(-1px);
        }

        .about-btn-secondary {
          display: inline-flex;
          align-items: center;
          padding: 12px 24px;
          border-radius: 999px;
          border: 1px solid rgba(24, 23, 22, 0.14);
          background: #ffffff;
          color: #181716;
          font-size: 14px;
          font-weight: 500;
          text-decoration: none;
          transition: border-color 0.2s ease, transform 0.2s ease;
        }

        .about-btn-secondary:hover {
          border-color: rgba(24, 23, 22, 0.35);
          transform: translateY(-1px);
        }

        /* ── BACK TO TOP ──────────────────────────────────────────────── */
        .about-back-to-top {
          position: fixed;
          right: 24px;
          bottom: 24px;
          z-index: 40;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 8px 14px;
          border-radius: 999px;
          border: 1px solid rgba(24, 23, 22, 0.1);
          background: rgba(255, 255, 255, 0.92);
          backdrop-filter: blur(8px);
          color: #181716;
          font-size: 12.5px;
          font-weight: 500;
          cursor: pointer;
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.08);
          transition: transform 0.2s ease, background 0.2s ease;
        }

        .about-back-to-top:hover {
          transform: translateY(-2px);
          background: #ffffff;
        }

        /* ── RESPONSIVE ───────────────────────────────────────────────── */
        @media (max-width: 820px) {
          .about-two-col,
          .about-stat-row {
            grid-template-columns: 1fr;
            gap: 16px;
          }

          .about-quotes-grid,
          .about-principles-grid {
            grid-template-columns: 1fr;
          }

          .about-logo-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
      `}</style>
    </div>
  );
}
