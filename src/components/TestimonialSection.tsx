"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import DraggableMarquee from "./DraggableMarquee";

interface Review {
  quote: string;
  name: string;
  role: string;
  avatar: string;
  stars: number;
  time: string;
}

interface VideoItem {
  src: string;
  isShort: boolean;
}

const REVIEWS: Review[] = [
  {
    quote:
      "I scored 94% in class 12th and I would be forever grateful to HomeGuru for helping me build such a strong foundation. HomeGuru provides one of the best tutors I have met as a student.",
    name: "Ronak Vaishya",
    role: "Student",
    avatar: "",
    stars: 5,
    time: "4 months ago",
  },
  {
    quote:
      "Very Happy with HomeGuru Tutor, platform and councillor. Choosing an offline tutor in Bangalore was very difficult. But when I found HomeGuru I could get tutors for all the subjects in one single place. I can see progressive changes in my son.",
    name: "Bhagyashri T.",
    role: "Parent",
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
    avatar: "",
    stars: 5,
    time: "4 months ago",
  },
  {
    quote:
      "I've had a wonderful experience teaching on HomeGuru. The platform is thoughtfully designed to connect passionate educators with students who are genuinely eager to learn. It offers flexibility in scheduling sessions and a transparent system for payment.",
    name: "Jigeesha Kadam",
    role: "Tutor",
    avatar: "",
    stars: 5,
    time: "a year ago",
  },
  {
    quote:
      "Currently I'm in tenth grade and was facing difficulties in science and maths. Through HomeGuru I took 1 demo class and amazing — taking 1-1 online classes from HomeGuru I improved so much.",
    name: "Fahad Khan",
    role: "Student",
    avatar: "",
    stars: 5,
    time: "4 months ago",
  },
  {
    quote:
      "HomeGuru has actually brought so much confidence in me. After joining as a student, tutors helped me in maths through 1 to 1 online sessions. Thanks to them I gained so much confidence and improvement.",
    name: "Kajal Sharma",
    role: "Student",
    avatar: "",
    stars: 5,
    time: "4 months ago",
  },
  {
    quote:
      "As a Mathematics and Science teacher for Grades 9 to 12, my experience with HomeGuru has been extremely positive. The platform provides a seamless interface for online teaching and helps me connect with eager students.",
    name: "Shilp Joshi",
    role: "Tutor",
    avatar: "",
    stars: 5,
    time: "a year ago",
  },
  {
    quote:
      "I found HomeGuru through an ad and decided to give it a try. This trial was worth every penny. I found the best tutor for my child on this app and there's no going back.",
    name: "Seema Vaishya",
    role: "Parent",
    avatar: "",
    stars: 5,
    time: "4 months ago",
  },
  {
    quote:
      "HomeGuru has been a game changer for me. As a HomeGuru tutor, I can say it is the best platform if you want to earn by just sitting at the comfort of your home.",
    name: "Subhash Ratnakar",
    role: "Tutor",
    avatar: "",
    stars: 4,
    time: "4 months ago",
  },
  {
    quote:
      "It's an amazing tutoring platform with top class faculty for science. I enrolled my daughter and the tutor helped her achieve wonderful improvements in her subject knowledge.",
    name: "Gauri Singh",
    role: "Parent",
    avatar: "",
    stars: 4,
    time: "4 months ago",
  },
  {
    quote:
      "I have been studying at HomeGuru since two years and I am glad that I'm a part of it! Best tutors and very knowledgeable! Excellent tutoring with top quality resources.",
    name: "Pikaso Pepe",
    role: "Student",
    avatar: "",
    stars: 5,
    time: "4 months ago",
  },
  {
    quote:
      "HomeGuru provides excellent teachers based on your need. The counsellor provides demos with the teacher until we are satisfied and also takes feedback time to time. If a teacher is not teaching good they immediately provide other teachers.",
    name: "Deepika Srivastava",
    role: "Parent",
    avatar:
      "https://lh3.googleusercontent.com/a-/ALV-UjVLO4nA3jY3XUr8cvM08bCaBTEfX55Of02YH5oFgd2bb61GxPIJpg=s56-c-rp-mo-br100",
    stars: 5,
    time: "a year ago",
  },
];

