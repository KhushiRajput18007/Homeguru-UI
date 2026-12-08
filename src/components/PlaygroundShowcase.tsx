"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { FollowerPointerCard } from "./FollowingPointer";

function PointerArrow(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      stroke="currentColor"
      fill="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 16 16"
      height="1em"
      width="1em"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="M14.082 2.182a.5.5 0 0 1 .103.557L8.528 15.467a.5.5 0 0 1-.917-.007L5.57 10.694.803 8.652a.5.5 0 0 1-.006-.916l12.728-5.657a.5.5 0 0 1 .556.103z" />
    </svg>
  );
}

function PointerHighlight({
  children,
  rectangleClassName = "",
  pointerClassName = "",
  containerClassName = "",
}: {
  children: React.ReactNode;
  rectangleClassName?: string;
  pointerClassName?: string;
  containerClassName?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const el = containerRef.current;
    if (el) {
      const { width, height } = el.getBoundingClientRect();
      setDimensions({ width, height });
    }
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        setDimensions({ width, height });
      }
    });
    if (el) observer.observe(el);
    return () => {
      if (el) observer.unobserve(el);
    };
  }, []);

  return (
    <div ref={containerRef} className={`relative w-fit ${containerClassName}`}>
      {children}
      {dimensions.width > 0 && dimensions.height > 0 && (
        <motion.div
          className="pointer-events-none absolute inset-0 z-0"
          initial={{ opacity: 0, scale: 0.95, originX: 0, originY: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <motion.div
            className={`absolute inset-0 border border-neutral-800 ${rectangleClassName}`}
            initial={{ width: 0, height: 0 }}
            whileInView={{ width: dimensions.width, height: dimensions.height }}
            transition={{ duration: 1, ease: "easeInOut" }}
          />
          <motion.div
            className="pointer-events-none absolute"
            initial={{ opacity: 0 }}
            whileInView={{
              opacity: 1,
              x: dimensions.width + 4,
              y: dimensions.height + 4,
            }}
            style={{ rotate: -90 }}
            transition={{
              opacity: { duration: 0.1, ease: "easeInOut" },
              duration: 1,
              ease: "easeInOut",
            }}
          >
            <PointerArrow className={`h-5 w-5 text-blue-500 ${pointerClassName}`} />
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}

interface TopicItem {
  name: string;
  subject: string;
  color: string;
}

const SHOWCASE_TOPICS: Record<string, { row1: TopicItem[]; row2: TopicItem[] }> = {
  Academic: {
    row1: [
      { name: "Calculus & Derivatives", subject: "Maths", color: "#6366F1" },
      { name: "Organic Chemistry", subject: "Chemistry", color: "#10B981" },
      { name: "Thermodynamics", subject: "Physics", color: "#5B47D6" },
      { name: "Cell Biology & Genetics", subject: "Biology", color: "#22C55E" },
      { name: "Indian Freedom Movement", subject: "History", color: "#A855F7" },
      { name: "Linear Algebra", subject: "Maths", color: "#6366F1" },
      { name: "Climate & Weather Systems", subject: "Geography", color: "#14B8A6" },
    ],
    row2: [
      { name: "Probability & Statistics", subject: "Maths", color: "#8B5CF6" },
      { name: "Demand & Supply Analysis", subject: "Economics", color: "#F59E0B" },
      { name: "Double Entry Bookkeeping", subject: "Accountancy", color: "#EF4444" },
      { name: "Data Structures & Algorithms", subject: "CS", color: "#6366F1" },
      { name: "The Indian Constitution", subject: "Pol. Sci.", color: "#8B5CF6" },
      { name: "Periodic Table & Bonding", subject: "Chemistry", color: "#10B981" },
      { name: "Electromagnetic Waves", subject: "Physics", color: "#5B47D6" },
    ],
  },
  "Coding & AI": {
    row1: [
      { name: "Python for Beginners", subject: "Python", color: "#5B47D6" },
      { name: "React & Component Design", subject: "JavaScript", color: "#EAB308" },
      { name: "Neural Networks from Scratch", subject: "ML", color: "#8B5CF6" },
      { name: "SQL Joins & Queries", subject: "Databases", color: "#F59E0B" },
      { name: "REST API Development", subject: "Backend", color: "#5B47D6" },
      { name: "Git & Version Control", subject: "DevOps", color: "#EF4444" },
    ],
    row2: [
      { name: "Object-Oriented Programming", subject: "Java", color: "#EF4444" },
      { name: "Pandas & Data Wrangling", subject: "Data Sci.", color: "#6366F1" },
      { name: "CSS Grid & Flexbox", subject: "Frontend", color: "#06B6D4" },
      { name: "TensorFlow & Keras", subject: "Deep Learning", color: "#A855F7" },
      { name: "Flutter Mobile Apps", subject: "App Dev", color: "#10B981" },
      { name: "Linux & Shell Scripting", subject: "Sysadmin", color: "#5B47D6" },
    ],
  },
  "Music & Dance": {
    row1: [
      { name: "Fingerstyle Guitar", subject: "Guitar", color: "#5B47D6" },
      { name: "Sight Reading & Scales", subject: "Piano", color: "#6366F1" },
      { name: "Raga Fundamentals", subject: "Vocal", color: "#EC4899" },
      { name: "Bowing Techniques", subject: "Violin", color: "#8B5CF6" },
      { name: "Rhythm & Beat Patterns", subject: "Drums", color: "#EF4444" },
      { name: "Taal & Composition", subject: "Tabla", color: "#F59E0B" },
    ],
    row2: [
      { name: "Adavus & Mudras", subject: "Bharatanatyam", color: "#D946EF" },
      { name: "Kathak Tatkaar", subject: "Kathak", color: "#EC4899" },
      { name: "Popping & Locking", subject: "Hip Hop", color: "#5B47D6" },
      { name: "Ableton & FL Studio", subject: "Production", color: "#14B8A6" },
      { name: "Carnatic Notation", subject: "Flute", color: "#10B981" },
      { name: "Sargam & Alankaar", subject: "Classical", color: "#A855F7" },
    ],
  },
  Languages: {
    row1: [
      { name: "IELTS Writing Task 2", subject: "English", color: "#5B47D6" },
      { name: "Hindi Vyakaran & Sahitya", subject: "Hindi", color: "#5B47D6" },
      { name: "French Conversational A2", subject: "French", color: "#EF4444" },
      { name: "Spanish Verb Conjugation", subject: "Spanish", color: "#F59E0B" },
      { name: "German Grammar B1", subject: "German", color: "#6366F1" },
      { name: "JLPT N5 Kanji", subject: "Japanese", color: "#EC4899" },
    ],
    row2: [
      { name: "HSK Level 3 Vocabulary", subject: "Mandarin", color: "#EF4444" },
      { name: "Hangul & Basic Sentences", subject: "Korean", color: "#8B5CF6" },
      { name: "Sanskrit Shloka Reading", subject: "Sanskrit", color: "#F59E0B" },
      { name: "Arabic Script & Basics", subject: "Arabic", color: "#10B981" },
      { name: "Tamil Prose & Poetry", subject: "Tamil", color: "#D946EF" },
      { name: "Business English Speaking", subject: "English", color: "#5B47D6" },
    ],
  },
  Exams: {
    row1: [
      { name: "JEE Coordinate Geometry", subject: "JEE", color: "#6366F1" },
      { name: "NEET Human Physiology", subject: "NEET", color: "#10B981" },
      { name: "UPSC Modern History", subject: "UPSC", color: "#F59E0B" },
      { name: "CAT Quantitative Aptitude", subject: "CAT", color: "#5B47D6" },
      { name: "CLAT Legal Reasoning", subject: "CLAT", color: "#8B5CF6" },
      { name: "SAT Critical Reading", subject: "SAT", color: "#EF4444" },
    ],
    row2: [
      { name: "GATE Signal Processing", subject: "GATE", color: "#5B47D6" },
      { name: "IELTS Listening Practice", subject: "IELTS", color: "#14B8A6" },
      { name: "NDA Maths & GAT", subject: "NDA", color: "#5B47D6" },
      { name: "CA Accounting Standards", subject: "CA", color: "#F59E0B" },
      { name: "Olympiad Number Theory", subject: "Olympiad", color: "#A855F7" },
      { name: "CUET English & GK", subject: "CUET", color: "#EC4899" },
    ],
  },
};

const TAB_KEYS = Object.keys(SHOWCASE_TOPICS);

function TopicPill({
  topic,
  onEnter,
  onLeave,
}: {
  topic: TopicItem;
  onEnter: () => void;
  onLeave: () => void;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => {
        setHovered(true);
        onEnter();
      }}
      onMouseLeave={() => {
        setHovered(false);
        onLeave();
      }}
      onClick={() => {
        window.location.href = "/student-signup";
      }}
      style={{
        position: "relative",
        zIndex: hovered ? 20 : 1,
        display: "inline-flex",
        alignItems: "center",
        gap: "10px",
        padding: "14px 26px",
        borderRadius: "9999px",
        border: `1px solid ${hovered ? "#D1D5DB" : "rgba(0,0,0,0.06)"}`,
        background: hovered ? "#fff" : "#FFFCF9",
        cursor: "none",
        userSelect: "none",
        flexShrink: 0,
        whiteSpace: "nowrap",
        transform: hovered ? "translateY(-2px)" : "translateY(0)",
        transition:
          "border-color 0.2s ease, background 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease",
      }}
    >
      <span
        style={{
          display: "inline-block",
          width: "7px",
          height: "7px",
          borderRadius: "50%",
          flexShrink: 0,
          background: topic.color,
        }}
      />
      <span
        style={{
          fontFamily: "Matter, sans-serif",
          fontSize: "14.5px",
          fontWeight: 500,
          lineHeight: 1,
          color: "#1F2937",
        }}
      >
        {topic.name}
      </span>
      <span
        style={{
          fontFamily: "Matter, sans-serif",
          fontSize: "11px",
          fontWeight: 500,
          lineHeight: 1,
          color: "#9CA3AF",
          paddingLeft: "2px",
        }}
      >
        {topic.subject}
      </span>
    </div>
  );
}

function TopicRow({
  topics,
  direction,
  paused,
  onEnter,
  onLeave,
  speed = 46,
}: {
  topics: TopicItem[];
  direction: "left" | "right";
  paused: boolean;
  onEnter: () => void;
  onLeave: () => void;
  speed?: number;
}) {
  const animName = direction === "left" ? "hgMqL" : "hgMqR";
  return (
    <div
      style={{
        position: "relative",
        overflowX: "clip",
        overflowY: "visible",
        width: "100%",
        paddingTop: "12px",
        paddingBottom: "12px",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 15,
          background:
            "linear-gradient(to right, #FFFCF9 0%, transparent 7%, transparent 93%, #FFFCF9 100%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          display: "flex",
          gap: "10px",
          width: "fit-content",
          animation: `${animName} ${speed}s linear infinite`,
          animationPlayState: paused ? "paused" : "running",
          willChange: "transform",
        }}
      >
        {[...topics, ...topics].map((topic, i) => (
          <TopicPill
            key={`${topic.name}-${i}`}
            topic={topic}
            onEnter={onEnter}
            onLeave={onLeave}
          />
        ))}
      </div>
    </div>
  );
}

export default function PlaygroundShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const pause = () => setPaused(true);
  const resume = () => setPaused(false);
  const activeTopics = SHOWCASE_TOPICS[TAB_KEYS[activeIdx]];

  return (
    <section style={{ position: "relative", width: "100%", padding: "80px 0" }}>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "40px",
          margin: "0 auto",
          width: "90%",
          maxWidth: "1400px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: "14px",
          }}
        >
          <h2
            style={{
              fontFamily: "'Season Mix', sans-serif",
              fontSize: "clamp(30px, 4vw, 44px)",
              color: "#111",
              lineHeight: 1.15,
              margin: 0,
              display: "flex",
              alignItems: "center",
              gap: "10px",
              flexWrap: "wrap",
              justifyContent: "center",
            }}
          >
            What Can You{" "}
            <PointerHighlight
              rectangleClassName="border-orange-400"
              pointerClassName="text-orange-400"
              containerClassName="inline-block"
            >
              <span style={{ color: "#5B47D6", position: "relative", zIndex: 10 }}>Learn?</span>
            </PointerHighlight>
          </h2>
          <p
            style={{
              fontFamily: "Matter, sans-serif",
              fontSize: "15px",
              color: "#9CA3AF",
              margin: 0,
              lineHeight: 1.65,
              maxWidth: "480px",
            }}
          >
            Real topics, real tutors — explore what students are learning right now.
          </p>
        </div>

        <div
          className="hg-tabs-scroll"
          style={{
            display: "flex",
            alignItems: "center",
            background: "#F3F3F3",
            borderRadius: "9999px",
            padding: "4px",
            gap: "2px",
            overflowX: "auto",
            scrollbarWidth: "none",
            maxWidth: "100%",
          }}
        >
          {TAB_KEYS.map((tab, idx) => {
            const isActive = activeIdx === idx;
            return (
              <button
                key={tab}
                onClick={() => {
                  setActiveIdx(idx);
                  setPaused(false);
                }}
                style={{
                  flexShrink: 0,
                  padding: "9px 22px",
                  borderRadius: "9999px",
                  fontFamily: "Matter, sans-serif",
                  fontWeight: isActive ? 600 : 400,
                  fontSize: "13px",
                  cursor: "pointer",
                  border: "none",
                  whiteSpace: "nowrap",
                  transition: "background 0.2s ease, color 0.2s ease, box-shadow 0.2s ease",
                  background: isActive ? "#fff" : "transparent",
                  color: isActive ? "#111" : "#888",
                  boxShadow: isActive ? "0 1px 6px rgba(0,0,0,0.10)" : "none",
                }}
              >
                {tab}
              </button>
            );
          })}
        </div>

        <div style={{ width: "100%" }}>
          <FollowerPointerCard key={activeIdx} title="Explore">
            <div
              onMouseLeave={resume}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0px",
                width: "100%",
              }}
            >
              <TopicRow
                topics={activeTopics.row1}
                direction="left"
                paused={paused}
                onEnter={pause}
                onLeave={resume}
                speed={50}
              />
              <TopicRow
                topics={activeTopics.row2}
                direction="right"
                paused={paused}
                onEnter={pause}
                onLeave={resume}
                speed={42}
              />
            </div>
          </FollowerPointerCard>
        </div>
      </div>

      <style>{`
        .hg-tabs-scroll::-webkit-scrollbar {
          display: none;
        }
        .hg-tabs-scroll {
          -ms-overflow-style: none;
          -webkit-overflow-scrolling: touch;
        }
        @keyframes hgMqL {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes hgMqR {
          0%   { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
      `}</style>
    </section>
  );
}
