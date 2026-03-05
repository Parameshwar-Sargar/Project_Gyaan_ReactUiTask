import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const testimonials = [
  {
    id: 1,
    quote: "Ea pro tibique comprehensam, sed ea verear numquam molestie. Ex vel populo appellantur. Eos ne delenit admodum.",
    author: "Silviia Garden",
    role: "Customer"
  },
  {
    id: 2,
    quote: "Nam te omittam comprehensam. Ne nam nonumy putent fuisset, reque fabulas usu ne. Ex vel populo appellantur.",
    author: "Robert Smith",
    role: "Marketing Director"
  },
  {
    id: 3,
    quote: "Ad nec unum copiosae. Sea ex everti labores, ad option iuvaret qui muva. Ea pro tibique comprehensam.",
    author: "Emily Chen",
    role: "Founder"
  }
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full h-[80vh] min-h-[600px] flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1542038784456-1ea8e935640e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
          alt="Testimonials Background"
          className="w-full h-full object-cover"
        />
        {/* Gradient Overlay (Darker on right side for text) */}
        <div className="absolute inset-0 bg-gradient-to-l from-white/90 via-white/80 md:via-white/60 to-transparent"></div>
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10 w-full">
        <div className="flex justify-end">
          <div className="w-full md:w-1/2 lg:w-5/12 max-w-lg relative pt-12">

            {/* Giant Quote Icon Background */}
            <div className="absolute -top-12 -left-8 text-[200px] leading-none text-slate-100 font-serif font-bold opacity-80 -z-10 select-none">
              "
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h4 className="text-[#1a1b3a] font-bold tracking-widest text-sm uppercase mb-3">
                TESTIMONIALS
              </h4>
              <h2 className="text-4xl md:text-5xl font-bold text-[#1a1b3a] mb-10 leading-tight">
                What People Say
              </h2>
            </motion.div>

            <div className="relative min-h-[220px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.5 }}
                >
                  <p className="text-xl md:text-[22px] italic text-[#1a1b3a]/80 font-medium leading-[1.6] mb-8">
                    {testimonials[activeIndex].quote}
                  </p>
                  <div>
                    <h4 className="text-lg font-bold text-[#1a1b3a]">
                      {testimonials[activeIndex].author}
                    </h4>
                    <span className="text-slate-500 font-medium text-sm">
                      {testimonials[activeIndex].role}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Pagination Dots */}
            <div className="flex gap-2.5 mt-4">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${activeIndex === index ? 'w-8 bg-[#1a1b3a]' : 'w-2.5 bg-[#1a1b3a]/30 hover:bg-[#1a1b3a]/50'
                    }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
