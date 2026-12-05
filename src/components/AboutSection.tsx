"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Clock,
  GraduationCap,
  Star,
  Users,
} from "lucide-react";

const STATS = [
  { value: "10K+", label: "Verified Tutors", Icon: Users },
  { value: "100+", label: "Subjects Covered", Icon: GraduationCap },
  { value: "30K+", label: "Students Taught", Icon: Star },
  { value: "3L+", label: "Hours Done", Icon: Clock },
  { value: "4.9★", label: "Average Rating", Icon: Award },
];

export default function AboutSection() {
  return (
    <section className="relative w-full" id="about">
      <div className="hg-about-grid">
        {/* Left Column */}
        <div className="flex flex-col gap-5">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2.5 w-fit">
            <span className="w-7 h-7 rounded-full bg-[#FFF3E8] border border-[#F97316]/15 flex items-center justify-center text-[#F97316] shrink-0">
              {/* Phosphor House */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                fill="currentColor"
                viewBox="0 0 256 256"
                aria-hidden="true"
              >
                <path d="M219.31,108.68l-80-80a16,16,0,0,0-22.62,0l-80,80A15.87,15.87,0,0,0,32,120v96a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V160h32v56a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V120A15.87,15.87,0,0,0,219.31,108.68ZM208,208H160V152a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8v56H48V120l80-80,80,80Z" />
              </svg>
            </span>
            <span className="font-matter text-[11px] font-semibold tracking-[3px] uppercase text-[#666]">
              About <span className="text-[#312E81]">Home</span>
              <span className="text-[#F97316]">Guru</span>
            </span>
          </div>

          {/* Heading */}
          <h2 className="font-season-mix text-[36px] sm:text-[44px] xl:text-[50px] text-[#111] leading-[1.08] tracking-tight m-0">
            Not just tutoring,
            <br />
            <span className="relative inline-block text-[#F97316]">
              Personalised
              <svg
                aria-hidden="true"
                viewBox="0 0 220 12"
                fill="none"
                className="absolute left-0 -bottom-1.5 w-full h-2.5 pointer-events-none"
                preserveAspectRatio="none"
              >
                <path
                  d="M2 9.5C62 2.5 148 2 218 7.5"
                  stroke="#F97316"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  opacity="0.7"
                />
              </svg>
            </span>{" "}
            learning.
          </h2>

          {/* Description */}
          <div className="flex flex-col gap-3 max-w-[540px]">
            <p className="font-matter text-[#555] text-[15px] md:text-[16px] leading-[1.7] m-0">
              HomeGuru connects learners of all age groups with the world&apos;s best tutors —
              making high-quality education accessible at every stage of life.
            </p>
            <p className="font-matter text-[#555] text-[15px] md:text-[16px] leading-[1.7] m-0">
              Whether you&apos;re just starting out or advancing your skills, it connects you with
              the right tutor for any subject, level, or goal, ensuring focused learning and real
              results.
            </p>
          </div>

          {/* 5 Compact Stat Cards in 1 Row on Desktop */}
          <div className="hg-about-stats pt-2">
            {STATS.map(({ value, label, Icon }) => (
              <div
                key={label}
                className="flex flex-col items-center text-center justify-center gap-1.5 px-2.5 py-3.5 rounded-2xl bg-white border border-[#EBEBEB] transition-all duration-200 hover:border-[#ddd] hover:shadow-[0_6px_20px_rgba(0,0,0,0.05)] hover:-translate-y-0.5"
              >
                <div className="flex items-center justify-center gap-1.5">
                  <span className="w-6 h-6 rounded-full bg-[#FFF3E8] text-[#F97316] flex items-center justify-center shrink-0">
                    <Icon className="w-3 h-3" strokeWidth={2.2} />
                  </span>
                  <span className="font-season-mix text-[19px] xl:text-[21px] text-[#111] leading-none tracking-tight whitespace-nowrap">
                    {value}
                  </span>
                </div>
                <span className="font-matter text-[10.5px] text-[#666] font-medium leading-tight">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column */}
        <div className="flex flex-col items-center lg:items-end gap-4">
          <div className="relative w-full max-w-[360px]">
            {/* Soft Light-Orange Shading Behind Right Side */}
            <svg
              aria-hidden="true"
              viewBox="0 0 460 390"
              fill="none"
              className="absolute -right-5 -bottom-5 w-[82%] h-[90%] pointer-events-none select-none"
            >
              <defs>
                <linearGradient id="hgAboutPeach" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#F97316" stopOpacity="0.12" />
                  <stop offset="100%" stopColor="#FDBA74" stopOpacity="0.05" />
                </linearGradient>
              </defs>
              <path
                d="M150 65C235 20 355 15 418 78C468 128 455 245 415 315C375 385 265 388 165 375C75 363 22 308 32 225C42 142 75 105 150 65Z"
                fill="url(#hgAboutPeach)"
              />
            </svg>

            {/* SVG ClipPath matching the organic silhouette */}
            <svg width="0" height="0" className="absolute" aria-hidden="true">
              <defs>
                <clipPath id="hgAboutPhotoBlob" clipPathUnits="objectBoundingBox">
                  <path d="M0.24,0.12 C0.29,0.03 0.43,0.01 0.62,0.02 C0.79,0.03 0.88,0.12 0.88,0.28 C0.88,0.41 0.81,0.50 0.77,0.63 C0.73,0.75 0.72,0.88 0.59,0.93 C0.45,0.98 0.25,0.97 0.12,0.94 C0.03,0.91 0.02,0.80 0.05,0.64 C0.08,0.48 0.11,0.34 0.16,0.23 C0.19,0.17 0.21,0.16 0.24,0.12 Z" />
                </clipPath>
              </defs>
            </svg>

            {/* Organic-Clipped Photo */}
            <div
              className="relative w-full aspect-[460/360] overflow-hidden bg-[#FFF7ED]"
              style={{ clipPath: "url(#hgAboutPhotoBlob)" }}
            >
              <img
                src="/about-homeguru.jpg"
                alt="HomeGuru tutor guiding a student during a personalised learning session"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          {/* CTA Button */}
          <div className="w-full max-w-[360px] flex justify-center lg:justify-end pr-2">
            <Link
              href="/about-us"
              className="inline-flex items-center gap-2 bg-[#F97316] hover:bg-[#ea680c] text-white font-matter font-semibold text-sm px-6 py-3 rounded-full shadow-[0_6px_20px_rgba(249,115,22,0.22)] transition-all duration-200 hover:-translate-y-0.5"
            >
              <span>Know more about us</span>
              <ArrowRight className="w-4 h-4" strokeWidth={2.2} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
