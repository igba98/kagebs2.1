"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const ProductCategories = () => {
  const categories = [
    {
      name: "Safety Equipment",
      count: "300+ Products",
      image: "/worker-uniform-with-hard-hat-protective-glasses.jpg",
      href: "/products/safety",
      color: "from-kagebs-blue to-kagebs-blue-light",
    },
    {
      name: "Office Supplies",
      count: "400+ Products",
      image: "/school-stationery-isolated-white-background.jpg",
      href: "/products/office",
      color: "from-kagebs-burgundy to-kagebs-burgundy-light",
    },
    {
      name: "Uniforms & Apparel",
      count: "200+ Products",
      image: "/view-colorful-t-shirts-hangers-exposed-clothes-shop.jpg",
      href: "/products/uniforms",
      color: "from-blue-600 to-blue-400",
    },
    {
      name: "Construction Tools",
      count: "150+ Products",
      image: "/composition-different-architectural-objects.jpg",
      href: "/products/construction",
      color: "from-orange-600 to-orange-400",
    },
  ];

  return (
    <section className="relative bg-gradient-to-b from-black via-gray-900 to-black py-20 px-6 md:px-12 lg:px-20">
      <div className="max-w-[1400px] mx-auto">
        <div className="text-center mb-16">
          <motion.h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-white"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Shop by Category
          </motion.h2>
          <motion.p
            className="text-gray-400 text-lg mt-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Browse our extensive collection organized by category
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Link href={category.href} className="group block">
                <div className="relative rounded-2xl overflow-hidden">
                  {/* Image */}
                  <div className="relative aspect-[3/4]">
                    <Image
                      src={category.image}
                      alt={category.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    {/* Gradient Overlay */}
                    <div className={`absolute inset-0 bg-gradient-to-t ${category.color} opacity-60 group-hover:opacity-80 transition-opacity duration-300`} />
                  </div>

                  {/* Content Overlay */}
                  <div className="absolute inset-0 flex flex-col justify-end p-6">
                    <h3 className="text-2xl font-bold text-white mb-2">
                      {category.name}
                    </h3>
                    <p className="text-white/90 text-sm mb-4">{category.count}</p>
                    <div className="flex items-center gap-2 text-white font-semibold">
                      Browse Now
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductCategories;

