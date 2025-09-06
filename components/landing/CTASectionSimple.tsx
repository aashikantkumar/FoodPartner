import { motion } from 'framer-motion';

interface CTASectionProps {
  onJoinChef?: () => void;
}

export function CTASectionSimple({ onJoinChef }: CTASectionProps) {
  return (
    <section className="py-20 bg-gradient-to-br from-orange-400 to-red-400 relative overflow-hidden">
      {/* Animated chef emoji */}
      <div className="absolute right-10 top-1/2 transform -translate-y-1/2">
        <motion.div
          animate={{
            rotate: [0, 10, -10, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="text-9xl opacity-20"
        >
          👩‍🍳
        </motion.div>
      </div>

      {/* Floating cooking emojis */}
      <motion.div
        animate={{
          y: [0, -30, 0],
          rotate: [0, 360],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'linear',
        }}
        className="absolute top-20 left-20 text-6xl opacity-30"
      >
        🍳
      </motion.div>

      <motion.div
        animate={{
          y: [0, 20, 0],
          x: [0, 10, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1,
        }}
        className="absolute bottom-20 left-1/4 text-5xl opacity-25"
      >
        🥄
      </motion.div>

      <div className="relative z-10 max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center lg:text-left"
        >
          <motion.h2
            className="text-4xl md:text-6xl font-bold text-white mb-6"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Your Kitchen,
            <br />
            Your Rules,
            <br />
            <span className="text-yellow-300">Your Income</span> 🍲
          </motion.h2>

          <motion.p
            className="text-xl md:text-2xl text-white mb-8 max-w-2xl"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            Join thousands of mothers who have transformed their passion for
            cooking into a thriving business.
          </motion.p>

          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            viewport={{ once: true }}
            whileHover={{
              scale: 1.05,
              boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
            }}
            whileTap={{ scale: 0.95 }}
            animate={{
              boxShadow: [
                '0 10px 30px rgba(0,0,0,0.2)',
                '0 15px 35px rgba(0,0,0,0.25)',
                '0 10px 30px rgba(0,0,0,0.2)',
              ],
            }}
            onClick={onJoinChef}
            className="bg-gradient-to-r from-yellow-400 to-orange-400 hover:from-yellow-500 hover:to-orange-500 text-gray-800 px-10 py-5 rounded-full text-xl font-bold transform transition-all duration-200"
          >
            Join as a Home Chef Today 🚀
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
