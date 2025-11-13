import ServiceHero from "@/components/services/ServiceHero";
import ServiceCategories from "@/components/services/ServiceCategories";
import ServiceIndustries from "@/components/services/ServiceIndustries";
import CTASection from "@/components/CTASection";

export const metadata = {
  title: "Safety Equipment Supply | KAGEBS Tanzania",
  description: "Complete range of PPE and safety equipment for construction, healthcare, and industrial sectors. Certified quality, delivered nationwide.",
};

const safetyData = {
  hero: {
    title: "Complete Safety Solutions for Every Industry",
    subtitle: "Protect your team with certified, high-quality personal protective equipment",
    image: "/worker-uniform-with-hard-hat-protective-glasses.jpg",
  },
  categories: [
    {
      name: "Head Protection",
      items: ["Hard hats (various types)", "Bump caps", "Safety helmets with face shields", "Welding helmets"],
    },
    {
      name: "Eye & Face Protection",
      items: ["Safety glasses", "Goggles (chemical, dust, impact resistant)", "Face shields", "Welding goggles"],
    },
    {
      name: "Hand Protection",
      items: ["Work gloves (leather, cotton, rubber)", "Cut-resistant gloves", "Chemical-resistant gloves", "Welding gloves"],
    },
    {
      name: "Foot Protection",
      items: ["Safety boots (steel toe)", "Wellington boots", "Anti-slip shoes", "Electrical hazard boots"],
    },
    {
      name: "Body Protection",
      items: ["High-visibility vests", "Reflective jackets", "Work coveralls", "Fire-resistant clothing"],
    },
    {
      name: "Respiratory Protection",
      items: ["Dust masks", "Respirators (half-face, full-face)", "Breathing apparatus", "Filters and cartridges"],
    },
  ],
  industries: [
    { name: "Construction & Engineering", icon: "Building2" },
    { name: "Healthcare & Laboratories", icon: "Heart" },
    { name: "Manufacturing & Industrial", icon: "Factory" },
    { name: "Mining & Quarrying", icon: "Pickaxe" },
    { name: "Oil & Gas", icon: "Fuel" },
    { name: "Agriculture", icon: "Wheat" },
  ],
};

export default function SafetyEquipmentPage() {
  return (
    <main className="min-h-screen">
      <ServiceHero data={safetyData.hero} />
      <ServiceCategories categories={safetyData.categories} />
      <ServiceIndustries industries={safetyData.industries} />
      <CTASection />
    </main>
  );
}

