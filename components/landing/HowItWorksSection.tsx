import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { motion } from 'framer-motion';
import { MotherCharacter } from '../3d';
import { AnimatedSection } from '../animation';

interface Step {
  step: number;
  title: string;
  description: string;
  animation: 'cooking' | 'presenting' | 'earning';
}

interface HowItWorksSectionProps {
  steps?: Step[];
}

const defaultSteps: Step[] = [
  {
    step: 1,
    title: 'Sign Up',
    description: 'Create your chef profile',
    animation: 'cooking',
  },
  {
    step: 2,
    title: 'List Dishes',
    description: 'Add your specialties',
    animation: 'presenting',
  },
  {
    step: 3,
    title: 'Get Orders',
    description: 'Neighbors place orders',
    animation: 'cooking',
  },
  {
    step: 4,
    title: 'Earn Money',
    description: 'Receive payments',
    animation: 'earning',
  },
];

export function HowItWorksSection({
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
              <div className="bg-white rounded-2xl p-6 shadow-xl mb-4 h-64">
                <Canvas>
                  <ambientLight intensity={0.6} />
                  <pointLight position={[5, 5, 5]} intensity={0.8} />
                  <MotherCharacter
                    animation={step.animation}
                    position={[0, -0.5, 0]}
                  />
                  <OrbitControls enableZoom={false} enablePan={false} />
                </Canvas>
              </div>
              <div className="bg-orange-500 text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                {step.step}
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                {step.title}
              </h3>
              <p className="text-gray-600">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
