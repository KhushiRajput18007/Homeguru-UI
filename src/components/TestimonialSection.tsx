"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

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
          fill={i < count ? "#f47523" : "#e4e1dd"}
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

/* ──────────────────────────────────────────────────────────────
   Video + text story rail (home page)
   Each card = one video review (left) + 1–2 written reviews (right),
   laid out in a horizontally scrollable, snap-aligned rail.
   ────────────────────────────────────────────────────────────── */

// Distribute the 12 written reviews across the 8 video cards (first cards get 2)
const STORY_CARDS = VIDEOS.map((video, i) => ({
  video,
  thumb: VIDEO_THUMBS[i],
  reviews: REVIEWS.filter((_, r) => r % VIDEOS.length === i),
}));

function ReviewerAvatar({ review, size = 32 }: { review: Review; size?: number }) {
  if (review.avatar) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={review.avatar}
        alt=""
        loading="lazy"
        decoding="async"
        style={{ width: size, height: size, borderRadius: "50%", objectFit: "cover", flexShrink: 0 }}
      />
    );
  }
  const initials = review.name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return (
    <span
      aria-hidden="true"
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background: "linear-gradient(135deg, #E07B2A, #231c26)",
        color: "#fff",
        fontFamily: "Matter, sans-serif",
        fontWeight: 700,
        fontSize: size * 0.34,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      {initials}
    </span>
  );
}

