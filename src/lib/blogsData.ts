export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  image: string;
  excerpt: string;
  content: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "are-online-classes-safe-for-students",
    title: "Are Online Classes Safe for Students?",
    category: "Parent Guide",
    readTime: "5 min read",
    date: "Dec 2026",
    image: "/uploads/1780866186188-0lye4g.webp",
    excerpt:
      "A practical guide for parents on how verified 1-on-1 tutoring platforms protect student privacy, safety, and academic focus.",
    content: [
      "As online 1-on-1 tutoring becomes mainstream across India, parents rightly ask whether virtual classrooms are safe, distraction-free, and accountable.",
      "On HomeGuru, every tutor undergoes identity verification, academic credential screening, and a live teaching demo evaluation before appearing on the platform.",
      "Unlike unmoderated public video links, all classes run inside authenticated classrooms with parent visibility, attendance logs, and transparent session feedback.",
      "Parents can also sit in on the free 30–45 minute demo session to evaluate teaching quality and rapport before committing.",
    ],
  },
  {
    slug: "why-reading-is-still-one-of-the-most-powerful-skills-a-student-can-develop",
    title: "Why Reading Is Still One of the Most Powerful Skills a Student Can Develop",
    category: "Study Skills",
    readTime: "4 min read",
    date: "Dec 2026",
    image: "/uploads/1780866186188-0lye4g.webp",
    excerpt:
      "Deep reading builds comprehension, vocabulary, and analytical stamina across every subject — from Science to Mathematics word problems.",
    content: [
      "In an era of 30-second videos, sustained reading gives students a decisive academic advantage.",
      "Strong readers parse complex exam questions faster, make fewer misreading errors in Maths and Science, and write clearer answers in board and competitive exams.",
    ],
  },
  {
    slug: "why-consistency-beats-talent-in-academic-success",
    title: "Why Consistency Beats Talent in Academic Success",
    category: "Exam Prep",
    readTime: "4 min read",
    date: "Dec 2026",
    image: "/uploads/1780866186188-0lye4g.webp",
    excerpt:
      "Small daily study habits and weekly 1-on-1 check-ins compound far more reliably than last-minute cramming.",
    content: [
      "Most students struggle not because of a lack of ability, but because of irregular study cycles and unaddressed doubts.",
      "A structured 1-on-1 weekly routine keeps momentum steady, turns weak chapters into strengths, and removes pre-exam panic.",
    ],
  },
  {
    slug: "the-hidden-cost-of-learning-gaps-and-why-early-intervention-matters",
    title: "The Hidden Cost of Learning Gaps and Why Early Intervention Matters",
    category: "Learning Science",
    readTime: "5 min read",
    date: "Dec 2026",
    image: "/uploads/1780866186188-0lye4g.webp",
    excerpt:
      "Missing one foundational concept in Class 7 or 8 often snowballs into exam anxiety in Class 10 and 12.",
    content: [
      "Subjects like Mathematics, Physics, and Chemistry are cumulative. A single unclarified topic — such as linear equations or mole concept — silently blocks later chapters.",
      "With 1-on-1 tutoring, a mentor spots and repairs foundational gaps immediately instead of rushing ahead with a 40-student batch.",
    ],
  },
  {
    slug: "can-ai-replace-teachers-what-students-and-parents-need-to-know",
    title: "Can AI Replace Teachers? What Students and Parents Need to Know",
    category: "EdTech",
    readTime: "6 min read",
    date: "Dec 2026",
    image: "/uploads/1780866186188-0lye4g.webp",
    excerpt:
      "AI tools like Guru AI accelerate practice and instant doubt solving — but human mentors provide empathy, accountability, and true inspiration.",
    content: [
      "AI is transforming how students practice problems and revise concepts on demand.",
      "However, real learning happens when an experienced teacher notices hesitation in a student's voice, adapts an explanation in real time, and builds confidence.",
      "At HomeGuru, we combine verified human 1-on-1 tutors with Guru AI practice paths for the best of both worlds.",
    ],
  },
  {
    slug: "how-online-tuition-is-changing-education-in-tier-2-and-tier-3-cities",
    title: "How Online Tuition Is Changing Education in Tier-2 and Tier-3 Cities",
    category: "Education",
    readTime: "4 min read",
    date: "Dec 2026",
    image: "/uploads/1780866186188-0lye4g.webp",
    excerpt:
      "Students in Jaipur, Jodhpur, Lucknow, Patna, and Dehradun now access India's top 1-on-1 subject experts from home.",
    content: [
      "Geography no longer limits access to great teachers. Families across Tier-2 and Tier-3 cities can now book IIT, NIT, and board-specialist tutors online.",
      "Zero commute time means more hours for self-study, rest, and extracurriculars.",
    ],
  },
];

