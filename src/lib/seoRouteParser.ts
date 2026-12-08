export type SeoPageKind =
  | "tutor-in-location"
  | "teach-online"
  | "online-tuition"
  | "board-tutor"
  | "class-tutor"
  | "comparison"
  | "tutor-jobs";

export interface ParsedSeoRoute {
  kind: SeoPageKind;
  title: string;
  headline: string;
  accent: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryHref: string;
  secondaryLabel: string;
  breadcrumb: string;
  subject?: string;
  location?: string;
  competitor?: string;
}

const TUTOR_JOB_SLUGS = new Set([
  "online-teaching-jobs",
  "part-time-teaching-jobs-online",
  "work-from-home-teaching-jobs",
  "freelance-teaching-jobs",
  "earn-money-teaching-online",
  "one-on-one-tutoring-jobs",
  "home-tutor-jobs",
  "private-tutor-jobs",
  "tutor-jobs-for-graduates",
  "online-tutor-registration",
]);

function titleCase(str: string): string {
  const upperMap: Record<string, string> = {
    cbse: "CBSE",
    icse: "ICSE",
    ib: "IB",
    igcse: "IGCSE",
    jee: "JEE",
    neet: "NEET",
    upsc: "UPSC",
    uae: "UAE",
    uk: "UK",
    usa: "USA",
    ielts: "IELTS",
    sat: "SAT",
    byju: "BYJU'S",
    "byju-s": "BYJU'S",
  };
  return str
    .split("-")
    .filter(Boolean)
    .map((w) => upperMap[w.toLowerCase()] || w[0].toUpperCase() + w.slice(1))
    .join(" ");
}

export function parseSeoSlug(slug: string): ParsedSeoRoute | null {
  // 1. Comparison pages: homeguru-vs-*
  if (slug.startsWith("homeguru-vs-")) {
    const rawComp = slug.replace("homeguru-vs-", "");
    const competitor = titleCase(rawComp);
    return {
      kind: "comparison",
      competitor,
      title: `HomeGuru vs ${competitor} | Best Online Tutoring Platform India`,
      headline: `HomeGuru vs `,
      accent: competitor,
      description: `Compare HomeGuru and ${competitor} on 1-on-1 personalisation, tutor verification, free demo classes, and transparent per-session pricing starting ₹199.`,
      ctaLabel: "Try HomeGuru Free Demo",
      ctaHref: "/free-demo",
      secondaryHref: "/find-tutor",
      secondaryLabel: "Browse Tutors",
      breadcrumb: `HomeGuru vs ${competitor}`,
    };
  }

  // 2. Subject tutor in city/state/country: *-tutor-in-*
  const tutorInIdx = slug.indexOf("-tutor-in-");
  if (tutorInIdx > 0) {
    const subject = titleCase(slug.slice(0, tutorInIdx));
    const location = titleCase(slug.slice(tutorInIdx + "-tutor-in-".length));
    return {
      kind: "tutor-in-location",
      subject,
      location,
      title: `Best ${subject} Tutors in ${location} | HomeGuru`,
      headline: `Best ${subject} Tutors in `,
      accent: location,
      description: `Learn ${subject} 1-on-1 with verified expert tutors in ${location}. CBSE, ICSE, IB, IGCSE & Competitive Exam prep starting ₹199/session with a free demo.`,
      ctaLabel: `Find ${subject} Tutors in ${location}`,
      ctaHref: `/find-tutor?q=${encodeURIComponent(subject + " " + location)}`,
      secondaryHref: "/free-demo",
      secondaryLabel: "Book Free Demo",
      breadcrumb: `${subject} Tutor in ${location}`,
    };
  }

  // 3. Teach online: teach-*-online
  if (slug.startsWith("teach-") && slug.endsWith("-online")) {
    const subject = titleCase(slug.slice("teach-".length, -"-online".length));
    return {
      kind: "teach-online",
      subject,
      title: `Teach ${subject} Online & Earn ₹500–₹2,000/Session | HomeGuru`,
      headline: `Teach ${subject} Online on `,
      accent: "HomeGuru",
      description: `Join 10,000+ verified tutors teaching ${subject} 1-on-1 online. Set your own hourly rate, choose flexible timings, and get weekly bank payouts.`,
      ctaLabel: `Apply to Teach ${subject}`,
      ctaHref: "/become-a-tutor",
      secondaryHref: "/how-it-works",
      secondaryLabel: "How It Works",
      breadcrumb: `Teach ${subject} Online`,
    };
  }

  // 4. Online tuition: online-tuition-*
  if (slug.startsWith("online-tuition-")) {
    const subject = titleCase(slug.slice("online-tuition-".length));
    return {
      kind: "online-tuition",
      subject,
      title: `Online ${subject} Tuition (1-on-1 Live) | HomeGuru`,
      headline: `Online ${subject} `,
      accent: "Tuition",
      description: `Personalised 1-on-1 online ${subject} tuition for CBSE, ICSE, IB, IGCSE & State Boards. Book a free 30–45 min demo session today.`,
      ctaLabel: `Book Free ${subject} Demo`,
      ctaHref: "/free-demo",
      secondaryHref: `/find-tutor?q=${encodeURIComponent(subject)}`,
      secondaryLabel: "Browse Tutors",
      breadcrumb: `Online ${subject} Tuition`,
    };
  }

  // 5. Board tutor: cbse-*, icse-*, ib-*, igcse-*
  if (/^(cbse|icse|ib|igcse)-/.test(slug)) {
    const label = titleCase(slug);
    return {
      kind: "board-tutor",
      title: `${label} | Verified 1-on-1 Online Tutors | HomeGuru`,
      headline: `Verified `,
      accent: label,
      description: `Structured 1-on-1 ${label} coaching with experienced board specialists, past-paper practice, and regular parent feedback.`,
      ctaLabel: "Book Free Demo",
      ctaHref: "/free-demo",
      secondaryHref: `/find-tutor?q=${encodeURIComponent(label)}`,
      secondaryLabel: "Find Tutors",
      breadcrumb: label,
    };
  }

  // 6. Class tutor: class-*
  if (slug.startsWith("class-")) {
    const label = titleCase(slug);
    return {
      kind: "class-tutor",
      title: `${label} | 1-on-1 Online Tuition | HomeGuru`,
      headline: `1-on-1 `,
      accent: label,
      description: `Excel in ${label} with personalised 1-on-1 online classes, NCERT/board syllabus coverage, and doubt clearing.`,
      ctaLabel: "Book Free Demo",
      ctaHref: "/free-demo",
      secondaryHref: `/find-tutor?q=${encodeURIComponent(label)}`,
      secondaryLabel: "Browse Tutors",
      breadcrumb: label,
    };
  }

  // 7. Tutor jobs: *-teacher-jobs or known job slugs
  if (TUTOR_JOB_SLUGS.has(slug) || slug.endsWith("-teacher-jobs")) {
    const label = titleCase(slug);
    return {
      kind: "tutor-jobs",
      title: `${label} | Work From Home Tutoring | HomeGuru`,
      headline: `${label} at `,
      accent: "HomeGuru",
      description: `Apply for ${label.toLowerCase()} with flexible hours, 1-on-1 live online classes, and weekly payouts starting ₹500–₹2,000 per session.`,
      ctaLabel: "Apply as a Tutor",
      ctaHref: "/become-a-tutor",
      secondaryHref: "/how-it-works",
      secondaryLabel: "Learn More",
      breadcrumb: label,
    };
  }

  return null;
}
