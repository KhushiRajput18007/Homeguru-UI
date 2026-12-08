import PageShell from "@/components/PageShell";
import type { MirroredPageData } from "@/lib/liveMirror";

interface MirroredPageProps {
  data: MirroredPageData;
  hideHeader?: boolean;
  hideFooter?: boolean;
}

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
      <div
        className="hg-mirrored-root"
        style={{ fontFamily: "Matter, sans-serif" }}
        dangerouslySetInnerHTML={{ __html: data.bodyHtml }}
      />
    </PageShell>
  );
}