export function formatBlogTitleFromSlug(slug: string): string {
  return slug
    .split("-")
    .map((w) => (w.length > 0 ? w[0].toUpperCase() + w.slice(1) : w))
    .join(" ");
}

function normalizeBlogPost(raw: Record<string, unknown>, idx: number): BlogPost | null {
  const title = typeof raw.title === "string" ? raw.title.trim() : "";
  if (!title) return null;

  const slug =
    typeof raw.slug === "string" && raw.slug.trim()
      ? raw.slug.trim()
      : title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, "") || `post-${idx}`;

  const content = Array.isArray(raw.content)
    ? raw.content.filter((item): item is string => typeof item === "string")
    : typeof raw.content === "string" && raw.content.trim()
    ? raw.content.split(/\n+/).filter(Boolean)
    : [];

  return {
    slug,
    title,
    category:
      typeof raw.category === "string" && raw.category.trim()
        ? raw.category.trim()
        : "Education",
    readTime:
      typeof raw.readTime === "string" && raw.readTime.trim()
        ? raw.readTime.trim()
        : "4 min read",
    date:
      typeof raw.date === "string" && raw.date.trim()
        ? raw.date.trim()
        : "Recent",
    image: typeof raw.image === "string" ? raw.image.trim() : "",
    excerpt:
      typeof raw.excerpt === "string" && raw.excerpt.trim()
        ? raw.excerpt.trim()
        : content[0] || "",
    content,
  };
}

function decodeHtmlEntities(str: string): string {
  return str
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/g, "'")
    .replace(/&nbsp;/g, " ");
}

function inferCategory(title: string, slug: string): string {
  const text = `${title} ${slug}`.toLowerCase();
  if (/(board|exam|jee|neet|cbse|mock|revision|crash|topper|pyq|previous-year|date-sheet|syllabus|paper)/.test(text)) {
    return "Exam Prep";
  }
  if (/(parent|parenting|child|kids|safe|adolescence|triggers)/.test(text)) {
    return "Parent Guide";
  }
  if (/(ai|edtech|online|digital|linkedin|career|foreign-language|financial-literacy|portfolio)/.test(text)) {
    return "EdTech & Careers";
  }
  if (/(reading|memory|communication|english|drawing|time-management|distractions|skills|asking-questions|maths-fun)/.test(text)) {
    return "Study Skills";
  }
  if (/(curiosity|active-learning|conceptual|consistency|learning-gaps|self-reliant|interest)/.test(text)) {
    return "Learning Science";
  }
  return "Education";
}

