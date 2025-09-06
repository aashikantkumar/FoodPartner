import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface Testimonial {
  text: string;
  author: string;
}

interface TestimonialCarouselProps {
  testimonials: Testimonial[];
  autoRotateInterval?: number;
}

export function TestimonialCarousel({
  testimonials,
  autoRotateInterval = 4000,
}: TestimonialCarouselProps) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(prev => (prev + 1) % testimonials.length);
    }, autoRotateInterval);
    return () => clearInterval(timer);
  }, [testimonials.length, autoRotateInterval]);

  return (
    <div className="relative h-32 overflow-hidden">
      {testimonials.map((testimonial, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, x: 300 }}
          animate={{
            opacity: current === index ? 1 : 0,
            x: current === index ? 0 : current < index ? 300 : -300,
          }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0 flex flex-col justify-center items-center text-center"
        >
          <p className="text-lg italic text-gray-700 mb-2">
            "{testimonial.text}"
          </p>
          <p className="text-sm font-semibold text-orange-600">
            – {testimonial.author}
          </p>
        </motion.div>
      ))}

      {/* Dots indicator */}
      <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {testimonials.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-2 h-2 rounded-full transition-colors ${
              current === index ? 'bg-orange-500' : 'bg-gray-300'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
