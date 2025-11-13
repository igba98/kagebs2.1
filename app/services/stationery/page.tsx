import ServiceHero from "@/components/services/ServiceHero";
import ServiceCategories from "@/components/services/ServiceCategories";
import ServiceIndustries from "@/components/services/ServiceIndustries";
import CTASection from "@/components/CTASection";

export const metadata = {
  title: "Stationery Supply Services | KAGEBS Tanzania",
  description: "Premium office and school supplies from basic items to custom branded materials. Bulk discounts available nationwide.",
};

const stationeryData = {
  hero: {
    title: "Everything You Need to Keep Your Office Running Smoothly",
    subtitle: "From basic supplies to custom branded materials - we've got it all",
    image: "/school-stationery-isolated-white-background.jpg",
  },
  categories: [
    {
      name: "Writing Instruments",
      items: ["Pens (ballpoint, gel, fountain)", "Pencils (graphite, mechanical)", "Markers & highlighters", "Whiteboard markers"],
    },
    {
      name: "Paper Products",
      items: ["Printing paper (A4, A3)", "Notebooks & exercise books", "Sticky notes & notepads", "Envelopes"],
    },
    {
      name: "Filing & Organization",
      items: ["Files & folders", "Binders & document trays", "Magazine racks", "Storage boxes"],
    },
    {
      name: "Desk Accessories",
      items: ["Staplers & staples", "Paper clips & pins", "Tape dispensers", "Scissors & hole punches"],
    },
    {
      name: "School Supplies",
      items: ["Student kits", "Art supplies", "Educational materials", "Bulk packages for schools"],
    },
    {
      name: "Custom Branded",
      items: ["Company letterheads", "Business cards", "Branded notebooks", "Custom folders"],
    },
  ],
  industries: [
    { name: "Corporate Offices", icon: "Building2" },
    { name: "Schools & Universities", icon: "Heart" },
    { name: "Government Departments", icon: "Factory" },
    { name: "NGOs & Non-profits", icon: "Pickaxe" },
    { name: "Events & Conferences", icon: "Fuel" },
    { name: "Home Offices", icon: "Wheat" },
  ],
};

export default function StationeryPage() {
  return (
    <main className="min-h-screen">
      <ServiceHero data={stationeryData.hero} />
      <ServiceCategories categories={stationeryData.categories} />
      <ServiceIndustries industries={stationeryData.industries} />
      <CTASection />
    </main>
  );
}

