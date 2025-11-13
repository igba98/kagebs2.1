import ServiceHero from "@/components/services/ServiceHero";
import ServiceCategories from "@/components/services/ServiceCategories";
import ServiceIndustries from "@/components/services/ServiceIndustries";
import CTASection from "@/components/CTASection";

export const metadata = {
  title: "Custom Uniforms Design & Supply | KAGEBS Tanzania",
  description: "Professional uniform solutions from design to delivery. Expert tailoring for restaurants, hotels, offices, schools, and all industries.",
};

const uniformsData = {
  hero: {
    title: "Uniforms That Define Your Brand",
    subtitle: "From concept to creation - professional uniform solutions tailored to your organization",
    image: "/view-colorful-t-shirts-hangers-exposed-clothes-shop.jpg",
  },
  categories: [
    {
      name: "Corporate Uniforms",
      items: ["Business suits", "Shirts & blouses", "Trousers & skirts", "Blazers & ties"],
    },
    {
      name: "Restaurant & Hospitality",
      items: ["Chef uniforms", "Waiter/waitress attire", "Front desk uniforms", "Housekeeping uniforms"],
    },
    {
      name: "Healthcare",
      items: ["Scrubs", "Lab coats", "Doctor's coats", "Nurse uniforms"],
    },
    {
      name: "Industrial & Construction",
      items: ["Work coveralls", "Safety workwear", "Maintenance uniforms", "Security uniforms"],
    },
    {
      name: "Schools & Education",
      items: ["Student uniforms", "Teacher attire", "Administrative staff", "Sports uniforms"],
    },
    {
      name: "Custom Features",
      items: ["Logo embroidery", "Screen printing", "Name tags", "Brand colors matching"],
    },
  ],
  industries: [
    { name: "Restaurants & Hotels", icon: "Building2" },
    { name: "Healthcare Facilities", icon: "Heart" },
    { name: "Schools & Universities", icon: "Factory" },
    { name: "Retail & Supermarkets", icon: "Pickaxe" },
    { name: "Government Offices", icon: "Fuel" },
    { name: "Security Services", icon: "Wheat" },
  ],
};

export default function UniformsPage() {
  return (
    <main className="min-h-screen">
      <ServiceHero data={uniformsData.hero} />
      <ServiceCategories categories={uniformsData.categories} />
      <ServiceIndustries industries={uniformsData.industries} />
      <CTASection />
    </main>
  );
}

