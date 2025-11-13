import ProductsHero from "@/components/products/ProductsHero";
import ProductsGrid from "@/components/products/ProductsGrid";
import ProductCategories from "@/components/products/ProductCategories";
import FeaturedProducts from "@/components/products/FeaturedProducts";
import CTASection from "@/components/CTASection";

export const metadata = {
  title: "Our Products | KAGEBS - Quality Supply Solutions",
  description: "Browse our complete range of safety equipment, office supplies, uniforms, and more. Quality products delivered across Tanzania.",
};

export default function ProductsPage() {
  return (
    <main className="min-h-screen">
      <ProductsHero />
      <ProductCategories />
      <FeaturedProducts />
      <ProductsGrid />
      <CTASection />
    </main>
  );
}

