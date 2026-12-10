"use client";

import React, { useEffect, useRef, useState } from "react";

/**
 * 01 — Spring / Stacked Elliptical Coil
 * Gently breathes at rest; stretches, ripples, and sways with spring physics on hover.
 */
function SpringGraphic({ hovered }: { hovered: boolean }) {
  const ringRefs = useRef<(SVGEllipseElement | null)[]>([]);
  const hoveredRef = useRef(hovered);
  hoveredRef.current = hovered;

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rafId = 0;
    let t = 0;
    let hoverBlend = 0;
    let lastTime = performance.now();

    const RING_COUNT = 9;
    const BASE_CY = 100;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const targetBlend = hoveredRef.current ? 1 : 0;
      hoverBlend += (targetBlend - hoverBlend) * Math.min(1, dt * 6.5);

      const speed = 1.4 + hoverBlend * 1.8;
      if (!prefersReduced) {
        t += dt * speed;
      }

      const spacing =
        8.4 + Math.sin(t * 0.9) * (1.2 + hoverBlend * 2.6) + hoverBlend * 3.8;
      const mid = (RING_COUNT - 1) / 2;

      for (let i = 0; i < RING_COUNT; i++) {
        const el = ringRefs.current[i];
        if (!el) continue;

        const offsetFromMid = i - mid;
        const phase = i * 0.45;

        const waveY = prefersReduced
          ? 0
          : Math.sin(t * 1.5 - phase) * (1.4 + hoverBlend * 3.2);
        const swayX = prefersReduced
          ? 0
          : Math.sin(t * 1.1 - phase * 0.7) *
            (1.2 + hoverBlend * 5.5) *
            (offsetFromMid / mid);

        const cy = BASE_CY + offsetFromMid * spacing + waveY;
        const cx = 100 + swayX;
        const rx =
          48 +
          (prefersReduced
            ? 0
            : Math.cos(t * 1.2 - phase) * (0.8 + hoverBlend * 2.2));
        const ry = 14 + hoverBlend * 1.5;

        el.setAttribute("cx", cx.toFixed(2));
        el.setAttribute("cy", cy.toFixed(2));
        el.setAttribute("rx", rx.toFixed(2));
        el.setAttribute("ry", ry.toFixed(2));
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <svg
      viewBox="0 0 200 200"
      className="w-full h-full max-w-[200px] max-h-[200px]"
      aria-hidden="true"
    >
      {Array.from({ length: 9 }).map((_, i) => (
        <ellipse
          key={i}
          ref={(el) => {
            ringRefs.current[i] = el;
          }}
          cx={100}
          cy={100 + (i - 4) * 8.4}
          rx={48}
          ry={14}
          fill="none"
          stroke="var(--pl-ink)"
          strokeWidth={1.3}
          strokeOpacity={0.78}
        />
      ))}
    </svg>
  );
}

/**
 * 02 — Concentric / Radial Dot Matrix
 * Gently rotates and pulses; on hover, ripples outward from the center.
 */
