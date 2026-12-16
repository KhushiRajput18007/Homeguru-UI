"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { AnimatePresence, motion } from "framer-motion";
import { FollowerPointerCard } from "./FollowingPointer";

function FlipWords({
  words,
  duration = 3000,
  className = "",
}: {
  words: string[];
  duration?: number;
  className?: string;
}) {
  const [currentWord, setCurrentWord] = useState(words[0]);
  const [isAnimating, setIsAnimating] = useState(false);

  const startAnimation = useCallback(() => {
    const word = words[words.indexOf(currentWord) + 1] || words[0];
    setCurrentWord(word);
    setIsAnimating(true);
  }, [currentWord, words]);

  useEffect(() => {
    if (!isAnimating) {
      const timer = setTimeout(() => {
        startAnimation();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [isAnimating, duration, startAnimation]);

  return (
    <AnimatePresence onExitComplete={() => setIsAnimating(false)}>
      <motion.span
        key={currentWord}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 10 }}
        exit={{
          opacity: 0,
          y: -20,
          filter: "blur(4px)",
          position: "absolute",
        }}
        className={`inline-block relative ${className}`}
        style={{ color: "#231c26", marginLeft: "0.25em" }}
      >
        {currentWord}
      </motion.span>
    </AnimatePresence>
  );
}

function ShimmerImage({ src, alt }: { src: string; alt: string }) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (imgRef.current?.complete) {
      setLoaded(true);
    }
  }, []);

  return (
    <div style={{ position: "relative", width: "100%" }}>
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(90deg, #ececec 25%, #ddd 37%, #ececec 63%)",
          backgroundSize: "400% 100%",
          animation: loaded ? "none" : "hg-shimmer 1.4s ease infinite",
          opacity: loaded ? 0 : 1,
          transition: "opacity 0.3s ease",
          borderRadius: "inherit",
          pointerEvents: "none",
        }}
      />
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        fetchPriority="high"
        loading="eager"
        decoding="async"
        onLoad={() => setLoaded(true)}
        style={{
          display: "block",
          width: "100%",
          height: "auto",
          opacity: 1,
        }}
      />
    </div>
  );
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

const STUDENT_AVATARS = [
  "https://img.freepik.com/free-photo/portrait-young-indian-girl_23-2150913044.jpg",
  "https://img.freepik.com/free-photo/young-bearded-man-with-striped-shirt_273609-5677.jpg",
  "https://img.freepik.com/free-photo/portrait-smiling-young-woman_23-2149155767.jpg",
  "https://img.freepik.com/free-photo/close-up-portrait-young-indian-man-with-beard_155003-21680.jpg",
];

