import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { motion } from 'framer-motion';
import { MotherCharacter } from '../3d';

interface CTASectionProps {
  onJoinChef?: () => void;
}

export function CTASection({ onJoinChef }: CTASectionProps) {
  return (
    <section className="py-20 bg-gradient-to-br from-orange-400 to-red-400 relative overflow-hidden">
      {/* 3D Mother Character */}
      <div className="absolute right-0 top-0 w-1/3 h-full">
        <Canvas camera={{ position: [0, 0, 6] }}>
          <ambientLight intensity={0.6} />
          <pointLight position={[5, 5, 5]} intensity={0.8} />
          <MotherCharacter animation="waving" position={[0, 0, 0]} />
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate
            autoRotateSpeed={1}
          />
        </Canvas>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center lg:text-left"
        >
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Your Kitchen,
            <br />
            Your Rules,
            <br />
            <span className="text-yellow-300">Your Income</span> 🍲
          </h2>

          <p className="text-xl md:text-2xl text-white mb-8 max-w-2xl">
            Join thousands of mothers who have transformed their passion for
            cooking into a thriving business.
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            onClick={onJoinChef}
            className="bg-gradient-to-r from-yellow-400 to-orange-400 hover:from-yellow-500 hover:to-orange-500 text-gray-800 px-10 py-5 rounded-full text-xl font-bold shadow-2xl transform transition-all duration-200"
          >
            Join as a Home Chef Today 🚀
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
