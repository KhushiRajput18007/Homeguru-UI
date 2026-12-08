"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

const NAV = [
  { label: "Find a Tutor", href: "/find-tutor" },
  { label: "How it works", href: "/how-it-works" },
  { label: "Pricing", href: "/pricing" },
  { label: "Reviews", href: "/reviews" },
  { label: "Blogs", href: "/blogs" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="pl pl-header" data-scrolled={scrolled}>
      <div className="pl-container">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2.5 no-underline" aria-label="HomeGuru home">
            <span
              aria-hidden="true"
              style={{
                width: 26,
                height: 26,
                borderRadius: 8,
                background: "var(--pl-ink)",
                color: "var(--pl-honey)",
                display: "grid",
                placeItems: "center",
                fontFamily: '"Season Mix", Georgia, serif',
                fontSize: 14,
              }}
            >
              h
            </span>
            <span
              style={{
                fontFamily: '"Season Mix", Georgia, serif',
                fontSize: 19,
                letterSpacing: "-0.02em",
                color: "var(--pl-ink)",
              }}
            >
              HomeGuru
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-7" aria-label="Primary">
            {NAV.map((item) => (
              <Link key={item.href} href={item.href} className="pl-nav-link">
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <Link href="/become-a-tutor" className="hidden sm:inline-flex pl-nav-link items-center">
              Teach on HomeGuru
            </Link>
            <Link href="/free-demo" className="pl-btn text-sm" style={{ padding: "10px 20px" }}>
              Book a free demo
            </Link>
            <button
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
              aria-expanded={open}
              className="md:hidden"
              style={{
                width: 38,
                height: 38,
                borderRadius: 10,
                border: "1px solid var(--pl-line)",
                background: "transparent",
                display: "grid",
                placeItems: "center",
                cursor: "pointer",
              }}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                {open ? <path d="M3 3l10 10M13 3L3 13" /> : <path d="M2 4h12M2 8h12M2 12h12" />}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="md:hidden" style={{ borderTop: "1px solid var(--pl-line)", background: "var(--pl-paper)" }}>
          <div className="pl-container" style={{ paddingBlock: 14 }}>
            <nav className="flex flex-col gap-1" aria-label="Mobile">
              {NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="pl-nav-link"
                  style={{ padding: "10px 0", fontSize: "0.95rem" }}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/become-a-tutor"
                className="pl-nav-link"
                style={{ padding: "10px 0", fontSize: "0.95rem" }}
                onClick={() => setOpen(false)}
              >
                Teach on HomeGuru
              </Link>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
