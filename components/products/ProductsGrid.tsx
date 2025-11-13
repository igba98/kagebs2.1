"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Star, Filter } from "lucide-react";

const ProductsGrid = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const filters = [
    "All",
    "Safety Equipment",
    "Office Supplies",
    "Uniforms",
    "Construction",
    "Stationery",
  ];

  const allProducts = [
    {
      id: 1,
      name: "Professional Safety Goggles",
      category: "Safety Equipment",
      price: "TSh 25,000",
      rating: 5,
      image: "/high-view-gloves-safety-glasses.jpg",
    },
    {
      id: 2,
      name: "Industrial Paint Set",
      category: "Construction",
      price: "TSh 85,000",
      rating: 5,
      image: "/painting-tools.jpg",
    },
    {
      id: 3,
      name: "Back to School Bundle",
      category: "Stationery",
      price: "TSh 55,000",
      rating: 5,
      image: "/back-school-concept-with-various-supplies.jpg",
    },
    {
      id: 4,
      name: "Safety Uniform Complete Set",
      category: "Uniforms",
      price: "TSh 180,000",
      rating: 5,
      image: "/builder-uniform-wooden-background-flat-lay.jpg",
    },
    {
      id: 5,
      name: "Executive Office Supplies",
      category: "Office Supplies",
      price: "TSh 95,000",
      rating: 5,
      image: "/school-stationery-isolated-white-background.jpg",
    },
    {
      id: 6,
      name: "Construction Tools Pro",
      category: "Construction",
      price: "TSh 320,000",
      rating: 5,
      image: "/composition-different-architectural-objects.jpg",
    },
    {
      id: 7,
      name: "Premium Protective Mask",
      category: "Safety Equipment",
      price: "TSh 45,000",
      rating: 5,
      image: "/portrait-man-wearing-mask.jpg",
    },
    {
      id: 8,
      name: "Designer Polo Shirts",
      category: "Uniforms",
      price: "TSh 42,000",
      rating: 5,
      image: "/view-colorful-t-shirts-hangers-exposed-clothes-shop.jpg",
    },
    {
      id: 9,
      name: "Complete School Kit",
      category: "Stationery",
      price: "TSh 68,000",
      rating: 5,
      image: "/back-school-witch-school-supplies.jpg",
    },
  ];

  const filteredProducts =
    activeFilter === "All"
      ? allProducts
      : allProducts.filter((product) => product.category === activeFilter);

  return (
    <section className="relative bg-gray-900 py-20 px-6 md:px-12 lg:px-20">
      <div className="max-w-[1400px] mx-auto">
        {/* Filter Bar */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl md:text-3xl font-bold text-white flex items-center gap-3">
              <Filter className="w-6 h-6 text-kagebs-blue" />
              Filter Products
            </h2>
            <span className="text-gray-400">
              {filteredProducts.length} products found
            </span>
          </div>

          <div className="flex flex-wrap gap-3">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 ${
                  activeFilter === filter
                    ? "bg-kagebs-blue text-white"
                    : "bg-gray-800 text-gray-400 hover:bg-gray-700"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="group"
            >
              <div className="bg-black border border-gray-800 rounded-xl overflow-hidden hover:border-kagebs-blue transition-all duration-300 hover:shadow-lg hover:shadow-kagebs-blue/20">
                {/* Image */}
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Content */}
                <div className="p-5">
                  <div className="text-kagebs-blue text-xs font-semibold mb-2">
                    {product.category}
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-kagebs-blue transition-colors duration-300">
                    {product.name}
                  </h3>

                  {/* Rating */}
                  <div className="flex items-center gap-1">
                    {[...Array(product.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-3 h-3 text-yellow-400 fill-yellow-400"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsGrid;

