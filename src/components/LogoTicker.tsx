"use client";

import React, { useEffect, useState } from "react";

interface LogoSpec {
  src: string;
  alt: string;
  nudgeY: number;
}

interface ProcessedLogo {
  src: string;
  alt: string;
  w: number;
  h: number;
  dy: number;
}

const LOGOS: LogoSpec[] = [
  { src: "/dpiitstartupindia.png", alt: "DPIIT Recognised Startup", nudgeY: 0 },
  { src: "/istart_logo.png", alt: "iStart Rajasthan", nudgeY: 0 },
  {
    src: "https://cdn.prod.website-files.com/6094875660e7caf817a85eb9/699318644845d93bb8086cad_5luo0onxm97j1kd6wuta4c8n3m3t.png",
    alt: "AWS Startups",
    nudgeY: 0,
  },
  { src: "/nvidiainception.png", alt: "NVIDIA Inception Program", nudgeY: 0 },
];

const TARGET_AREA = 4800;
const MAX_W = 140;
const MAX_H = 44;
const BOX_H = 64;

const clamp = (val: number, min: number, max: number) => Math.min(max, Math.max(min, val));

function computeBoxSize(aspect: number) {
  const safeAspect = Number.isFinite(aspect) && aspect > 0 ? aspect : 3;
  let w = Math.sqrt(TARGET_AREA * safeAspect);
  let h = w / safeAspect;
  if (h > MAX_H) {
    h = MAX_H;
    w = h * safeAspect;
  }
  if (w > MAX_W) {
    w = MAX_W;
    h = w / safeAspect;
  }
  return { w: Math.round(w), h: Math.round(h) };
}

function loadImg(src: string, useCors: boolean): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    if (useCors) img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function cropAndMeasure(img: HTMLImageElement) {
  try {
    const nw = img.naturalWidth;
    const nh = img.naturalHeight;
    if (!nw || !nh) return null;

    const scale = Math.min(1, 400 / Math.max(nw, nh));
    const sw = Math.max(1, Math.round(nw * scale));
    const sh = Math.max(1, Math.round(nh * scale));
    const canvas = document.createElement("canvas");
    canvas.width = sw;
    canvas.height = sh;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return null;

    ctx.drawImage(img, 0, 0, sw, sh);
    const { data } = ctx.getImageData(0, 0, sw, sh);

    let minX = sw;
    let minY = sh;
    let maxX = -1;
    let maxY = -1;
    let weightSum = 0;
    let weightedY = 0;

    for (let y = 0; y < sh; y++) {
      for (let x = 0; x < sw; x++) {
        const idx = (y * sw + x) * 4;
        const r = data[idx];
        const g = data[idx + 1];
        const b = data[idx + 2];
        const a = data[idx + 3];
        if (a < 16 || (r > 245 && g > 245 && b > 245)) continue;

        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;

        const lum = 0.299 * r + 0.587 * g + 0.114 * b;
        const w = (a / 255) * (0.25 + 0.75 * (1 - lum / 255));
        weightSum += w;
        weightedY += w * (y + 0.5);
      }
    }

    if (maxX < 0) return null;

    const pad = 1;
    const x0 = Math.max(0, minX - pad);
    const y0 = Math.max(0, minY - pad);
    const x1 = Math.min(sw, maxX + 1 + pad);
    const y1 = Math.min(sh, maxY + 1 + pad);

    const sx = Math.floor(x0 / scale);
    const sy = Math.floor(y0 / scale);
    const cw = Math.min(nw - sx, Math.ceil((x1 - x0) / scale));
    const ch = Math.min(nh - sy, Math.ceil((y1 - y0) / scale));
    if (cw < 1 || ch < 1) return null;

    const cy = weightSum > 0 ? weightedY / weightSum : (minY + maxY + 1) / 2;
    const normCy = clamp((cy - y0) / Math.max(1, y1 - y0), 0, 1);

    const out = document.createElement("canvas");
    out.width = cw;
    out.height = ch;
    const octx = out.getContext("2d");
    if (!octx) return null;

    octx.drawImage(img, sx, sy, cw, ch, 0, 0, cw, ch);
    return { src: out.toDataURL("image/png"), aspect: cw / ch, cy: normCy };
  } catch {
    return null;
  }
}

