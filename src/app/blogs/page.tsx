import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import BlogsClient from "./BlogsClient";

export const metadata: Metadata = {
  title: "Blog — Learning Tips & Study Guides | HomeGuru",
  description: "Practical strategies for students, parents, and lifelong learners from HomeGuru.",
};

export default function BlogsPage() {
  return (
    <PageShell>
      <BlogsClient />
    </PageShell>
  );
}
