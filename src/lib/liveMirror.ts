import fs from "fs";
import path from "path";

export interface MirroredPageData {
  title: string;
  description: string;
  styles: string;
  bodyHtml: string;
}

function decodeHtmlEntities(str: string): string {
  return str
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/g, "'");
}

function rewriteMissingLocalAssets(html: string): string {
  return html.replace(
    /(src|poster|href)=["'](\/[^"']+\.(?:png|jpe?g|webp|svg|gif|mp4|webm|avif)(?:\?[^"']*)?)["']/gi,
    (full, attr: string, assetPath: string) => {
      const cleanPath = assetPath.split("?")[0];
      const localFile = path.join(process.cwd(), "public", cleanPath.slice(1));
      if (fs.existsSync(localFile)) {
        return full;
      }
      return `${attr}="https://www.homeguruworld.com${assetPath}"`;
    }
  );
}

export async function fetchMirroredPage(
  routePath: string
): Promise<MirroredPageData | null> {
  const normalized = routePath.startsWith("/") ? routePath : `/${routePath}`;
  try {
    const res = await fetch(`https://www.homeguruworld.com${normalized}`, {
      next: { revalidate: 3600 },
      headers: {
        "User-Agent": "HomeGuru-NextJS-Mirror/1.0",
      },
    });

    if (!res.ok) {
      return null;
    }

    const html = await res.text();
    const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    const descMatch = html.match(
      /<meta[^>]+name=["']description["'][^>]+content=["']([\s\S]*?)["'][^>]*>/i
    );

    const title = titleMatch
      ? decodeHtmlEntities(titleMatch[1].trim())
      : "HomeGuru — India's #1 One-on-One Online Tutoring Platform";
    const description = descMatch
      ? decodeHtmlEntities(descMatch[1].trim())
      : "Learn anything 1 on 1 with verified expert tutors on HomeGuru.";

    const styleBlocks: string[] = [];
    for (const m of html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)) {
      const css = m[1].trim();
      if (css && !css.startsWith("astro-island,astro-slot")) {
        styleBlocks.push(css);
      }
    }

    const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
    let bodyHtml = bodyMatch ? bodyMatch[1] : html;

    // Remove HeaderNew, FooterNew, and GuruAiChat Astro islands because PageShell renders native React ones
    bodyHtml = bodyHtml
      .replace(
        /<astro-island[^>]*HeaderNew[^>]*>[\s\S]*?<\/astro-island>/gi,
        ""
      )
      .replace(
        /<astro-island[^>]*FooterNew[^>]*>[\s\S]*?<\/astro-island>/gi,
        ""
      )
      .replace(
        /<astro-island[^>]*GuruAiChat[^>]*>[\s\S]*?<\/astro-island>/gi,
        ""
      )
      .replace(/<script[\s\S]*?<\/script>/gi, "")
      .replace(/<style[\s\S]*?<\/style>/gi, "");

    bodyHtml = rewriteMissingLocalAssets(bodyHtml).trim();

    return {
      title,
      description,
      styles: styleBlocks.join("\n"),
      bodyHtml,
    };
  } catch {
    return null;
  }
}
