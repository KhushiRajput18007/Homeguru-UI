import HeaderNew from "@/components/HeaderNew";
import HeroNew from "@/components/HeroNew";
import LogoTicker from "@/components/LogoTicker";
import AboutSection from "@/components/AboutSection";
import WhyHomeGuruSection from "@/components/WhyHomeGuruSection";
import PlaygroundShowcase from "@/components/PlaygroundShowcase";
import HowItWorksSection from "@/components/HowItWorksSection";
import TestimonialSection from "@/components/TestimonialSection";
import SecuritySection from "@/components/SecuritySection";
import FAQSection from "@/components/FAQSection";
import FinalCTA from "@/components/FinalCTA";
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
      <main
        className="z-100 flex-1 bg-[#fafafa] relative flex flex-col"
        style={{ fontFamily: "Matter, sans-serif" }}
      >
        <div className="flex flex-col gap-32 md:gap-56 mx-auto w-full overflow-x-clip">
          <HeroNew />
          <LogoTicker />
          <section className="relative mx-auto w-[85%] md:w-9/12 max-w-[1400px]">
            <AboutSection />
          </section>
          <section className="relative mx-auto w-[85%] md:w-9/12 max-w-[1400px]">
            <WhyHomeGuruSection />
          </section>
          <section className="relative mx-auto w-full" style={{ marginBottom: "-80px" }}>
            <PlaygroundShowcase />
          </section>
          <section className="relative mx-auto w-full" style={{ marginTop: "-80px" }}>
            <HowItWorksSection />
          </section>
          <section className="relative mx-auto w-[85%] md:w-9/12 max-w-[1400px]">
            <TestimonialSection />
          </section>
          <section className="relative mx-auto w-[85%] md:w-9/12 max-w-[1400px]">
            <SecuritySection />
          </section>
          <section className="relative mx-auto w-[85%] md:w-9/12 max-w-[1400px]">
            <FAQSection />
          </section>
          <section className="relative mx-auto mb-16 md:mb-24 w-[85%] md:w-9/12 max-w-[1400px]">
            <FinalCTA />
          </section>
        </div>
      </main>
      <FooterNew />
      <GuruAiChat />
    </>
  );
}
