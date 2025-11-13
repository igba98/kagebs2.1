import CTASection from "@/components/CTASection";
import ProductCategoryHero from "@/components/products/ProductCategoryHero";
import ProductShowcase from "@/components/products/ProductShowcase";

export const metadata = {
  title: "Office Supplies | KAGEBS - Complete Business Solutions",
  description: "Comprehensive office supplies for businesses, schools, and organizations. Stationery, furniture, electronics, and more delivered across Tanzania.",
};

export default function OfficeProductsPage() {
  const products = [
    {
      id: 1,
      name: "Executive Desk Collection",
      description: "Premium desk accessories including organizers, pen holders, and document trays",
      price: "TSh 145,000",
      image: "/high-angle-desk-composition.jpg",
      features: [
        "Premium materials",
        "Ergonomic design",
        "Multiple compartments",
        "Professional finish",
      ],
    },
    {
      id: 2,
      name: "Complete Stationery Bundle",
      description: "Everything you need for your office - pens, papers, folders, staplers, and more",
      price: "TSh 85,000",
      image: "/school-stationery-isolated-white-background.jpg",
      features: [
        "50+ items included",
        "Quality brands",
        "Bulk discount",
        "Free delivery",
      ],
    },
    {
      id: 3,
      name: "Student Back-to-School Kit",
      description: "Comprehensive school supplies bundle perfect for students of all ages",
      price: "TSh 65,000",
      image: "/back-school-concept-with-various-supplies.jpg",
      features: [
        "Age-appropriate items",
        "Durable materials",
        "Colorful designs",
        "Complete set",
      ],
    },
    {
      id: 4,
      name: "Premium School Supplies",
      description: "High-quality notebooks, calculators, geometry sets, and writing instruments",
      price: "TSh 75,000",
      image: "/back-school-witch-school-supplies.jpg",
      features: [
        "Premium brands",
        "Long-lasting quality",
        "Student tested",
        "Value pack",
      ],
    },
    {
      id: 5,
      name: "Professional Measuring Tools",
      description: "Precision measuring tape, rulers, and architectural tools for professionals",
      price: "TSh 42,000",
      image: "/smiling-university-student-with-meter-holding-paper.jpg",
      features: [
        "Professional grade",
        "Metric & imperial",
        "Durable construction",
        "Accurate measurements",
      ],
    },
    {
      id: 6,
      name: "Office Organization System",
      description: "Complete desk organization with filing systems and storage solutions",
      price: "TSh 125,000",
      image: "/high-angle-desk-composition.jpg",
      features: [
        "Space-saving design",
        "Modular system",
        "Easy assembly",
        "Modern aesthetics",
      ],
    },
  ];

  return (
    <main className="min-h-screen">
      <ProductCategoryHero
        title="Office Supplies"
        subtitle="Everything Your Business Needs to Succeed"
        description="From basic stationery to premium desk accessories, we provide comprehensive office solutions for businesses, schools, and organizations across Tanzania. Quality products that enhance productivity and professionalism."
        image="/high-angle-desk-composition.jpg"
        stats={[
          { label: "Products", value: "400+" },
          { label: "Brands", value: "50+" },
          { label: "Clients", value: "200+" },
        ]}
      />
      <ProductShowcase
        products={products}
        categoryColor="from-purple-600 to-pink-500"
      />
      <CTASection />
    </main>
  );
}

