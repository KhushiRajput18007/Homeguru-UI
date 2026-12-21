import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import { getLatestEducationalNews } from "@/lib/educational-news";
import EducationalNewsClient from "./EducationalNewsClient";

export const metadata: Metadata = {
  title: "Latest Educational News & Exam Updates | HomeGuru",
  description:
    "Stay updated with the latest Indian and global educational news — CBSE, ICSE, JEE, NEET, CUET, university admissions, and EdTech updates.",
};

export const revalidate = 900; // Auto-revalidate every 15 minutes

export default async function EducationalNewsPage() {
  const { articles, updatedAt, isLive } = await getLatestEducationalNews();

  return (
    <PageShell>
      <EducationalNewsClient
        initialArticles={articles}
        initialUpdatedAt={updatedAt}
        initialIsLive={isLive}
      />
    </PageShell>
  );
}
