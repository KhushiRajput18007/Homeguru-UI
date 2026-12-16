"use client";

import React, { useState } from "react";

const STEPS = [
  {
    id: "find",
    label: "Find a Tutor",
    title: "Find your perfect tutor in minutes",
    desc: "Browse 10,000+ verified tutors by subject, board, budget and city. Read reviews, check availability, and pick the right fit.",
    img: "/findtutor.webp",
    imgAlt: "Student dashboard showing tutor search",
    icon: (
      <svg
        className="pf-tab-icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="m21 21-4.35-4.35" />
      </svg>
    ),
  },
  {
    id: "book",
    label: "Book a Session",
    title: "Schedule a free demo, no commitment",
    desc: "Pick a time that works for you. Reschedule anytime. Your first session is always free — no credit card required.",
    img: "/bookdemo.webp",
    imgAlt: "Video call booking interface",
    icon: (
      <svg
        className="pf-tab-icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="4.5" width="18" height="17" rx="2" />
        <path d="M16 2v5M8 2v5M3 9h18" />
      </svg>
    ),
  },
  {
    id: "learn",
    label: "Learn with Guru AI",
    title: "AI that works alongside your tutor",
    desc: "Guru AI predicts exam patterns, resolves doubts instantly, and builds smart revision schedules between sessions.",
    img: "/guruaislide.webp",
    imgAlt: "Guru AI interface",
    icon: (
      <svg
        className="pf-tab-icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="m5 19 10-10" />
        <path d="m7 5 .7 2.3L10 8l-2.3.7L7 11l-.7-2.3L4 8l2.3-.7z" />
        <path d="m17 3 .5 1.5L19 5l-1.5.5L17 7l-.5-1.5L15 5l1.5-.5z" />
        <path d="m19 13 .5 1.5L21 15l-1.5.5L19 17l-.5-1.5L17 15l1.5-.5z" />
      </svg>
    ),
  },
  {
    id: "track",
    label: "1-on-1 Sessions",
    title: "Private live classes, zero distractions",
    desc: "Every session is just you and your tutor. HD video calls, shared whiteboard, and screen sharing — built for focused, effective learning.",
    img: "/videocall-new.webp",
    imgAlt: "1-on-1 video session",
    icon: (
      <svg
        className="pf-tab-icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="5" width="13" height="14" rx="2" />
        <path d="m16 10 5-3v10l-5-3z" />
      </svg>
    ),
  },
];

export default function HowItWorksSection() {
  const [activeTab, setActiveTab] = useState("find");

  return (
    <section className="pf-section">
      <div className="pf-inner">
        <div className="pf-header">
          <div className="pf-eyebrow">
            <span /> HOW IT WORKS
          </div>
          <h2 className="pf-title">
            Your entire learning journey,
            <br />
            in one place
          </h2>
          <p className="pf-desc">
            Find the right tutor, book a free demo, learn with AI, and attend live 1-on-1 sessions
            — all on HomeGuru.
          </p>
        </div>

        <div className="pf-tabs-wrapper">
          <div className="pf-tabs">
            {STEPS.map((step) => (
              <button
                key={step.id}
                className={`pf-tab ${activeTab === step.id ? "active" : ""}`}
                onClick={() => setActiveTab(step.id)}
              >
                {step.icon}
                <span>{step.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="pf-content">
          {STEPS.map((step) => (
            <article
              key={step.id}
              className={`pf-panel ${activeTab === step.id ? "active" : ""}`}
            >
              <div className="panel-header">
                <h2>{step.title}</h2>
                <p>{step.desc}</p>
                <div className="buttons">
                  <a href="/find-tutor" className="primary-button">
                    Book Free Demo
                  </a>
                  <a href="/about-us" className="secondary-button">
                    Learn More
                  </a>
                </div>
              </div>
              <div className="membership-visual">
                <div className="image-placeholder">
                  <img src={step.img} alt={step.imgAlt} loading="lazy" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