const VIDEOS: VideoItem[] = [
  { src: "https://www.youtube.com/embed/2OkyTuxR5Rs", isShort: true },
  { src: "https://www.youtube.com/embed/CN1-XTHTIuk", isShort: false },
  { src: "https://www.youtube.com/embed/8_En7qWu-Uo", isShort: false },
  { src: "https://www.youtube.com/embed/9kzNC32RVvs", isShort: true },
  { src: "https://www.youtube.com/embed/M_kyoLUPpSc", isShort: true },
  { src: "https://www.youtube.com/embed/H_fLfDc5qdU", isShort: false },
  { src: "https://www.youtube.com/embed/9q-NhdG0Os0", isShort: false },
  { src: "https://www.youtube.com/embed/N8MmXMqZlDo", isShort: false },
];

const VIDEO_THUMBS = VIDEOS.map(
  (v) => `https://img.youtube.com/vi/${v.src.split("/embed/")[1]}/hqdefault.jpg`
);

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill={i < count ? "#231c26" : "#e4e1dd"}
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

function GoogleIcon() {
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

function VideoModal({ v, onClose }: { v: VideoItem; onClose: () => void }) {
  const maxWidth = v.isShort ? "380px" : "860px";
  const paddingBottom = v.isShort ? "177.78%" : "56.25%";

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  return createPortal(
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 99999,
        background: "rgba(0,0,0,0.88)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
      }}
    >
      <button
        onClick={onClose}
        style={{
          position: "fixed",
          top: "20px",
          right: "24px",
          width: "36px",
          height: "36px",
          borderRadius: "50%",
          background: "rgba(255,255,255,0.1)",
          border: "1px solid rgba(255,255,255,0.25)",
          color: "#fff",
          fontSize: "18px",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 100000,
          lineHeight: 1,
        }}
      >
        ✕
      </button>
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          position: "relative",
          width: "100%",
          maxWidth,
          borderRadius: "16px",
          overflow: "hidden",
          background: "#000",
          boxShadow: "0 24px 60px rgba(0,0,0,0.7)",
        }}
      >
        <div style={{ position: "relative", paddingBottom, height: 0 }}>
          <iframe
            src={`${v.src}?autoplay=1&rel=0&modestbranding=1`}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              border: "none",
            }}
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>
    </div>,
    document.body
  );
}

