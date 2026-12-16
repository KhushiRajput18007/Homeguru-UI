import HeaderNew from "@/components/HeaderNew";
import FooterNew from "@/components/FooterNew";
import GuruAiChat from "@/components/GuruAiChat";

interface PageShellProps {
  children: React.ReactNode;
  hideHeader?: boolean;
  hideFooter?: boolean;
  hideChat?: boolean;
}

export default function PageShell({
  children,
  hideHeader = false,
  hideFooter = false,
  hideChat = false,
}: PageShellProps) {
  return (
    <>
      {!hideHeader && (
        <HeaderNew
          latestBlogTitle="Are Online Classes Safe for Students?"
          latestBlogHref="/blogs/are-online-classes-safe-for-students"
          latestBlogImage="/uploads/1780866186188-0lye4g.webp"
        />
      )}
      {children}
      {!hideFooter && <FooterNew />}
      {!hideChat && <GuruAiChat />}
    </>
  );
}
