import CTASection from "@/components/CTASection";
import ProductCategoryHero from "@/components/products/ProductCategoryHero";
import ProductShowcase from "@/components/products/ProductShowcase";

export const metadata = {
  title: "Construction Tools & Materials | KAGEBS - Professional Grade Equipment",
  description: "Professional construction tools, materials, and equipment. Quality products for contractors, builders, and construction companies.",
};

export default function ConstructionProductsPage() {
  const products = [
    {
      id: 1,
      name: "Professional Tool Set",
      description: "Comprehensive construction tool kit with measuring instruments and hand tools",
      price: "TSh 285,000",
      image: "/composition-different-architectural-objects.jpg",
      features: [
        "Professional grade",
        "Precision tools",
        "Durable materials",
        "Complete set",
      ],
    },
    {
      id: 2,
      name: "Architectural Drawing Kit",
      description: "Complete set of architectural tools including compasses, rulers, and templates",
      price: "TSh 125,000",
      image: "/flat-lay-composition-different-architectural-objects.jpg",
      features: [
        "Precision instruments",
        "Professional quality",
        "Storage case included",
        "Standard sizes",
      ],
    },
    {
      id: 3,
      name: "Premium Paint Kit",
      description: "Professional painting supplies with brushes, rollers, and accessories",
      price: "TSh 95,000",
      image: "/painting-tools.jpg",
      features: [
        "Quality brushes",
        "Various sizes",
        "Paint trays included",
        "Long-lasting",
      ],
    },
    {
      id: 4,
      name: "Construction Safety Bundle",
      description: "Complete safety equipment package for construction sites",
      price: "TSh 245,000",
      image: "/work-helmet-boots-gloves-wooden-background-top-view.jpg",
      features: [
        "Full PPE set",
        "Industry compliant",
        "Durable construction",
        "Bulk pricing",
      ],
    },
    {
      id: 5,
      name: "Measuring & Layout Tools",
      description: "Precision measuring tools for accurate construction work",
      price: "TSh 75,000",
      image: "/composition-different-architectural-objects.jpg",
      features: [
        "Laser accuracy",
        "Digital displays",
        "Multiple units",
        "Professional grade",
      ],
    },
    {
      id: 6,
      name: "Contractor's Complete Kit",
      description: "Everything a contractor needs for daily operations",
      price: "TSh 450,000",
      image: "/flat-lay-composition-different-architectural-objects.jpg",
      features: [
        "Comprehensive set",
        "Premium brands",
        "Warranty included",
        "Storage system",
      ],
    },
  ];

  return (
    <main className="min-h-screen">
      <ProductCategoryHero
        title="Construction Tools"
        subtitle="Professional Grade Tools for Every Project"
        description="Equip your construction team with the best tools in the industry. From precision measuring instruments to heavy-duty equipment, we supply everything you need to build with confidence. Trusted by contractors across Tanzania."
        image="/composition-different-architectural-objects.jpg"
        stats={[
          { label: "Tools", value: "150+" },
          { label: "Warranty", value: "2 Years" },
          { label: "Projects", value: "500+" },
        ]}
      />
      <ProductShowcase
        products={products}
        categoryColor="from-orange-600 to-yellow-500"
      />
      <CTASection />
    </main>
  );
}

