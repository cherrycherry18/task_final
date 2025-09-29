"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface AboutUsData {
  id: number;
  title: string;
  description: string;
  image_path: string;
}

export function AboutUs() {
  const [aboutUs, setAboutUs] = useState<AboutUsData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAboutUs = async () => {
      try {
        const response = await fetch("/api/about-us");
        if (!response.ok) {
          throw new Error("Failed to fetch about us data");
        }
        const data = await response.json();
        setAboutUs(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        setLoading(false);
      }
    };

    fetchAboutUs();
  }, []);

  if (loading) {
    return (
      <section id="about-us" className="py-16" style={{ backgroundColor: "#FAE9DC" }}>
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
      <section id="about-us" className="py-16" style={{ backgroundColor: "#FAE9DC" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-red-600">Error loading about us: {error}</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="about-us" className="py-16" style={{ backgroundColor: "#FAE9DC" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-brand-brown mb-4">About Us</h2>
        </motion.div>

        {aboutUs.map((item, index) => (
          <motion.div
            key={item.id}
            className="flex justify-center mb-12"
            initial={{ opacity: 0, x: -150 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            viewport={{ once: true }}
          >
            {/* Card */}
            <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 p-8 flex w-full lg:w-[90%] items-center mx-auto gap-8">
              {/* Text Left */}
              <div className="w-3/5 pr-6">
                <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
                  {item.title}
                </h3>
                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                  {item.description}
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                  <button className="btn-primary bg-furniture-brown hover:bg-furniture-brown-light px-6 py-3 rounded-lg text-white font-semibold">
                    Learn More
                  </button>
                  <button className="btn-outline border border-furniture-brown text-furniture-brown px-6 py-3 rounded-lg font-semibold hover:bg-furniture-brown hover:text-white transition">
                    Our Story
                  </button>
                </div>
              </div>

              {/* Image Right */}
              <div className="w-2/5">
                <img
                  src={item.image_path}
                  alt={item.title}
                  className="rounded-xl shadow-md w-full h-64 object-cover"
                />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
