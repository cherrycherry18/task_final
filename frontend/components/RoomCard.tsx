"use client";

import { motion } from 'framer-motion';

interface RoomCardProps {
  room: {
    id: number;
    name: string;
    description: string;
    image_path: string;
  };
  index: number;
}

export function RoomCard({ room, index }: RoomCardProps) {
  return (
    <motion.div
      className="relative h-64 rounded-xl overflow-hidden shadow-md card-hover"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.02 }}
    >
      <img 
        src={room.image_path} 
        alt={room.name} 
        className="w-full h-full object-cover" 
      />
      <div className="absolute inset-0 bg-black/40" />
      <div className="absolute bottom-0 left-0 right-0 p-4 text-center text-white">
        <motion.h3 
          className="text-2xl font-bold drop-shadow mb-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          {room.name}
        </motion.h3>
        <motion.p 
          className="text-sm mb-3 drop-shadow"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          {room.description}
        </motion.p>
        <motion.button 
          className="bg-white text-brand-brown px-4 py-2 rounded-full hover:bg-gold hover:text-white transition-all duration-300"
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

