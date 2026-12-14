import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import BlogsClient from "./BlogsClient";
import { fetchBlogs } from "@/lib/blogsData";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Blog — Learning Tips & Study Guides | HomeGuru",
  description: "Practical strategies for students, parents, and lifelong learners from HomeGuru.",
};

export default async function BlogsPage() {
  const posts = await fetchBlogs();

  return (
    <PageShell>
      <BlogsClient posts={posts} />
    </PageShell>
  );
}
