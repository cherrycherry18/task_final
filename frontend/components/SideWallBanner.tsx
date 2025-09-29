"use client";

import { motion } from "framer-motion";

export function SideWallBanner() {
  return (
    <section className="relative overflow-hidden" style={{ backgroundColor: '#FAE9DC' }}>
      {/* Background Image */}
      <motion.div
        className="relative h-96 md:h-[500px]"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <img
          src="/assets/side wall.jpg"
          alt="Side Wall Furniture"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-30"></div>

        {/* Black Blurred Square Box (Left side) */}
        <div className="absolute left-8 top-1/2 transform -translate-y-1/2">
          <motion.div
            className="relative w-80 h-[460px] bg-black bg-opacity-60 backdrop-blur-lg rounded-2xl p-6 flex flex-col items-center justify-between shadow-lg"
            initial={{ opacity: 0, scale: 0.9, x: -50 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {/* White Rectangular Box with Image + Store Content */}
            <motion.div
              className="bg-white rounded-xl px-4 py-4 shadow-md flex items-center space-x-4 w-full"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <img
                src="/assets/image.png"
                alt="Store Icon"
                className="w-12 h-12 object-contain"
              />
              <div className="text-left">
                <h4 className="text-lg font-semibold text-gray-900">
                  Furniture Store
                </h4>
                <p className="text-sm text-gray-600 leading-snug">
                  Premium quality furniture crafted with passion to make every
                  home stylish and comfortable.
                </p>
              </div>
            </motion.div>

            {/* Sofa Text under Rectangular Box */}
            <motion.div
              className="text-center text-white mt-4 flex-grow flex flex-col justify-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <h3 className="text-xl font-bold mb-2">Luxury Sofa</h3>
              <p className="text-sm text-white text-opacity-80 leading-relaxed">
                Discover timeless elegance and unmatched comfort with our
                handcrafted sofa collection designed to elevate your living room.
              </p>
            </motion.div>

            {/* Explore More Button */}
            <motion.div
              className="mt-6 w-full"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              viewport={{ once: true }}
            >
              <button className="w-full bg-furniture-brown hover:bg-furniture-brown-light text-white font-semibold py-3 rounded-lg transition">
                Explore More
              </button>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