export default function HeroNew() {
  const unusedRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const h1Ref = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const btnsRef = useRef<HTMLDivElement>(null);
  const desktopRef = useRef<HTMLDivElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);
  const currentRotRef = useRef(18);

  const words = ["Maths", "Coding", "Music", "Science", "English", "Chess"];

  useEffect(() => {
    let rafId: number;
    let targetRot = 18;
    let targetScale = 0.88;
    let targetOpacity = 0.5;
    let targetY = 40;
    let curScale = 0.88;
    let curOpacity = 0.5;
    let curY = 40;

    const onScroll = () => {
      const progress = Math.min(window.scrollY / 650, 1);
      targetRot = lerp(18, 0, progress);
      targetScale = lerp(0.88, 1, progress);
      targetOpacity = lerp(0.5, 1, progress);
      targetY = lerp(40, 0, progress);
    };

    const tick = () => {
      currentRotRef.current = lerp(currentRotRef.current, targetRot, 0.07);
      curScale = lerp(curScale, targetScale, 0.07);
      curOpacity = lerp(curOpacity, targetOpacity, 0.07);
      curY = lerp(curY, targetY, 0.07);

      if (desktopRef.current) {
        const transform = `perspective(1200px) rotateX(${currentRotRef.current.toFixed(3)}deg) scale(${curScale.toFixed(4)}) translateY(${curY.toFixed(2)}px)`;
        const opacity = curOpacity.toFixed(3);
        const shadowY = lerp(20, 80, 1 - currentRotRef.current / 18);
        const shadowSpread = lerp(-10, -20, 1 - currentRotRef.current / 18);
        const boxShadow = `0 ${shadowY.toFixed(0)}px ${(shadowY * 1.6).toFixed(0)}px ${shadowSpread.toFixed(0)}px rgba(0,0,0,0.28), 0 0 0 1px rgba(255,255,255,0.05)`;

        desktopRef.current.style.transform = transform;
        desktopRef.current.style.opacity = opacity;
        desktopRef.current.style.boxShadow = boxShadow;

        if (phoneRef.current) {
          phoneRef.current.style.transform = transform;
          phoneRef.current.style.opacity = opacity;
          phoneRef.current.style.boxShadow = boxShadow;
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    rafId = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    if (unusedRef.current) {
      tl.from(unusedRef.current, { opacity: 0, scale: 0.5, y: 10, duration: 1, delay: 0.2 });
    }
    tl.from(badgeRef.current, { opacity: 0, y: 20, duration: 0.8 }, "-=0.6")
      .from(h1Ref.current, { opacity: 0, y: 30, duration: 1 }, "-=0.5")
      .from(descRef.current, { opacity: 0, y: 20, duration: 0.8 }, "-=0.6")
      .from(btnsRef.current, { opacity: 0, scale: 0.95, y: 10, duration: 0.7 }, "-=0.4");

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section
      style={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        paddingTop: "clamp(110px, 20vw, 180px)",
        paddingBottom: "clamp(40px, 6vw, 80px)",
        overflow: "visible",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "35%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "min(600px, 80vw)",
          height: "min(400px, 50vw)",
          background: "radial-gradient(ellipse, #A5BBFC 0%, #D5E2FF 40%, transparent 70%)",
          opacity: 0.35,
          filter: "blur(100px)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          width: "90%",
          maxWidth: "800px",
          margin: "0 auto",
          position: "relative",
          zIndex: 10,
        }}
      >
        <div
          ref={badgeRef}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            border: "1px solid rgba(91, 71, 214,0.2)",
            background: "#fdf1d8",
            borderRadius: 999,
            padding: "7px 16px",
            marginBottom: 28,
          }}
        >
          <div
            style={{
              width: 18,
              height: 18,
              borderRadius: "50%",
              background: "#231c26",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
              fontSize: 9,
              fontWeight: 700,
            }}
          >
            ✦
          </div>
          <p
            className="font-matter"
            style={{
              fontSize: 11,
              fontWeight: 500,
              color: "#92400E",
              whiteSpace: "nowrap",
              margin: 0,
            }}
          >
            India&apos;s <span style={{ color: "#111", fontWeight: 700 }}>#1</span> One-on-One Learning Platform
          </p>
        </div>

        <h1
          ref={h1Ref}
          className="font-season-mix"
          style={{
            fontSize: "clamp(32px, 7.5vw, 72px)",
            textAlign: "center",
            lineHeight: 1.12,
            letterSpacing: "-0.025em",
            color: "#111",
            margin: "0 0 16px",
          }}
        >
          <span style={{ display: "block" }}>
            Learn
            <FlipWords words={words} duration={2500} />
          </span>
          <span style={{ display: "block" }}>
            1 <span style={{ color: "#231c26" }}>on</span> 1 With the Right Tutor.
          </span>
        </h1>

        <p
          ref={descRef}
          className="font-matter"
          style={{
            fontSize: "clamp(13px, 2.2vw, 20px)",
            textAlign: "center",
            lineHeight: 1.6,
            color: "#888",
            maxWidth: 500,
            margin: "0 auto 32px",
            padding: "0 12px",
          }}
        >
          Personalised global learning platform for every age, every skill.
        </p>

        <div
          ref={btnsRef}
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 12,
            justifyContent: "center",
            marginBottom: 28,
          }}
        >
          <a href="/find-tutor" style={{ textDecoration: "none" }}>
            <button
              className="font-matter"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                padding: "14px 28px",
                borderRadius: 999,
                border: "none",
                background: "#231c26",
                color: "#fff",
                fontSize: "clamp(13px, 2vw, 15px)",
                fontWeight: 700,
                cursor: "pointer",
                boxShadow: "0 4px 20px rgba(91, 71, 214,0.35)",
                whiteSpace: "nowrap",
              }}
            >
              Find Your Tutor{" "}
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M2.5 8H13.5M13.5 8L8 2.5M13.5 8L8 13.5"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </a>
          <a href="/become-a-tutor" style={{ textDecoration: "none" }}>
            <button
              className="font-matter"
              style={{
                display: "inline-flex",
                alignItems: "center",
                padding: "14px 28px",
                borderRadius: 999,
                border: "1px solid #E0E0E0",
                background: "#fff",
                color: "#1d1d1f",
                fontSize: "clamp(13px, 2vw, 15px)",
                fontWeight: 600,
                cursor: "pointer",
                whiteSpace: "nowrap",
              }}
            >
              Become a Tutor
            </button>
          </a>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 10,
            flexWrap: "wrap",
          }}
        >
          <div style={{ display: "flex", alignItems: "center" }}>
            {STUDENT_AVATARS.map((src, idx) => (
              <img
                key={idx}
                src={src}
                alt="HomeGuru student"
                width={28}
                height={28}
                loading="lazy"
                decoding="async"
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: "50%",
                  border: "2px solid white",
                  objectFit: "cover",
                  position: "relative",
                  zIndex: 4 - idx,
                  marginRight: idx < 3 ? -8 : 0,
                }}
              />
            ))}
          </div>
          <p
            className="font-matter"
            style={{ fontSize: 13, color: "#888", fontWeight: 500, margin: 0 }}
          >
            Loved by <span style={{ fontWeight: 700, color: "#555" }}>30,000+</span> students
          </p>
        </div>
      </div>

      <div
        style={{
          width: "100%",
          display: "flex",
          justifyContent: "center",
          paddingTop: "clamp(32px, 6vw, 80px)",
          perspective: "1200px",
          perspectiveOrigin: "50% 0%",
        }}
      >
        <div
          className="hero-devices"
          style={{
            width: "90%",
            maxWidth: "960px",
            display: "flex",
            alignItems: "flex-end",
            gap: "20px",
            justifyContent: "center",
          }}
        >
          <div style={{ flex: "1 1 0", minWidth: 0 }}>
            <FollowerPointerCard title="Homeguru Student Dashboard">
              <div
                ref={desktopRef}
                style={{
                  position: "relative",
                  width: "100%",
                  borderRadius: "16px",
                  overflow: "visible",
                  boxShadow: "0 40px 80px -20px rgba(0,0,0,0.35), 0 0 0 1px rgba(255,255,255,0.06)",
                  background: "#e4e1dd",
                  transform: "perspective(1200px) rotateX(18deg)",
                  transformOrigin: "50% 0%",
                  willChange: "transform",
                }}
              >
                <div style={{ borderRadius: "16px", overflow: "hidden" }}>
                  <ShimmerImage src="/desktop.webp" alt="Homeguru Student Dashboard" />
                </div>
              </div>
            </FollowerPointerCard>
          </div>

          <div className="hero-phone" style={{ flex: "0 0 180px" }}>
            <FollowerPointerCard title="HomeGuru Mobile App">
              <div
                ref={phoneRef}
                style={{
                  position: "relative",
                  width: "100%",
                  borderRadius: "28px",
                  overflow: "visible",
                  boxShadow: "0 40px 80px -20px rgba(0,0,0,0.35), 0 0 0 1px rgba(255,255,255,0.06)",
                  background: "#e4e1dd",
                  transform: "perspective(1200px) rotateX(18deg)",
                  transformOrigin: "50% 0%",
                  willChange: "transform",
                }}
              >
                <div style={{ borderRadius: "28px", overflow: "hidden" }}>
                  <ShimmerImage src="/phone.webp" alt="HomeGuru Mobile App" />
                </div>
              </div>
            </FollowerPointerCard>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes hg-shimmer {
          0% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .hero-devices { gap: 20px; }
        .hero-phone { flex: 0 0 160px; }
        @media (max-width: 768px) {
          .hero-devices { gap: 14px !important; }
          .hero-phone { flex: 0 0 100px !important; display: none !important; }
        }
      `}</style>
    </section>
  );
}
