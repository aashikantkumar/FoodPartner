import { TestimonialCarousel } from '../animation';
import { AnimatedSection } from '../animation';

interface Testimonial {
  text: string;
  author: string;
}

interface TestimonialsSectionProps {
  testimonials?: Testimonial[];
}

const defaultTestimonials: Testimonial[] = [
  {
    text: "Cooking helped me support my kids' education",
    author: 'Anjali, Patna',
  },
  { text: 'I earn ₹15,000 monthly from my kitchen', author: 'Priya, Mumbai' },
  { text: 'My neighbors love my homemade food', author: 'Sunita, Delhi' },
  {
    text: "This platform changed my family's life",
    author: 'Meera, Bangalore',
  },
];

export function TestimonialsSection({
  testimonials = defaultTestimonials,
}: TestimonialsSectionProps) {
  return (
    <section className="py-20 bg-gradient-to-br from-yellow-50 to-orange-50">
      <div className="max-w-4xl mx-auto px-6">
        <AnimatedSection className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Success Stories
          </h2>
          <p className="text-xl text-gray-600">
            Hear from our amazing home chefs
          </p>
        </AnimatedSection>

        <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-xl">
          <TestimonialCarousel testimonials={testimonials} />
        </div>
      </div>
    </section>
  );
}
