"use client";

import { motion } from 'framer-motion';

export function RedefineBanner() {
  return (
    <section className="relative overflow-hidden">
      <motion.div 
        className="relative h-96 md:h-[500px]"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        {/* Background Image - Full Width */}
        <img 
          src="/assets/redefine.jpg" 
          alt="Redefine Your Space" 
          className="w-full h-full object-cover" 
        />
        
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        
        {/* Content Overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="max-w-4xl mx-auto px-8 text-center">
            <motion.h2
              className="text-4xl md:text-6xl font-serif font-bold text-white mb-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              Redefine Your Space
            </motion.h2>
            
            <motion.p
              className="text-xl md:text-2xl text-gray-100 mb-8 leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              Transform your home with our curated collection of premium furniture pieces designed to elevate your living experience.
            </motion.p>

            <motion.button
              className="bg-brand-brown hover:bg-brand-brown-dark text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Explore Collection
            </motion.button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}



