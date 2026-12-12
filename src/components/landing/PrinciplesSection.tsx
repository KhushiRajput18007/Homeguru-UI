"use client";

import React from "react";

const PRINCIPLES = [
  {
    id: "verified",
    title: "Verified, one by one",
    body: "Every tutor passes identity verification, background checks, a qualification test and a live teaching demo before their profile goes live.",
    img: "/principles/1.webp",
    imgAlt: "Overhead view of a verified tutor workspace with laptop and teaching setup",
  },
  {
    id: "parents",
    title: "Parents stay in the loop",
    body: "Mums and dads see attendance, progress and session recaps in their own view — without sitting in on the class.",
    img: "/principles/2.webp",
    imgAlt: "Educator working at laptop surrounded by study books and materials",
  },
  {
    id: "calm",
    title: "Calm, focused screens",
    body: "One workspace, one accent colour, no feeds to scroll. The tools a learner needs on a given day are the only ones that show up.",
    img: "/principles/3.webp",
    imgAlt: "Focused creative and study workstation",
  },
] as const;

const BORDER_COLOR = "#d4d4d8";

export default function PrinciplesSection() {
  return (
    <section
      className="pl"
      style={{
        background: "#ffffff",
        paddingTop: "clamp(64px, 8vw, 108px)",
        paddingBottom: "clamp(48px, 6vw, 84px)",
      }}
    >
      {/* Centered Header matching Reference Video */}
      <div
        style={{
          maxWidth: 820,
          marginInline: "auto",
          paddingInline: "clamp(20px, 4vw, 32px)",
          paddingBottom: "clamp(36px, 4.5vw, 56px)",
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 20,
        }}
      >
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "7px 14px",
            borderRadius: 6,
            border: `1.5px solid ${BORDER_COLOR}`,
            background: "#ffffff",
            fontSize: "0.7rem",
            fontWeight: 500,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "#3f3f46",
            lineHeight: 1.2,
          }}
        >
          Our principles
        </span>

        <h2
          style={{
            margin: 0,
            fontWeight: 500,
            fontSize: "clamp(2.4rem, 5.5vw, 4.65rem)",
            lineHeight: 1.02,
            letterSpacing: "-0.04em",
            color: "#111111",
          }}
        >
          A place you trust with your child&apos;s week.
        </h2>
      </div>

      {/* 3-Column Grid matching Video proportions (4:5 images + 1.5px #d4d4d8 borders) */}
      <div
        style={{
          maxWidth: 1440,
          marginInline: "auto",
          paddingInline: "clamp(16px, 2.5vw, 36px)",
        }}
      >
        <div
          className="grid grid-cols-1 md:grid-cols-3"
          style={{
            border: `1.5px solid ${BORDER_COLOR}`,
            width: "100%",
            background: "#ffffff",
          }}
        >
          {PRINCIPLES.map((p, idx) => (
            <article
              key={p.id}
              className={idx < PRINCIPLES.length - 1 ? "hg-principle-col-border" : ""}
              style={{
                display: "flex",
                flexDirection: "column",
                background: "#ffffff",
                minWidth: 0,
              }}
            >
              {/* Tall 4:5 Image matching Video */}
              <div
                style={{
                  width: "100%",
                  aspectRatio: "4 / 5",
                  overflow: "hidden",
                  background: "#f4f4f3",
                  borderBottom: `1.5px solid ${BORDER_COLOR}`,
                }}
              >
                <img
                  src={p.img}
                  alt={p.imgAlt}
                  loading="lazy"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              </div>

              {/* Bottom Text Block */}
              <div
                style={{
                  padding: "22px 24px 30px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                }}
              >
                <h3
                  style={{
                    margin: 0,
                    fontWeight: 500,
                    fontSize: "clamp(1.1rem, 1.4vw, 1.25rem)",
                    lineHeight: 1.25,
                    letterSpacing: "-0.02em",
                    color: "#111111",
                  }}
                >
                  {p.title}
                </h3>
                <p
                  style={{
                    margin: 0,
                    fontSize: "0.875rem",
                    lineHeight: 1.55,
                    color: "#52525b",
                    maxWidth: "38ch",
                  }}
                >
                  {p.body}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <style>{`
        .hg-principle-col-border {
          border-bottom: 1.5px solid ${BORDER_COLOR};
        }
        @media (min-width: 768px) {
          .hg-principle-col-border {
            border-bottom: none;
            border-right: 1.5px solid ${BORDER_COLOR};
          }
        }
      `}</style>
    </section>
  );
}
