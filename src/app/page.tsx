import HeaderNew from "@/components/HeaderNew";
import HeroPlenora from "@/components/landing/HeroPlenora";
import RecognisedByStrip from "@/components/landing/RecognisedByStrip";
import StorySection from "@/components/landing/StorySection";
import RoofSection from "@/components/landing/RoofSection";
import FlowSection from "@/components/landing/FlowSection";
import PrinciplesSection from "@/components/landing/PrinciplesSection";
import TutorSection from "@/components/landing/TutorSection";
import WhatWeProvideSection from "@/components/landing/WhatWeProvideSection";
import TestimonialSection from "@/components/TestimonialSection";
import FaqSection from "@/components/landing/FaqSection";
import ClosingCta from "@/components/landing/ClosingCta";
import FooterNew from "@/components/FooterNew";
import GuruAiChat from "@/components/GuruAiChat";

export default function HomePage() {
  return (
    <>
      {/* Preload the above-the-fold hero image (React 19 hoists this into <head>) */}
<link rel="preload" href="/dashboard-light.webp" as="image" fetchPriority="high" />
      <HeaderNew
        latestBlogTitle="Are Online Classes Safe for Students?"
        latestBlogHref="/blogs/are-online-classes-safe-for-students"
        latestBlogImage="/uploads/1780866186188-0lye4g.webp"
      />
      <h1
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          fontSize: "1px",
          lineHeight: 1,
          color: "transparent",
          pointerEvents: "none",
          userSelect: "none",
          zIndex: -1,
        }}
        aria-hidden="true"
      >
        India&apos;s #1 One-on-One Online Tutoring Platform — Learn Maths, Science, English &amp;
        More 1 on 1 With Verified Tutors
      </h1>

      <main className="pl flex-1" style={{ background: "var(--pl-paper)" }}>
        {/* 1. What is it? */}
        <HeroPlenora />
        {/* 2. Can I trust it? */}
        <RecognisedByStrip />
        <StorySection /> {/* Our promise: numbers + free demo / free switch */}
        {/* 3. Do they teach my thing? */}
        <WhatWeProvideSection /> {/* What can you learn? */}
        {/* 4. How does it work? */}
        <FlowSection />
        {/* 5. What do I get? */}
        <RoofSection />
        {/* 6. Is it safe for my child? */}
        <PrinciplesSection />

        {/* 7. Proof */}
        <div style={{ background: "var(--pl-paper)" }}>
          <div className="pl-container" style={{ paddingBlock: "clamp(72px, 9vw, 128px)" }}>
            <TestimonialSection showVideos />
          </div>
        </div>

        {/* 8. For tutors (one dedicated block) */}
        <TutorSection />

        {/* 9. Questions → 10. Act */}
        <FaqSection />
        <ClosingCta />
      </main>

      <FooterNew />
      <GuruAiChat />
    </>
  );
}
