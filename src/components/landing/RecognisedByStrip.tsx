import React from "react";

const LOGOS = [
  { src: "/dpiitstartupindia.png",   alt: "DPIIT Startup India"       },
  { src: "/istart_logo.png",         alt: "iStart Rajasthan"           },
  {
    src: "https://cdn.prod.website-files.com/6094875660e7caf817a85eb9/699318644845d93bb8086cad_5luo0onxm97j1kd6wuta4c8n3m3t.png",
    alt: "AWS Startups",
  },
  { src: "/nvidiainception.png",     alt: "NVIDIA Inception Program"   },
];

export default function RecognisedByStrip() {
  return (
    <section
      aria-label="Recognised and trusted by"
      style={{
        borderTop:    "1px solid var(--pl-line)",
        borderBottom: "1px solid var(--pl-line)",
        background:   "var(--pl-paper)",
        padding:      "clamp(22px, 3.5vw, 40px) clamp(14px, 4vw, 24px)",
      }}
    >
      <div
        className="recog-wrap"
        style={{
          maxWidth:     1160,
          marginInline: "auto",
          display:      "flex",
          alignItems:   "center",
          justifyContent: "center",
        }}
      >
        {/* Label */}
        <p
          style={{
            margin:        0,
            fontSize:      "0.6875rem",
            fontWeight:    600,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color:         "var(--pl-ink-faint)",
            whiteSpace:    "nowrap",
            flexShrink:    0,
          }}
        >
          Recognised &amp; partners with
        </p>

        {/* Logos — always stays in a single horizontal line even on mobile */}
        <div className="recog-logos">
          {LOGOS.map((logo) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={logo.alt}
              src={logo.src}
              alt={logo.alt}
              loading="lazy"
              className="recog-logo"
              style={{
                objectFit:  "contain",
                filter:     "grayscale(1)",
                opacity:    0.68,
              }}
            />
          ))}
        </div>
      </div>

      <style>{`
        .recog-wrap {
          flex-direction: row;
          gap: 16px 36px;
        }
        .recog-logos {
          display: flex;
          flex-wrap: nowrap;
          align-items: center;
          justify-content: center;
          gap: clamp(14px, 3.5vw, 40px);
        }
        .recog-logo {
          height: 30px;
          width: auto;
          flex-shrink: 0;
        }
        @media (max-width: 767px) {
          .recog-wrap {
            flex-direction: column;
            gap: 14px;
          }
          .recog-logos {
            width: 100%;
            justify-content: space-between;
            gap: 10px;
          }
          .recog-logo {
            height: clamp(15px, 4.4vw, 22px);
            max-width: 23%;
            min-width: 0;
          }
        }
      `}</style>
    </section>
  );
}
