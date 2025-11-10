import { motion } from 'framer-motion'
import { AnimatedBackground } from 'animated-backgrounds'
import { useNavigate } from 'react-router-dom'


const HeroSection = () => {
  const navigateTo = useNavigate()
  const handleGetStarted = () => {
    navigateTo('/login')
  }

  return (
    <section className="relative flex flex-col items-center justify-center text-center py-20 px-4 bg-[#101820] text-white h-screen overflow-hidden">
      
      {/* Animated Background */}
      <div className="absolute inset-0 z-0 overflow">
        <AnimatedBackground
          animationName="quantumField"
          particleDensity={0.6}
          particleSize={6}
          color="#FFD600"
          speed={1}
        />
      </div>

      {/* Foreground Content */}
      <div className="z-1">
        <motion.h1 
          initial={{ opacity: 0, y: -30 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-bold mb-4 mt-20"
        >
          Moving Goods Should Be <span className="text-[#FFD600]">Simple.</span>
        </motion.h1>

        <p className="text-gray-400 max-w-xl mb-8">
          LogiLink connects local businesses, riders, and customers to make deliveries easy, efficient, and traceable — designed for Africa’s movement challenges.
        </p>

        <div className="flex gap-4 justify-center">
          <button onClick={handleGetStarted} className="bg-[#FFD600] text-black px-6 py-3 rounded-lg font-semibold hover:scale-105 transition">
            Get Started
          </button>
          <button className="border border-[#FFD600] text-[#FFD600] px-6 py-3 rounded-lg font-semibold hover:bg-[#FFD600] hover:text-black transition">
            See How It Works
          </button>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