export default function TestimonialSection({
  showVideos = false,
}: {
  showVideos?: boolean;
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 640);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const total = REVIEWS.length;
  const getOffset = (idx: number) => {
    let diff = idx - activeIdx;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };
  const goPrev = () => setActiveIdx((prev) => (prev - 1 + total) % total);
  const goNext = () => setActiveIdx((prev) => (prev + 1) % total);

  return (
    <section className="flex flex-col gap-12 w-full">
      {showVideos && (
        <div className="flex flex-col items-center text-center gap-4">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full"
            style={{ background: "#fdf1d8", border: "1px solid #FDDCBB" }}
          >
            <Stars count={5} />
            <span className="font-matter text-xs font-semibold text-orange-500">4.6 / 5 on Google</span>
          </div>
          <h2 className="font-season-mix text-3xl md:text-[44px] text-black leading-[1.1] tracking-tight">
            Real Stories, Real Results
          </h2>
          <p className="font-matter text-gray-400 text-base max-w-md">
            Verified reviews from students, parents and tutors on Google.
          </p>
        </div>
      )}

      {showVideos && (
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span
              style={{
                fontFamily: "Matter, sans-serif",
                fontSize: "13px",
                fontWeight: 600,
                color: "#111",
              }}
            >
              Hear it from them, not us.
            </span>
            <span
              style={{
                fontFamily: "Matter, sans-serif",
                fontSize: "12px",
                color: "#C4C4C4",
              }}
            >
              real stories
            </span>
          </div>

          <DraggableMarquee
            speed={0.6}
            gapClassName="gap-4"
            className="py-2"
            items={VIDEOS.map((_, idx) => ({
              id: idx,
              src: VIDEO_THUMBS[idx],
              alt: `Video ${idx + 1}`,
            }))}
            renderItem={(_, originalIndex) => {
              const video = VIDEOS[originalIndex % VIDEOS.length];
              return (
                <div
                  onClick={() => setActiveVideo(video)}
                  style={{
                    position: "relative",
                    width: "180px",
                    height: "240px",
                    borderRadius: "20px",
                    overflow: "hidden",
                    cursor: "pointer",
                    flexShrink: 0,
                    background: "#0a0a0a",
                    boxShadow: "0 4px 16px rgba(0,0,0,0.1)",
                  }}
                >
                  <img
                    src={VIDEO_THUMBS[originalIndex % VIDEOS.length]}
                    alt={`Video ${(originalIndex % VIDEOS.length) + 1}`}
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                    draggable={false}
                  />
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: "linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 55%)",
                      pointerEvents: "none",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      top: "50%",
                      left: "50%",
                      transform: "translate(-50%,-50%)",
                      width: "42px",
                      height: "42px",
                      borderRadius: "50%",
                      background: "rgba(255,255,255,0.92)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
                      pointerEvents: "none",
                    }}
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="#111" style={{ marginLeft: "2px" }}>
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              );
            }}
          />
        </div>
      )}

      {/* 3D Stacked Review Carousel (matching /teach, responsive on mobile) */}
      <div
        style={{
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          overflow: "hidden",
          userSelect: "none",
        }}
        onTouchStart={(e) => setTouchStartX(e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchStartX === null) return;
          const dx = e.changedTouches[0].clientX - touchStartX;
          if (dx > 40) goPrev();
          else if (dx < -40) goNext();
          setTouchStartX(null);
        }}
      >
        <div
          style={{
            position: "relative",
            width: "100%",
            maxWidth: "1400px",
            height: isMobile ? "380px" : "440px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {REVIEWS.map((review, idx) => {
            const offset = getOffset(idx);
            const abs = Math.abs(offset);
            const isCenter = offset === 0;
            const isAdjacent = abs === 1;
            const isOuter = abs === 2;
            const isVisible = isMobile ? abs <= 1 : abs <= 2;

            const adjDist = isMobile ? 160 : 220;
            const outDist = isMobile ? 280 : 390;

            const tx =
              offset === 0
                ? 0
                : offset === -1
                ? -adjDist
                : offset === 1
                ? adjDist
                : offset === -2
                ? -outDist
                : offset === 2
                ? outDist
                : offset < 0
                ? -(outDist + 90)
                : outDist + 90;
            const scale = isCenter ? 1 : isAdjacent ? 0.88 : isOuter ? 0.76 : 0.65;
            const zIndex = isCenter ? 30 : isAdjacent ? 20 : isOuter ? 10 : 0;
            const opacity = isCenter ? 1 : isAdjacent ? (isMobile ? 0.45 : 1) : isOuter ? (isMobile ? 0 : 0.55) : 0;
            const filter = isOuter || (isMobile && isAdjacent) ? "blur(1px)" : "none";
            const boxShadow = isCenter
              ? "0 20px 60px -10px rgba(0,0,0,0.10), 0 4px 16px -2px rgba(0,0,0,0.04)"
              : isAdjacent
              ? "0 10px 30px -8px rgba(0,0,0,0.07)"
              : "0 4px 16px -4px rgba(0,0,0,0.04)";

            const initials = review.name
              .split(" ")
              .map((part) => part[0])
              .join("")
              .slice(0, 2)
              .toUpperCase();

            return (
              <div
                key={review.name + idx}
                onClick={() => {
                  if (!isCenter && isVisible) setActiveIdx(idx);
                }}
                style={{
                  position: "absolute",
                  width: isMobile ? "min(290px, calc(100vw - 56px))" : "300px",
                  height: isMobile ? "340px" : "380px",
                  background: "#fff",
                  borderRadius: "24px",
                  border: "1px solid #e4e1dd",
                  padding: isMobile ? "24px 20px 20px" : "32px 28px 28px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  transform: `translateX(${tx}px) scale(${scale})`,
                  zIndex,
                  opacity,
                  filter,
                  boxShadow,
                  transition: "all 0.5s cubic-bezier(0.22,1,0.36,1)",
                  cursor: isCenter ? "default" : "pointer",
                  pointerEvents: isVisible ? "auto" : "none",
                }}
              >
                <p
                  style={{
                    fontFamily: "Matter, sans-serif",
                    fontSize: isCenter ? (isMobile ? "15px" : "16px") : "14px",
                    lineHeight: 1.6,
                    letterSpacing: "-0.01em",
                    color: isCenter ? "#111" : "#888",
                    fontWeight: 400,
                    margin: 0,
                    overflow: "hidden",
                    display: "-webkit-box",
                    WebkitLineClamp: isCenter ? 9 : 8,
                    WebkitBoxOrient: "vertical",
                  }}
                >
                  {review.quote}
                </p>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    paddingTop: "20px",
                    borderTop: "1px solid #e4e1dd",
                  }}
                >
                  {review.avatar ? (
                    <img
                      src={review.avatar}
                      alt={review.name}
                      style={{
                        width: "40px",
                        height: "40px",
                        borderRadius: "50%",
                        objectFit: "cover",
                        flexShrink: 0,
                      }}
                    />
                  ) : (
                    <div
                      style={{
                        width: "40px",
                        height: "40px",
                        borderRadius: "50%",
                        background: "linear-gradient(135deg, #E07B2A, #231c26)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "Matter, sans-serif",
                          fontWeight: 700,
                          fontSize: "12px",
                          color: "#fff",
                        }}
                      >
                        {initials}
                      </span>
                    </div>
                  )}
                  <div style={{ display: "flex", flexDirection: "column" }}>
                    <span
                      style={{
                        fontFamily: "Matter, sans-serif",
                        fontSize: "13.5px",
                        fontWeight: 600,
                        color: "#111",
                        lineHeight: 1.3,
                      }}
                    >
                      {review.name}
                    </span>
                    <span
                      style={{
                        fontFamily: "Matter, sans-serif",
                        fontSize: "12px",
                        fontWeight: 400,
                        color: "#BBBBBB",
                        lineHeight: 1.4,
                        marginTop: "1px",
                      }}
                    >
                      {review.role} · {review.time}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Pagination Dots */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "10px",
            marginTop: "24px",
            alignItems: "center",
            paddingInline: "16px",
          }}
        >
          {REVIEWS.map((r, idx) => (
            <button
              key={r.name + idx}
              aria-label={`Show review by ${r.name}`}
              onClick={() => setActiveIdx(idx)}
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: idx === activeIdx ? "#111" : "#D1D1D1",
                border: "none",
                padding: 0,
                cursor: "pointer",
                transition: "background 0.3s ease",
                flexShrink: 0,
              }}
            />
          ))}
        </div>
      </div>

      <div className="flex justify-center">
        <a
          href="https://maps.app.goo.gl/5CL2xmRbKaGU1Uyy5"
          target="_blank"
          rel="noopener noreferrer"
          className="font-matter"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            padding: "10px 24px",
            borderRadius: "999px",
            background: "#fff",
            border: "1px solid #e4e1dd",
            fontSize: "13px",
            fontWeight: 500,
            color: "#555",
            textDecoration: "none",
            transition: "all 0.2s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = "#231c26";
            e.currentTarget.style.color = "#231c26";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = "#e4e1dd";
            e.currentTarget.style.color = "#555";
          }}
        >
          <GoogleIcon />
          Review us on Google →
        </a>
      </div>

      {activeVideo && <VideoModal v={activeVideo} onClose={() => setActiveVideo(null)} />}
    </section>
  );
}
