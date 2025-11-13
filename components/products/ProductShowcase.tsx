"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Check, Heart } from "lucide-react";

interface Product {
  id: number;
  name: string;
  description: string;
  price: string;
  image: string;
  features: string[];
}

interface ProductShowcaseProps {
  products: Product[];
  categoryColor?: string;
}

const ProductShowcase: React.FC<ProductShowcaseProps> = ({
  products,
  categoryColor = "from-kagebs-blue to-kagebs-blue-light",
}) => {
  return (
    <section className="relative bg-gradient-to-b from-black via-gray-900 to-black py-20 px-6 md:px-12 lg:px-20">
      <div className="max-w-[1400px] mx-auto">
        <div className="space-y-20">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className={`grid lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Image - alternates left/right */}
              <div
                className={`relative ${
                  index % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <div className="relative aspect-square rounded-3xl overflow-hidden group">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {/* Gradient Overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${categoryColor} opacity-0 group-hover:opacity-20 transition-opacity duration-300`} />

                  {/* Wishlist Button */}
                  <button className="absolute top-6 right-6 w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-kagebs-blue transition-colors duration-300 group/heart">
                    <Heart className="w-5 h-5 text-white group-hover/heart:fill-white transition-all duration-300" />
                  </button>
                </div>

                {/* Product Number Badge */}
                <div className="absolute -top-6 -left-6 w-20 h-20 bg-gradient-to-br from-kagebs-blue to-kagebs-blue-light rounded-2xl flex items-center justify-center shadow-2xl">
                  <span className="text-3xl font-bold text-white">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className={`space-y-6 ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                <div>
                  <h3 className="text-3xl md:text-4xl font-bold text-white mb-4 hover:text-kagebs-blue transition-colors duration-300">
                    {product.name}
                  </h3>
                  <p className="text-gray-400 text-lg leading-relaxed">
                    {product.description}
                  </p>
                </div>

                {/* Features */}
                <div className="space-y-3">
                  {product.features.map((feature, fIndex) => (
                    <div key={fIndex} className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-kagebs-blue/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-4 h-4 text-kagebs-blue" />
                      </div>
                      <span className="text-gray-300">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Actions */}
                <div className="pt-6 border-t border-gray-800">
                  <a
                    href={`mailto:info@kagebs.co.tz?subject=Quote Request: ${product.name}&body=Hello KAGEBS,%0D%0A%0D%0AI would like to request a quote for ${product.name}.%0D%0A%0D%0APlease provide pricing and availability information.%0D%0A%0D%0AThank you.`}
                    className="w-full bg-gradient-to-r from-kagebs-blue to-kagebs-blue-light hover:from-kagebs-burgundy hover:to-kagebs-burgundy-light text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300 hover:scale-105 block text-center"
                  >
                    Request Quote
                  </a>
                </div>

                {/* Additional Info */}
                <div className="flex flex-wrap gap-6 pt-4 text-sm text-gray-400">
                  <div>
                    <span className="text-white font-semibold">Bulk discounts available</span>
                  </div>
                  <div>•</div>
                  <div>
                    <span className="text-white font-semibold">Same-day delivery</span> in Dar es Salaam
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

export default ProductShowcase;

