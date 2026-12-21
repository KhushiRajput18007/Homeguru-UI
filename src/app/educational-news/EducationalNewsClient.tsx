"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Clock,
  ExternalLink,
  Newspaper,
  RefreshCw,
  Search,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import type {
  NewsArticle,
  NewsCategory,
  NewsSourceName,
} from "@/lib/educational-news";

const CATEGORIES: Array<"All News" | NewsCategory> = [
  "All News",
  "School & Boards",
  "Exams & Admissions",
  "Higher Education",
  "EdTech & Policy",
];

const SOURCES: Array<"All Sources" | NewsSourceName> = [
  "All Sources",
  "ET Education",
  "Times of India",
  "Indian Express",
];

const CATEGORY_COLORS: Record<NewsCategory, { bg: string; text: string }> = {
  "School & Boards": { bg: "rgba(244, 117, 35, 0.12)", text: "#c24e08" },
  "Exams & Admissions": { bg: "rgba(30, 49, 98, 0.1)", text: "#1e3162" },
  "Higher Education": { bg: "rgba(16, 185, 129, 0.12)", text: "#047857" },
  "EdTech & Policy": { bg: "rgba(139, 92, 246, 0.12)", text: "#6d28d9" },
};

function NewsThumb({
  src,
  alt,
  category,
  className,
}: {
  src: string | null;
  alt: string;
  category: NewsCategory;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className={`en-thumb-fallback ${className || ""}`} aria-hidden="true">
        <Newspaper className="w-7 h-7 opacity-40" />
        <span>{category}</span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export default function EducationalNewsClient({
  initialArticles,
  initialUpdatedAt,
  initialIsLive,
}: {
  initialArticles: NewsArticle[];
  initialUpdatedAt: string;
  initialIsLive: boolean;
}) {
  const [articles, setArticles] = useState<NewsArticle[]>(initialArticles);
  const [updatedAt, setUpdatedAt] = useState<string>(initialUpdatedAt);
  const [isLive, setIsLive] = useState<boolean>(initialIsLive);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<"All News" | NewsCategory>("All News");
  const [selectedSource, setSelectedSource] = useState<"All Sources" | NewsSourceName>("All Sources");
  const [query, setQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(14);

  const refreshNews = useCallback(async () => {
    setRefreshing(true);
    try {
      const res = await fetch("/api/educational-news", { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      if (Array.isArray(data.articles) && data.articles.length > 0) {
        setArticles(data.articles);
        setUpdatedAt(data.updatedAt || new Date().toISOString());
        setIsLive(Boolean(data.isLive));
      }
    } catch {
      // Keep existing articles on network error
    } finally {
      setRefreshing(false);
    }
  }, []);

  // Auto-refresh every 10 minutes so the page stays live
  useEffect(() => {
    const timer = setInterval(refreshNews, 10 * 60 * 1000);
    return () => clearInterval(timer);
  }, [refreshNews]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((item) => {
      if (selectedCategory !== "All News" && item.category !== selectedCategory) return false;
      if (selectedSource !== "All Sources" && item.source !== selectedSource) return false;
      if (q && !`${item.title} ${item.summary} ${item.source} ${item.category}`.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [articles, selectedCategory, selectedSource, query]);

  const showHeroSplit =
    selectedCategory === "All News" &&
    selectedSource === "All Sources" &&
    query.trim() === "" &&
    filtered.length >= 5;

  const leadArticle = showHeroSplit ? filtered[0] : null;
  const sideTopArticles = showHeroSplit ? filtered.slice(1, 5) : [];
  const feedArticles = showHeroSplit ? filtered.slice(5) : filtered;
  const visibleFeed = feedArticles.slice(0, visibleCount);
  const trendingArticles = articles.slice(0, 5);
  const tickerArticles = articles.slice(0, 6);

  const formattedUpdated = useMemo(() => {
    try {
      return new Date(updatedAt).toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return "Recently";
    }
  }, [updatedAt]);

  return (
    <main className="pl en-root">
      {/* Breadcrumb + Masthead */}
      <section className="en-masthead">
        <div className="pl-container">
          <nav className="en-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Educational News</span>
          </nav>

          <div className="en-masthead-row">
            <div>
              <div className="en-live-pill">
                <span className="en-live-dot" aria-hidden="true" />
                <span>{isLive ? "Live Education Desk" : "Education Desk"}</span>
                <span className="en-live-sep">·</span>
                <span>Updated {formattedUpdated} IST</span>
              </div>
              <h1 className="en-title">
                Latest <span className="en-title-accent">Educational News</span>
              </h1>
              <p className="en-subtitle">
                Real-time updates from ET Education, Times of India &amp; Indian Express —
                covering CBSE/ICSE boards, JEE, NEET, CUET, universities, and EdTech.
              </p>
            </div>

            <button
              type="button"
              onClick={refreshNews}
              disabled={refreshing}
              className="en-refresh-btn"
            >
              <RefreshCw className={`w-4 h-4 ${refreshing ? "animate-spin" : ""}`} />
              <span>{refreshing ? "Updating..." : "Refresh Feed"}</span>
            </button>
          </div>

          {/* Breaking / Latest Ticker */}
          {tickerArticles.length > 0 && (
            <div className="en-ticker" aria-label="Latest headlines">
              <span className="en-ticker-label">LATEST</span>
              <div className="en-ticker-track">
                {tickerArticles.map((item, idx) => (
                  <a
                    key={`ticker-${item.id}-${idx}`}
                    href={item.link}
                    target={item.link.startsWith("http") ? "_blank" : undefined}
                    rel={item.link.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="en-ticker-item"
                  >
                    <span className="en-ticker-src">{item.source}:</span> {item.title}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="en-toolbar-wrap">
        <div className="pl-container en-toolbar">
          <div className="en-tabs" role="tablist" aria-label="News categories">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat}
                onClick={() => {
                  setSelectedCategory(cat);
                  setVisibleCount(14);
                }}
                className={`en-tab ${selectedCategory === cat ? "is-active" : ""}`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="en-controls">
            <select
              aria-label="Filter by news platform"
              value={selectedSource}
              onChange={(e) => {
                setSelectedSource(e.target.value as "All Sources" | NewsSourceName);
                setVisibleCount(14);
              }}
              className="en-select"
            >
              {SOURCES.map((src) => (
                <option key={src} value={src}>
                  {src}
                </option>
              ))}
            </select>

            <div className="en-search-box">
              <Search className="w-4 h-4 en-search-icon" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search CBSE, JEE, NEET, IIT..."
                aria-label="Search educational news"
                className="en-search-input"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="pl-container en-body">
        {/* Hero Top Story Split (ET Education style) */}
        {leadArticle && (
          <section className="en-hero-split" aria-label="Top stories">
            <a
              href={leadArticle.link}
              target={leadArticle.link.startsWith("http") ? "_blank" : undefined}
              rel={leadArticle.link.startsWith("http") ? "noopener noreferrer" : undefined}
              className="en-lead-card"
            >
              <div className="en-lead-media">
                <NewsThumb
                  src={leadArticle.image}
                  alt={leadArticle.title}
                  category={leadArticle.category}
                  className="en-lead-img"
                />
                <span className="en-lead-badge">Top Story</span>
              </div>
              <div className="en-lead-content">
                <div className="en-meta-row">
                  <span
                    className="en-cat-pill"
                    style={{
                      background: CATEGORY_COLORS[leadArticle.category].bg,
                      color: CATEGORY_COLORS[leadArticle.category].text,
                    }}
                  >
                    {leadArticle.category}
                  </span>
                  <span className="en-source-text">{leadArticle.source}</span>
                  <span className="en-time-text">
                    <Clock className="w-3.5 h-3.5" />
                    {leadArticle.publishedLabel}
                  </span>
                </div>
                <h2 className="en-lead-title">{leadArticle.title}</h2>
                <p className="en-lead-summary">{leadArticle.summary}</p>
                <span className="en-read-more">
                  Read full story <ExternalLink className="w-3.5 h-3.5" />
                </span>
              </div>
            </a>

            <div className="en-side-stack">
              <div className="en-section-bar">
                <h2 className="en-section-heading">Top Updates</h2>
              </div>
              <div className="en-side-list">
                {sideTopArticles.map((item, idx) => (
                  <a
                    key={`side-${item.id}-${idx}`}
                    href={item.link}
                    target={item.link.startsWith("http") ? "_blank" : undefined}
                    rel={item.link.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="en-mini-card"
                  >
                    <div className="en-mini-text">
                      <div className="en-meta-row">
                        <span className="en-source-text">{item.source}</span>
                        <span className="en-time-text">{item.publishedLabel}</span>
                      </div>
                      <h3 className="en-mini-title">{item.title}</h3>
                    </div>
                    <div className="en-mini-thumb-wrap">
                      <NewsThumb
                        src={item.image}
                        alt={item.title}
                        category={item.category}
                        className="en-mini-thumb"
                      />
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Main 2-Column Newsroom Grid */}
        <div className="en-main-grid">
          <section aria-label="Latest news feed">
            <div className="en-section-bar">
              <h2 className="en-section-heading">
                {selectedCategory === "All News" ? "Latest News" : selectedCategory}
              </h2>
              <span className="en-count-label">{filtered.length} stories</span>
            </div>

            {visibleFeed.length === 0 ? (
              <div className="en-empty">
                <p>No educational news matched your filter.</p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory("All News");
                    setSelectedSource("All Sources");
                    setQuery("");
                  }}
                  className="en-reset-btn"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <div className="en-feed-list">
                {visibleFeed.map((item, idx) => (
                  <article key={`feed-${item.id}-${idx}`} className="en-feed-card">
                    <a
                      href={item.link}
                      target={item.link.startsWith("http") ? "_blank" : undefined}
                      rel={item.link.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="en-feed-link"
                    >
                      <div className="en-feed-thumb-wrap">
                        <NewsThumb
                          src={item.image}
                          alt={item.title}
                          category={item.category}
                          className="en-feed-thumb"
                        />
                      </div>

                      <div className="en-feed-body">
                        <div className="en-meta-row">
                          <span
                            className="en-cat-pill"
                            style={{
                              background: CATEGORY_COLORS[item.category].bg,
                              color: CATEGORY_COLORS[item.category].text,
                            }}
                          >
                            {item.category}
                          </span>
                          <span className="en-source-text">{item.source}</span>
                          <span className="en-time-text">
                            <Clock className="w-3 h-3" />
                            {item.publishedLabel}
                          </span>
                        </div>

                        <h3 className="en-feed-title">{item.title}</h3>
                        <p className="en-feed-summary">{item.summary}</p>
                      </div>
                    </a>
                  </article>
                ))}
              </div>
            )}

            {visibleCount < feedArticles.length && (
              <div className="en-load-more-wrap">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + 10)}
                  className="en-load-more-btn"
                >
                  Load more stories
                </button>
              </div>
            )}
          </section>

          {/* Editorial Sidebar */}
          <aside className="en-sidebar">
            {/* Trending */}
            <div className="en-sidebar-box">
              <div className="en-sidebar-head">
                <TrendingUp className="w-4 h-4 text-[#f47523]" />
                <h3>Trending Now</h3>
              </div>
              <ol className="en-trending-list">
                {trendingArticles.map((item, idx) => (
                  <li key={`trend-${item.id}-${idx}`} className="en-trending-item">
                    <span className="en-trending-num">0{idx + 1}</span>
                    <a
                      href={item.link}
                      target={item.link.startsWith("http") ? "_blank" : undefined}
                      rel={item.link.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="en-trending-link"
                    >
                      <span className="en-trending-title">{item.title}</span>
                      <span className="en-trending-meta">
                        {item.source} · {item.publishedLabel}
                      </span>
                    </a>
                  </li>
                ))}
              </ol>
            </div>

            {/* Study Resources */}
            <div className="en-sidebar-box">
              <div className="en-sidebar-head">
                <BookOpen className="w-4 h-4 text-[#1e3162]" />
                <h3>Exam &amp; Study Hub</h3>
              </div>
              <div className="en-hub-links">
                <Link href="/exams" className="en-hub-link">
                  <span>CBSE, JEE, NEET &amp; CUET Guides</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link href="/pyqs" className="en-hub-link">
                  <span>Previous Year Question Papers</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link href="/find-tutor" className="en-hub-link">
                  <span>Find a 1-on-1 Verified Tutor</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* HomeGuru CTA */}
            <div className="en-cta-box">
              <span className="en-cta-kicker">
                <Sparkles className="w-3.5 h-3.5" />
                1-on-1 Learning
              </span>
              <h3>Preparing for upcoming boards or entrance exams?</h3>
              <p>
                Get matched with a verified subject expert for personalised 1-on-1 sessions.
              </p>
              <Link href="/free-demo" className="en-cta-btn">
                Book a Free Demo
              </Link>
            </div>
          </aside>
        </div>
      </div>

      <style>{`
        .en-root {
          background: var(--pl-paper, #f9f8f6);
          min-height: 100vh;
          color: #181716;
          padding-bottom: 72px;
        }

        .en-masthead {
          background: #ffffff;
          border-bottom: 1px solid rgba(24, 23, 22, 0.08);
          padding-top: clamp(88px, 10vw, 118px);
          padding-bottom: 24px;
        }

        .en-breadcrumb {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 12.5px;
          color: #78746e;
          margin-bottom: 16px;
        }

        .en-breadcrumb a {
          color: #78746e;
          text-decoration: none;
        }

        .en-breadcrumb a:hover {
          color: #181716;
        }

        .en-masthead-row {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: flex-end;
          gap: 20px;
        }

        .en-live-pill {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 4px 11px;
          border-radius: 999px;
          background: rgba(244, 117, 35, 0.1);
          color: #c24e08;
          font-size: 12px;
          font-weight: 600;
          margin-bottom: 10px;
        }

        .en-live-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #f47523;
          animation: enPulse 1.6s infinite;
        }

        @keyframes enPulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.45; transform: scale(1.25); }
        }

        .en-live-sep {
          opacity: 0.45;
        }

        .en-title {
          margin: 0 0 8px;
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: 700;
          letter-spacing: -0.03em;
          line-height: 1.08;
          color: #1e3162;
        }

        .en-title-accent {
          color: #f47523;
        }

        .en-subtitle {
          margin: 0;
          max-width: 640px;
          font-size: 15px;
          line-height: 1.55;
          color: #575552;
        }

        .en-refresh-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 16px;
          border-radius: 10px;
          border: 1px solid rgba(24, 23, 22, 0.14);
          background: #ffffff;
          color: #181716;
          font-size: 13.5px;
          font-weight: 600;
          cursor: pointer;
          transition: border-color 0.2s, background 0.2s;
        }

        .en-refresh-btn:hover:not(:disabled) {
          border-color: #f47523;
          color: #f47523;
        }

        .en-ticker {
          margin-top: 20px;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 9px 14px;
          border-radius: 8px;
          background: #f5f4f0;
          border: 1px solid rgba(24, 23, 22, 0.07);
          overflow: hidden;
        }

        .en-ticker-label {
          flex-shrink: 0;
          background: #f47523;
          color: #ffffff;
          font-size: 10.5px;
          font-weight: 700;
          letter-spacing: 0.08em;
          padding: 3px 8px;
          border-radius: 4px;
        }

        .en-ticker-track {
          display: flex;
          gap: 28px;
          overflow-x: auto;
          scrollbar-width: none;
          white-space: nowrap;
        }

        .en-ticker-track::-webkit-scrollbar {
          display: none;
        }

        .en-ticker-item {
          font-size: 13px;
          color: #2b2927;
          text-decoration: none;
        }

        .en-ticker-item:hover {
          color: #f47523;
        }

        .en-ticker-src {
          font-weight: 600;
          color: #1e3162;
        }

        /* Toolbar */
        .en-toolbar-wrap {
          background: #ffffff;
          border-bottom: 1px solid rgba(24, 23, 22, 0.08);
          position: sticky;
          top: 64px;
          z-index: 20;
        }

        .en-toolbar {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 14px;
          padding-block: 12px;
        }

        .en-tabs {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .en-tab {
          padding: 7px 14px;
          border-radius: 999px;
          border: 1px solid rgba(24, 23, 22, 0.1);
          background: #ffffff;
          color: #4a4845;
          font-size: 13px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.18s ease;
        }

        .en-tab:hover {
          border-color: #1e3162;
          color: #1e3162;
        }

        .en-tab.is-active {
          background: #1e3162;
          border-color: #1e3162;
          color: #ffffff;
        }

        .en-controls {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
        }

        .en-select {
          height: 36px;
          padding: 0 12px;
          border-radius: 8px;
          border: 1px solid rgba(24, 23, 22, 0.14);
          background: #ffffff;
          font-size: 13px;
          color: #181716;
        }

        .en-search-box {
          position: relative;
          display: flex;
          align-items: center;
        }

        .en-search-icon {
          position: absolute;
          left: 10px;
          color: #78746e;
          pointer-events: none;
        }

        .en-search-input {
          height: 36px;
          padding: 0 12px 0 32px;
          border-radius: 8px;
          border: 1px solid rgba(24, 23, 22, 0.14);
          background: #ffffff;
          font-size: 13px;
          width: 220px;
          color: #181716;
        }

        .en-search-input:focus,
        .en-select:focus {
          outline: 2px solid rgba(244, 117, 35, 0.35);
          border-color: #f47523;
        }

        .en-body {
          padding-top: 28px;
        }

        /* Hero Split */
        .en-hero-split {
          display: grid;
          grid-template-columns: minmax(0, 1.35fr) minmax(0, 0.9fr);
          gap: 24px;
          margin-bottom: 36px;
        }

        .en-lead-card {
          display: flex;
          flex-direction: column;
          background: #ffffff;
          border: 1px solid rgba(24, 23, 22, 0.08);
          border-radius: 14px;
          overflow: hidden;
          text-decoration: none;
          color: inherit;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .en-lead-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 14px 32px rgba(24, 23, 22, 0.08);
        }

        .en-lead-media {
          position: relative;
          aspect-ratio: 16 / 9;
          background: #ebe8e1;
          overflow: hidden;
        }

        .en-lead-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .en-lead-badge {
          position: absolute;
          top: 14px;
          left: 14px;
          background: #f47523;
          color: #ffffff;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          padding: 4px 10px;
          border-radius: 6px;
        }

        .en-lead-content {
          padding: 20px 22px 22px;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .en-lead-title {
          margin: 0;
          font-size: clamp(1.25rem, 2.2vw, 1.65rem);
          font-weight: 700;
          line-height: 1.25;
          letter-spacing: -0.02em;
          color: #181716;
        }

        .en-lead-summary {
          margin: 0;
          font-size: 14.5px;
          line-height: 1.55;
          color: #575552;
        }

        .en-read-more {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-size: 13px;
          font-weight: 600;
          color: #f47523;
          margin-top: 2px;
        }

        .en-side-stack {
          background: #ffffff;
          border: 1px solid rgba(24, 23, 22, 0.08);
          border-radius: 14px;
          padding: 18px 20px;
          display: flex;
          flex-direction: column;
        }

        .en-side-list {
          display: flex;
          flex-direction: column;
          divide-y: 1px solid rgba(24, 23, 22, 0.08);
        }

        .en-mini-card {
          display: grid;
          grid-template-columns: minmax(0, 1fr) 88px;
          gap: 14px;
          padding-block: 14px;
          border-bottom: 1px solid rgba(24, 23, 22, 0.08);
          text-decoration: none;
          color: inherit;
          align-items: center;
        }

        .en-mini-card:last-child {
          border-bottom: none;
          padding-bottom: 2px;
        }

        .en-mini-card:hover .en-mini-title {
          color: #f47523;
        }

        .en-mini-title {
          margin: 6px 0 0;
          font-size: 14px;
          font-weight: 600;
          line-height: 1.38;
          color: #181716;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .en-mini-thumb-wrap {
          width: 88px;
          height: 64px;
          border-radius: 8px;
          overflow: hidden;
          background: #ebe8e1;
        }

        .en-mini-thumb {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        /* Section Bar */
        .en-section-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 2px solid #1e3162;
          padding-bottom: 10px;
          margin-bottom: 18px;
        }

        .en-section-heading {
          margin: 0;
          font-size: 1.15rem;
          font-weight: 700;
          letter-spacing: -0.02em;
          color: #1e3162;
        }

        .en-count-label {
          font-size: 12.5px;
          color: #78746e;
          font-weight: 500;
        }

        /* Main 2-Column */
        .en-main-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.6fr) minmax(0, 0.78fr);
          gap: 32px;
          align-items: start;
        }

        .en-feed-list {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .en-feed-card {
          background: #ffffff;
          border: 1px solid rgba(24, 23, 22, 0.08);
          border-radius: 12px;
          overflow: hidden;
          transition: border-color 0.2s, box-shadow 0.2s;
        }

        .en-feed-card:hover {
          border-color: rgba(244, 117, 35, 0.45);
          box-shadow: 0 8px 24px rgba(24, 23, 22, 0.06);
        }

        .en-feed-link {
          display: grid;
          grid-template-columns: 196px minmax(0, 1fr);
          gap: 18px;
          padding: 16px;
          text-decoration: none;
          color: inherit;
          align-items: center;
        }

        .en-feed-thumb-wrap {
          width: 196px;
          height: 124px;
          border-radius: 8px;
          overflow: hidden;
          background: #ebe8e1;
        }

        .en-feed-thumb {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .en-thumb-fallback {
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 4px;
          background: linear-gradient(135deg, #f3f1ec, #e8e4dc);
          color: #6b6760;
          font-size: 11px;
          font-weight: 600;
          text-align: center;
          padding: 8px;
        }

        .en-feed-body {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .en-meta-row {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 8px;
          font-size: 12px;
        }

        .en-cat-pill {
          padding: 3px 9px;
          border-radius: 6px;
          font-weight: 600;
          font-size: 11.5px;
        }

        .en-source-text {
          font-weight: 600;
          color: #1e3162;
        }

        .en-time-text {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          color: #78746e;
        }

        .en-feed-title {
          margin: 0;
          font-size: 1.05rem;
          font-weight: 700;
          line-height: 1.35;
          letter-spacing: -0.015em;
          color: #181716;
        }

        .en-feed-card:hover .en-feed-title {
          color: #f47523;
        }

        .en-feed-summary {
          margin: 0;
          font-size: 13.5px;
          line-height: 1.55;
          color: #575552;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .en-load-more-wrap {
          margin-top: 24px;
          text-align: center;
        }

        .en-load-more-btn,
        .en-reset-btn {
          padding: 10px 22px;
          border-radius: 999px;
          border: 1px solid #1e3162;
          background: #ffffff;
          color: #1e3162;
          font-size: 13.5px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
        }

        .en-load-more-btn:hover,
        .en-reset-btn:hover {
          background: #1e3162;
          color: #ffffff;
        }

        .en-empty {
          background: #ffffff;
          border: 1px solid rgba(24, 23, 22, 0.08);
          border-radius: 12px;
          padding: 40px 24px;
          text-align: center;
          color: #575552;
        }

        /* Sidebar */
        .en-sidebar {
          display: flex;
          flex-direction: column;
          gap: 20px;
          position: sticky;
          top: 132px;
        }

        .en-sidebar-box {
          background: #ffffff;
          border: 1px solid rgba(24, 23, 22, 0.08);
          border-radius: 14px;
          padding: 18px 20px;
        }

        .en-sidebar-head {
          display: flex;
          align-items: center;
          gap: 8px;
          padding-bottom: 12px;
          border-bottom: 1px solid rgba(24, 23, 22, 0.08);
          margin-bottom: 12px;
        }

        .en-sidebar-head h3 {
          margin: 0;
          font-size: 15px;
          font-weight: 700;
          color: #181716;
        }

        .en-trending-list {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .en-trending-item {
          display: grid;
          grid-template-columns: 26px minmax(0, 1fr);
          gap: 10px;
          align-items: start;
        }

        .en-trending-num {
          font-size: 15px;
          font-weight: 700;
          color: #f47523;
          line-height: 1.3;
        }

        .en-trending-link {
          text-decoration: none;
          color: inherit;
          display: flex;
          flex-direction: column;
          gap: 3px;
        }

        .en-trending-title {
          font-size: 13.5px;
          font-weight: 600;
          line-height: 1.38;
          color: #181716;
        }

        .en-trending-link:hover .en-trending-title {
          color: #f47523;
        }

        .en-trending-meta {
          font-size: 11.5px;
          color: #78746e;
        }

        .en-hub-links {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .en-hub-link {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 10px 12px;
          border-radius: 8px;
          background: #f9f8f6;
          color: #181716;
          font-size: 13px;
          font-weight: 600;
          text-decoration: none;
          transition: background 0.18s, color 0.18s;
        }

        .en-hub-link:hover {
          background: rgba(244, 117, 35, 0.1);
          color: #f47523;
        }

        .en-cta-box {
          background: #1e3162;
          color: #ffffff;
          border-radius: 14px;
          padding: 22px 20px;
        }

        .en-cta-kicker {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 11.5px;
          font-weight: 700;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: #f47523;
          margin-bottom: 8px;
        }

        .en-cta-box h3 {
          margin: 0 0 8px;
          font-size: 1.05rem;
          font-weight: 700;
          line-height: 1.3;
        }

        .en-cta-box p {
          margin: 0 0 16px;
          font-size: 13px;
          line-height: 1.5;
          color: rgba(255, 255, 255, 0.8);
        }

        .en-cta-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          padding: 10px 16px;
          border-radius: 9px;
          background: #f47523;
          color: #ffffff;
          font-size: 13.5px;
          font-weight: 700;
          text-decoration: none;
          transition: background 0.2s;
        }

        .en-cta-btn:hover {
          background: #e06314;
        }

        @media (max-width: 960px) {
          .en-hero-split,
          .en-main-grid {
            grid-template-columns: 1fr;
          }
          .en-sidebar {
            position: static;
          }
        }

        @media (max-width: 640px) {
          .en-feed-link {
            grid-template-columns: 1fr;
          }
          .en-feed-thumb-wrap {
            width: 100%;
            height: 180px;
          }
          .en-search-input {
            width: 100%;
          }
          .en-toolbar-wrap {
            position: static;
          }
        }
      `}</style>
    </main>
  );
}
