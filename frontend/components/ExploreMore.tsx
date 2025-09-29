"use client";

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface ExploreMoreData {
  id: number;
  title: string;
  description: string;
  image_path: string;
  button_text: string;
  button_link: string;
}

export function ExploreMore() {
  const [exploreMore, setExploreMore] = useState<ExploreMoreData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchExploreMore = async () => {
      try {
        const response = await fetch('/api/explore-more');
        if (!response.ok) {
          throw new Error('Failed to fetch explore more data');
        }
        const data = await response.json();
        setExploreMore(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchExploreMore();
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (loading) {
    return (
      <section id="explore-more" className="py-16" style={{ backgroundColor: '#FAE9DC' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-pulse bg-gray-300 h-8 w-64 mx-auto rounded mb-4"></div>
            <div className="animate-pulse bg-gray-300 h-4 w-96 mx-auto rounded"></div>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section id="explore-more" className="py-16" style={{ backgroundColor: '#FAE9DC' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-red-600">Error loading explore more: {error}</p>
          </div>
        </div>
      </section>
    );
  }

  const exploreMoreCards = [
    {
      id: 1,
      title: "HOME DECOR FURNITURE",
      description: "Design Your Space, Design Your Mood.",
      image: "/assets/explore more/freeliving-wooden-wall-shelves-for-living-room-floating-book-rack-furniture-for-study-room-wall-decor-shelf-for-home-decor-3-tiers-standard-size-product-images-orvkokxtwvb-p604045567-0-202308231402 1.png",
      price: 3000,
      originalPrice: 4599
    },
    {
      id: 2,
      title: "WOODEN POOJA ROOM",
      description: "Where Devotion Meets Design, Divinity Finds A Home.",
      image: "/assets/explore more/61ReF7KVvbL 1.png",
      price: 3000,
      originalPrice: 4599
    },
    {
      id: 3,
      title: "OFFICE CHAIRS",
      description: "Because Great Ideas Need Great Chairs.",
      image: "/assets/explore more/nilkamal-freedom-mini-medium-cabinet-nilkamal-freedom-mini-medium-cabinet-0r1gny 1.png",
      price: 3000,
      originalPrice: 4599
    }
  ];

  return (
    <section id="explore-more" className="py-16" style={{ backgroundColor: '#FAE9DC' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-brand-brown mb-4 font-serif">EXPLORE MORE</h2>
          <p className="text-brand-brown text-lg font-serif">"FIND OUR VARIOUS ITEMS."</p>
        </motion.div>

        {/* ATM Card Style Components */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {exploreMoreCards.map((card, index) => (
            <motion.div
              key={card.id}
              className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-300"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              {/* Discount Banner Strip - Top Half */}
              <div className="bg-brand-brown text-white text-center py-3 text-sm font-bold">
                UP TO 35% OFF
              </div>
              
              {/* Card Content - Bottom Half */}
              <div className="p-6">
                <div className="flex gap-4">
                  {/* Image - Left Half */}
                  <div className="w-1/2">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="w-full h-32 object-cover rounded-lg"
                    />
                  </div>
                  
                  {/* Text Content - Right Half */}
                  <div className="w-1/2 flex flex-col justify-between">
                    <div>
                      <h3 className="text-lg font-bold text-brand-brown mb-2">
                        {card.title}
                      </h3>
                      <p className="text-gray-600 text-xs leading-relaxed mb-3">
                        {card.description}
                      </p>
                    </div>
                    
                    {/* Pricing */}
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-xl font-bold text-brand-brown">
                        ₹{card.price} Onwards
                      </span>
                    </div>
                    
                    {/* Shipping Info */}
                    <div className="flex items-center gap-2 text-gray-500 text-xs mb-3">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z"/>
                        <path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1V5a1 1 0 00-1-1H3zM14 7a1 1 0 00-1 1v6.05A2.5 2.5 0 0115.95 16H17a1 1 0 001-1V8a1 1 0 00-1-1h-3z"/>
                      </svg>
                      <span>Shipping In 2 Days</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
