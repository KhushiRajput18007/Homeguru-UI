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
  return html
    .replace(
      /(src|poster|href)=["'](\/api\/tutor-image\?[^"']+)["']/gi,
      (_full, attr: string, apiPath: string) =>
        `${attr}="https://www.homeguruworld.com${apiPath}"`
    )
    .replace(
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

/**
 * Replace all instances of the old orange accent (#F97316 and variants)
 * with the site's amber (#f47523) directly in the HTML/CSS string.
 * This covers inline style attributes, Tailwind classes, and stylesheet rules.
 */
function rewriteOrangeToAmber(text: string): string {
  return text
    // hex — all case variants
    .replace(/#[Ff]97316/g, "#f47523")
    .replace(/#[Ee][Aa]580[Cc]/g, "#d85e10")   // orange-600
    .replace(/#[Cc]2410[Cc]/g, "#9a5f0a")        // orange-700
    .replace(/#[Ff][Bb]923[Cc]/g, "#f47523")     // orange-400
    // rgb/rgba variants
    .replace(/rgba?\(\s*249\s*,\s*115\s*,\s*22\s*([,)][^)]*)/g, "rgba(244, 117, 35$1")
    // Tailwind class names (orange-500 → amber)
    .replace(/\btext-orange-500\b/g, "text-amber-600")
    .replace(/\btext-orange-400\b/g, "text-amber-500")
    .replace(/\btext-orange-600\b/g, "text-amber-700")
    .replace(/\bbg-orange-500\b/g, "bg-amber-500")
    .replace(/\bbg-orange-400\b/g, "bg-amber-400")
    .replace(/\bbg-orange-100\b/g, "bg-amber-100")
    .replace(/\bborder-orange-500\b/g, "border-amber-500")
    .replace(/\bborder-orange-400\b/g, "border-amber-400")
    // ring, fill, stroke
    .replace(/\bring-orange-500\b/g, "ring-amber-500")
    .replace(/\bfill-orange-500\b/g, "fill-amber-500")
    .replace(/\bstroke-orange-500\b/g, "stroke-amber-500")
    // focus: and hover: variants
    .replace(/\bfocus:(ring|border|bg|text)-orange-/g, "focus:$1-amber-")
    .replace(/\bhover:(bg|text|border)-orange-/g, "hover:$1-amber-");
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
    bodyHtml = rewriteOrangeToAmber(bodyHtml);

    const cleanedStyles = rewriteOrangeToAmber(styleBlocks.join("\n"));

    return {
      title,
      description,
      styles: cleanedStyles,
      bodyHtml,
    };
  } catch {
    return null;
  }
}
