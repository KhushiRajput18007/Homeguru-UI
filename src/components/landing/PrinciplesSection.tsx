"use client";

import React, { useEffect, useRef, useState } from "react";

/**
 * Card 1: Spring / Stacked Elliptical Coil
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
    const BASE_CY = 95;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const targetBlend = hoveredRef.current ? 1 : 0;
      hoverBlend += (targetBlend - hoverBlend) * Math.min(1, dt * 6.5);

      const speed = 1.4 + hoverBlend * 1.8;
      if (!prefersReduced) {
        t += dt * speed;
      }

      // Base spacing expands smoothly on hover like a slinky/spring
      const spacing = 8.2 + Math.sin(t * 0.9) * (1.2 + hoverBlend * 2.6) + hoverBlend * 3.8;
      const mid = (RING_COUNT - 1) / 2;

      for (let i = 0; i < RING_COUNT; i++) {
        const el = ringRefs.current[i];
        if (!el) continue;

        const offsetFromMid = i - mid;
        const phase = i * 0.45;

        // Subtle vertical wave + horizontal sway
        const waveY = prefersReduced
          ? 0
          : Math.sin(t * 1.5 - phase) * (1.4 + hoverBlend * 3.2);
        const swayX = prefersReduced
          ? 0
          : Math.sin(t * 1.1 - phase * 0.7) * (1.2 + hoverBlend * 5.5) * (offsetFromMid / mid);

        const cy = BASE_CY + offsetFromMid * spacing + waveY;
        const cx = 100 + swayX;

        // Slight perspective breathing on radii
        const rx = 46 + (prefersReduced ? 0 : Math.cos(t * 1.2 - phase) * (0.8 + hoverBlend * 2.2));
        const ry = 13.5 + hoverBlend * 1.5;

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
      viewBox="0 0 200 190"
      className="w-full h-full max-w-[200px] max-h-[190px]"
      aria-hidden="true"
    >
      {Array.from({ length: 9 }).map((_, i) => (
        <ellipse
          key={i}
          ref={(el) => {
            ringRefs.current[i] = el;
          }}
          cx={100}
          cy={95 + (i - 4) * 8.2}
          rx={46}
          ry={13.5}
          fill="none"
          stroke="var(--pl-ink)"
          strokeWidth={1.35}
          strokeOpacity={0.78}
        />
      ))}
    </svg>
  );
}

/**
 * Card 2: Phyllotaxis / Concentric Dot Matrix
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

    const SIZE = 190;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = SIZE * dpr;
    canvas.height = SIZE * dpr;
    ctx.scale(dpr, dpr);

    // Precompute concentric rings of dots matching the radial matrix look
    const dots: { angle: number; radius: number; normR: number }[] = [];
    const rings = [
      { r: 0, count: 1 },
      { r: 11, count: 6 },
      { r: 22, count: 12 },
      { r: 33, count: 18 },
      { r: 44, count: 24 },
      { r: 55, count: 30 },
      { r: 66, count: 36 },
      { r: 77, count: 42 },
    ];
    const maxR = 77;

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
        // Radial ripple wave from center outward
        const wave = prefersReduced
          ? 0
          : Math.sin(d.normR * 7.5 - t * 2.2);

        const radialExpand =
          d.radius * (1 + hoverBlend * 0.08 + (prefersReduced ? 0 : wave * 0.025 * (0.4 + hoverBlend)));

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
      style={{ width: 190, height: 190 }}
      aria-hidden="true"
    />
  );
}

/**
 * Card 3: Atomic / Orbital Rings
 * Central nucleus, outer circle, 4 intersecting elliptical orbits with orbiting nodes.
 * Smoothly accelerates and expands slightly on hover.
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
      { angleDeg: 0, rx: 64, ry: 22, speed: 1.15, phase: 0.2 },
      { angleDeg: 45, rx: 64, ry: 22, speed: -0.95, phase: 1.8 },
      { angleDeg: 90, rx: 64, ry: 22, speed: 1.05, phase: 3.1 },
      { angleDeg: 135, rx: 64, ry: 22, speed: -1.2, phase: 4.5 },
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
          `translate(100 95) scale(${scale.toFixed(4)}) rotate(${groupRot.toFixed(2)})`
        );
      }

      for (let i = 0; i < orbits.length; i++) {
        const dot = dotRefs.current[i];
        if (!dot) continue;
        const o = orbits[i];
        const theta = o.phase + t * o.speed;
        const rad = (o.angleDeg * Math.PI) / 180;

        // Point on unrotated ellipse
        const ex = Math.cos(theta) * o.rx;
        const ey = Math.sin(theta) * o.ry;

        // Rotate by orbit angle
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
      viewBox="0 0 200 190"
      className="w-full h-full max-w-[200px] max-h-[190px]"
      aria-hidden="true"
    >
      <g ref={groupRef} transform="translate(100 95)">
        {/* Outer subtle bounding ring */}
        <circle
          cx={0}
          cy={0}
          r={68}
          fill="none"
          stroke="var(--pl-ink)"
          strokeWidth={1}
          strokeOpacity={0.22}
        />

        {/* Four intersecting elliptical orbits */}
        {orbitAngles.map((deg) => (
          <ellipse
            key={deg}
            cx={0}
            cy={0}
            rx={64}
            ry={22}
            transform={`rotate(${deg})`}
            fill="none"
            stroke="var(--pl-ink)"
            strokeWidth={1.15}
            strokeOpacity={0.55}
          />
        ))}

        {/* Orbiting electron nodes */}
        {orbitAngles.map((deg, i) => (
          <circle
            key={`dot-${deg}`}
            ref={(el) => {
              dotRefs.current[i] = el;
            }}
            cx={64}
            cy={0}
            r={3.2}
            fill="var(--pl-ink)"
          />
        ))}

        {/* Central nucleus */}
        <circle cx={0} cy={0} r={5.5} fill="var(--pl-ink)" />
      </g>
    </svg>
  );
}

