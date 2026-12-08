import React from "react";
import Link from "next/link";

const QUOTES = [
  {
    quote:
      "I scored 94% in class 12th and I would be forever grateful to HomeGuru for helping me build such a strong foundation. HomeGuru provides one of the best tutors I have met as a student.",
    name: "Ronak Vaishya",
    role: "Student",
    stars: 5,
  },
  {
    quote:
      "Choosing an offline tutor in Bangalore was very difficult. But when I found HomeGuru I could get tutors for all the subjects in one single place. I can see progressive changes in my son.",
    name: "Bhagyashri T.",
    role: "Parent",
    stars: 5,
  },
  {
    quote:
      "HomeGuru played an important role in shaping my career. It gave me an opportunity to take up my passion for teaching as a full time profession. I take multiple classes as per my convenience.",
    name: "Kishan Chauhan",
    role: "Tutor",
    stars: 5,
  },
  {
    quote:
      "I'm in tenth grade and was facing difficulties in science and maths. Through HomeGuru I took one demo class and it was amazing — taking 1-1 online classes from HomeGuru I improved so much.",
    name: "Fahad Khan",
    role: "Student",
    stars: 5,
  },
  {
    quote:
      "The counsellor provides demos with the teacher until we are satisfied and also takes feedback from time to time. If a teacher is not teaching well they immediately provide other teachers.",
    name: "Deepika Srivastava",
    role: "Parent",
    stars: 5,
  },
  {
    quote:
      "As a Mathematics and Science teacher for grades 9 to 12, my experience has been extremely positive. The platform provides a seamless interface for online teaching and helps me connect with eager students.",
    name: "Shilp Joshi",
    role: "Tutor",
    stars: 5,
  },
];

function Stars({ count }: { count: number }) {
  return (
    <span className="flex gap-1" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="13" height="13" viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
            fill={i < count ? "var(--pl-honey-deep)" : "var(--pl-line)"}
          />
        </svg>
      ))}
    </span>
  );
}

export default function VoicesSection() {
  return (
    <section id="voices" className="pl pl-section">
      <div className="pl-container">
        <div className="grid md:grid-cols-12 gap-10 md:gap-14 items-end" style={{ marginBottom: "clamp(36px, 5vw, 56px)" }}>
          <div className="md:col-span-7">
            <p className="pl-kicker" style={{ margin: 0, marginBottom: 18 }}>
              Voices
            </p>
            <h2
              className="pl-display"
              style={{ margin: 0, fontSize: "clamp(1.75rem, 3.1vw, 2.65rem)", maxWidth: "18ch" }}
            >
              What students, parents and tutors say.
            </h2>
          </div>
          <div className="md:col-span-5">
            <p className="pl-body" style={{ margin: 0, fontSize: "1.0625rem" }}>
              Reviews from Google, collected from the people who use HomeGuru every week.{" "}
              <Link href="/reviews" className="pl-btn-link">
                Read all reviews
              </Link>
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {QUOTES.map((q) => (
            <figure
              key={q.name}
              className="pl-card flex flex-col gap-5"
              style={{ padding: "26px 26px 24px", margin: 0 }}
            >
              <Stars count={q.stars} />
              <blockquote
                className="pl-body"
                style={{ margin: 0, fontSize: "0.9375rem" }}
              >
                &ldquo;{q.quote}&rdquo;
              </blockquote>
              <figcaption
                className="flex items-center gap-3"
                style={{ marginTop: "auto" }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: 999,
                    background: "var(--pl-mist)",
                    border: "1px solid var(--pl-line)",
                    display: "grid",
                    placeItems: "center",
                    fontSize: 13,
                    color: "var(--pl-ink-soft)",
                    fontWeight: 600,
                  }}
                >
                  {q.name.charAt(0)}
                </span>
                <span style={{ fontSize: "0.875rem" }}>
                  <span style={{ color: "var(--pl-ink)", fontWeight: 600 }}>{q.name}</span>
                  <span className="pl-body-faint" style={{ marginLeft: 6, fontSize: "0.8125rem" }}>
                    {q.role}
                  </span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
