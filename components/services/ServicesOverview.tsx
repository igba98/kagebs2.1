"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Shield, FileText, Shirt, Bed, Truck, ArrowRight } from "lucide-react";

const ServicesOverview = () => {
  const services = [
    {
      slug: "safety-equipment",
      icon: Shield,
      title: "Safety Equipment",
      description: "Complete range of PPE for construction, healthcare, and industrial sectors. International standards, locally delivered.",
      image: "/worker-uniform-with-hard-hat-protective-glasses.jpg",
      features: ["Hard hats & helmets", "Safety boots & gloves", "Reflective gear", "Respiratory protection"],
    },
    {
      slug: "stationery",
      icon: FileText,
      title: "Stationery Supply",
      description: "Premium office and school supplies. From standard items to custom branded materials for your business.",
      image: "/school-stationery-isolated-white-background.jpg",
      features: ["Office supplies", "School materials", "Custom branding", "Bulk discounts"],
    },
    {
      slug: "uniforms",
      icon: Shirt,
      title: "Custom Uniforms",
      description: "End-to-end uniform solutions from design to delivery. Professional tailoring for any organization.",
      image: "/view-colorful-t-shirts-hangers-exposed-clothes-shop.jpg",
      features: ["Custom design", "Expert tailoring", "All industries", "Logo embroidery"],
    },
    {
      slug: "mattresses",
      icon: Bed,
      title: "Mattress Supply",
      description: "Quality mattresses for schools, camps, and institutions. Durable, comfortable, affordably priced.",
      image: "/portrait-man-wearing-mask.jpg",
      features: ["School mattresses", "Project supplies", "Bulk pricing", "Fast delivery"],
    },
    {
      slug: "waste-management",
      icon: Truck,
      title: "Waste Management",
      description: "Professional waste collection services. Reliable truck services for businesses and institutions.",
      image: "/african-american-logistics-managers-discussing-inventory-management-software-while-checking-goods-stock-laptop-distribution-department-employees-talking-about-supply-chain-storehouse.jpg",
      features: ["Scheduled pickup", "On-demand service", "All waste types", "Licensed & insured"],
    },
  ];

  return (
    <section className="relative bg-black py-20 px-6 md:px-12 lg:px-20">
      <div className="max-w-[1400px] mx-auto">
        <div className="space-y-12">
          {services.map((service, index) => (
            <motion.div
              key={service.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className={`grid lg:grid-cols-2 gap-8 items-center ${index % 2 === 1 ? "lg:flex-row-reverse" : ""}`}>
                {/* Content */}
                <div className={`space-y-6 ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-kagebs-blue/20 rounded-xl flex items-center justify-center group-hover:bg-kagebs-blue transition-colors duration-300">
                      <service.icon className="w-8 h-8 text-kagebs-blue group-hover:text-white transition-colors duration-300" />
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold text-white group-hover:text-kagebs-blue transition-colors duration-300">
                      {service.title}
                    </h2>
                  </div>

                  <p className="text-gray-400 text-lg leading-relaxed">
                    {service.description}
                  </p>

                  <ul className="grid grid-cols-2 gap-3">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-gray-300">
                        <div className="w-1.5 h-1.5 bg-kagebs-blue rounded-full" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-kagebs-blue to-kagebs-blue-light hover:from-kagebs-burgundy hover:to-kagebs-burgundy-light text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300 hover:scale-105"
                  >
                    Learn More
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>

                {/* Image */}
                <div className={`relative aspect-[4/3] rounded-3xl overflow-hidden ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesOverview;