function parseMirroredBlogsHtml(html: string): BlogPost[] {
  const articles = html.match(/<article>[\s\S]*?<\/article>/gi) || [];
  const seen = new Set<string>();
  const parsed: BlogPost[] = [];

  for (const block of articles) {
    const linkMatch = block.match(/<a[^>]+href=["']\/blogs\/([^"']+)["'][^>]*>([\s\S]*?)<\/a>/i);
    if (!linkMatch) continue;

    const slug = linkMatch[1].trim();
    if (!slug || seen.has(slug)) continue;
    seen.add(slug);

    const title = decodeHtmlEntities(linkMatch[2].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim());
    if (!title) continue;

    const pMatch = block.match(/<p[^>]*>([\s\S]*?)<\/p>/i);
    const rawExcerpt = pMatch
      ? decodeHtmlEntities(pMatch[1].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim())
      : "";
    const excerpt =
      rawExcerpt.length > 180 ? `${rawExcerpt.slice(0, 177).trimEnd()}...` : rawExcerpt;

    const timeMatch = block.match(/<time[^>]*>([\s\S]*?)<\/time>/i);
    const date = timeMatch
      ? decodeHtmlEntities(timeMatch[1].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim())
      : "2026";

    const wordCount = rawExcerpt ? rawExcerpt.split(/\s+/).length : 0;
    const readMinutes = Math.max(4, Math.min(8, Math.round(wordCount / 15) + 3));

    parsed.push({
      slug,
      title,
      category: inferCategory(title, slug),
      readTime: `${readMinutes} min read`,
      date,
      image: "",
      excerpt: excerpt || title,
      content: [],
    });
  }

  return parsed;
}

/**
 * Fetches blog posts from a configured backend API (`BLOGS_API_URL` or
 * `NEXT_PUBLIC_BLOGS_API_URL`) or from the live HomeGuru CMS/mirror
 * (`https://www.homeguruworld.com/blogs`), falling back to `BLOG_POSTS`
 * if unavailable.
 */
export async function fetchBlogs(): Promise<BlogPost[]> {
  const apiUrl =
    process.env.BLOGS_API_URL || process.env.NEXT_PUBLIC_BLOGS_API_URL;

  if (apiUrl) {
    try {
      const res = await fetch(apiUrl, { cache: "no-store" });
      if (res.ok) {
        const payload = (await res.json()) as unknown;
        const rawList = Array.isArray(payload)
          ? payload
          : payload &&
            typeof payload === "object" &&
            Array.isArray((payload as { blogs?: unknown }).blogs)
          ? (payload as { blogs: unknown[] }).blogs
          : payload &&
            typeof payload === "object" &&
            Array.isArray((payload as { posts?: unknown[] }).posts)
          ? (payload as { posts: unknown[] }).posts
          : payload &&
            typeof payload === "object" &&
            Array.isArray((payload as { data?: unknown[] }).data)
          ? (payload as { data: unknown[] }).data
          : [];

        const normalized = rawList
          .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === "object"))
          .map((item, idx) => normalizeBlogPost(item, idx))
          .filter((item): item is BlogPost => item !== null);

        if (normalized.length > 0) {
          return normalized;
        }
      }
    } catch {
      // Fall through to live mirror / local fallback
    }
  }

  try {
    const res = await fetch("https://www.homeguruworld.com/blogs", {
      next: { revalidate: 300 },
      headers: { "User-Agent": "HomeGuru-NextJS-Mirror/1.0" },
    });
    if (res.ok) {
      const html = await res.text();
      const mirroredPosts = parseMirroredBlogsHtml(html);
      if (mirroredPosts.length > 0) {
        return mirroredPosts;
      }
    }
  } catch {
    // Fall back to local BLOG_POSTS
  }

  return BLOG_POSTS;
}

export interface BlogTocItem {
  id: string;
  text: string;
}

