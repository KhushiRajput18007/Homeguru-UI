import crypto from "crypto";

export type NewsCategory =
  | "School & Boards"
  | "Exams & Admissions"
  | "Higher Education"
  | "EdTech & Policy";

export type NewsSourceName =
  | "ET Education"
  | "Times of India"
  | "Indian Express"
  | "HomeGuru Desk";

export interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  link: string;
  image: string | null;
  source: NewsSourceName;
  category: NewsCategory;
  publishedAt: string; // ISO string
  publishedLabel: string;
}

interface FeedSource {
  name: NewsSourceName;
  url: string;
}

const FEEDS: FeedSource[] = [
  {
    name: "ET Education",
    url: "https://education.economictimes.indiatimes.com/rss/topstories",
  },
  {
    name: "Times of India",
    url: "https://timesofindia.indiatimes.com/rssfeeds/913168846.cms",
  },
  {
    name: "Indian Express",
    url: "https://indianexpress.com/section/education/feed/",
  },
];

const FALLBACK_ARTICLES: NewsArticle[] = [
  {
    id: "fallback-1",
    title: "CBSE Board Exam Pattern & Competency-Based Question Updates",
    summary:
      "Key highlights on how analytical and case-based questions are weighted across Class 10 and Class 12 board examinations.",
    link: "/exams",
    image: null,
    source: "HomeGuru Desk",
    category: "School & Boards",
    publishedAt: new Date().toISOString(),
    publishedLabel: "Latest",
  },
  {
    id: "fallback-2",
    title: "JEE Main Preparation Timeline & High-Weightage Chapters",
    summary:
      "A practical revision checklist for Physics, Chemistry, and Mathematics ahead of upcoming NTA engineering entrance sessions.",
    link: "/exams",
    image: null,
    source: "HomeGuru Desk",
    category: "Exams & Admissions",
    publishedAt: new Date().toISOString(),
    publishedLabel: "Latest",
  },
  {
    id: "fallback-3",
    title: "NCERT Line-by-Line Strategy for NEET UG Biology",
    summary:
      "How top medical aspirants structure daily NCERT active recall, PYQ analysis, and 1-on-1 doubt resolution.",
    link: "/pyqs",
    image: null,
    source: "HomeGuru Desk",
    category: "Exams & Admissions",
    publishedAt: new Date().toISOString(),
    publishedLabel: "Latest",
  },
  {
    id: "fallback-4",
    title: "AI & Digital Learning Tools Reshaping Indian Classrooms",
    summary:
      "How schools and universities are adopting personalised 1-on-1 mentoring and adaptive practice platforms.",
    link: "/how-it-works",
    image: null,
    source: "HomeGuru Desk",
    category: "EdTech & Policy",
    publishedAt: new Date().toISOString(),
    publishedLabel: "Latest",
  },
];

function decodeEntities(str: string): string {
  return str
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#039;|&#39;|&apos;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/&#(\d+);/g, (_, code) => {
      const n = Number(code);
      return Number.isFinite(n) ? String.fromCharCode(n) : "";
    })
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => {
      const n = parseInt(hex, 16);
      return Number.isFinite(n) ? String.fromCharCode(n) : "";
    });
}