function DotMatrixGraphic({ hovered }: { hovered: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const hoveredRef = useRef(hovered);
  hoveredRef.current = hovered;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const SIZE = 200;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = SIZE * dpr;
    canvas.height = SIZE * dpr;
    ctx.scale(dpr, dpr);

    const dots: { angle: number; radius: number; normR: number }[] = [];
    const rings = [
      { r: 0, count: 1 },
      { r: 11.5, count: 6 },
      { r: 23, count: 12 },
      { r: 34.5, count: 18 },
      { r: 46, count: 24 },
      { r: 57.5, count: 30 },
      { r: 69, count: 36 },
      { r: 80.5, count: 42 },
    ];
    const maxR = 80.5;

    for (let ringIdx = 0; ringIdx < rings.length; ringIdx++) {
      const { r, count } = rings[ringIdx];
      const offset = ringIdx * 0.22;
      for (let j = 0; j < count; j++) {
        const angle = (j / count) * Math.PI * 2 + offset;
        dots.push({ angle, radius: r, normR: r / maxR });
      }
    }

    let rafId = 0;
    let t = 0;
    let hoverBlend = 0;
    let rotation = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const targetBlend = hoveredRef.current ? 1 : 0;
      hoverBlend += (targetBlend - hoverBlend) * Math.min(1, dt * 6);

      if (!prefersReduced) {
        t += dt * (1.8 + hoverBlend * 2.4);
        rotation += dt * (0.08 + hoverBlend * 0.25);
      }

      ctx.clearRect(0, 0, SIZE, SIZE);
      const cx = SIZE / 2;
      const cy = SIZE / 2;

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        const wave = prefersReduced ? 0 : Math.sin(d.normR * 7.5 - t * 2.2);

        const radialExpand =
          d.radius *
          (1 +
            hoverBlend * 0.075 +
            (prefersReduced ? 0 : wave * 0.025 * (0.4 + hoverBlend)));

        const a = d.angle + rotation * (1 - d.normR * 0.35);
        const x = cx + Math.cos(a) * radialExpand;
        const y = cy + Math.sin(a) * radialExpand;

        const baseDotR = 1.65;
        const dotR = Math.max(
          0.7,
          baseDotR + wave * (0.35 + hoverBlend * 0.85)
        );
        const alpha = Math.min(
          0.95,
          Math.max(0.28, 0.62 + wave * (0.18 + hoverBlend * 0.25))
        );

        ctx.beginPath();
        ctx.arc(x, y, dotR, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(35, 28, 38, ${alpha.toFixed(3)})`;
        ctx.fill();
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{ width: 200, height: 200 }}
      aria-hidden="true"
    />
  );
}

/**
 * 03 — Atomic / Orbital Rings
 * Central nucleus, outer bounding circle, 4 intersecting elliptical orbits with orbiting nodes.
 */
function OrbitalGraphic({ hovered }: { hovered: boolean }) {
  const groupRef = useRef<SVGGElement | null>(null);
  const dotRefs = useRef<(SVGCircleElement | null)[]>([]);
  const hoveredRef = useRef(hovered);
  hoveredRef.current = hovered;

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const orbits = [
      { angleDeg: 0, rx: 66, ry: 22.5, speed: 1.15, phase: 0.2 },
      { angleDeg: 45, rx: 66, ry: 22.5, speed: -0.95, phase: 1.8 },
      { angleDeg: 90, rx: 66, ry: 22.5, speed: 1.05, phase: 3.1 },
      { angleDeg: 135, rx: 66, ry: 22.5, speed: -1.2, phase: 4.5 },
    ];

    let rafId = 0;
    let t = 0;
    let groupRot = 0;
    let hoverBlend = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const targetBlend = hoveredRef.current ? 1 : 0;
      hoverBlend += (targetBlend - hoverBlend) * Math.min(1, dt * 6);

      if (!prefersReduced) {
        t += dt * (1 + hoverBlend * 1.9);
        groupRot += dt * (6 + hoverBlend * 18);
      }

      if (groupRef.current) {
        const scale = 1 + hoverBlend * 0.045;
        groupRef.current.setAttribute(
          "transform",
          `translate(100 100) scale(${scale.toFixed(4)}) rotate(${groupRot.toFixed(2)})`
        );
      }

      for (let i = 0; i < orbits.length; i++) {
        const dot = dotRefs.current[i];
        if (!dot) continue;
        const o = orbits[i];
        const theta = o.phase + t * o.speed;
        const rad = (o.angleDeg * Math.PI) / 180;

        const ex = Math.cos(theta) * o.rx;
        const ey = Math.sin(theta) * o.ry;

        const x = ex * Math.cos(rad) - ey * Math.sin(rad);
        const y = ex * Math.sin(rad) + ey * Math.cos(rad);

        dot.setAttribute("cx", x.toFixed(2));
        dot.setAttribute("cy", y.toFixed(2));
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const orbitAngles = [0, 45, 90, 135];

  return (
    <svg
      viewBox="0 0 200 200"
      className="w-full h-full max-w-[200px] max-h-[200px]"
      aria-hidden="true"
    >
      <g ref={groupRef} transform="translate(100 100)">
        <circle
          cx={0}
          cy={0}
          r={70}
          fill="none"
          stroke="var(--pl-ink)"
          strokeWidth={1}
          strokeOpacity={0.22}
        />

        {orbitAngles.map((deg) => (
          <ellipse
            key={deg}
            cx={0}
            cy={0}
            rx={66}
            ry={22.5}
            transform={`rotate(${deg})`}
            fill="none"
            stroke="var(--pl-ink)"
            strokeWidth={1.15}
            strokeOpacity={0.55}
          />
        ))}

        {orbitAngles.map((deg, i) => (
          <circle
            key={`dot-${deg}`}
            ref={(el) => {
              dotRefs.current[i] = el;
            }}
            cx={66}
            cy={0}
            r={3.2}
            fill="var(--pl-ink)"
          />
        ))}

        <circle cx={0} cy={0} r={5.5} fill="var(--pl-ink)" />
      </g>
    </svg>
  );
}

const PILLARS = [
  {
    id: "spring",
    title: "Revolutionary Platform",
    body: "A cutting-edge Ed-tech platform engineered for every kind of learner.",
  },
  {
    id: "dots",
    title: "Personalised Learning",
    body: "Tailored 1-on-1 sessions where ambition meets the right guidance, every time.",
  },
  {
    id: "orbital",
    title: "Passionate Educators",
    body: "10,000+ background-verified tutors committed to helping you reach your goals.",
  },
] as const;

export default function PillarsSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section
      style={{
        paddingBlock: "clamp(72px, 9vw, 112px)",
        paddingInline: 24,
        background: "var(--pl-mist)",
        borderTop: "1px solid var(--pl-line)",
        borderBottom: "1px solid var(--pl-line)",
      }}
    >
      <div style={{ maxWidth: 1160, marginInline: "auto" }}>
        {/* Section header */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)",
            gap: "clamp(24px, 4vw, 64px)",
            marginBottom: "clamp(40px, 5vw, 56px)",
            alignItems: "end",
          }}
          className="pillars-header"
        >
          <h2
            style={{
              margin: 0,
              fontFamily: '"Season Mix", Georgia, serif',
              fontWeight: 400,
              fontSize: "clamp(1.9rem, 3.3vw, 2.8rem)",
              lineHeight: 1.08,
              letterSpacing: "-0.025em",
              color: "var(--pl-ink)",
            }}
          >
            How we&apos;re building it.
          </h2>
          <p
            style={{
              margin: 0,
              fontSize: "0.975rem",
              lineHeight: 1.65,
              color: "var(--pl-ink-soft)",
              maxWidth: 420,
              justifySelf: "end",
            }}
            className="pillars-subtitle"
          >
            A platform your family opens every morning has to earn that place.
            These are the promises we hold ourselves to.
          </p>
        </div>

        {/* 3 cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
            gap: 20,
          }}
          className="pillars-grid"
        >
          {PILLARS.map((p, idx) => {
            const isHovered = hoveredIndex === idx;
            return (
              <div
                key={p.id}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                style={{
                  background: "var(--pl-paper)",
                  border: `1px solid ${
                    isHovered ? "var(--pl-ink-faint)" : "var(--pl-line)"
                  }`,
                  borderRadius: 16,
                  padding: "clamp(28px, 3vw, 36px)",
                  display: "flex",
                  flexDirection: "column",
                  transform: isHovered ? "translateY(-2px)" : "translateY(0)",
                  transition:
                    "border-color 0.25s var(--pl-ease), transform 0.25s var(--pl-ease)",
                }}
              >
                {/* Centered animated graphic */}
                <div
                  style={{
                    height: 200,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 24,
                  }}
                >
                  {p.id === "spring" && <SpringGraphic hovered={isHovered} />}
                  {p.id === "dots" && <DotMatrixGraphic hovered={isHovered} />}
                  {p.id === "orbital" && <OrbitalGraphic hovered={isHovered} />}
                </div>

                {/* Title */}
                <h3
                  style={{
                    margin: "0 0 10px",
                    fontFamily: '"Season Mix", Georgia, serif',
                    fontWeight: 400,
                    fontSize: "clamp(1.2rem, 1.8vw, 1.42rem)",
                    letterSpacing: "-0.02em",
                    color: "var(--pl-ink)",
                    lineHeight: 1.2,
                  }}
                >
                  {p.title}
                </h3>

                {/* Body */}
                <p
                  style={{
                    margin: 0,
                    fontSize: "0.9375rem",
                    lineHeight: 1.65,
                    color: "var(--pl-ink-soft)",
                  }}
                >
                  {p.body}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .pillars-grid { grid-template-columns: 1fr !important; }
          .pillars-header { grid-template-columns: 1fr !important; }
          .pillars-subtitle { justify-self: start !important; }
        }
        @media (min-width: 480px) and (max-width: 860px) {
          .pillars-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
    </section>
  );
}
