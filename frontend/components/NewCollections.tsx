"use client";

import { motion } from 'framer-motion';
import { useState } from 'react';

interface Product {
  id: number;
  name: string;
  description: string;
  originalPrice: number;
  dealPrice: number;
  discount: number;
  image: string;
  category: string;
}

export function NewCollections() {
  const [favorites, setFavorites] = useState<number[]>([]);
  const [cart, setCart] = useState<number[]>([]);

  const products: Product[] = [
    {
      id: 1,
      name: "Premium Dining Table",
      description: "Handcrafted wooden dining table with premium finish. Perfect for family gatherings and elegant dining experiences.",
      originalPrice: 899,
      dealPrice: 599,
      discount: 33,
      image: "/assets/new collections/table.jpg",
      category: "Dining"
    },
    {
      id: 2,
      name: "Comfortable Chair",
      description: "Modern ergonomic chair with premium upholstery. Features adjustable height and built-in lumbar support for ultimate comfort.",
      originalPrice: 399,
      dealPrice: 299,
      discount: 25,
      image: "/assets/new collections/chair.jpg",
      category: "Office"
    },
    {
      id: 3,
      name: "Luxury Sofa",
      description: "Contemporary sofa with plush cushions and modern design. Perfect for living rooms and entertainment areas.",
      originalPrice: 1599,
      dealPrice: 1099,
      discount: 31,
      image: "/assets/new collections/sofa.jpg",
      category: "Living Room"
    },
    {
      id: 4,
      name: "Elegant Lamp",
      description: "Beautiful table lamp with adjustable brightness. Features modern design and energy-efficient LED lighting.",
      originalPrice: 199,
      dealPrice: 149,
      discount: 25,
      image: "/assets/new collections/lamp.jpg",
      category: "Lighting"
    }
  ];

  const toggleFavorite = (productId: number) => {
    setFavorites(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const toggleCart = (productId: number) => {
    setCart(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  return (
    <section id="new-collections" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-brand-brown mb-4">New Collections</h2>
          <p className="text-body text-lg">
            Discover our latest furniture pieces, carefully curated to bring style and comfort to your home.
          </p>
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              {/* Product Image Container */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover" // simplified to fill the container
                />
                
                {/* Top Left Icons */}
                <div className="absolute top-3 left-3 flex flex-col gap-2">
                  <motion.button
                    onClick={() => toggleFavorite(product.id)}
                    className="w-8 h-8 bg-white bg-opacity-90 rounded-full flex items-center justify-center shadow-md hover:bg-opacity-100 transition-all duration-200"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <svg
                      className={`w-4 h-4 ${favorites.includes(product.id) ? 'text-red-500 fill-current' : 'text-gray-600'}`}
                      fill={favorites.includes(product.id) ? 'currentColor' : 'none'}
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </motion.button>
                  
                  <motion.button
                    onClick={() => toggleCart(product.id)}
                    className="w-8 h-8 bg-white bg-opacity-90 rounded-full flex items-center justify-center shadow-md hover:bg-opacity-100 transition-all duration-200"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <svg
                      className={`w-4 h-4 ${cart.includes(product.id) ? 'text-brand-brown' : 'text-gray-600'}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m8 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01" />
                    </svg>
                  </motion.button>
                </div>

                {/* Deal Price Box - Top Right */}
                <div className="absolute top-3 right-3">
                  <div className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                    -{product.discount}%
                  </div>
                </div>

                {/* Category Badge */}
                <div className="absolute bottom-3 left-3">
                  <span className="bg-brand-brown text-white px-2 py-1 rounded-full text-xs font-medium">
                    {product.category}
                  </span>
                </div>
              </div>

              {/* Product Information */}
              <div className="p-6">
                <h3 className="text-lg font-bold text-brand-brown mb-2 group-hover:text-brand-brown transition-colors duration-200">
                  {product.name}
                </h3>
                
                <p className="text-sm text-secondary-text mb-4 leading-relaxed">
                  {product.description}
                </p>

                {/* Pricing */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold text-brand-brown">
                      ${product.dealPrice}
                    </span>
                    <span className="text-sm text-gray-500 line-through">
                      ${product.originalPrice}
                    </span>
                  </div>
                  <div className="text-xs text-gray-500">
                    Save ${product.originalPrice - product.dealPrice}
                  </div>
                </div>

                {/* Buy Now Button */}
                <motion.button
                  className="w-full bg-brand-brown text-white py-2 px-4 rounded-lg font-medium hover:bg-brand-brown-dark transition-colors duration-200"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Buy Now
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Collections Button */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <motion.button
            className="bg-brand-brown text-white px-8 py-3 rounded-lg font-medium hover:bg-brand-brown-dark transition-colors duration-200"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View All Collections
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
