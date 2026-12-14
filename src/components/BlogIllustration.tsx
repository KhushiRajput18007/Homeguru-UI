"use client";

import React from "react";
import {
  ShieldCheck,
  BookOpen,
  Target,
  Brain,
  Sparkles,
  GraduationCap,
} from "lucide-react";

export interface CategoryTheme {
  bg: string;
  fg: string;
  accent: string;
  variant: number;
}

const CATEGORY_THEMES: Record<string, CategoryTheme> = {
  "Exam Prep": { bg: "#6491c4", fg: "#ffffff", accent: "#18181b", variant: 0 },
  "Parent Guide": { bg: "#cf6d47", fg: "#ffffff", accent: "#18181b", variant: 1 },
  "Study Skills": { bg: "#d9d4c9", fg: "#ffffff", accent: "#18181b", variant: 2 },
  "Learning Science": { bg: "#cbc9d9", fg: "#ffffff", accent: "#18181b", variant: 3 },
  "EdTech & Careers": { bg: "#b85c7e", fg: "#ffffff", accent: "#18181b", variant: 4 },
  EdTech: { bg: "#b85c7e", fg: "#ffffff", accent: "#18181b", variant: 4 },
  Education: { bg: "#6f8f72", fg: "#ffffff", accent: "#18181b", variant: 5 },
};

const FALLBACK_THEMES: CategoryTheme[] = Object.values(CATEGORY_THEMES);

export function getCategoryTheme(category: string): CategoryTheme {
  if (CATEGORY_THEMES[category]) {
    return CATEGORY_THEMES[category];
  }
  let hash = 0;
  for (let i = 0; i < category.length; i++) {
    hash = (hash * 31 + category.charCodeAt(i)) >>> 0;
  }
  return FALLBACK_THEMES[hash % FALLBACK_THEMES.length];
}

export function CategoryIcon({ category }: { category: string }) {
  const props = { size: 13, strokeWidth: 1.8 };
  switch (category) {
    case "Parent Guide":
      return <ShieldCheck {...props} />;
    case "Study Skills":
      return <BookOpen {...props} />;
    case "Exam Prep":
      return <Target {...props} />;
    case "Learning Science":
      return <Brain {...props} />;
    case "EdTech":
    case "EdTech & Careers":
      return <Sparkles {...props} />;
    default:
      return <GraduationCap {...props} />;
  }
}

export function CardIllustration({
  theme,
  height = 176,
  iconSize = 104,
}: {
  theme: CategoryTheme;
  height?: number | string;
  iconSize?: number;
}) {
  const { variant, bg, fg, accent } = theme;
  return (
    <div
      style={{
        width: "100%",
        height,
        background: bg,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        flexShrink: 0,
      }}
    >
      {variant === 0 && (
        <svg width={iconSize} height={iconSize} viewBox="0 0 104 104" fill="none" aria-hidden="true">
          <circle cx="38" cy="34" r="14" fill={fg} />
          <rect x="24" y="50" width="28" height="32" rx="4" fill={fg} />
          <polygon points="72,22 88,48 56,48" fill={fg} />
          <polygon points="72,48 88,74 56,74" fill={fg} />
          <path d="M38 34 L72 48 L38 74 Z" stroke={accent} strokeWidth="2.5" fill="none" />
          <circle cx="38" cy="34" r="3" fill={accent} />
          <circle cx="72" cy="48" r="3" fill={accent} />
          <circle cx="38" cy="74" r="3" fill={accent} />
        </svg>
      )}
      {variant === 1 && (
        <svg width={iconSize} height={iconSize} viewBox="0 0 104 104" fill="none" aria-hidden="true">
          <line x1="22" y1="34" x2="82" y2="34" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="22" y1="52" x2="82" y2="52" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="40" cy="34" r="7" fill={fg} />
          <circle cx="66" cy="52" r="7" fill={fg} />
          <path
            d="M52 80 L52 54 M52 54 C52 48 60 48 60 54 L60 68 M60 58 C60 53 67 53 67 58 L67 70 M44 66 L52 58"
            stroke={accent}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
      {variant === 2 && (
        <svg width={iconSize} height={iconSize} viewBox="0 0 104 104" fill="none" aria-hidden="true">
          <rect x="34" y="48" width="14" height="32" fill={fg} />
          <rect x="56" y="48" width="14" height="32" fill={fg} />
          <rect x="30" y="30" width="44" height="16" transform="rotate(-10 52 38)" fill={fg} />
          <path
            d="M22 40 C28 32 36 34 38 40 C34 44 28 45 22 40 Z"
            stroke={accent}
            strokeWidth="2.2"
            fill="none"
          />
        </svg>
      )}
      {variant === 3 && (
        <svg width={iconSize} height={iconSize} viewBox="0 0 104 104" fill="none" aria-hidden="true">
          <line x1="42" y1="42" x2="26" y2="28" stroke={fg} strokeWidth="2.5" />
          <line x1="42" y1="42" x2="54" y2="22" stroke={fg} strokeWidth="2.5" />
          <line x1="42" y1="42" x2="22" y2="54" stroke={fg} strokeWidth="2.5" />
          <circle cx="26" cy="28" r="4" fill={fg} />
          <circle cx="54" cy="22" r="4" fill={fg} />
          <circle cx="22" cy="54" r="4" fill={fg} />
          <circle cx="42" cy="42" r="5" fill={fg} />
          <polygon points="44,44 76,58 63,64 58,78" fill={bg} stroke={accent} strokeWidth="2.5" strokeLinejoin="round" />
        </svg>
      )}
      {variant === 4 && (
        <svg width={iconSize} height={iconSize} viewBox="0 0 104 104" fill="none" aria-hidden="true">
          <circle cx="52" cy="52" r="26" fill={fg} stroke={accent} strokeWidth="2.2" />
          <ellipse cx="52" cy="52" rx="12" ry="26" stroke={accent} strokeWidth="2" fill="none" />
          <line x1="26" y1="52" x2="78" y2="52" stroke={accent} strokeWidth="2" />
          <path d="M30 39 Q52 44 74 39" stroke={accent} strokeWidth="1.8" fill="none" />
          <path d="M30 65 Q52 60 74 65" stroke={accent} strokeWidth="1.8" fill="none" />
          <circle cx="40" cy="39" r="3" fill={accent} />
          <circle cx="64" cy="52" r="3" fill={accent} />
          <circle cx="52" cy="63" r="3" fill={accent} />
        </svg>
      )}
      {variant === 5 && (
        <svg width={iconSize} height={iconSize} viewBox="0 0 104 104" fill="none" aria-hidden="true">
          <polygon points="52,48 68,78 36,78" fill={fg} />
          <line x1="24" y1="48" x2="80" y2="48" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="70" cy="36" r="10" stroke={accent} strokeWidth="2.2" fill="none" />
          <circle cx="30" cy="41" r="5" stroke={accent} strokeWidth="2" fill="none" />
          <circle cx="40" cy="41" r="5" stroke={accent} strokeWidth="2" fill="none" />
          <circle cx="35" cy="32" r="5" stroke={accent} strokeWidth="2" fill="none" />
        </svg>
      )}
    </div>
  );
}
