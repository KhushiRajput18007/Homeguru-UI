"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, type MotionValue } from "framer-motion";

export function FollowerPointerCard({
  children,
  className,
  title,
}: {
  children: React.ReactNode;
  className?: string;
  title?: string;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const ref = useRef<HTMLDivElement>(null);
  const [rect, setRect] = useState<DOMRect | null>(null);
  const [isInside, setIsInside] = useState(false);
  const [isCoarse, setIsCoarse] = useState(false);

  useEffect(() => {
    setIsCoarse(window.matchMedia("(pointer: coarse)").matches);
    const updateRect = () => {
      if (ref.current) {
        setRect(ref.current.getBoundingClientRect());
      }
    };
    updateRect();
    window.addEventListener("scroll", updateRect, { passive: true });
    window.addEventListener("resize", updateRect);
    return () => {
      window.removeEventListener("scroll", updateRect);
      window.removeEventListener("resize", updateRect);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (rect) {
      x.set(e.clientX - rect.left);
      y.set(e.clientY - rect.top);
    }
  };

  return (
    <div
      ref={ref}
      onMouseEnter={() => setIsInside(true)}
      onMouseLeave={() => setIsInside(false)}
      onMouseMove={handleMouseMove}
      style={{
        cursor: isCoarse ? "auto" : "none",
        overflow: "visible",
      }}
      className={`relative ${className ?? ""}`}
    >
      {isCoarse && (
        <div
          style={{
            position: "absolute",
            bottom: 12,
            right: 12,
            zIndex: 50,
            display: "flex",
            alignItems: "center",
            gap: 6,
            pointerEvents: "none",
          }}
        >
          <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
            <path
              d="M3 2L17 9L10 11L7 18L3 2Z"
              fill="#231c26"
              stroke="#4A38BD"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
          </svg>
          <span
            style={{
              backgroundColor: "#231c26",
              color: "#fff",
              borderRadius: 999,
              padding: "2px 10px",
              fontSize: 11,
              fontWeight: 500,
              whiteSpace: "nowrap",
            }}
          >
            {title || "HomeGuru"}
          </span>
        </div>
      )}

      <AnimatePresence>
        {!isCoarse && isInside && <FollowPointer x={x} y={y} title={title} />}
      </AnimatePresence>

      {children}
    </div>
  );
}

function FollowPointer({
  x,
  y,
  title,
}: {
  x: MotionValue<number>;
  y: MotionValue<number>;
  title?: string;
}) {
  return (
    <motion.div
      className="absolute z-[9999]"
      style={{
        top: y,
        left: x,
        pointerEvents: "none",
        transform: "translate(-2px, -2px)",
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div
        style={{
          position: "relative",
          display: "inline-flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: 4,
        }}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M3 2L17 9L10 11L7 18L3 2Z"
            fill="#231c26"
            stroke="#4A38BD"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </svg>
        <div
          style={{
            marginLeft: 8,
            backgroundColor: "#231c26",
            color: "#fff",
            whiteSpace: "nowrap",
            borderRadius: 999,
            padding: "4px 12px",
            fontSize: 12,
            fontWeight: 600,
          }}
        >
          {title || "HomeGuru"}
        </div>
      </div>
    </motion.div>
  );
}