const PRINCIPLES = [
  {
    id: "spring",
    title: "Verified, one by one",
    body: "Every tutor passes identity verification, background checks, a qualification test and a live teaching demo before their profile goes live. The review doesn't stop after day one.",
  },
  {
    id: "dots",
    title: "Parents stay in the loop",
    body: "Mums and dads see attendance, progress and session recaps in their own view — without sitting in on the class. What the student works on is always visible to the family.",
  },
  {
    id: "orbital",
    title: "Calm, focused screens",
    body: "One workspace, one accent colour, no feeds to scroll. The tools a learner needs on a given day are the only ones that show up.",
  },
] as const;

export default function PrinciplesSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section
      className="pl pl-section"
      style={{
        background: "var(--pl-mist)",
        borderTop: "1px solid var(--pl-line)",
        borderBottom: "1px solid var(--pl-line)",
      }}
    >
      <div className="pl-container">
        <div
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6"
          style={{ marginBottom: "clamp(40px, 5vw, 56px)" }}
        >
          <div style={{ maxWidth: 540 }}>
            <p className="pl-kicker" style={{ margin: 0, marginBottom: 18 }}>
              Our principles
            </p>
            <h2
              className="pl-display"
              style={{ margin: 0, fontSize: "clamp(1.75rem, 3.1vw, 2.65rem)" }}
            >
              A place you trust with your child&apos;s week.
            </h2>
          </div>
          <p
            className="pl-body"
            style={{ margin: 0, maxWidth: 360, fontSize: "0.95rem" }}
          >
            Every class, recap and tutor check is built around calm, accountable
            learning — so families always know where things stand.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PRINCIPLES.map((p, idx) => {
            const isHovered = hoveredIndex === idx;
            return (
              <div
                key={p.title}
                className="pl-card"
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                style={{
                  padding: "clamp(24px, 3vw, 34px)",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div
                  style={{
                    height: 196,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 20,
                  }}
                >
                  {p.id === "spring" && <SpringGraphic hovered={isHovered} />}
                  {p.id === "dots" && <DotMatrixGraphic hovered={isHovered} />}
                  {p.id === "orbital" && <OrbitalGraphic hovered={isHovered} />}
                </div>

                <h3
                  style={{
                    margin: 0,
                    marginBottom: 10,
                    fontFamily: '"Season Mix", Georgia, serif',
                    fontWeight: 400,
                    fontSize: "clamp(1.2rem, 1.8vw, 1.45rem)",
                    letterSpacing: "-0.02em",
                    color: "var(--pl-ink)",
                  }}
                >
                  {p.title}
                </h3>
                <p
                  className="pl-body"
                  style={{ margin: 0, fontSize: "0.95rem", lineHeight: 1.65 }}
                >
                  {p.body}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
