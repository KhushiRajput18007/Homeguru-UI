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
        padding:      "clamp(28px, 3.5vw, 40px) 24px",
      }}
    >
      <div
        style={{
          maxWidth:     1160,
          marginInline: "auto",
          display:      "flex",
          flexWrap:     "wrap",
          alignItems:   "center",
          justifyContent: "center",
          gap:          "12px 40px",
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
          }}
        >
          Recognised &amp; partners with
        </p>

        {/* Logos */}
        {LOGOS.map((logo) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={logo.alt}
            src={logo.src}
            alt={logo.alt}
            loading="lazy"
            style={{
              height:      30,
              width:       "auto",
              objectFit:   "contain",
              filter:      "grayscale(1)",
              opacity:     0.65,
              flexShrink:  0,
            }}
          />
        ))}
      </div>
    </section>
  );
}
