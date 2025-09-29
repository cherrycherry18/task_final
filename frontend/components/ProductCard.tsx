"use client";

import { motion } from 'framer-motion';

interface ProductCardProps {
  product: {
    id: number;
    name: string;
    price: number;
    discount: number;
    shipping_time: string;
    image_path: string;
  };
  index: number;
}

export function ProductCard({ product, index }: ProductCardProps) {
  const originalPrice = product.price / (1 - product.discount / 100);
  const savings = originalPrice - product.price;

  return (
    <motion.div
      className="card card-hover"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
    >
      <div className="relative">
        <img 
          src={product.image_path} 
          alt={product.name} 
          className="w-full h-56 object-cover rounded-t-xl"
        />
        {product.discount > 0 && (
          <motion.span 
            className="absolute top-2 left-2 bg-red-500 text-white text-xs font-semibold rounded-full px-2 py-1"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3 }}
          >
            -{product.discount}%
          </motion.span>
        )}
      </div>
      
      <div className="p-4">
        <h3 className="text-lg font-semibold mb-2 text-primary-text">
          {product.name}
        </h3>
        
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-bold text-brand-brown">
              ${product.price.toFixed(2)}
            </span>
            {product.discount > 0 && (
              <span className="text-sm line-through text-muted-gray">
                ${originalPrice.toFixed(2)}
              </span>
            )}
          </div>
          {product.discount > 0 && (
            <span className="text-xs text-shipping-green font-medium">
              Save ${savings.toFixed(2)}
            </span>
          )}
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-sm text-shipping-green">
            {product.shipping_time}
          </span>
          <motion.button 
            className="btn-primary text-sm px-4 py-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Buy Now
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

