"use client";

import { useEffect, useState } from "react";

/**
 * Floating back-to-top arrow button rendered globally across all pages.
 * Appears after scrolling down and smoothly scrolls back to the top on click.
 */
export default function BackToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 80);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      title="Back to top"
      style={{
        position: "fixed",
        bottom: "148px",
        right: "28px",
        zIndex: 99999,
        width: "44px",
        height: "44px",
        borderRadius: "999px",
        background: "#111111",
        color: "#ffffff",
        border: "1px solid rgba(255, 255, 255, 0.16)",
        boxShadow: "0 8px 24px rgba(17, 17, 17, 0.18)",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        opacity: visible ? 1 : 0,
        pointerEvents: visible ? "auto" : "none",
        transform: visible ? "translateY(0)" : "translateY(12px)",
        transition: "opacity 0.22s ease, transform 0.22s ease, background-color 0.2s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = "#d9911e";
        e.currentTarget.style.color = "#111111";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = "#111111";
        e.currentTarget.style.color = "#ffffff";
      }}
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 19V5" />
        <path d="M5 12l7-7 7 7" />
      </svg>
    </button>
  );
}
