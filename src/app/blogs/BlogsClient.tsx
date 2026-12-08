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
    <main style={{ fontFamily: "Matter, sans-serif", background: "#FFFCF9", minHeight: "100vh" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "112px 20px 0" }}>
        <nav style={{ fontSize: 12, color: "#BDBDBD", display: "flex", gap: 6 }}>
          <a href="/" style={{ color: "#BDBDBD", textDecoration: "none" }}>
            Home
          </a>
          <span>/</span>
          <span style={{ color: "#555", fontWeight: 500 }}>Blog</span>
        </nav>
      </div>

      <section
        style={{
          background: "#fff",
          borderBottom: "1px solid #ECE8F3",
          padding: "40px 20px 36px",
          textAlign: "center",
          marginTop: 12,
        }}
      >
        <div style={{ maxWidth: 680, margin: "0 auto" }}>
          <h1
            style={{
              fontFamily: "'Season Mix', Georgia, serif",
              fontSize: "clamp(26px, 4vw, 42px)",
              color: "#1F1B2E",
              margin: "0 0 12px",
              fontWeight: 400,
            }}
          >
            HomeGuru <span style={{ color: "#5B47D6" }}>Blog</span> — Learning Tips &amp; Study
            Guides
          </h1>
          <p style={{ fontSize: 15, color: "#6B6880", margin: "0 0 22px", lineHeight: 1.7 }}>
            Practical strategies for students, parents, and lifelong learners.
          </p>

          <input
            type="text"
            placeholder="Search articles..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              width: "100%",
              maxWidth: 420,
              padding: "11px 16px",
              borderRadius: 999,
              border: "1px solid #E2E8F0",
              fontSize: 14,
              outline: "none",
              marginBottom: 16,
            }}
          />

          <div style={{ display: "flex", justifyContent: "center", gap: 8, flexWrap: "wrap" }}>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                style={{
                  padding: "6px 14px",
                  borderRadius: 999,
                  fontSize: 12.5,
                  fontWeight: 500,
                  cursor: "pointer",
                  border: category === cat ? "1px solid #5B47D6" : "1px solid #E2E8F0",
                  background: category === cat ? "#EEEAFB" : "#fff",
                  color: category === cat ? "#5B47D6" : "#475569",
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "40px 20px 72px" }}>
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
                background: "#fff",
                border: "1px solid #ECE8F3",
                borderRadius: 20,
                overflow: "hidden",
                textDecoration: "none",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <img
                src={post.image}
                alt={post.title}
                style={{ width: "100%", height: 180, objectFit: "cover" }}
              />
              <div style={{ padding: "20px 20px 22px", flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 12 }}>
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11.5, color: "#94A3B8", marginBottom: 8 }}>
                    <span style={{ color: "#5B47D6", fontWeight: 600 }}>{post.category}</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h2 style={{ fontSize: 17, fontWeight: 600, color: "#1F1B2E", margin: "0 0 8px", lineHeight: 1.35 }}>
                    {post.title}
                  </h2>
                  <p style={{ fontSize: 13.5, color: "#6B6880", margin: 0, lineHeight: 1.6 }}>
                    {post.excerpt}
                  </p>
                </div>
                <span style={{ fontSize: 13, fontWeight: 600, color: "#5B47D6" }}>
                  Read Article →
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </main>
  );
}
