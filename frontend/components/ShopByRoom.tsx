"use client";

import { motion } from 'framer-motion';
import useSWR from 'swr';
import { RoomCard } from './RoomCard';

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export function ShopByRoom() {
  const { data, error, isLoading } = useSWR('/api/shop-by-room', fetcher);

  if (isLoading) {
    return (
      <section id="shop-by-room" className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <h2 className="heading-primary mb-4">Shop by Room</h2>
            <p className="text-body text-lg">Loading room categories...</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="loading-skeleton h-64 rounded-xl"></div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section id="shop-by-room" className="section-padding bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="heading-primary mb-4">Shop by Room</h2>
          <p className="text-red-600">Failed to load room categories. Please try again later.</p>
        </div>
      </section>
    );
  }

  const rooms = data?.data || [];

  return (
    <section id="shop-by-room" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-brand-brown mb-4">Shop by Room</h2>
          <p className="text-body text-lg">
            Transform every space in your home with our carefully curated furniture collections.
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {rooms.map((room: any, index: number) => (
            <RoomCard key={room.id} room={room} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}