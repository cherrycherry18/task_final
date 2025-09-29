"use client";

import { motion } from 'framer-motion';

export function HorizontalBanner() {
  return (
    <section className="relative overflow-hidden">
      <motion.div 
        className="relative h-28 md:h-38"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <img 
          src="/assets/verticle.jpg" 
          alt="Furniture Banner" 
          className="w-full h-full object-cover" 
        />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        
        {/* Text Overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.h3 
            className="text-white text-xl md:text-2xl lg:text-3xl font-bold text-center px-4 leading-tight"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            "WE DON'T JUST SELL FURNITURE WE DELIVER COMFORT, DESIGN AND JOY"
          </motion.h3>
        </div>
      </motion.div>
    </section>
  );
}
