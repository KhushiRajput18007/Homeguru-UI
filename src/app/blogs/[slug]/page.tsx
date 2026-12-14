import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageShell from "@/components/PageShell";
import BlogDetailClient from "./BlogDetailClient";
import { fetchBlogDetail, fetchBlogs } from "@/lib/blogsData";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await fetchBlogDetail(slug);
  return {
    title: post ? `${post.title} | HomeGuru` : "HomeGuru Blog",
    description: post?.excerpt || undefined,
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [post, allPosts] = await Promise.all([
    fetchBlogDetail(slug),
    fetchBlogs(),
  ]);

  if (!post) notFound();

  const sameCategory = allPosts.filter(
    (p) => p.slug !== slug && p.category === post.category
  );
  const others = allPosts.filter(
    (p) => p.slug !== slug && p.category !== post.category
  );
  const relatedPosts = [...sameCategory, ...others].slice(0, 4);

  return (
    <PageShell>
      <BlogDetailClient post={post} relatedPosts={relatedPosts} />
    </PageShell>
  );
}