function stripHtml(html: string): string {
  return decodeEntities(html)
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function extractTag(block: string, tag: string): string {
  const re = new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>`, "i");
  const m = block.match(re);
  return m ? m[1].trim() : "";
}

function extractImage(block: string, rawDescription: string): string | null {
  const mediaMatch =
    block.match(/<media:content[^>]+url=["']([^"']+)["']/i) ||
    block.match(/<media:thumbnail[^>]+url=["']([^"']+)["']/i) ||
    block.match(/<enclosure[^>]+url=["']([^"']+)["']/i);
  if (mediaMatch?.[1]) {
    return decodeEntities(mediaMatch[1]);
  }

  const decodedDesc = decodeEntities(rawDescription);
  const imgMatch = decodedDesc.match(/<img[^>]+src=["']([^"']+)["']/i);
  if (imgMatch?.[1] && !imgMatch[1].includes("fav-icon")) {
    return imgMatch[1];
  }
  return null;
}

function categorizeArticle(title: string, summary: string, link: string): NewsCategory {
  const text = `${title} ${summary} ${link}`.toLowerCase();

  if (
    /\b(cbse|icse|isc|ncert|class 10|class 12|board exam|school|kindergarten|kvs|navodaya)\b/.test(
      text
    )
  ) {
    return "School & Boards";
  }
  if (
    /\b(jee|neet|cuet|clat|cat |gate |upsc|nta|admit card|result|rank|cutoff|counselling|admission|entrance|exam)\b/.test(
      text
    )
  ) {
    return "Exams & Admissions";
  }
  if (
    /\b(iit|iim|nit|iiit|university|college|campus|ugc|aicte|phd|research|scholarship|convocation|faculty|bits|du )\b/.test(
      text
    )
  ) {
    return "Higher Education";
  }
  return "EdTech & Policy";
}

function formatRelativeTime(isoDate: string): string {
  const ts = Date.parse(isoDate);
  if (Number.isNaN(ts)) return "Recent";
  const diffMs = Date.now() - ts;
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  if (days < 7) return `${days}d ago`;
  return new Date(ts).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function parseRssXml(xml: string, source: NewsSourceName): NewsArticle[] {
  const items = xml.match(/<item\b[\s\S]*?<\/item>/gi) || [];
  const results: NewsArticle[] = [];

  for (const item of items.slice(0, 20)) {
    const rawTitle = extractTag(item, "title");
    const rawLink = extractTag(item, "link");
    const rawDesc = extractTag(item, "description");
    const rawContent = extractTag(item, "content:encoded");
    const rawDate = extractTag(item, "pubDate");

    const title = stripHtml(rawTitle);
    const link = decodeEntities(rawLink).replace(/<!\[CDATA\[|\]\]>/g, "").trim();
    if (!title || !link) continue;

    let summary = stripHtml(rawDesc);
    if (!summary && rawContent) {
      summary = stripHtml(rawContent);
    }
    if (summary.length > 210) {
      summary = `${summary.slice(0, 207).trimEnd()}...`;
    }

    const image = extractImage(item, `${rawDesc} ${rawContent}`);
    const parsedDate = rawDate ? new Date(rawDate) : new Date();
    const publishedAt = Number.isNaN(parsedDate.getTime())
      ? new Date().toISOString()
      : parsedDate.toISOString();

    const hash = crypto.createHash("sha1").update(link).digest("hex").slice(0, 16);
    results.push({
      id: `${source}-${hash}`,
      title,
      summary: summary || "Read the full educational update from the original publisher.",
      link,
      image,
      source,
      category: categorizeArticle(title, summary, link),
      publishedAt,
      publishedLabel: formatRelativeTime(publishedAt),
    });
  }

  return results;
}

async function fetchFeed(feed: FeedSource): Promise<NewsArticle[]> {
  try {
    const res = await fetch(feed.url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; HomeGuruNewsBot/1.0)",
        Accept: "application/rss+xml, application/xml, text/xml;q=0.9, */*;q=0.8",
      },
      next: { revalidate: 900 },
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) return [];
    const xml = await res.text();
    return parseRssXml(xml, feed.name);
  } catch {
    return [];
  }
}

export async function getLatestEducationalNews(): Promise<{
  articles: NewsArticle[];
  updatedAt: string;
  isLive: boolean;
}> {
  const settled = await Promise.all(FEEDS.map(fetchFeed));
  const combined = settled.flat();

  if (combined.length === 0) {
    return {
      articles: FALLBACK_ARTICLES,
      updatedAt: new Date().toISOString(),
      isLive: false,
    };
  }

  // Deduplicate by link and normalized title
  const seenTitles = new Set<string>();
  const seenLinks = new Set<string>();
  const deduped: NewsArticle[] = [];
  for (const article of combined) {
    const titleKey = article.title.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 60);
    if (!titleKey || seenTitles.has(titleKey) || seenLinks.has(article.link)) continue;
    seenTitles.add(titleKey);
    seenLinks.add(article.link);
    deduped.push(article);
  }

  deduped.sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));

  return {
    articles: deduped.slice(0, 42),
    updatedAt: new Date().toISOString(),
    isLive: true,
  };
}
