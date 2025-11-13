import CTASection from "@/components/CTASection";
import ProductCategoryHero from "@/components/products/ProductCategoryHero";
import ProductShowcase from "@/components/products/ProductShowcase";

export const metadata = {
  title: "Uniforms & Apparel | KAGEBS - Custom Uniform Solutions",
  description: "Custom designed uniforms for restaurants, hotels, schools, healthcare, and corporate. Professional tailoring and branding services.",
};

export default function UniformsProductsPage() {
  const products = [
    {
      id: 1,
      name: "Premium Polo Shirt Collection",
      description: "High-quality cotton polo shirts available in various colors with custom branding",
      price: "TSh 38,000",
      image: "/view-colorful-t-shirts-hangers-exposed-clothes-shop.jpg",
      features: [
        "100% cotton fabric",
        "Custom embroidery",
        "Color variety",
        "Bulk discounts",
      ],
    },
    {
      id: 2,
      name: "Corporate Uniform Set",
      description: "Professional uniform package with branded shirt, pants, and accessories",
      price: "TSh 165,000",
      image: "/top-view-shirt-shop-post-box.jpg",
      features: [
        "Complete set",
        "Custom design",
        "Professional fit",
        "Durable fabric",
      ],
    },
    {
      id: 3,
      name: "Industrial Work Uniforms",
      description: "Heavy-duty work uniforms designed for construction and manufacturing",
      price: "TSh 195,000",
      image: "/builder-uniform-wooden-background-flat-lay.jpg",
      features: [
        "Reinforced stitching",
        "Multiple pockets",
        "Stain resistant",
        "High durability",
      ],
    },
    {
      id: 4,
      name: "Safety Uniform Complete",
      description: "Full safety uniform with hi-vis elements and protective features",
      price: "TSh 220,000",
      image: "/worker-uniform-with-hard-hat-protective-glasses.jpg",
      features: [
        "Hi-visibility fabric",
        "Safety compliance",
        "Comfortable fit",
        "Weather resistant",
      ],
    },
    {
      id: 5,
      name: "Restaurant Uniform Package",
      description: "Professional chef and server uniforms with custom logo embroidery",
      price: "TSh 125,000",
      image: "/view-colorful-t-shirts-hangers-exposed-clothes-shop.jpg",
      features: [
        "Food service grade",
        "Easy care fabric",
        "Professional look",
        "Custom branding",
      ],
    },
    {
      id: 6,
      name: "School Uniform Set",
      description: "Durable school uniforms designed for comfort and longevity",
      price: "TSh 85,000",
      image: "/top-view-shirt-shop-post-box.jpg",
      features: [
        "Age-appropriate sizing",
        "Durable construction",
        "Easy maintenance",
        "Affordable pricing",
      ],
    },
  ];

  return (
    <main className="min-h-screen">
      <ProductCategoryHero
        title="Uniforms & Apparel"
        subtitle="Custom Uniforms That Represent Your Brand"
        description="From design to delivery, we handle every aspect of your uniform needs. Our custom tailoring services ensure perfect fit and professional appearance for your team. Trusted by leading organizations across Tanzania."
        image="/view-colorful-t-shirts-hangers-exposed-clothes-shop.jpg"
        stats={[
          { label: "Designs", value: "200+" },
          { label: "Organizations", value: "150+" },
          { label: "Turnaround", value: "7 Days" },
        ]}
      />
      <ProductShowcase
        products={products}
        categoryColor="from-kagebs-burgundy to-kagebs-burgundy-light"
      />
      <CTASection />
    </main>
  );
}

