import AboutHero from "@/components/about/AboutHero";
import OurStory from "@/components/about/OurStory";
import MissionVisionValues from "@/components/about/MissionVisionValues";
import WhyKAGEBS from "@/components/about/WhyKAGEBS";
import Certifications from "@/components/about/Certifications";
import CTASection from "@/components/CTASection";

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <AboutHero />
      <OurStory />
      <MissionVisionValues />
      <WhyKAGEBS />
      <Certifications />
      <CTASection />
    </main>
  );
}

