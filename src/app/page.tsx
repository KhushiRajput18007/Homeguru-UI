import HeaderNew from "@/components/HeaderNew";
import HeroPlenora from "@/components/landing/HeroPlenora";
import TrustStrip from "@/components/landing/TrustStrip";
import StorySection from "@/components/landing/StorySection";
import PillarsSection from "@/components/landing/PillarsSection";
import RoofSection from "@/components/landing/RoofSection";
import FlowSection from "@/components/landing/FlowSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import PrinciplesSection from "@/components/landing/PrinciplesSection";
import TutorSection from "@/components/landing/TutorSection";
import TestimonialSection from "@/components/TestimonialSection";
import FaqSection from "@/components/landing/FaqSection";
import ClosingCta from "@/components/landing/ClosingCta";
import FooterNew from "@/components/FooterNew";
import GuruAiChat from "@/components/GuruAiChat";

export default function HomePage() {
  return (
    <>
      <HeaderNew
        latestBlogTitle="Are Online Classes Safe for Students?"
        latestBlogHref="/blogs/are-online-classes-safe-for-students"
        latestBlogImage="/uploads/1780866186188-0lye4g.jpg"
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
        <HeroPlenora />
        <TrustStrip />
        <StorySection />
        <PillarsSection />
        <RoofSection />
        <FlowSection />

        <div style={{ background: "var(--pl-paper)" }}>
          <div className="pl-container" style={{ paddingBlock: "clamp(72px, 9vw, 128px)" }}>
            <HowItWorksSection />
          </div>
        </div>

        <PrinciplesSection />
        <TutorSection />

        <div style={{ background: "var(--pl-paper)" }}>
          <div className="pl-container" style={{ paddingBlock: "clamp(72px, 9vw, 128px)" }}>
            <TestimonialSection />
          </div>
        </div>

        <FaqSection />
        <ClosingCta />
      </main>

      <FooterNew />
      <GuruAiChat />
    </>
  );
}