async function processLogo(src: string) {
  const corsImg = await loadImg(src, true);
  if (corsImg) {
    const cropped = cropAndMeasure(corsImg);
    if (cropped) return cropped;
    return { src, aspect: corsImg.naturalWidth / corsImg.naturalHeight, cy: 0.5 };
  }
  const plainImg = await loadImg(src, false);
  if (plainImg) {
    return { src, aspect: plainImg.naturalWidth / plainImg.naturalHeight, cy: 0.5 };
  }
  return { src, aspect: 3, cy: 0.5 };
}

function LogoSet({ logos, setIndex }: { logos: ProcessedLogo[]; setIndex: number }) {
  return (
    <div className="hg-logo-set">
      {logos.map((logo, idx) => (
        <div
          key={`${setIndex}-${idx}`}
          className="hg-logo-item"
          style={{ width: logo.w, height: BOX_H }}
        >
          <img
            alt={logo.alt}
            src={logo.src}
            loading={setIndex === 0 ? "eager" : "lazy"}
            decoding="async"
            draggable={false}
            style={{
              width: logo.w,
              height: logo.h,
              objectFit: "contain",
              objectPosition: "center",
              display: "block",
              transform: logo.dy ? `translateY(${logo.dy}px)` : undefined,
            }}
          />
        </div>
      ))}
    </div>
  );
}

export default function LogoTicker() {
  const [processed, setProcessed] = useState<ProcessedLogo[] | null>(null);

  useEffect(() => {
    let mounted = true;
    Promise.all(
      LOGOS.map(async (item) => {
        const { src, aspect, cy } = await processLogo(item.src);
        const { w, h } = computeBoxSize(aspect);
        const maxShift = Math.max(0, (BOX_H - h) / 2);
        const shift = clamp((0.5 - cy) * h, -maxShift, maxShift);
        const dy = Math.round((shift + (item.nudgeY ?? 0)) * 10) / 10;
        return { alt: item.alt, src, w, h, dy };
      })
    ).then((res) => {
      if (mounted) setProcessed(res);
    });
    return () => {
      mounted = false;
    };
  }, []);

  const logos =
    processed ??
    LOGOS.map((item) => ({ src: item.src, alt: item.alt, w: 110, h: 38, dy: 0 }));

  return (
    <>
      <style>{`
        @keyframes hg-ticker {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .hg-ticker-track {
          --hg-gap: 64px;
          display: flex;
          width: max-content;
          flex-wrap: nowrap;
          align-items: center;
          animation: hg-ticker 28s linear infinite;
          will-change: transform;
        }
        .hg-ticker-track:hover {
          animation-play-state: paused;
        }
        .hg-logo-set {
          display: flex;
          flex: 0 0 auto;
          flex-wrap: nowrap;
          align-items: center;
        }
        .hg-logo-item {
          display: flex;
          flex: 0 0 auto;
          align-items: center;
          justify-content: center;
          margin-right: var(--hg-gap);
        }
        @media (max-width: 640px) {
          .hg-ticker-track {
            --hg-gap: 40px;
            animation-duration: 24s;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .hg-ticker-track {
            animation: none;
            transform: translateX(0);
          }
        }
      `}</style>
      <section className="relative overflow-hidden bg-white py-10 md:py-12">
        <div className="mx-auto max-w-[1400px] px-6">
          <p className="font-matter text-[11px] font-semibold tracking-[4px] uppercase text-gray-400 text-center mb-8">
            Recognised &amp; Partnered With
          </p>
        </div>
        <div className="mx-auto w-full max-w-[1400px]">
          <div
            className="relative flex w-full overflow-hidden"
            style={{
              opacity: processed ? 1 : 0,
              transition: "opacity 0.4s ease",
              maskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
            }}
          >
            <div className="hg-ticker-track">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <LogoSet key={i} logos={logos} setIndex={i} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
