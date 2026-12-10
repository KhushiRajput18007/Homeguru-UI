import React from "react";

const LOGOS = [
  { src: "/dpiitstartupindia.png", alt: "DPIIT Startup India" },
  { src: "/istart_logo.png",       alt: "iStart Rajasthan" },
  {
    src: "https://cdn.prod.website-files.com/6094875660e7caf817a85eb9/699318644845d93bb8086cad_5luo0onxm97j1kd6wuta4c8n3m3t.png",
    alt: "AWS Startups",
  },
  { src: "/nvidiainception.png",   alt: "NVIDIA Inception Program" },
];

export default function SocialProofStrip() {
  return (
    <section
      style={{
        background: "var(--pl-mist)",
        borderTop: "1px solid var(--pl-line)",
        borderBottom: "1px solid var(--pl-line)",
        padding: "clamp(56px, 8vw, 96px) 24px clamp(48px, 7vw, 80px)",
      }}
      aria-label="Social proof"
    >
      <div
        style={{
          maxWidth: 720,
          marginInline: "auto",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 36,
        }}
      >

        {/* ── Stat headline ── */}
        <p
          style={{
            margin: 0,
            fontFamily: '"Season Mix", Georgia, serif',
            fontWeight: 400,
            fontSize: "clamp(1.25rem, 2.4vw, 1.75rem)",
            letterSpacing: "-0.02em",
            lineHeight: 1.3,
            color: "var(--pl-ink)",
          }}
        >
          <mark
            style={{
              background: "#d1fae5",
              color: "#065f46",
              borderRadius: 6,
              padding: "2px 10px",
              fontWeight: 600,
              marginRight: 8,
            }}
          >
            92% of students
          </mark>
          get higher grades with HomeGuru!
        </p>

        {/* ── Inline SVG illustration — student at desk ── */}
        <svg
          viewBox="0 0 540 220"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          style={{ width: "100%", maxWidth: 480, height: "auto", display: "block" }}
        >
          {/* Floor line */}
          <line x1="40" y1="195" x2="500" y2="195" stroke="#e4e1dd" strokeWidth="1.5"/>

          {/* ── Desk ── */}
          <rect x="130" y="150" width="280" height="10" rx="3" fill="#e4e1dd" stroke="#c8c0b5" strokeWidth="1.2"/>
          {/* Desk legs */}
          <rect x="145" y="160" width="8" height="35" rx="2" fill="#d9cfc5"/>
          <rect x="387" y="160" width="8" height="35" rx="2" fill="#d9cfc5"/>

          {/* ── Drawers unit (left of desk) ── */}
          <rect x="80" y="118" width="52" height="77" rx="5" fill="#f4f3f1" stroke="#e4e1dd" strokeWidth="1.2"/>
          <rect x="85" y="128" width="42" height="16" rx="3" fill="#fff" stroke="#e4e1dd" strokeWidth="1"/>
          <circle cx="106" cy="136" r="2.5" fill="#c8c0b5"/>
          <rect x="85" y="150" width="42" height="16" rx="3" fill="#fff" stroke="#e4e1dd" strokeWidth="1"/>
          <circle cx="106" cy="158" r="2.5" fill="#c8c0b5"/>
          <rect x="85" y="172" width="42" height="16" rx="3" fill="#fff" stroke="#e4e1dd" strokeWidth="1"/>
          <circle cx="106" cy="180" r="2.5" fill="#c8c0b5"/>
          {/* Plant on drawers */}
          <rect x="98" y="104" width="14" height="14" rx="3" fill="#d9cfc5"/>
          <ellipse cx="105" cy="96" rx="10" ry="8" fill="#86efac"/>
          <ellipse cx="97" cy="102" rx="7" ry="5" fill="#4ade80"/>
          <ellipse cx="113" cy="101" rx="7" ry="5" fill="#4ade80"/>
          <line x1="105" y1="118" x2="105" y2="104" stroke="#6b7280" strokeWidth="1.5"/>

          {/* ── Monitor ── */}
          <rect x="210" y="68" width="160" height="82" rx="8" fill="#fff" stroke="#e4e1dd" strokeWidth="1.5"/>
          {/* Monitor screen inner */}
          <rect x="216" y="74" width="148" height="70" rx="5" fill="#f8fafc"/>
          {/* Screen content — tiny line chart */}
          <polyline points="224,128 240,112 258,118 276,98 294,104 312,88 328,96 344,80 358,86" stroke="#d9911e" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
          <line x1="224" y1="135" x2="358" y2="135" stroke="#e4e1dd" strokeWidth="1"/>
          <line x1="224" y1="80" x2="224" y2="135" stroke="#e4e1dd" strokeWidth="1"/>
          {/* Monitor dots row */}
          {[232, 246, 260].map((x, i) => (
            <circle key={i} cx={x} cy="80" r="3" fill={i===0?"#f87171":i===1?"#fbbf24":"#4ade80"}/>
          ))}
          {/* Monitor stand */}
          <rect x="281" y="150" width="18" height="8" rx="2" fill="#e4e1dd"/>
          <rect x="285" y="150" width="10" height="8" rx="1" fill="#d4cec8"/>
          {/* Monitor base */}
          <rect x="268" y="156" width="44" height="5" rx="2.5" fill="#e4e1dd"/>

          {/* ── Checkmark badge (top right of monitor) ── */}
          <circle cx="378" cy="68" r="16" fill="#dcfce7" stroke="#86efac" strokeWidth="1.5"/>
          <polyline points="370,68 376,74 388,60" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>

          {/* ── Student (sitting) ── */}
          {/* Chair */}
          <rect x="258" y="168" width="64" height="8" rx="4" fill="#e4e1dd" stroke="#c8c0b5" strokeWidth="1"/>
          <rect x="268" y="176" width="8" height="19" rx="3" fill="#d9cfc5"/>
          <rect x="304" y="176" width="8" height="19" rx="3" fill="#d9cfc5"/>
          {/* Chair back */}
          <rect x="258" y="140" width="10" height="36" rx="4" fill="#e4e1dd" stroke="#c8c0b5" strokeWidth="1"/>
          {/* Body */}
          <ellipse cx="296" cy="162" rx="22" ry="20" fill="#c7d2fe"/>
          {/* Arms on desk */}
          <rect x="244" y="152" width="38" height="10" rx="5" fill="#f0c89a"/>
          {/* Head */}
          <circle cx="296" cy="128" r="18" fill="#f0c89a"/>
          {/* Hair */}
          <ellipse cx="296" cy="115" rx="19" ry="10" fill="#231c26"/>
          <rect x="277" y="115" width="6" height="16" rx="3" fill="#231c26"/>
          {/* Eyes */}
          <circle cx="290" cy="128" r="2.5" fill="#6b4a2a"/>
          <circle cx="302" cy="128" r="2.5" fill="#6b4a2a"/>
          {/* Slight smile */}
          <path d="M290 136 Q296 141 302 136" stroke="#8b5a30" strokeWidth="1.5" fill="none" strokeLinecap="round"/>

          {/* ── Bookshelf (right) ── */}
          <rect x="420" y="82" width="78" height="113" rx="5" fill="#f4f3f1" stroke="#e4e1dd" strokeWidth="1.2"/>
          {/* Shelves */}
          <line x1="420" y1="122" x2="498" y2="122" stroke="#e4e1dd" strokeWidth="1"/>
          <line x1="420" y1="158" x2="498" y2="158" stroke="#e4e1dd" strokeWidth="1"/>
          {/* Books row 1 */}
          {[
            [427, 90, 10, 32, "#fde68a"],
            [439, 94, 8, 28, "#c7d2fe"],
            [449, 90, 12, 32, "#d9911e"],
            [463, 93, 9, 29, "#a7f3d0"],
            [474, 90, 10, 32, "#f9a8d4"],
            [486, 94, 8, 28, "#e4e1dd"],
          ].map(([x,y,w,h,c],i)=>(
            <rect key={i} x={x} y={y} width={w} height={h} rx="1.5" fill={c as string} stroke="#d9cfc5" strokeWidth="0.8"/>
          ))}
          {/* Books row 2 */}
          {[
            [427, 128, 11, 30, "#bfdbfe"],
            [440, 130, 9, 28, "#fca5a5"],
            [451, 127, 13, 31, "#d9911e"],
            [466, 130, 8, 28, "#6ee7b7"],
            [476, 128, 10, 30, "#f0abfc"],
            [488, 130, 8, 28, "#e4e1dd"],
          ].map(([x,y,w,h,c],i)=>(
            <rect key={i} x={x} y={y} width={w} height={h} rx="1.5" fill={c as string} stroke="#d9cfc5" strokeWidth="0.8"/>
          ))}
          {/* Books row 3 */}
          {[
            [427, 164, 14, 25, "#c7d2fe"],
            [443, 166, 9, 23, "#fef3c7"],
            [454, 164, 11, 25, "#231c26"],
            [467, 166, 10, 23, "#f4f3f1"],
            [479, 164, 12, 25, "#d9911e"],
            [493, 166, 5, 23, "#e4e1dd"],
          ].map(([x,y,w,h,c],i)=>(
            <rect key={i} x={x} y={y} width={w} height={h} rx="1.5" fill={c as string} stroke="#d9cfc5" strokeWidth="0.8"/>
          ))}

          {/* ── Headphones (floating near student head) ── */}
          <path d="M316 115 Q330 100 316 118" stroke="#8c8591" strokeWidth="2" fill="none" strokeLinecap="round"/>
          <circle cx="317" cy="119" r="5" fill="#c8c0b5" stroke="#8c8591" strokeWidth="1"/>
        </svg>

        {/* ── CTA copy ── */}
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <p
            style={{
              margin: 0,
              fontFamily: '"Season Mix", Georgia, serif',
              fontWeight: 400,
              fontSize: "clamp(1rem, 1.8vw, 1.2rem)",
              letterSpacing: "-0.015em",
              color: "var(--pl-ink)",
            }}
          >
            Book a{" "}
            <a
              href="/free-demo"
              style={{
                color: "var(--pl-honey-deep)",
                textDecoration: "none",
                borderBottom: "1px solid var(--pl-honey-deep)",
                paddingBottom: 1,
              }}
            >
              free 1-on-1 demo
            </a>
            .
          </p>
          <p
            style={{
              margin: 0,
              fontFamily: '"Season Mix", Georgia, serif',
              fontWeight: 400,
              fontSize: "clamp(1rem, 1.8vw, 1.2rem)",
              letterSpacing: "-0.015em",
              color: "var(--pl-ink)",
            }}
          >
            We&apos;ll build your{" "}
            <span style={{ color: "var(--pl-honey-deep)", fontStyle: "italic" }}>study plan</span>
            .
          </p>
        </div>

        {/* ── Logo strip ── */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
          <p
            style={{
              margin: 0,
              fontSize: "0.6875rem",
              fontWeight: 500,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "var(--pl-ink-faint)",
            }}
          >
            Trusted &amp; recognised by leading programs
          </p>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "center",
              gap: "14px 32px",
            }}
          >
            {LOGOS.map((logo) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={logo.alt}
                src={logo.src}
                alt={logo.alt}
                loading="lazy"
                style={{
                  height: 28,
                  width: "auto",
                  objectFit: "contain",
                  filter: "grayscale(1)",
                  opacity: 0.65,
                }}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
