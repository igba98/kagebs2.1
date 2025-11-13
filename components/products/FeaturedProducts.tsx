"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

const FeaturedProducts = () => {
  const products = [
    {
      id: 1,
      name: "Safety Hard Hat with Visor",
      category: "Head Protection",
      price: "TSh 45,000",
      rating: 5,
      image: "/work-helmet-boots-gloves-wooden-background-top-view.jpg",
      badge: "Best Seller",
    },
    {
      id: 2,
      name: "Premium Office Desk Set",
      category: "Office Supplies",
      price: "TSh 120,000",
      rating: 5,
      image: "/high-angle-desk-composition.jpg",
      badge: "Popular",
    },
    {
      id: 3,
      name: "Custom Polo Shirts",
      category: "Uniforms",
      price: "TSh 35,000",
      rating: 5,
      image: "/top-view-shirt-shop-post-box.jpg",
      badge: "New",
    },
    {
      id: 4,
      name: "Construction Tool Kit",
      category: "Tools",
      price: "TSh 250,000",
      rating: 5,
      image: "/flat-lay-composition-different-architectural-objects.jpg",
      badge: "Featured",
    },
    {
      id: 5,
      name: "School Supply Bundle",
      category: "Stationery",
      price: "TSh 75,000",
      rating: 5,
      image: "/back-school-witch-school-supplies.jpg",
      badge: "Bulk Deal",
    },
    {
      id: 6,
      name: "Safety Boots & Gloves Set",
      category: "PPE",
      price: "TSh 95,000",
      rating: 5,
      image: "/leather-protective-gloves-boots-hard-hat-earmuffs-wooden-board.jpg",
      badge: "Bundle",
    },
  ];

  return (
    <section className="relative bg-black py-20 px-6 md:px-12 lg:px-20">
      <div className="max-w-[1400px] mx-auto">
        <div className="text-center mb-16">
          <motion.h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-white"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Featured Products
          </motion.h2>
          <motion.p
            className="text-gray-400 text-lg mt-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Handpicked products our clients love most
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden hover:border-kagebs-blue transition-all duration-300">
                {/* Image */}
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {/* Badge */}
                  <div className="absolute top-4 right-4 bg-kagebs-blue text-white px-3 py-1 rounded-full text-xs font-semibold">
                    {product.badge}
                  </div>
                  {/* Quick View Overlay */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <button className="bg-white text-black px-6 py-3 rounded-lg font-semibold hover:bg-kagebs-blue hover:text-white transition-colors duration-300">
                      Quick View
                    </button>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="text-kagebs-blue text-sm font-semibold mb-2">
                    {product.category}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-kagebs-blue transition-colors duration-300">
                    {product.name}
                  </h3>

                  {/* Rating */}
                  <div className="flex items-center gap-1">
                    {[...Array(product.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 text-yellow-400 fill-yellow-400"
                      />
                    ))}
                    <span className="text-gray-400 text-sm ml-2">(5.0)</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <button className="bg-gradient-to-r from-kagebs-blue to-kagebs-blue-light hover:from-kagebs-burgundy hover:to-kagebs-burgundy-light text-white font-semibold px-10 py-4 rounded-xl transition-all duration-300 hover:scale-105">
            View All Products
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedProducts;

