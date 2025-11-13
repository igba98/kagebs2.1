import ServiceHero from "@/components/services/ServiceHero";
import ServiceCategories from "@/components/services/ServiceCategories";
import ServiceIndustries from "@/components/services/ServiceIndustries";
import CTASection from "@/components/CTASection";

export const metadata = {
  title: "Waste Management Services | KAGEBS Tanzania",
  description: "Professional waste collection and disposal services. Reliable truck services for businesses, institutions, and communities nationwide.",
};

const wasteManagementData = {
  hero: {
    title: "Professional Waste Management You Can Count On",
    subtitle: "Reliable waste collection and disposal services across Tanzania",
    image: "/african-american-logistics-managers-discussing-inventory-management-software-while-checking-goods-stock-laptop-distribution-department-employees-talking-about-supply-chain-storehouse.jpg",
  },
  categories: [
    {
      name: "Scheduled Collection",
      items: ["Daily, weekly, or monthly pickups", "Flexible scheduling", "Consistent timing", "Dedicated route planning"],
    },
    {
      name: "On-Demand Services",
      items: ["Emergency pickups", "Event waste management", "Construction debris removal", "Bulk waste disposal"],
    },
    {
      name: "Specialized Services",
      items: ["Medical waste (licensed)", "Recyclable materials", "Organic waste management", "E-waste disposal"],
    },
    {
      name: "Commercial Services",
      items: ["Office complexes", "Shopping malls", "Restaurants & hotels", "Manufacturing facilities"],
    },
    {
      name: "Fleet & Equipment",
      items: ["Modern waste trucks", "Various capacity options", "GPS-tracked vehicles", "Professional operators"],
    },
    {
      name: "Why Choose Us",
      items: ["Reliable scheduling", "Competitive rates", "Fully licensed & insured", "24/7 emergency response"],
    },
  ],
  industries: [
    { name: "Office Complexes", icon: "Building2" },
    { name: "Shopping Malls", icon: "Heart" },
    { name: "Restaurants & Hotels", icon: "Factory" },
    { name: "Schools & Universities", icon: "Pickaxe" },
    { name: "Hospitals & Clinics", icon: "Fuel" },
    { name: "Residential Communities", icon: "Wheat" },
  ],
};

export default function WasteManagementPage() {
  return (
    <main className="min-h-screen">
      <ServiceHero data={wasteManagementData.hero} />
      <ServiceCategories categories={wasteManagementData.categories} />
      <ServiceIndustries industries={wasteManagementData.industries} />
      <CTASection />
    </main>
  );
}

