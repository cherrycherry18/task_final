"use client";

import { motion } from 'framer-motion';

interface CategoryCardProps {
  category: {
    id: number;
    name: string;
    tagline: string;
    image_path: string;
  };
  index: number;
}

export function CategoryCard({ category, index }: CategoryCardProps) {
  return (
    <motion.div
      className="relative overflow-hidden rounded-xl shadow-md card-hover"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.02 }}
    >
      <img 
        src={category.image_path} 
        alt={category.name} 
        className="w-full h-56 object-cover" 
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
        <motion.h3 
          className="text-lg font-semibold drop-shadow mb-1"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          {category.name}
        </motion.h3>
        <motion.p 
          className="text-sm drop-shadow"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          {category.tagline}
        </motion.p>
      </div>
      <div className="p-4 flex items-center justify-center">
        <motion.button 
          className="btn-primary text-sm px-4 py-2"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          Buy Now
        </motion.button>
      </div>
    </motion.div>
  );
}

