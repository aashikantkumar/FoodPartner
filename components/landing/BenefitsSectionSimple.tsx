import { motion } from 'framer-motion';
import { AnimatedSection } from '../animation';

interface Benefit {
  icon: string;
  title: string;
  description: string;
}

interface BenefitsSectionProps {
  benefits?: Benefit[];
}

const defaultBenefits: Benefit[] = [
  {
    icon: '👩‍🍳',
    title: 'Cook What You Love',
    description: 'Share your family recipes and traditional dishes',
  },
  {
    icon: '🏠',
    title: 'Work From Home',
    description: 'No need to leave your comfort zone',
  },
  {
    icon: '💸',
    title: 'Earn Extra Income',
    description: 'Generate steady income from your passion',
  },
  {
    icon: '🍛',
    title: 'Share Homemade Taste',
    description: 'Bring joy to your community with authentic flavors',
  },
];

export function BenefitsSectionSimple({
  benefits = defaultBenefits,
}: BenefitsSectionProps) {
  return (
    <section className="py-20 bg-gradient-to-br from-orange-50 to-orange-100 relative overflow-hidden">
      {/* Floating food emojis */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, 10, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute top-20 left-20 text-6xl opacity-20"
        >
          🍽️
        </motion.div>
        <motion.div
          animate={{
            y: [0, 20, 0],
            rotate: [0, -10, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 1,
          }}
          className="absolute top-40 right-32 text-8xl opacity-20"
        >
          🥘
        </motion.div>
        <motion.div
          animate={{
            y: [0, -15, 0],
            rotate: [0, 15, 0],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 2,
          }}
          className="absolute bottom-40 left-1/3 text-7xl opacity-20"
        >
          🍞
        </motion.div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <AnimatedSection className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Why Choose Our Platform?
          </h2>
          <p className="text-xl text-gray-600">
            Empowering mothers to build their culinary businesses from home
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{
                scale: 1.05,
                y: -10,
                transition: { duration: 0.2 },
              }}
              className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 text-center shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer"
            >
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
                viewport={{ once: true }}
                className="text-6xl mb-4"
              >
                {benefit.icon}
              </motion.div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                {benefit.title}
              </h3>
              <p className="text-gray-600">{benefit.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
