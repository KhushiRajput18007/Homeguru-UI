import { NextResponse } from "next/server";
import { getLatestEducationalNews } from "@/lib/educational-news";

export const revalidate = 900; // 15 minutes

export async function GET() {
  const data = await getLatestEducationalNews();

  return NextResponse.json(data, {
    headers: {
      "Cache-Control": "public, s-maxage=900, stale-while-revalidate=1800",
    },
  });
}
