import ServicesHero from "@/components/services/ServicesHero";
import ServicesOverview from "@/components/services/ServicesOverview";
import ServiceProcess from "@/components/services/ServiceProcess";
import CTASection from "@/components/CTASection";

export const metadata = {
  title: "Our Services | KAGEBS - Complete Supply Solutions",
  description: "Comprehensive supply solutions including safety equipment, custom uniforms, stationery, mattresses, and waste management services across Tanzania.",
};

export default function ServicesPage() {
  return (
    <main className="min-h-screen">
      <ServicesHero />
      <ServicesOverview />
      <ServiceProcess />
      <CTASection />
    </main>
  );
}

