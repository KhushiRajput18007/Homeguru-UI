import React from "react";
import Link from "next/link";

const COLUMNS: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Learn",
    links: [
      { label: "Find a Tutor", href: "/find-tutor" },
      { label: "Free Demo", href: "/free-demo" },
      { label: "1-on-1 Classes", href: "/one-on-one-classes" },
      { label: "Online Tuitions", href: "/online-tuitions" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    title: "Practise",
    links: [
      { label: "PYQs", href: "/pyqs" },
      { label: "Practice", href: "/practice" },
      { label: "Smart Timetable", href: "/study-timetable" },
      { label: "Focus Time", href: "/focus-time" },
      { label: "Exams", href: "/exams" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about-us" },
      { label: "Blogs", href: "/blogs" },
      { label: "Educational News", href: "/educational-news" },
      { label: "Reviews", href: "/reviews" },
      { label: "Careers", href: "/careers" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Contact", href: "/contact" },
      { label: "Support", href: "/support" },
      { label: "Terms of Use", href: "/terms-of-use" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Refund Policy", href: "/refund-policy" },
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="pl" style={{ borderTop: "1px solid var(--pl-line)", background: "var(--pl-mist)" }}>
      <div className="pl-container">
        <div
          className="grid md:grid-cols-12 gap-10"
          style={{ paddingBlock: "clamp(48px, 6vw, 72px)" }}
        >
          <div className="md:col-span-4 flex flex-col gap-4">
            <div className="flex items-center gap-2.5">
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
                  color: "var(--pl-ink)",
                }}
              >
                HomeGuru
              </span>
            </div>
            <p className="pl-body" style={{ margin: 0, fontSize: "0.875rem", maxWidth: "36ch" }}>
              One tutor, one student, one calm place to learn — for every age, every subject and
              every goal.
            </p>
            <p className="pl-body-faint" style={{ margin: 0, fontSize: "0.8125rem" }}>
              Call or WhatsApp 90019 90019
              <br />
              support@homeguruworld.com
            </p>
          </div>

          {COLUMNS.map((col) => (
            <nav key={col.title} className="md:col-span-2" aria-label={col.title}>
              <p
                className="pl-kicker"
                style={{ margin: 0, marginBottom: 16, fontSize: "0.6875rem" }}
              >
                {col.title}
              </p>
              <ul
                style={{
                  margin: 0,
                  padding: 0,
                  listStyle: "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                {col.links.map((link) => (
                  <li key={link.href + link.label}>
                    <Link href={link.href} className="pl-footer-link">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div
          className="flex flex-wrap items-center justify-between gap-3"
          style={{
            paddingBlock: 24,
            borderTop: "1px solid var(--pl-line)",
          }}
        >
          <p className="pl-body-faint" style={{ margin: 0, fontSize: "0.8125rem" }}>
            © {new Date().getFullYear()} HomeGuru · Navchetna Technologies. All rights reserved.
          </p>
          <p className="pl-body-faint" style={{ margin: 0, fontSize: "0.8125rem" }}>
            www.homeguruworld.com
          </p>
        </div>
      </div>
    </footer>
  );
}
