"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Search,
  LayoutGrid,
  List,
  ChevronDown,
} from "lucide-react";
import { BLOG_POSTS, type BlogPost } from "@/lib/blogsData";
import {
  getCategoryTheme,
  CategoryIcon,
  CardIllustration,
} from "@/components/BlogIllustration";

type ViewMode = "grid" | "list";
type SortOrder = "newest" | "oldest" | "shortest";
type ReadTimeFilter = "all" | "quick" | "deep";

const PAGE_SIZE = 12;

function getReadMinutes(readTime: string): number {
  const match = readTime.match(/\d+/);
  return match ? parseInt(match[0], 10) : 4;
}

export default function BlogsClient({ posts = BLOG_POSTS }: { posts?: BlogPost[] }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState<SortOrder>("newest");
  const [readFilter, setReadFilter] = useState<ReadTimeFilter>("all");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  // Accordion states for sidebar
  const [openSort, setOpenSort] = useState(true);
  const [openCategory, setOpenCategory] = useState(true);
  const [openReadTime, setOpenReadTime] = useState(false);

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(posts.map((b) => b.category)))],
    [posts]
  );

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    const list = posts.filter((p) => {
      const matchCat = category === "All" || p.category === category;
      const mins = getReadMinutes(p.readTime);
      const matchRead =
        readFilter === "all" ||
        (readFilter === "quick" && mins <= 4) ||
        (readFilter === "deep" && mins >= 5);
      const matchQ =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchCat && matchRead && matchQ;
    });

    if (sortBy === "oldest") {
      return [...list].reverse();
    }
    if (sortBy === "shortest") {
      return [...list].sort(
        (a, b) => getReadMinutes(a.readTime) - getReadMinutes(b.readTime)
      );
    }
    return list;
  }, [posts, search, category, sortBy, readFilter]);

  const visiblePosts = useMemo(
    () => filtered.slice(0, visibleCount),
    [filtered, visibleCount]
  );

  const hasMore = visibleCount < filtered.length;

  const hasActiveFilters =
    search.trim() !== "" || category !== "All" || sortBy !== "newest" || readFilter !== "all";

  function resetAll() {
    setSearch("");
    setCategory("All");
    setSortBy("newest");
    setReadFilter("all");
    setVisibleCount(PAGE_SIZE);
  }

  return (
    <main
      className="pl w-full overflow-x-hidden"
      style={{
        fontFamily:
          'var(--font-site-sans), "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif',
        background: "var(--pl-paper)",
        minHeight: "100vh",
      }}
    >
      {/* 1. Top Manifesto Hero Section (matching reference screenshot 2 + user illustration) */}
      <section
        className="pl-container flex flex-col items-center text-center"
        style={{
          paddingTop: "clamp(108px, 12vw, 152px)",
          paddingBottom: "clamp(56px, 7vw, 96px)",
        }}
      >
        <h1
          className="font-season-mix tracking-tight"
          style={{
            fontSize: "clamp(2rem, 4.2vw, 3rem)",
            fontWeight: 600,
            color: "#111111",
            margin: "0 0 20px",
            lineHeight: 1.1,
          }}
        >
          Manifesto
        </h1>

        <p
          className="font-matter"
          style={{
            maxWidth: 640,
            margin: "0 0 28px",
            fontSize: "clamp(0.95rem, 1.5vw, 1.0625rem)",
            lineHeight: 1.65,
            color: "var(--pl-ink-soft)",
          }}
        >
          What we do at HomeGuru is take away the friction of finding the right 1-on-1 mentor.
          <br className="hidden sm:inline" /> We have a chance to change the way students and
          parents think about learning.
          <br className="hidden sm:inline" /> We call it personal tutoring for everyone because
          great guidance shouldn&apos;t be rare.
          <br className="hidden sm:inline" /> We think we have a chance to make a difference.
        </p>

        <a
          href="#blogs-directory"
          className="font-matter inline-flex items-center justify-center rounded-full text-xs sm:text-sm font-medium transition-colors hover:bg-[#f4f3f1]"
          style={{
            padding: "9px 22px",
            border: "1px solid #231c26",
            color: "#231c26",
            textDecoration: "none",
            marginBottom: "clamp(32px, 5vw, 52px)",
          }}
        >
          Read blogs
        </a>

        {/* User-provided illustration (transparent PNG on clean paper background) */}
        <div
          style={{
            width: "100%",
            maxWidth: 340,
            display: "flex",
            justifyContent: "center",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img loading="lazy" decoding="async"
            src="/blogs-manifesto.webp"
            alt="Student and AI mentor handshake illustration"
            style={{
              width: "100%",
              height: "auto",
              display: "block",
              objectFit: "contain",
            }}
          />
        </div>
      </section>

      {/* 2. Blog Directory Section (matching reference screenshot 1: sidebar + search + grid/list) */}
      <section
        id="blogs-directory"
        className="pl-rule"
        style={{
          background: "var(--pl-paper)",
          paddingBlock: "clamp(48px, 6vw, 88px)",
        }}
      >
        <div
          className="pl-container"
          style={{ maxWidth: 1240 }}
        >
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
            {/* Left Sidebar: Filter and sort */}
            <aside className="w-full lg:w-[220px] shrink-0 flex flex-col">
              <div className="flex items-center justify-between pb-4" style={{ borderBottom: "1px solid var(--pl-line)" }}>
                <span
                  className="font-matter text-sm font-medium"
                  style={{ color: "var(--pl-ink)" }}
                >
                  Filter and sort
                </span>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={resetAll}
                    className="font-matter text-xs font-medium cursor-pointer bg-transparent border-0 p-0"
                    style={{ color: "var(--pl-honey-deep)" }}
                  >
                    Reset
                  </button>
                )}
              </div>

              {/* Sort by accordion */}
              <div style={{ borderBottom: "1px solid var(--pl-line)" }}>
                <button
                  type="button"
                  onClick={() => setOpenSort((v) => !v)}
                  className="w-full flex items-center justify-between py-3.5 text-left font-matter text-xs font-medium cursor-pointer bg-transparent border-0"
                  style={{ color: "var(--pl-ink-soft)" }}
                >
                  <span>Sort by</span>
                  <ChevronDown
                    size={14}
                    style={{
                      transform: openSort ? "rotate(180deg)" : "rotate(0deg)",
                      transition: "transform 0.2s",
                    }}
                  />
                </button>
                {openSort && (
                  <div className="flex flex-col gap-1.5 pb-3.5">
                    {[
                      { id: "newest", label: "Newest first" },
                      { id: "oldest", label: "Oldest first" },
                      { id: "shortest", label: "Shortest read" },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setSortBy(opt.id as SortOrder)}
                        className="text-left font-matter text-xs py-1 px-2 rounded-md cursor-pointer border-0 transition-colors"
                        style={{
                          background: sortBy === opt.id ? "var(--pl-mist)" : "transparent",
                          color: sortBy === opt.id ? "var(--pl-ink)" : "var(--pl-ink-soft)",
                          fontWeight: sortBy === opt.id ? 600 : 400,
                        }}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Category accordion */}
              <div style={{ borderBottom: "1px solid var(--pl-line)" }}>
                <button
                  type="button"
                  onClick={() => setOpenCategory((v) => !v)}
                  className="w-full flex items-center justify-between py-3.5 text-left font-matter text-xs font-medium cursor-pointer bg-transparent border-0"
                  style={{ color: "var(--pl-ink-soft)" }}
                >
                  <span>Category</span>
                  <ChevronDown
                    size={14}
                    style={{
                      transform: openCategory ? "rotate(180deg)" : "rotate(0deg)",
                      transition: "transform 0.2s",
                    }}
                  />
                </button>
                {openCategory && (
                  <div className="flex flex-wrap lg:flex-col gap-1.5 pb-3.5">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setCategory(cat)}
                        className="text-left font-matter text-xs py-1 px-2.5 lg:px-2 rounded-md cursor-pointer border-0 transition-colors"
                        style={{
                          background: category === cat ? "var(--pl-mist)" : "transparent",
                          color: category === cat ? "var(--pl-ink)" : "var(--pl-ink-soft)",
                          fontWeight: category === cat ? 600 : 400,
                        }}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Read time accordion */}
              <div style={{ borderBottom: "1px solid var(--pl-line)" }}>
                <button
                  type="button"
                  onClick={() => setOpenReadTime((v) => !v)}
                  className="w-full flex items-center justify-between py-3.5 text-left font-matter text-xs font-medium cursor-pointer bg-transparent border-0"
                  style={{ color: "var(--pl-ink-soft)" }}
                >
                  <span>Read time</span>
                  <ChevronDown
                    size={14}
                    style={{
                      transform: openReadTime ? "rotate(180deg)" : "rotate(0deg)",
                      transition: "transform 0.2s",
                    }}
                  />
                </button>
                {openReadTime && (
                  <div className="flex flex-col gap-1.5 pb-3.5">
                    {[
                      { id: "all", label: "All lengths" },
                      { id: "quick", label: "Quick read (≤ 4 min)" },
                      { id: "deep", label: "Deep dive (5+ min)" },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setReadFilter(opt.id as ReadTimeFilter)}
                        className="text-left font-matter text-xs py-1 px-2 rounded-md cursor-pointer border-0 transition-colors"
                        style={{
                          background: readFilter === opt.id ? "var(--pl-mist)" : "transparent",
                          color: readFilter === opt.id ? "var(--pl-ink)" : "var(--pl-ink-soft)",
                          fontWeight: readFilter === opt.id ? 600 : 400,
                        }}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </aside>

            {/* Right Main Content: Search + View Toggle + Cards */}
            <div className="flex-1 w-full min-w-0 flex flex-col gap-6">
              {/* Top Toolbar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div
                  className="relative flex items-center w-full sm:max-w-[280px]"
                >
                  <Search
                    size={15}
                    style={{
                      position: "absolute",
                      left: 14,
                      color: "var(--pl-ink-faint)",
                      pointerEvents: "none",
                    }}
                  />
                  <input
                    type="text"
                    placeholder="Search posts"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full font-matter text-xs sm:text-sm outline-none"
                    style={{
                      padding: "9px 14px 9px 38px",
                      borderRadius: 10,
                      border: "1px solid var(--pl-line)",
                      background: "#ffffff",
                      color: "var(--pl-ink)",
                    }}
                  />
                </div>

                {/* Grid / List Toggle */}
                <div
                  className="inline-flex items-center p-1 rounded-xl self-start sm:self-auto"
                  style={{
                    background: "#f4f3ef",
                    border: "1px solid var(--pl-line)",
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setViewMode("grid")}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-matter text-xs font-medium cursor-pointer border-0 transition-all"
                    style={{
                      background: viewMode === "grid" ? "#ffffff" : "transparent",
                      color: viewMode === "grid" ? "var(--pl-ink)" : "var(--pl-ink-faint)",
                      boxShadow:
                        viewMode === "grid" ? "0 1px 3px rgba(0,0,0,0.06)" : "none",
                    }}
                  >
                    <LayoutGrid size={13} />
                    Grid
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode("list")}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-matter text-xs font-medium cursor-pointer border-0 transition-all"
                    style={{
                      background: viewMode === "list" ? "#ffffff" : "transparent",
                      color: viewMode === "list" ? "var(--pl-ink)" : "var(--pl-ink-faint)",
                      boxShadow:
                        viewMode === "list" ? "0 1px 3px rgba(0,0,0,0.06)" : "none",
                    }}
                  >
                    <List size={13} />
                    List
                  </button>
                </div>
              </div>

              {/* Empty State */}
              {filtered.length === 0 ? (
                <div
                  className="p-10 text-center rounded-2xl flex flex-col items-center gap-3"
                  style={{
                    background: "#f5f4f0",
                    border: "1px solid var(--pl-line)",
                  }}
                >
                  <p className="font-matter text-sm" style={{ color: "var(--pl-ink-soft)" }}>
                    No posts match your current filters.
                  </p>
                  <button
                    type="button"
                    onClick={resetAll}
                    className="font-matter text-xs font-semibold px-4 py-2 rounded-full cursor-pointer border-0"
                    style={{ background: "var(--pl-ink)", color: "#ffffff" }}
                  >
                    Clear filters
                  </button>
                </div>
              ) : viewMode === "grid" ? (
                /* Grid View (matching video: category-matched auto thumbnails + View more) */
                <div className="flex flex-col gap-8">
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                    {visiblePosts.map((post: BlogPost) => {
                      const theme = getCategoryTheme(post.category);
                      return (
                        <Link
                          key={post.slug}
                          href={`/blogs/${post.slug}`}
                          className="group flex flex-col overflow-hidden transition-transform duration-200 hover:-translate-y-0.5"
                          style={{
                            background: "#f5f4f0",
                            borderRadius: 14,
                            textDecoration: "none",
                            minHeight: 356,
                          }}
                        >
                          <CardIllustration theme={theme} />

                          <div className="flex flex-col flex-1 p-5 gap-2.5">
                            <span
                              className="font-matter text-[11px]"
                              style={{ color: "var(--pl-ink-faint)" }}
                            >
                              {post.date} · {post.readTime}
                            </span>

                            <h2
                              className="font-season-mix"
                              style={{
                                margin: 0,
                                fontSize: "1.125rem",
                                fontWeight: 500,
                                lineHeight: 1.32,
                                color: "#111111",
                              }}
                            >
                              {post.title}
                            </h2>

                            <div
                              className="flex items-center gap-1.5 mt-auto pt-4 font-matter text-xs"
                              style={{ color: "var(--pl-ink-soft)" }}
                            >
                              <CategoryIcon category={post.category} />
                              <span>{post.category}</span>
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>

                  {hasMore && (
                    <div className="flex justify-center pt-2">
                      <button
                        type="button"
                        onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                        className="font-matter text-xs sm:text-sm font-medium px-6 py-2.5 rounded-full cursor-pointer transition-colors"
                        style={{
                          background: "#eeece6",
                          color: "#231c26",
                          border: "1px solid var(--pl-line)",
                        }}
                      >
                        View more ({filtered.length - visibleCount} remaining)
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                /* List View */
                <div className="flex flex-col gap-6">
                  <div className="flex flex-col gap-3">
                    {visiblePosts.map((post: BlogPost) => {
                      const theme = getCategoryTheme(post.category);
                      return (
                        <Link
                          key={post.slug}
                          href={`/blogs/${post.slug}`}
                          className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 transition-colors"
                          style={{
                            background: "#f5f4f0",
                            borderRadius: 14,
                            textDecoration: "none",
                          }}
                        >
                          <div
                            className="w-full sm:w-28 h-24 sm:h-20 rounded-xl overflow-hidden shrink-0"
                            style={{ background: theme.bg }}
                          >
                            <div className="w-full h-full flex items-center justify-center scale-75">
                              <CardIllustration theme={theme} />
                            </div>
                          </div>

                          <div className="flex-1 min-w-0 flex flex-col gap-1">
                            <div className="flex flex-wrap items-center gap-2 font-matter text-[11px]" style={{ color: "var(--pl-ink-faint)" }}>
                              <span>{post.date}</span>
                              <span>·</span>
                              <span>{post.readTime}</span>
                              <span>·</span>
                              <span className="inline-flex items-center gap-1" style={{ color: "var(--pl-ink-soft)" }}>
                                <CategoryIcon category={post.category} />
                                {post.category}
                              </span>
                            </div>
                            <h2
                              className="font-season-mix"
                              style={{
                                margin: 0,
                                fontSize: "1.0625rem",
                                fontWeight: 500,
                                color: "#111111",
                                lineHeight: 1.3,
                              }}
                            >
                              {post.title}
                            </h2>
                            <p
                              className="font-matter text-xs line-clamp-2"
                              style={{ margin: 0, color: "var(--pl-ink-soft)" }}
                            >
                              {post.excerpt}
                            </p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>

                  {hasMore && (
                    <div className="flex justify-center pt-2">
                      <button
                        type="button"
                        onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                        className="font-matter text-xs sm:text-sm font-medium px-6 py-2.5 rounded-full cursor-pointer transition-colors"
                        style={{
                          background: "#eeece6",
                          color: "#231c26",
                          border: "1px solid var(--pl-line)",
                        }}
                      >
                        View more ({filtered.length - visibleCount} remaining)
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
