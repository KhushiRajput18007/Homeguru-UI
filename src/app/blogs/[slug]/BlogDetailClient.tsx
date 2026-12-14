"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Link2, Check, Mail, ArrowRight } from "lucide-react";
import type { BlogDetailData, BlogPost } from "@/lib/blogsData";
import {
  getCategoryTheme,
  CategoryIcon,
  CardIllustration,
} from "@/components/BlogIllustration";

export default function BlogDetailClient({
  post,
  relatedPosts,
}: {
  post: BlogDetailData;
  relatedPosts: BlogPost[];
}) {
  const [copied, setCopied] = useState(false);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const theme = getCategoryTheme(post.category);

  function handleCopyLink() {
    if (typeof window === "undefined") return;
    navigator.clipboard?.writeText(window.location.href).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    });
  }

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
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
      {/* Scoped light-mode prose styling for article HTML */}
      <style>{`
        .hg-article-prose {
          color: #231c26;
          font-size: 1.0625rem;
          line-height: 1.78;
        }
        .hg-article-prose p {
          margin: 0 0 1.35em;
          color: #3f3844;
        }
        .hg-article-prose h2 {
          font-family: "Season Mix", Georgia, serif;
          font-weight: 500;
          font-size: clamp(1.35rem, 2.4vw, 1.75rem);
          line-height: 1.2;
          letter-spacing: -0.02em;
          color: #111111;
          margin: 2.2em 0 0.7em;
          scroll-margin-top: 108px;
        }
        .hg-article-prose h3 {
          font-family: "Season Mix", Georgia, serif;
          font-weight: 500;
          font-size: 1.25rem;
          line-height: 1.3;
          color: #111111;
          margin: 1.75em 0 0.6em;
          scroll-margin-top: 108px;
        }
        .hg-article-prose ul,
        .hg-article-prose ol {
          margin: 0 0 1.4em;
          padding-left: 1.4em;
          color: #3f3844;
        }
        .hg-article-prose li {
          margin-bottom: 0.5em;
        }
        .hg-article-prose strong {
          color: #111111;
          font-weight: 600;
        }
        .hg-article-prose a {
          color: #d9911e;
          text-decoration: underline;
          text-underline-offset: 3px;
        }
        .hg-article-prose img {
          width: 100%;
          height: auto;
          border-radius: 16px;
          border: 1px solid #e4e1dd;
          margin: 1.75em 0;
          display: block;
        }
        .hg-article-prose blockquote {
          margin: 1.75em 0;
          padding: 16px 20px;
          background: #f5f4f0;
          border-left: 3px solid #d9911e;
          border-radius: 0 12px 12px 0;
          color: #231c26;
        }
      `}</style>

      {/* 1. Hero Section (3-column editorial layout matching video in light mode) */}
      <section
        className="pl-container"
        style={{
          maxWidth: 1240,
          paddingTop: "clamp(100px, 11vw, 136px)",
          paddingBottom: "clamp(40px, 5vw, 64px)",
        }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-[200px_minmax(0,1fr)_220px] gap-8 lg:gap-10 items-start">
          {/* Left spacer / Back link on desktop */}
          <div className="hidden lg:block pt-2">
            <Link
              href="/blogs"
              className="font-matter text-xs font-medium inline-flex items-center gap-1.5"
              style={{ color: "var(--pl-ink-faint)", textDecoration: "none" }}
            >
              ← All blogs
            </Link>
          </div>

          {/* Center Hero: Category Thumbnail + Title */}
          <div className="flex flex-col items-start gap-6 min-w-0">
            <div className="lg:hidden">
              <Link
                href="/blogs"
                className="font-matter text-xs font-medium inline-flex items-center gap-1.5"
                style={{ color: "var(--pl-ink-faint)", textDecoration: "none" }}
              >
                ← All blogs
              </Link>
            </div>

            <div
              style={{
                width: 116,
                height: 116,
                borderRadius: 16,
                overflow: "hidden",
                border: "1px solid var(--pl-line)",
              }}
            >
              <CardIllustration theme={theme} height={116} iconSize={64} />
            </div>

            <h1
              className="font-season-mix"
              style={{
                margin: 0,
                fontSize: "clamp(1.9rem, 4.1vw, 3.25rem)",
                fontWeight: 500,
                lineHeight: 1.08,
                letterSpacing: "-0.03em",
                color: "#111111",
              }}
            >
              {post.title}
            </h1>
          </div>

          {/* Right Metadata Rail */}
          <aside
            className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-1 gap-5 pt-2 lg:pl-6"
            style={{
              borderTop: "none",
            }}
          >
            <div className="flex flex-col gap-1">
              <span className="font-matter text-[11px]" style={{ color: "var(--pl-ink-faint)" }}>
                Category
              </span>
              <span
                className="font-matter text-xs sm:text-sm font-medium inline-flex items-center gap-1.5"
                style={{ color: "var(--pl-ink)" }}
              >
                <CategoryIcon category={post.category} />
                {post.category}
              </span>
            </div>

            <div className="flex flex-col gap-1">
              <span className="font-matter text-[11px]" style={{ color: "var(--pl-ink-faint)" }}>
                Date
              </span>
              <span className="font-matter text-xs sm:text-sm font-medium" style={{ color: "var(--pl-ink)" }}>
                {post.date}
              </span>
            </div>

            <div className="flex flex-col gap-1">
              <span className="font-matter text-[11px]" style={{ color: "var(--pl-ink-faint)" }}>
                Reading time
              </span>
              <span className="font-matter text-xs sm:text-sm font-medium" style={{ color: "var(--pl-ink)" }}>
                {post.readTime}
              </span>
            </div>

            <div className="flex flex-col gap-1">
              <span className="font-matter text-[11px]" style={{ color: "var(--pl-ink-faint)" }}>
                Share
              </span>
              <button
                type="button"
                onClick={handleCopyLink}
                className="font-matter text-xs sm:text-sm font-medium inline-flex items-center gap-1.5 cursor-pointer bg-transparent border-0 p-0 text-left"
                style={{ color: "var(--pl-ink)" }}
              >
                {copied ? <Check size={14} color="#d9911e" /> : <Link2 size={14} />}
                <span>{copied ? "Copied!" : "Copy link"}</span>
              </button>
            </div>
          </aside>
        </div>
      </section>

      {/* 2. Article Body + Sticky Left Table of Contents */}
      <section
        className="pl-rule"
        style={{
          background: "var(--pl-paper)",
          paddingBlock: "clamp(40px, 5vw, 72px)",
        }}
      >
        <div className="pl-container" style={{ maxWidth: 1240 }}>
          <div className="grid grid-cols-1 lg:grid-cols-[200px_minmax(0,1fr)_220px] gap-8 lg:gap-10 items-start">
            {/* Left Sticky Contents */}
            <aside className="hidden lg:block sticky top-28">
              {post.toc.length > 0 && (
                <div className="flex flex-col gap-3">
                  <span
                    className="font-matter text-[11px] font-medium"
                    style={{ color: "var(--pl-ink-faint)" }}
                  >
                    Contents
                  </span>
                  <nav className="flex flex-col gap-2">
                    {post.toc.map((item) => (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        className="font-matter text-xs leading-snug transition-colors hover:text-[#111111]"
                        style={{
                          color: "var(--pl-ink-soft)",
                          textDecoration: "none",
                        }}
                      >
                        {item.text}
                      </a>
                    ))}
                  </nav>
                </div>
              )}
            </aside>

            {/* Center Article Prose */}
            <article className="min-w-0">
              {post.coverImage && (
                <div
                  style={{
                    marginBottom: 32,
                    borderRadius: 16,
                    overflow: "hidden",
                    border: "1px solid var(--pl-line)",
                    background: "var(--pl-mist)",
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    style={{ width: "100%", height: "auto", display: "block" }}
                  />
                </div>
              )}

              <div
                className="hg-article-prose font-matter"
                dangerouslySetInnerHTML={{ __html: post.contentHtml }}
              />
            </article>

            {/* Right balance column on desktop */}
            <div className="hidden lg:block" />
          </div>
        </div>
      </section>

      {/* 3. Related Articles (4-column strip matching video) */}
      {relatedPosts.length > 0 && (
        <section
          className="pl-rule"
          style={{
            background: "var(--pl-paper)",
            paddingBlock: "clamp(48px, 6vw, 80px)",
          }}
        >
          <div className="pl-container flex flex-col gap-6" style={{ maxWidth: 1240 }}>
            <h2
              className="font-season-mix"
              style={{
                margin: 0,
                fontSize: "clamp(1.35rem, 2.5vw, 1.75rem)",
                fontWeight: 500,
                color: "#111111",
              }}
            >
              Related articles
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {relatedPosts.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/blogs/${rel.slug}`}
                  className="flex flex-col justify-between gap-4 p-5 transition-transform duration-200 hover:-translate-y-0.5"
                  style={{
                    background: "#f5f4f0",
                    borderRadius: 14,
                    textDecoration: "none",
                    minHeight: 190,
                  }}
                >
                  <div className="flex flex-col gap-2">
                    <span
                      className="font-matter text-[11px]"
                      style={{ color: "var(--pl-ink-faint)" }}
                    >
                      {rel.date}
                    </span>
                    <h3
                      className="font-season-mix line-clamp-3"
                      style={{
                        margin: 0,
                        fontSize: "1rem",
                        fontWeight: 500,
                        lineHeight: 1.32,
                        color: "#111111",
                      }}
                    >
                      {rel.title}
                    </h3>
                    <p
                      className="font-matter text-xs line-clamp-2"
                      style={{ margin: 0, color: "var(--pl-ink-soft)" }}
                    >
                      {rel.excerpt}
                    </p>
                  </div>

                  <div
                    className="flex items-center gap-1.5 font-matter text-[11px] pt-2"
                    style={{ color: "var(--pl-ink-soft)" }}
                  >
                    <CategoryIcon category={rel.category} />
                    <span>{rel.category}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. Bottom Split CTA + Newsletter Card (matching video in light mode) */}
      <section
        className="pl-rule"
        style={{
          background: "var(--pl-paper)",
          paddingBlock: "clamp(56px, 7vw, 96px)",
        }}
      >
        <div className="pl-container" style={{ maxWidth: 1240 }}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left CTA */}
            <div className="lg:col-span-6 flex flex-col gap-6">
              <h2
                className="font-season-mix"
                style={{
                  margin: 0,
                  fontSize: "clamp(2rem, 3.8vw, 3rem)",
                  fontWeight: 500,
                  lineHeight: 1.08,
                  letterSpacing: "-0.03em",
                  color: "#111111",
                  maxWidth: "15ch",
                }}
              >
                Transform how your child learns with HomeGuru
              </h2>
              <div className="flex flex-wrap gap-3">
                <Link href="/pricing" className="pl-btn">
                  See pricing
                </Link>
                <Link href="/free-demo" className="pl-btn pl-btn-ghost">
                  Book free demo
                </Link>
              </div>
            </div>

            {/* Right Newsletter Card */}
            <div className="lg:col-span-6">
              <div
                className="p-6 sm:p-8 flex flex-col gap-5"
                style={{
                  background: "#f5f4f0",
                  borderRadius: 18,
                  border: "1px solid var(--pl-line)",
                }}
              >
                <div className="flex flex-col gap-2">
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center"
                    style={{ background: "#ffffff", border: "1px solid var(--pl-line)" }}
                  >
                    <Mail size={16} color="#231c26" />
                  </div>
                  <h3
                    className="font-season-mix"
                    style={{
                      margin: 0,
                      fontSize: "1.35rem",
                      fontWeight: 500,
                      color: "#111111",
                    }}
                  >
                    Get the HomeGuru learning digest
                  </h3>
                  <p
                    className="font-matter text-xs sm:text-sm"
                    style={{ margin: 0, color: "var(--pl-ink-soft)", lineHeight: 1.6 }}
                  >
                    Study strategies, exam prep guides, and parent tips delivered to your inbox.
                  </p>
                </div>

                {subscribed ? (
                  <div
                    className="p-3.5 rounded-xl font-matter text-xs sm:text-sm flex items-center gap-2"
                    style={{
                      background: "#ffffff",
                      border: "1px solid var(--pl-line)",
                      color: "#111111",
                    }}
                  >
                    <Check size={16} color="#d9911e" />
                    <span>You&apos;re subscribed! Thanks for joining the HomeGuru digest.</span>
                  </div>
                ) : (
                  <form onSubmit={handleSubscribe} className="flex items-center gap-2">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      className="flex-1 min-w-0 font-matter text-sm outline-none"
                      style={{
                        padding: "11px 16px",
                        borderRadius: 12,
                        border: "1px solid var(--pl-line)",
                        background: "#ffffff",
                        color: "var(--pl-ink)",
                      }}
                    />
                    <button
                      type="submit"
                      aria-label="Subscribe"
                      className="w-11 h-11 rounded-full flex items-center justify-center shrink-0 cursor-pointer border-0 transition-opacity hover:opacity-90"
                      style={{ background: "var(--pl-ink)", color: "#ffffff" }}
                    >
                      <ArrowRight size={16} />
                    </button>
                  </form>
                )}

                <p
                  className="font-matter text-[11px]"
                  style={{ margin: 0, color: "var(--pl-ink-faint)" }}
                >
                  You can unsubscribe at any time. Read our{" "}
                  <Link href="/privacy-policy" style={{ color: "var(--pl-ink-soft)" }}>
                    Privacy Policy
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
