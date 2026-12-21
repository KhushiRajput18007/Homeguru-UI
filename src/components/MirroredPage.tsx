import PageShell from "@/components/PageShell";
import MirroredPageEnhancer from "@/components/MirroredPageEnhancer";
import type { MirroredPageData } from "@/lib/liveMirror";

interface MirroredPageProps {
  data: MirroredPageData;
  hideHeader?: boolean;
  hideFooter?: boolean;
}

/*
  Unifies all mirrored Astro pages with the landing page's clean editorial design system:
  - Plus Jakarta Sans (--font-site-sans) + Season Mix display headings
  - White paper (#ffffff), warm mist (#f7f6f4), hairline borders (#e4e1dd)
  - Amber (#f47523) + dark ink (#111111) CTAs
  - Full mobile responsiveness (overflow-x: clip, fluid media & tables)
*/
const UNIFIED_THEME_OVERRIDE = `
  .hg-mirrored-root {
    font-family: var(--font-site-sans), "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif !important;
    background: var(--pl-paper, #ffffff) !important;
    color: var(--pl-ink, #231c26) !important;
    overflow-x: clip !important;
    width: 100% !important;
    max-width: 100% !important;
  }

  .hg-mirrored-root *,
  .hg-mirrored-root *::before,
  .hg-mirrored-root *::after {
    --accent: #f47523 !important;
    --brand: #f47523 !important;
    --color-primary: #f47523 !important;
    --orange: #f47523 !important;
    box-sizing: border-box;
  }

  .hg-mirrored-root img,
  .hg-mirrored-root video,
  .hg-mirrored-root iframe,
  .hg-mirrored-root canvas {
    max-width: 100% !important;
  }

  .hg-mirrored-root table {
    max-width: 100%;
  }
  .hg-mirrored-root table.hg-comparison-table {
    display: table !important;
    width: 100% !important;
  }

  .hg-mirrored-root h1,
  .hg-mirrored-root h2 {
    font-family: var(--font-site-sans), "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif !important;
    font-weight: 400 !important;
    letter-spacing: -0.035em !important;
    line-height: 1.08 !important;
    color: #111111 !important;
  }

  .hg-mirrored-root .pl-display {
    font-family: "Season Mix", Georgia, serif !important;
  }

  .hg-mirrored-root p,
  .hg-mirrored-root li,
  .hg-mirrored-root label,
  .hg-mirrored-root input,
  .hg-mirrored-root select,
  .hg-mirrored-root textarea {
    font-family: var(--font-site-sans), "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif !important;
  }

  /* text colours */
  .hg-mirrored-root [style*="color: #F97316"],
  .hg-mirrored-root [style*="color: #f97316"],
  .hg-mirrored-root [style*="color:#F97316"],
  .hg-mirrored-root [style*="color:#f97316"] {
    color: #f47523 !important;
  }

  /* background colours */
  .hg-mirrored-root [style*="background: #F97316"],
  .hg-mirrored-root [style*="background: #f97316"],
  .hg-mirrored-root [style*="background-color: #F97316"],
  .hg-mirrored-root [style*="background-color: #f97316"],
  .hg-mirrored-root [style*="background:#F97316"],
  .hg-mirrored-root [style*="background:#f97316"] {
    background-color: #111111 !important;
    color: #ffffff !important;
  }

  /* border colours */
  .hg-mirrored-root [style*="border-color: #F97316"],
  .hg-mirrored-root [style*="border-color: #f97316"],
  .hg-mirrored-root [style*="border-color:#F97316"],
  .hg-mirrored-root [style*="border-color:#f97316"] {
    border-color: #f47523 !important;
  }

  /* catch-all orange utility classes */
  .hg-mirrored-root .text-orange-500,
  .hg-mirrored-root .text-orange-400,
  .hg-mirrored-root .text-orange-600 { color: #f47523 !important; }

  .hg-mirrored-root .bg-orange-500,
  .hg-mirrored-root .bg-orange-400,
  .hg-mirrored-root .bg-orange-600 { background-color: #111111 !important; color: #ffffff !important; }

  .hg-mirrored-root .border-orange-500,
  .hg-mirrored-root .border-orange-400 { border-color: #e4e1dd !important; }

  .hg-mirrored-root a { color: inherit; }
  .hg-mirrored-root a:hover { color: #f47523; }

  .hg-mirrored-root button[class*="orange"][class*="bg"],
  .hg-mirrored-root a[class*="orange"][class*="bg"] {
    background-color: #111111 !important;
    color: #ffffff !important;
    border-radius: 999px !important;
  }

  /* Mobile safety */
  @media (max-width: 767px) {
    .hg-mirrored-root section {
      padding-left: 16px !important;
      padding-right: 16px !important;
    }
    .hg-mirrored-root div,
    .hg-mirrored-root section,
    .hg-mirrored-root article {
      max-width: 100%;
      min-width: 0;
    }
    .hg-mirrored-root h1 {
      font-size: clamp(1.75rem, 7vw, 2.5rem) !important;
      line-height: 1.12 !important;
    }
    .hg-mirrored-root h2 {
      font-size: clamp(1.4rem, 5.5vw, 2rem) !important;
      line-height: 1.15 !important;
    }
  }
`;

export default function MirroredPage({
  data,
  hideHeader = false,
  hideFooter = false,
}: MirroredPageProps) {
  return (
    <PageShell hideHeader={hideHeader} hideFooter={hideFooter}>
      {data.styles ? (
        <style dangerouslySetInnerHTML={{ __html: data.styles }} />
      ) : null}
      <style dangerouslySetInnerHTML={{ __html: UNIFIED_THEME_OVERRIDE }} />
      <MirroredPageEnhancer>
        <div dangerouslySetInnerHTML={{ __html: data.bodyHtml }} />
      </MirroredPageEnhancer>
    </PageShell>
  );
}
