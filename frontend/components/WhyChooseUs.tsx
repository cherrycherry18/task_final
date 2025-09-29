"use client";

import { motion } from 'framer-motion';
import useSWR from 'swr';

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export function WhyChooseUs() {
  const { data, error, isLoading } = useSWR('/api/why-choose-us', fetcher);

  if (isLoading) {
    return (
      <section id="why-choose-us" className="section-padding" style={{ backgroundColor: '#FAE9DC' }}>
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <h2 className="heading-primary mb-4">Why Choose Us</h2>
            <p className="text-body text-lg">Loading our features...</p>
          </motion.div>
          {/* First Row - 3 Images */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="text-center">
                <div className="loading-skeleton w-full h-64 rounded-xl mb-4"></div>
                <div className="loading-skeleton h-6 w-3/4 mx-auto mb-2"></div>
                <div className="loading-skeleton h-3 w-full"></div>
                <div className="loading-skeleton h-3 w-2/3 mx-auto"></div>
              </div>
            ))}
          </div>

          {/* Second Row - 2 Images */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[...Array(2)].map((_, i) => (
              <div key={i} className="text-center">
                <div className="loading-skeleton w-full h-64 rounded-xl mb-4"></div>
                <div className="loading-skeleton h-6 w-3/4 mx-auto mb-2"></div>
                <div className="loading-skeleton h-3 w-full"></div>
                <div className="loading-skeleton h-3 w-2/3 mx-auto"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section id="why-choose-us" className="section-padding" style={{ backgroundColor: '#FAE9DC' }}>
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="heading-primary mb-4">Why Choose Us</h2>
          <p className="text-red-600">Failed to load features. Please try again later.</p>
        </div>
      </section>
    );
  }

  const features = data?.data || [];

  return (
    <section id="why-choose-us" className="py-16 px-6" style={{ backgroundColor: '#FAE9DC' }}>
      <div className="max-w-7xl mx-auto">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-brand-brown mb-4">Why Choose Us</h2>
          <p className="text-secondary-text text-sm">
            We're committed to providing exceptional furniture and service that exceeds your expectations.
          </p>
        </motion.div>

        {/* First Row - 3 Images */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
          {[
            {
              id: 1,
              title: "Fast Delivery",
              description: "Get your furniture delivered within 2-3 business days with our premium delivery service.",
              image: "/assets/why choose us/fast delivery.jpg"
            },
            {
              id: 2,
              title: "Premium Quality",
              description: "Every piece comes with our 5-year quality guarantee and lifetime customer support.",
              image: "/assets/why choose us/sofa.jpg"
            },
            {
              id: 3,
              title: "Modern Lighting",
              description: "Illuminate your space with our contemporary lighting solutions for every room.",
              image: "/assets/why choose us/lamp.jpg"
            }
          ].map((feature, index) => (
            <motion.div
              key={feature.id}
              className="text-center"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              {/* Image Box */}
              <motion.div 
                className="w-full h-64 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 mb-4"
                whileHover={{ scale: 1.02 }}
              >
                <img 
                  src={feature.image} 
                  alt={feature.title} 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" 
                />
              </motion.div>
              
              {/* Text Content */}
              <h3 className="text-lg font-bold text-brand-brown mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-secondary-text leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Second Row - 2 Images */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {[
            {
              id: 4,
              title: "Natural Materials",
              description: "Experience the beauty of natural wood textures in our handcrafted furniture collection.",
              image: "/assets/why choose us/vertical-wood-samples-arranged-to-showcase-diverse-natural-textures-photo 1.png"
            },
            {
              id: 5,
              title: "Expert Craftsmanship",
              description: "Our skilled artisans create furniture that combines traditional techniques with modern design.",
              image: "/assets/why choose us/hq720 1.png"
            }
          ].map((feature, index) => (
            <motion.div
              key={feature.id}
              className="text-center"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: (index + 3) * 0.1 }}
              viewport={{ once: true }}
            >
              {/* Image Box */}
              <motion.div 
                className="w-full h-64 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 mb-4"
                whileHover={{ scale: 1.02 }}
              >
                <img 
                  src={feature.image} 
                  alt={feature.title} 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" 
                />
              </motion.div>
              
              {/* Text Content */}
              <h3 className="text-lg font-bold text-brand-brown mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-secondary-text leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}