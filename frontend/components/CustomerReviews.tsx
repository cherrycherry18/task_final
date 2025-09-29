"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export function CustomerReviews() {
  const reviews = [
    {
      id: 1,
      name: "Sarah Johnson",
      title: "Home Owner",
      avatar: "/assets/reviews/user1.jpg",
      rating: 5,
      text: "Absolutely love our new dining table! The quality is exceptional and it looks perfect in our home. The delivery was fast and the team was very professional.",
    },
    {
      id: 2,
      name: "Michael Chen",
      title: "Interior Designer",
      avatar: "/assets/reviews/user2.jpg",
      rating: 5,
      text: "Outstanding customer service and beautiful furniture. The delivery team was professional and careful with our premium pieces. Highly recommended!",
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      title: "Business Owner",
      avatar: "/assets/reviews/user3.jpg",
      rating: 5,
      text: "The sofa exceeded our expectations. Comfortable, stylish, and built to last. The quality is outstanding and the design fits perfectly in our living room.",
    },
  ];

  return (
    <>
      {/* Customer Reviews Section */}
      <section id="customer-reviews" className="py-20 relative">
        {/* Background image */}
        <div className="absolute inset-0 -z-10">
          <Image
            src="/assets/reviews bg.jpg"
            alt="reviews background"
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/50 -z-0" />

        {/* Content */}
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          {/* Section Title */}
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
              CUSTOMER REVIEWS
            </h2>
            <p className="text-xl text-white/90 font-serif">
              “Loved by thousands of happy homes.”
            </p>
          </motion.div>

          {/* Review Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {reviews.map((review, index) => (
              <motion.div
                key={review.id}
                className="bg-white rounded-xl shadow-xl overflow-hidden flex relative h-48"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                {/* Left Banner with Image */}
                <div className="relative w-48 flex-shrink-0">
                  {/* Maroon Banner */}
                  <div className="absolute inset-0 bg-[#5a2c2c] rounded-r-full flex flex-col justify-center items-center text-white px-3">
                    <p className="text-xs font-semibold mb-1">Testimonial</p>
                    <div className="flex">
                      {[...Array(review.rating)].map((_, i) => (
                        <span key={i} className="text-yellow-400 text-base">
                          ★
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Profile Image */}
                  <div className="absolute -right-16 top-1/2 -translate-y-1/2 w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-lg bg-white">
                    <img
                      src={review.avatar}
                      alt={review.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Right Content */}
                <div className="p-6 flex-1 flex flex-col justify-center">
                  <p className="text-gray-700 italic mb-3 leading-snug text-sm md:text-base">
                    “{review.text}”
                  </p>
                  <h4 className="text-lg md:text-xl font-serif font-bold text-[#5a2c2c]">
                    {review.name}
                  </h4>
                  <p className="text-gray-500 text-xs md:text-sm">
                    {review.title}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Closing Quote */}
          <motion.p
            className="mt-16 text-center text-2xl md:text-3xl font-serif text-white italic"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            viewport={{ once: true }}
          >
            “The best rooms have something to say about the people who live in
            them.”
          </motion.p>
        </div>
      </section>

      {/* Spacer Section (Brown color between reviews & footer) */}
      <section className="py-12 bg-[#F5E6D3]"></section>
    </>
  );
}
