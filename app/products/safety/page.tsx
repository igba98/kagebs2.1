import CTASection from "@/components/CTASection";
import ProductCategoryHero from "@/components/products/ProductCategoryHero";
import ProductShowcase from "@/components/products/ProductShowcase";

export const metadata = {
  title: "Safety Equipment | KAGEBS - Professional PPE Solutions",
  description: "Complete range of safety equipment and PPE. Hard hats, safety boots, protective eyewear, gloves, and more. Keeping your workforce safe.",
};

export default function SafetyProductsPage() {
  const products = [
    {
      id: 1,
      name: "Industrial Safety Hard Hat",
      description: "Impact-resistant hard hat with adjustable suspension system",
      price: "TSh 48,000",
      image: "/work-helmet-boots-gloves-wooden-background-top-view.jpg",
      features: [
        "ANSI Z89.1 certified",
        "UV resistant",
        "Adjustable fit",
        "Ventilation system",
      ],
    },
    {
      id: 2,
      name: "Safety Boots & Gloves Set",
      description: "Steel toe boots with anti-slip sole and reinforced leather gloves",
      price: "TSh 125,000",
      image: "/leather-protective-gloves-boots-hard-hat-earmuffs-wooden-board.jpg",
      features: [
        "Steel toe cap",
        "Oil resistant sole",
        "Leather construction",
        "Heat resistant gloves",
      ],
    },
    {
      id: 3,
      name: "Professional Safety Goggles",
      description: "Anti-fog safety glasses with UV protection and scratch resistance",
      price: "TSh 28,000",
      image: "/high-view-gloves-safety-glasses.jpg",
      features: [
        "Anti-fog coating",
        "UV400 protection",
        "Scratch resistant",
        "Adjustable temples",
      ],
    },
    {
      id: 4,
      name: "Complete Safety Uniform",
      description: "High-visibility uniform set with reflective strips",
      price: "TSh 185,000",
      image: "/builder-uniform-wooden-background-flat-lay.jpg",
      features: [
        "Hi-vis fabric",
        "Reflective strips",
        "Durable material",
        "Multiple pockets",
      ],
    },
    {
      id: 5,
      name: "Protective Face Mask N95",
      description: "N95 rated respiratory protection mask",
      price: "TSh 35,000",
      image: "/portrait-man-wearing-mask.jpg",
      features: [
        "N95 certified",
        "Comfortable fit",
        "Adjustable straps",
        "Breathing valve",
      ],
    },
    {
      id: 6,
      name: "Safety Uniform with PPE",
      description: "Complete safety uniform with helmet and protective glasses",
      price: "TSh 220,000",
      image: "/worker-uniform-with-hard-hat-protective-glasses.jpg",
      features: [
        "Complete set",
        "Industry standard",
        "Comfortable wear",
        "Long-lasting",
      ],
    },
  ];

  return (
    <main className="min-h-screen">
      <ProductCategoryHero
        title="Safety Equipment"
        subtitle="Professional grade PPE to keep your workforce protected"
        description="From head to toe protection, we supply comprehensive safety equipment that meets international standards. Our products are trusted by leading construction, manufacturing, and healthcare facilities across Tanzania."
        image="/worker-uniform-with-hard-hat-protective-glasses.jpg"
        stats={[
          { label: "Products", value: "300+" },
          { label: "Certified", value: "100%" },
          { label: "Delivery", value: "24hrs" },
        ]}
      />
      <ProductShowcase products={products} categoryColor="from-kagebs-blue to-kagebs-blue-light" />
      <CTASection />
    </main>
  );
}

