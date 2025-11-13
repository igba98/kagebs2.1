import ContactHero from "@/components/contact/ContactHero";
import ContactForm from "@/components/contact/ContactForm";
import ContactInfo from "@/components/contact/ContactInfo";
import LocationMap from "@/components/contact/LocationMap";
import CTASection from "@/components/CTASection";

export const metadata = {
  title: "Contact Us | KAGEBS - Get in Touch",
  description: "Contact KAGEBS for quotes, inquiries, or support. We're here to help with your supply needs across Tanzania. Multiple offices and 24/7 support.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      <ContactHero />
      <ContactInfo />
      <ContactForm />
      <LocationMap />
      <CTASection />
    </main>
  );
}

