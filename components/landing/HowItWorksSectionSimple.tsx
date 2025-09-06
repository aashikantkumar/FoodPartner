import { motion } from 'framer-motion';
import { AnimatedSection } from '../animation';

interface Step {
  step: number;
  title: string;
  description: string;
  icon: string;
}

interface HowItWorksSectionProps {
  steps?: Step[];
}

const defaultSteps: Step[] = [
  {
    step: 1,
    title: 'Sign Up',
    description: 'Create your chef profile',
    icon: '📝',
  },
  {
    step: 2,
    title: 'List Dishes',
    description: 'Add your specialties',
    icon: '📋',
  },
  {
    step: 3,
    title: 'Get Orders',
    description: 'Neighbors place orders',
    icon: '🛒',
  },
  { step: 4, title: 'Earn Money', description: 'Receive payments', icon: '💰' },
];

export function HowItWorksSectionSimple({
  steps = defaultSteps,
}: HowItWorksSectionProps) {
  return (
    <section className="py-20 bg-gradient-to-br from-orange-50 to-yellow-50">
      <div className="max-w-6xl mx-auto px-6">
        <AnimatedSection className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            How It Works
          </h2>
          <p className="text-xl text-gray-600">
            Simple steps to start your culinary journey
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <motion.div
                className="bg-white rounded-2xl p-6 shadow-xl mb-4 h-64 flex flex-col items-center justify-center"
                whileHover={{
                  scale: 1.05,
                  rotate: [0, -1, 1, 0],
                  transition: { duration: 0.3 },
                }}
              >
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 + 0.3 }}
                  viewport={{ once: true }}
                  className="text-8xl mb-4"
                >
                  {step.icon}
                </motion.div>
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.2 + 0.6 }}
                  viewport={{ once: true }}
                  className="text-6xl text-orange-400"
                >
                  👩‍🍳
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.2 + 0.8 }}
                viewport={{ once: true }}
                className="bg-orange-500 text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-xl font-bold"
              >
                {step.step}
              </motion.div>

              <motion.h3
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 + 1 }}
                viewport={{ once: true }}
                className="text-xl font-bold text-gray-800 mb-2"
              >
                {step.title}
              </motion.h3>

              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: index * 0.2 + 1.2 }}
                viewport={{ once: true }}
                className="text-gray-600"
              >
                {step.description}
              </motion.p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
