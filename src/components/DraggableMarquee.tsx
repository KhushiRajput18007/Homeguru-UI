"use client";

import React, { useEffect, useMemo, useRef } from "react";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";

if (typeof window !== "undefined") {
  gsap.registerPlugin(Draggable);
}

interface MarqueeItem {
  id?: string | number;
  src: string;
  alt?: string;
  width?: number;
  height?: number;
  imageClassName?: string;
}

interface DraggableMarqueeProps<T extends MarqueeItem> {
  items?: T[];
  speed?: number;
  repeatCount?: number;
  gapClassName?: string;
  className?: string;
  trackClassName?: string;
  itemClassName?: string;
  pauseOnHover?: boolean;
  renderItem?: (item: T, originalIndex: number) => React.ReactNode;
  throwMultiplier?: number;
  throwFriction?: number;
  maxThrowVelocity?: number;
  initialOffset?: number;
  loopStart?: number;
  loopEndMultiplier?: number;
  label?: string;
}

export default function DraggableMarquee<T extends MarqueeItem>({
  items = [],
  speed = 1,
  repeatCount = 3,
  gapClassName = "gap-6",
  className = "",
  trackClassName = "",
  itemClassName = "rounded-2xl",
  pauseOnHover = false,
  renderItem,
  throwMultiplier = 2.8,
  throwFriction = 0.975,
  maxThrowVelocity = 60,
  initialOffset = 0,
  loopStart = 0,
  loopEndMultiplier = -1.02,
  label = "Image marquee. Drag or use the left and right arrow keys.",
}: DraggableMarqueeProps<T>) {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const draggableRef = useRef<Draggable | null>(null);

  const repeatedItems = useMemo(
    () => Array.from({ length: repeatCount }).flatMap(() => items),
    [items, repeatCount]
  );

  useEffect(() => {
    if (!containerRef.current || !trackRef.current || !items.length) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const container = containerRef.current!;
        const track = trackRef.current!;

        let singleSetWidth = 0;
        let currentX = initialOffset;
        let throwVel = 0;
        let isHovered = false;
        let isDragging = false;
        let lastDragX = 0;
        let lastDragTime = 0;
        let wrapFn = (val: number) => val;
        let rafId: number | null = null;
        const observers: ResizeObserver[] = [];

        const setX = gsap.quickSetter(track, "x", "px");

        const getGap = () => {
          const style = window.getComputedStyle(track);
          return parseFloat(style.columnGap || style.gap || "0");
        };

        const updateWrap = () => {
          const min = singleSetWidth * loopEndMultiplier;
          const max = loopStart;
          wrapFn = gsap.utils.wrap(min, max);
        };

        const getProgress = () => {
          if (!singleSetWidth) return 0;
          const min = singleSetWidth * loopEndMultiplier;
          const max = loopStart;
          const span = max - min;
          if (!span) return 0;
          let x = currentX;
          while (x < min) x += span;
          while (x > max) x -= span;
          return (x - min) / span;
        };

        const setProgress = (p: number) => {
          if (!singleSetWidth) return;
          const min = singleSetWidth * loopEndMultiplier;
          const span = loopStart - min;
          currentX = min + span * p;
          currentX = wrapFn(currentX);
          setX(currentX);
          if (draggableRef.current) {
            (draggableRef.current as Draggable & { x: number }).x = currentX;
          }
        };

        const measure = () => {
          const children = Array.from(track.children) as HTMLElement[];
          const perSet = Math.floor(children.length / repeatCount);
          const firstSet = children.slice(0, perSet);
          const gap = getGap();
          if (!firstSet.length) return;

          const prevProgress = getProgress();
          singleSetWidth =
            firstSet.reduce((sum, el) => sum + el.getBoundingClientRect().width, 0) +
            gap * Math.max(0, firstSet.length - 1);

          updateWrap();
          if (Number.isFinite(prevProgress)) {
            setProgress(prevProgress);
          } else {
            currentX = wrapFn(initialOffset);
            setX(currentX);
          }
        };

        const scheduleMeasure = () => {
          if (rafId) cancelAnimationFrame(rafId);
          rafId = requestAnimationFrame(() => {
            measure();
          });
        };

        const onTick = () => {
          if (!isDragging) {
            if (!(pauseOnHover && isHovered)) {
              currentX -= speed;
            }
            currentX += throwVel;
            throwVel *= throwFriction;
            if (Math.abs(throwVel) < 0.01) throwVel = 0;
          }
          currentX = wrapFn(currentX);
          setX(currentX);
        };

        measure();

        draggableRef.current = Draggable.create(track, {
          type: "x",
          allowContextMenu: true,
          dragClickables: true,
          onPress() {
            isDragging = true;
            throwVel = 0;
            const d = this as Draggable & { x: number };
            d.x = currentX;
            lastDragX = d.x;
            lastDragTime = performance.now();
          },
          onDrag() {
            const now = performance.now();
            const d = this as Draggable & { x: number };
            const dx = d.x - lastDragX;
            const dt = now - lastDragTime;
            currentX = wrapFn(d.x);
            setX(currentX);
            d.x = currentX;
            if (dt > 0) {
              const vel = (dx / dt) * 36.67;
              throwVel = gsap.utils.clamp(-maxThrowVelocity, maxThrowVelocity, vel * throwMultiplier);
            }
            lastDragX = d.x;
            lastDragTime = now;
          },
          onRelease() {
            isDragging = false;
          },
        })[0];

        const onMouseEnter = () => {
          isHovered = true;
        };
        const onMouseLeave = () => {
          isHovered = false;
        };
        if (pauseOnHover) {
          container.addEventListener("mouseenter", onMouseEnter);
          container.addEventListener("mouseleave", onMouseLeave);
        }

        const onKeyDown = (e: KeyboardEvent) => {
          if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
          e.preventDefault();
          currentX = wrapFn(
            currentX + (e.key === "ArrowLeft" ? 1 : -1) * container.clientWidth * 0.35
          );
          throwVel = 0;
          setX(currentX);
        };

        container.addEventListener("keydown", onKeyDown);
        window.addEventListener("resize", scheduleMeasure);

        const trackChildren = Array.from(track.children) as HTMLElement[];
        const perSet = Math.floor(trackChildren.length / repeatCount);
        const firstSet = trackChildren.slice(0, perSet);

        const trackObserver = new ResizeObserver(() => scheduleMeasure());
        trackObserver.observe(track);
        observers.push(trackObserver);

        firstSet.forEach((child) => {
          const obs = new ResizeObserver(() => scheduleMeasure());
          obs.observe(child);
          observers.push(obs);
          child.querySelectorAll("img").forEach((img) => {
            if (!img.complete) {
              img.addEventListener("load", scheduleMeasure);
            }
          });
        });

        gsap.ticker.add(onTick);

        return () => {
          container.removeEventListener("keydown", onKeyDown);
          window.removeEventListener("resize", scheduleMeasure);
          if (pauseOnHover) {
            container.removeEventListener("mouseenter", onMouseEnter);
            container.removeEventListener("mouseleave", onMouseLeave);
          }
          gsap.ticker.remove(onTick);
          if (rafId) cancelAnimationFrame(rafId);
          observers.forEach((obs) => obs.disconnect());
          trackChildren.forEach((child) => {
            child.querySelectorAll("img").forEach((img) => {
              img.removeEventListener("load", scheduleMeasure);
            });
          });
          if (draggableRef.current) {
            draggableRef.current.kill();
            draggableRef.current = null;
          }
        };
      },
      containerRef
    );

    return () => mm.revert();
  }, [
    items,
    speed,
    repeatCount,
    pauseOnHover,
    throwMultiplier,
    throwFriction,
    maxThrowVelocity,
    initialOffset,
    loopStart,
    loopEndMultiplier,
  ]);

  if (!items.length) return null;

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      role="region"
      aria-label={label}
      className={`obsidian-draggable-marquee relative w-full overflow-hidden cursor-grab outline-offset-4 focus-visible:outline-2 focus-visible:outline-ring active:cursor-grabbing ${className}`}
    >
      <div ref={trackRef} className={`flex w-max items-center ${gapClassName} ${trackClassName}`}>
        {repeatedItems.map((item, idx) => (
          <div
            key={`${item?.id ?? item?.src ?? "item"}-${idx}`}
            className={`shrink-0 ${itemClassName}`}
            aria-hidden={idx >= items.length}
            data-marquee-copy={idx >= items.length ? "duplicate" : "original"}
          >
            {renderItem ? (
              renderItem(item, idx % items.length)
            ) : (
              <img loading="lazy" decoding="async"
                src={item.src}
                alt={item.alt ?? "marquee-item"}
                width={item.width ?? 400}
                height={item.height ?? 500}
                className={item.imageClassName ?? "h-auto w-auto object-cover"}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
