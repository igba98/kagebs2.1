import ServiceHero from "@/components/services/ServiceHero";
import ServiceCategories from "@/components/services/ServiceCategories";
import ServiceIndustries from "@/components/services/ServiceIndustries";
import CTASection from "@/components/CTASection";

export const metadata = {
  title: "Mattress Supply for Institutions | KAGEBS Tanzania",
  description: "Quality mattresses for schools, camps, projects, and institutions. Durable, comfortable, and affordably priced for bulk orders.",
};

const mattressesData = {
  hero: {
    title: "Quality Rest Solutions for Institutions & Projects",
    subtitle: "Comfortable, durable mattresses for schools, camps, and large-scale projects",
    image: "/portrait-man-wearing-mask.jpg",
  },
  categories: [
    {
      name: "School Mattresses",
      items: ["Boarding school specifications", "Sizes: Single, 3/4", "Fire-resistant materials", "Bulk pricing available"],
    },
    {
      name: "Project Mattresses",
      items: ["Construction camps", "Temporary housing", "Relief camps", "Worker accommodation"],
    },
    {
      name: "Institutional",
      items: ["Hospitals & healthcare", "Hotels & guesthouses", "Hostels", "Training centers"],
    },
    {
      name: "Standard Range",
      items: ["Thickness: 3\", 4\", 5\", 6\"", "Foam density: 18-25 kg/m³", "Cotton-polyester blend", "Colors: Blue, green, custom"],
    },
    {
      name: "Premium Range",
      items: ["Thickness: 6\", 8\"", "High-density foam", "Orthopedic support", "Antimicrobial treatment"],
    },
    {
      name: "Services Included",
      items: ["Free delivery (bulk orders)", "Installation assistance", "Volume discounts", "Replacement warranties"],
    },
  ],
  industries: [
    { name: "Secondary Schools", icon: "Building2" },
    { name: "Universities & Colleges", icon: "Heart" },
    { name: "Camps & Lodges", icon: "Factory" },
    { name: "NGO Projects", icon: "Pickaxe" },
    { name: "Government Institutions", icon: "Fuel" },
    { name: "Construction Sites", icon: "Wheat" },
  ],
};

export default function MattressesPage() {
  return (
    <main className="min-h-screen">
      <ServiceHero data={mattressesData.hero} />
      <ServiceCategories categories={mattressesData.categories} />
      <ServiceIndustries industries={mattressesData.industries} />
      <CTASection />
    </main>
  );
}