function StoryRail({ onPlay }: { onPlay: (v: VideoItem) => void }) {
  const railRef = useRef<HTMLDivElement | null>(null);
  const drag = useRef({ down: false, startX: 0, startScroll: 0, moved: false });
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const updateArrows = () => {
    const el = railRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  useEffect(() => {
    updateArrows();
    window.addEventListener("resize", updateArrows);
    return () => window.removeEventListener("resize", updateArrows);
  }, []);

  const scrollByCard = (dir: 1 | -1) => {
    const el = railRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(".sr-card");
    const step = card ? card.offsetWidth + 16 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  /* Mouse drag-to-scroll (touch devices use native swipe) */
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !railRef.current) return;
    drag.current = { down: true, startX: e.clientX, startScroll: railRef.current.scrollLeft, moved: false };
    railRef.current.classList.add("is-dragging");
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d.down || !railRef.current) return;
    const dx = e.clientX - d.startX;
    if (Math.abs(dx) > 5) d.moved = true;
    railRef.current.scrollLeft = d.startScroll - dx;
  };
  const endDrag = () => {
    drag.current.down = false;
    railRef.current?.classList.remove("is-dragging");
  };
  const handlePlay = (v: VideoItem) => {
    if (drag.current.moved) return; // ignore click that ended a drag
    onPlay(v);
  };

  const arrowBtn = (dir: 1 | -1, enabled: boolean) => (
    <button
      type="button"
      className="sr-arrow"
      aria-label={dir === 1 ? "Next stories" : "Previous stories"}
      disabled={!enabled}
      onClick={() => scrollByCard(dir)}
    >
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path
          d={dir === 1 ? "M6 3l5 5-5 5" : "M10 3L5 8l5 5"}
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );

  return (
    <div className="sr-wrap">
      <div className="sr-top">
        <span className="sr-label">Hear it from them, not us.</span>
        <div className="sr-arrows">
          {arrowBtn(-1, canPrev)}
          {arrowBtn(1, canNext)}
        </div>
      </div>

      <div
        ref={railRef}
        className="sr-rail"
        role="region"
        aria-label="Student, parent and tutor stories. Scroll horizontally."
        tabIndex={0}
        onScroll={updateArrows}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") scrollByCard(1);
          if (e.key === "ArrowLeft") scrollByCard(-1);
        }}
      >
        {STORY_CARDS.map((card, i) => (
          <article key={i} className={`sr-card ${card.reviews.length > 1 ? "sr-card--pair" : ""}`}>
            {/* Video review */}
            <button
              type="button"
              className="sr-video"
              aria-label={`Play video story ${i + 1}`}
              onClick={() => handlePlay(card.video)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={card.thumb} alt="" loading="lazy" decoding="async" draggable={false} />
              <span className="sr-video-shade" aria-hidden="true" />
              <span className="sr-play" aria-hidden="true">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="#111" style={{ marginLeft: 2 }}>
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
              <span className="sr-video-tag">Video story</span>
            </button>

            {/* Written reviews */}
            <div className="sr-texts">
              {card.reviews.map((review) => (
                <figure key={review.name} className="sr-review">
                  <blockquote className="sr-quote">“{review.quote}”</blockquote>
                  <figcaption className="sr-author">
                    <ReviewerAvatar review={review} />
                    <span className="sr-author-meta">
                      <span className="sr-name">{review.name}</span>
                      <span className="sr-role">
                        {review.role} · {review.time}
                      </span>
                    </span>
                  </figcaption>
                </figure>
              ))}
              {card.reviews.length === 1 && (
                <div className="sr-verified">
                  <Stars count={5} />
                  <span>Verified review on Google</span>
                </div>
              )}
            </div>
          </article>
        ))}
      </div>

      <style>{`
        .sr-wrap { display: flex; flex-direction: column; gap: 16px; }
        .sr-top { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
        .sr-label { font-family: Matter, sans-serif; font-size: 13px; font-weight: 600; color: #111; }
        .sr-arrows { display: flex; gap: 8px; }
        .sr-arrow {
          width: 38px; height: 38px; border-radius: 50%;
          border: 1px solid #e4e1dd; background: #fff; color: #231c26;
          display: inline-flex; align-items: center; justify-content: center;
          cursor: pointer; transition: border-color .2s, background .2s, opacity .2s;
        }
        .sr-arrow:hover:not(:disabled) { border-color: #231c26; background: #fff1e6; }
        .sr-arrow:disabled { opacity: .35; cursor: default; }

        .sr-rail {
          display: flex; gap: 16px;
          overflow-x: auto; overflow-y: hidden;
          scroll-snap-type: x mandatory;
          scroll-padding-inline: 2px;
          padding: 4px 2px 18px;
          scrollbar-width: none;
          cursor: grab;
          -webkit-overflow-scrolling: touch;
          outline-offset: 4px;
        }
        .sr-rail::-webkit-scrollbar { display: none; }
        .sr-rail.is-dragging { cursor: grabbing; scroll-snap-type: none; user-select: none; }

        .sr-card {
          scroll-snap-align: start;
          flex: 0 0 auto;
          width: min(520px, 86vw);
          display: grid;
          grid-template-columns: 200px minmax(0, 1fr);
          gap: 14px;
          padding: 10px;
          background: #fff;
          border: 1px solid #e4e1dd;
          border-radius: 18px;
          box-shadow: 0 6px 20px -12px rgba(35, 28, 38, .18);
        }

        .sr-video {
          position: relative; display: block;
          width: 100%; height: 290px;
          border: 0; padding: 0; border-radius: 12px; overflow: hidden;
          background: #0a0a0a; cursor: pointer;
        }
        .sr-video img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform .5s cubic-bezier(.22,1,.36,1); }
        .sr-video:hover img { transform: scale(1.04); }
        .sr-video-shade { position: absolute; inset: 0; background: linear-gradient(to top, rgba(0,0,0,.6) 0%, transparent 55%); pointer-events: none; }
        .sr-play {
          position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);
          width: 46px; height: 46px; border-radius: 50%;
          background: rgba(255,255,255,.94);
          display: flex; align-items: center; justify-content: center;
          box-shadow: 0 4px 20px rgba(0,0,0,.25);
          transition: transform .25s ease;
        }
        .sr-video:hover .sr-play { transform: translate(-50%, -50%) scale(1.08); }
        .sr-video-tag {
          position: absolute; left: 10px; bottom: 10px;
          font-family: Matter, sans-serif; font-size: 11px; font-weight: 600;
          letter-spacing: .04em; text-transform: uppercase; color: #fff;
        }

        .sr-texts { display: flex; flex-direction: column; gap: 12px; min-width: 0; padding: 2px 4px 2px 0; }
        .sr-review { margin: 0; display: flex; flex-direction: column; gap: 10px; }
        .sr-quote {
          margin: 0;
          background: #f4f3f1;
          border-radius: 6px;
          padding: 10px 12px;
          font-family: Matter, sans-serif; font-size: 13px; line-height: 1.5;
          color: #3f3a42;
          display: -webkit-box; -webkit-box-orient: vertical;
          -webkit-line-clamp: 9; overflow: hidden;
        }
        .sr-card--pair .sr-quote { -webkit-line-clamp: 4; }
        .sr-author { display: flex; align-items: center; gap: 10px; padding-inline: 2px; }
        .sr-author-meta { display: flex; flex-direction: column; min-width: 0; }
        .sr-name { font-family: Matter, sans-serif; font-size: 13px; font-weight: 600; color: #111; line-height: 1.3; }
        .sr-role { font-family: Matter, sans-serif; font-size: 11.5px; color: #9a949d; line-height: 1.35; }
        .sr-verified {
          margin-top: auto;
          display: inline-flex; align-items: center; gap: 8px;
          font-family: Matter, sans-serif; font-size: 11.5px; color: #8c8591;
        }

        @media (max-width: 560px) {
          .sr-card { width: 86vw; grid-template-columns: 42% minmax(0, 1fr); gap: 10px; padding: 8px; }
          .sr-video { height: 250px; }
          .sr-quote { font-size: 12.5px; padding: 9px 10px; -webkit-line-clamp: 8; }
          .sr-card--pair .sr-quote { -webkit-line-clamp: 3; }
          .sr-arrows { display: none; }
        }
        @media (prefers-reduced-motion: reduce) {
          .sr-video img, .sr-play { transition: none; }
        }
      `}</style>
    </div>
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
            style={{ background: "#fff1e6", border: "1px solid #FDDCBB" }}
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

      {showVideos && <StoryRail onPlay={setActiveVideo} />}

      {/* 3D Stacked Review Carousel (used on pages without the video+text rail) */}
      {!showVideos && (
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
                    <img loading="lazy" decoding="async"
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
      )}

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
