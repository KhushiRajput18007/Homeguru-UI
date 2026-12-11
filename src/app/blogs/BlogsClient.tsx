"use client";

import { useState, useMemo } from "react";
import { BLOG_POSTS } from "@/lib/blogsData";

export default function BlogsClient() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = ["All", ...Array.from(new Set(BLOG_POSTS.map((b) => b.category)))];

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return BLOG_POSTS.filter((p) => {
      const matchCat = category === "All" || p.category === category;
      const matchQ =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [search, category]);

  return (
    <main
      className="pl"
      style={{
        fontFamily:
          'var(--font-site-sans), "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif',
        background: "var(--pl-paper)",
        minHeight: "100vh",
      }}
    >

      {/* Page hero */}
      <section
        style={{
          borderBottom: "1px solid var(--pl-line)",
          padding: "clamp(80px, 12vw, 140px) 20px clamp(40px, 5vw, 64px)",
          textAlign: "center",
          background: "var(--pl-paper)",
        }}
      >
        <div style={{ maxWidth: 680, margin: "0 auto" }}>
          <p style={{ margin: "0 0 16px", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--pl-ink-faint)" }}>
            Blog
          </p>
          <h1
            style={{
              fontFamily: "'Season Mix', Georgia, serif",
              fontSize: "clamp(2rem, 4vw, 3.2rem)",
              color: "var(--pl-ink)",
              margin: "0 0 16px",
              fontWeight: 400,
              letterSpacing: "-0.03em",
              lineHeight: 1.08,
            }}
          >
            Learning tips &amp; study guides.
          </h1>
          <p style={{ fontSize: "1.0625rem", color: "var(--pl-ink-soft)", margin: "0 0 28px", lineHeight: 1.7 }}>
            Practical strategies for students, parents, and lifelong learners.
          </p>

          <input
            type="text"
            placeholder="Search articles…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              width: "100%",
              maxWidth: 420,
              padding: "11px 18px",
              borderRadius: 999,
              border: "1px solid var(--pl-line)",
              fontSize: "0.875rem",
              outline: "none",
              fontFamily: "Matter, sans-serif",
              color: "var(--pl-ink)",
              background: "var(--pl-paper)",
              marginBottom: 18,
            }}
          />

          <div style={{ display: "flex", justifyContent: "center", gap: 8, flexWrap: "wrap" }}>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                style={{
                  padding: "7px 16px",
                  borderRadius: 999,
                  fontSize: "0.8125rem",
                  fontWeight: 500,
                  cursor: "pointer",
                  fontFamily: "Matter, sans-serif",
                  border: category === cat ? "1px solid var(--pl-ink)" : "1px solid var(--pl-line)",
                  background: category === cat ? "var(--pl-ink)" : "var(--pl-paper)",
                  color: category === cat ? "var(--pl-paper)" : "var(--pl-ink-soft)",
                  transition: "all 0.2s",
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid */}
      <div style={{ maxWidth: 1160, margin: "0 auto", padding: "clamp(40px, 5vw, 64px) 20px clamp(64px, 8vw, 96px)" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: 20,
          }}
        >
          {filtered.map((post) => (
            <a
              key={post.slug}
              href={`/blogs/${post.slug}`}
              style={{
                background: "var(--pl-paper)",
                border: "1px solid var(--pl-line)",
                borderRadius: 18,
                overflow: "hidden",
                textDecoration: "none",
                display: "flex",
                flexDirection: "column",
                transition: "border-color 0.2s, transform 0.2s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.borderColor = "var(--pl-ink-faint)";
                (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.borderColor = "var(--pl-line)";
                (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(0)";
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={post.image}
                alt={post.title}
                style={{ width: "100%", height: 180, objectFit: "cover" }}
              />
              <div style={{ padding: "20px 20px 24px", flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.75rem", color: "var(--pl-ink-faint)" }}>
                  <span style={{ color: "var(--pl-honey-deep)", fontWeight: 600 }}>{post.category}</span>
                  <span>{post.readTime}</span>
                </div>
                <h2 style={{ fontSize: "1.0625rem", fontWeight: 600, color: "var(--pl-ink)", margin: 0, lineHeight: 1.35, fontFamily: "'Season Mix', Georgia, serif" }}>
                  {post.title}
                </h2>
                <p style={{ fontSize: "0.875rem", color: "var(--pl-ink-soft)", margin: 0, lineHeight: 1.6 }}>
                  {post.excerpt}
                </p>
                <span style={{ fontSize: "0.875rem", fontWeight: 600, color: "var(--pl-ink)", marginTop: "auto", display: "inline-flex", alignItems: "center", gap: 4, borderBottom: "1px solid var(--pl-honey-deep)", paddingBottom: 2, width: "fit-content" }}>
                  Read article →
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </main>
  );
}
