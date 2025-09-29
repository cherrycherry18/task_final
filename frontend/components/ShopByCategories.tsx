"use client";

import { motion } from 'framer-motion';
import { useState } from 'react';
import useSWR from 'swr';
import { CategoryCard } from './CategoryCard';

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export function ShopByCategories() {
  const [activeCategory, setActiveCategory] = useState('All');
  const { data, error, isLoading } = useSWR('/api/categories', fetcher);

  const categoryFilters = ['All', 'Study Tables', 'Office Chairs', 'Pooja Units', 'Home Decor', 'Sofas', 'Lighting'];

  if (isLoading) {
    return (
      <section id="shop-by-categories" className="section-padding" style={{ backgroundColor: '#FAE9DC' }}>
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <h2 className="heading-primary mb-4">Shop by Categories</h2>
            <p className="text-body text-lg">Loading categories...</p>
          </motion.div>
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {categoryFilters.map((filter) => (
              <div key={filter} className="loading-skeleton h-10 w-24 rounded-full"></div>
            ))}
          </div>
          <div className="grid-responsive-2">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="loading-skeleton h-64 rounded-xl"></div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section id="shop-by-categories" className="section-padding" style={{ backgroundColor: '#FAE9DC' }}>
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="heading-primary mb-4">Shop by Categories</h2>
          <p className="text-red-600">Failed to load categories. Please try again later.</p>
        </div>
      </section>
    );
  }

  const categories = data?.data || [];
  const filteredCategories = activeCategory === 'All' 
    ? categories 
    : categories.filter((cat: any) => cat.name.toLowerCase().includes(activeCategory.toLowerCase()));

  return (
    <section id="shop-by-categories" className="section-padding" style={{ backgroundColor: '#FAE9DC' }}>
      <div className="max-w-7xl mx-auto">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-brand-brown mb-4">Shop by Categories</h2>
          <p className="text-body text-lg">
            Explore our diverse range of furniture categories, each designed to meet your specific needs.
          </p>
        </motion.div>

        {/* Category Filters */}
        <motion.div 
          className="flex flex-wrap justify-center gap-4 mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {categoryFilters.map((filter) => (
            <motion.button
              key={filter}
              onClick={() => setActiveCategory(filter)}
              className={`rounded-full border-2 px-6 py-2 transition-all duration-300 ${
                activeCategory === filter
                  ? 'bg-brand-brown text-white border-brand-brown'
                  : 'text-brand-brown border-brand-brown hover:bg-gold hover:text-white hover:border-gold'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {filter}
            </motion.button>
          ))}
        </motion.div>

        <motion.div 
          className="grid-responsive-2"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          {filteredCategories.map((category: any, index: number) => (
            <CategoryCard key={category.id} category={category} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}