export interface BlogDetailData {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  coverImage: string;
  contentHtml: string;
  toc: BlogTocItem[];
}

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function enhanceBlogHtmlAndExtractToc(rawHtml: string): {
  contentHtml: string;
  toc: BlogTocItem[];
} {
  const toc: BlogTocItem[] = [];
  const usedIds = new Set<string>();

  const registerHeading = (label: string) => {
    const clean = decodeHtmlEntities(label.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim());
    if (!clean) return null;
    let id = slugifyHeading(clean) || "section";
    let counter = 2;
    while (usedIds.has(id)) {
      id = `${id}-${counter++}`;
    }
    usedIds.add(id);
    toc.push({ id, text: clean });
    return { id, clean };
  };

  // Promote standalone <p><strong>Heading</strong></p> into <h2> with id,
  // and ensure existing <h2> / <h3> elements have anchor IDs for the TOC.
  let html = rawHtml.replace(
    /<p[^>]*>\s*<strong>([\s\S]*?)<\/strong>\s*<\/p>/gi,
    (full, inner: string) => {
      const textOnly = inner.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
      if (!textOnly || textOnly.length > 90 || /[.!?]$/.test(textOnly)) {
        return full;
      }
      const heading = registerHeading(textOnly);
      if (!heading) return full;
      return `<h2 id="${heading.id}">${heading.clean}</h2>`;
    }
  );

  html = html.replace(
    /<h([23])([^>]*)>([\s\S]*?)<\/h\1>/gi,
    (full, level: string, attrs: string, inner: string) => {
      if (/\bid=/i.test(attrs)) {
        const idMatch = attrs.match(/\bid=["']([^"']+)["']/i);
        const clean = decodeHtmlEntities(inner.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim());
        if (idMatch && clean && !toc.some((t) => t.id === idMatch[1])) {
          toc.push({ id: idMatch[1], text: clean });
        }
        return full;
      }
      const heading = registerHeading(inner);
      if (!heading) return full;
      return `<h${level}${attrs} id="${heading.id}">${inner}</h${level}>`;
    }
  );

  return { contentHtml: html, toc };
}

export async function fetchBlogDetail(slug: string): Promise<BlogDetailData | null> {
  try {
    const res = await fetch(`https://www.homeguruworld.com/blogs/${slug}`, {
      next: { revalidate: 300 },
      headers: { "User-Agent": "HomeGuru-NextJS-Mirror/1.0" },
    });

    if (res.ok) {
      const html = await res.text();
      const articleMatch = html.match(/<article[^>]*>([\s\S]*?)<\/article>/i);
      if (articleMatch) {
        const art = articleMatch[1];

        const h1Match = art.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
        const title = h1Match
          ? decodeHtmlEntities(h1Match[1].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim())
          : formatBlogTitleFromSlug(slug);

        const descMatch = art.match(/<\/h1>\s*(?:<!--[\s\S]*?-->\s*)*<p[^>]*>([\s\S]*?)<\/p>/i);
        const excerpt = descMatch
          ? decodeHtmlEntities(descMatch[1].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim())
          : "";

        const metaMatch = art.match(/([A-Z][a-z]+\s+\d{1,2},\s+\d{4})\s*·\s*(\d+\s*min read)/i);
        const date = metaMatch ? metaMatch[1] : "2026";
        const readTime = metaMatch ? metaMatch[2] : "4 min read";

        const authorMatch = art.match(/<span[^>]*font-weight:\s*600[^>]*>([^<]+)<\/span>/i);
        const author = authorMatch ? decodeHtmlEntities(authorMatch[1].trim()) : "HomeGuru";

        const coverMatch = art.match(/<!--\s*Cover Image\s*-->[\s\S]*?<img[^>]+src=["']([^"']+)["']/i);
        const coverImage = coverMatch ? coverMatch[1] : "";

        const contentMatch = art.match(/<div[^>]*class=["'][^"']*blog-content[^"']*["'][^>]*>([\s\S]*?)<\/div>\s*(?:<\/div>\s*)*$/i)
          || art.match(/<div[^>]*class=["'][^"']*blog-content[^"']*["'][^>]*>([\s\S]*)/i);
        const rawContent = contentMatch ? contentMatch[1] : "";

        const { contentHtml, toc } = enhanceBlogHtmlAndExtractToc(rawContent);

        return {
          slug,
          title,
          excerpt,
          category: inferCategory(title, slug),
          author,
          date,
          readTime,
          coverImage,
          contentHtml,
          toc,
        };
      }
    }
  } catch {
    // Fall back to local BLOG_POSTS below
  }

  const local = BLOG_POSTS.find((p) => p.slug === slug);
  if (!local) return null;

  const contentHtml = local.content.map((p) => `<p>${p}</p>`).join("");
  return {
    slug: local.slug,
    title: local.title,
    excerpt: local.excerpt,
    category: local.category,
    author: "HomeGuru",
    date: local.date,
    readTime: local.readTime,
    coverImage: local.image,
    contentHtml,
    toc: [],
  };
}
