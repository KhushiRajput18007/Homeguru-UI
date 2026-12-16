import React from "react";
import Link from "next/link";

export default function ClosingCta() {
  return (
    <section className="pl" style={{ paddingBottom: "clamp(72px, 9vw, 128px)" }}>
      <div className="pl-container">
        <div
          style={{
            position: "relative",
            borderRadius: 24,
            overflow: "hidden",
            textAlign: "center",
            boxShadow: "0 8px 40px rgba(35,28,38,0.1)",
          }}
        >
          {/* paint bg */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage: "url(/bg-paint-peach.webp)",
              backgroundSize: "cover",
              backgroundPosition: "center",
              opacity: 0.55,
              zIndex: 0,
            }}
          />
          {/* mist overlay */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              background: "rgba(255,251,245,0.52)",
              zIndex: 1,
            }}
          />

          {/* Content */}
          <div
            style={{
              position: "relative",
              zIndex: 2,
              padding: "clamp(56px, 7vw, 100px) clamp(20px, 5vw, 60px)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 24,
            }}
          >
            <h2
              className="pl-display"
              style={{
                margin: 0,
                fontSize: "clamp(2.1rem, 4.5vw, 3.5rem)",
                maxWidth: "16ch",
                marginInline: "auto",
              }}
            >
              Ready to find your perfect tutor?
            </h2>

            <p
              className="pl-body"
              style={{ margin: 0, maxWidth: 500, fontSize: "clamp(1rem, 1.8vw, 1.125rem)" }}
            >
              Your first class is free and you can switch tutors anytime. Pick
              a subject or skill — we&apos;ll find the right tutor for you.
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center" }}>
              <Link href="/find-tutor" className="pl-btn">
                Find your tutor
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M2.5 8H13.5M13.5 8L8 2.5M13.5 8L8 13.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
              <Link href="/free-demo" className="pl-btn pl-btn-ghost">
                Book a free demo
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
