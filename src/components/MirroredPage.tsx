import PageShell from "@/components/PageShell";
import type { MirroredPageData } from "@/lib/liveMirror";

interface MirroredPageProps {
  data: MirroredPageData;
  hideHeader?: boolean;
  hideFooter?: boolean;
}

/*
  Color override — replaces the Astro site's orange #F97316 with
  the Plenora amber #d9911e across all mirrored pages.
  Injected AFTER data.styles so it wins via cascade order.
*/
const COLOR_OVERRIDE = `
  /* ── override Astro orange → Plenora amber ── */
  .hg-mirrored-root *,
  .hg-mirrored-root *::before,
  .hg-mirrored-root *::after {
    --accent: #d9911e !important;
    --brand: #d9911e !important;
    --color-primary: #d9911e !important;
    --orange: #d9911e !important;
  }

  /* text colours */
  .hg-mirrored-root [style*="color: #F97316"],
  .hg-mirrored-root [style*="color: #f97316"],
  .hg-mirrored-root [style*="color:#F97316"],
  .hg-mirrored-root [style*="color:#f97316"] {
    color: #d9911e !important;
  }

  /* background colours */
  .hg-mirrored-root [style*="background: #F97316"],
  .hg-mirrored-root [style*="background: #f97316"],
  .hg-mirrored-root [style*="background-color: #F97316"],
  .hg-mirrored-root [style*="background-color: #f97316"],
  .hg-mirrored-root [style*="background:#F97316"],
  .hg-mirrored-root [style*="background:#f97316"] {
    background-color: #d9911e !important;
  }

  /* border colours */
  .hg-mirrored-root [style*="border-color: #F97316"],
  .hg-mirrored-root [style*="border-color: #f97316"],
  .hg-mirrored-root [style*="border-color:#F97316"],
  .hg-mirrored-root [style*="border-color:#f97316"] {
    border-color: #d9911e !important;
  }

  /* catch-all via filter: any element that uses orange classes from the Astro stylesheet */
  .hg-mirrored-root .text-orange-500,
  .hg-mirrored-root .text-orange-400,
  .hg-mirrored-root .text-orange-600 { color: #d9911e !important; }

  .hg-mirrored-root .bg-orange-500,
  .hg-mirrored-root .bg-orange-400,
  .hg-mirrored-root .bg-orange-600 { background-color: #d9911e !important; }

  .hg-mirrored-root .border-orange-500,
  .hg-mirrored-root .border-orange-400 { border-color: #d9911e !important; }

  .hg-mirrored-root a { color: inherit; }
  .hg-mirrored-root a:hover { color: #d9911e; }

  /* Astro site specific — orange accent spans and CTAs */
  .hg-mirrored-root span[class*="orange"],
  .hg-mirrored-root div[class*="orange"],
  .hg-mirrored-root button[class*="orange"],
  .hg-mirrored-root a[class*="orange"] {
    color: #d9911e !important;
    background-color: transparent;
  }
  .hg-mirrored-root button[class*="orange"][class*="bg"],
  .hg-mirrored-root a[class*="orange"][class*="bg"] {
    background-color: #d9911e !important;
    color: #fff !important;
  }
`;

export default function MirroredPage({
  data,
  hideHeader = false,
  hideFooter = false,
}: MirroredPageProps) {
  return (
    <PageShell hideHeader={hideHeader} hideFooter={hideFooter}>
      {/* Astro page styles */}
      {data.styles ? (
        <style dangerouslySetInnerHTML={{ __html: data.styles }} />
      ) : null}
      {/* Orange → amber override, injected after so it wins */}
      <style dangerouslySetInnerHTML={{ __html: COLOR_OVERRIDE }} />
      <div
        className="hg-mirrored-root"
        style={{ fontFamily: "Matter, sans-serif" }}
        dangerouslySetInnerHTML={{ __html: data.bodyHtml }}
      />
    </PageShell>
  );
}
