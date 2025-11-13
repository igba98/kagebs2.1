import Hero from "@/components/Hero";
import HomeAbout from "@/components/HomeAbout";
import TrustedBy from "@/components/TrustedBy";
import WhyChoose from "@/components/WhyChoose";
import ServicesSection from "@/components/ServicesSection";
import IndustriesServed from "@/components/IndustriesServed";
import Testimonials from "@/components/Testimonials";
import CTASection from "@/components/CTASection";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <TrustedBy />
      <HomeAbout />
      <ServicesSection />
      <WhyChoose />
      <IndustriesServed />
      <Testimonials />
      <CTASection />
    </main>
  );
}
