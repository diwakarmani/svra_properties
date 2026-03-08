'use client'
import { motion } from 'framer-motion'
import { fadeInUp, scaleUp } from '@/lib/animations'
import { useInView } from 'react-intersection-observer'
import { ArrowRight, Users, TrendingUp, Shield } from 'lucide-react'

export default function CTA() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const stats = [
    { label: 'Property Owners', value: '5,000+', icon: <Users className="w-6 h-6" /> },
    { label: 'Properties Managed', value: '25,000+', icon: <TrendingUp className="w-6 h-6" /> },
    { label: 'Trust Score', value: '4.9/5.0', icon: <Shield className="w-6 h-6" /> },
  ]

  // Deterministic "random" values based on index – consistent between server & client
  const backgroundCircles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    left: `${(i * 17) % 100}%`,
    top: `${(i * 23) % 100}%`,
    initialY: (i * 3) % 100,
    initialX: (i * 7) % 100,
    animateY: -((i * 5) % 100),
    animateX: -((i * 11) % 100),
    duration: (i % 5) + 3,
  }))

  return (
    <section ref={ref} className="py-20 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-white to-gray-50"></div>
      
      {/* Animated background elements – now with deterministic values */}
      {/* <div className="absolute inset-0 overflow-hidden">
        {backgroundCircles.map((circle) => (
          <motion.div
            key={circle.id}
            initial={{ 
              opacity: 0,
              y: circle.initialY,
              x: circle.initialX
            }}
            animate={inView ? { 
              opacity: 0.1,
              y: circle.animateY,
              x: circle.animateX
            } : { 
              opacity: 0.1,
              y: circle.initialY,
              x: circle.initialX
            }}
            transition={{ 
              duration: circle.duration,
              repeat: Infinity,
              repeatType: 'reverse',
              ease: 'easeInOut'
            }}
            className="absolute w-64 h-64 rounded-full bg-gradient-to-r from-blue/10 to-white/10 blur-3xl"
            style={{
              left: circle.left,
              top: circle.top,
            }}
          />
        ))}
      </div> */}

      <div className="container mx-auto px-6 relative z-10">
        {/* Rest of your CTA content remains exactly the same */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="bg-transparent overflow-hidden "
        >
          <div className="p-12 text-center">
            <motion.h2
              variants={fadeInUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="text-3xl md:text-4xl font-bold text-gray-900 mb-6"
            >
              Ready to Transform Your Property Management?
              <span className="block text-gradient"></span>
            </motion.h2>
            
            <motion.p
              variants={fadeInUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              transition={{ delay: 0.1 }}
              className="text-xl text-gray-600 mb-10 max-w-3xl mx-auto"
            >
              Join thousands of property owners, managers, and investors who trust SVRA Properties for their property management needs.
            </motion.p>

            {/* Stats */}
            {/* <motion.div
              variants={scaleUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="flex flex-wrap justify-center gap-8 mb-12"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center gap-3 bg-white px-6 py-4 rounded-xl shadow-lg border border-gray-100"
                >
                  <div className="p-2 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg">
                    {stat.icon}
                  </div>
                  <div className="text-left">
                    <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </div>
                </motion.div>
              ))}
            </motion.div> */}

            {/* CTA Buttons */}
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center mb-8"
            >
              <motion.button
                // whileHover={{ scale: 1.05 }}
                // whileTap={{ scale: 0.95 }}
                className="group relative px-6 py-0 bg-teal-700 hover:bg-teal-600 cursor-pointer text-white rounded-xl font-semibold text-lg overflow-hidden"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Start Your Free Trial
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
                {/* <motion.div
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '100%' }}
                  transition={{ duration: 0.6 }}
                  className="absolute inset-0 bg-gradient-to-r from-secondary to-primary"
                /> */}
              </motion.button>
              
              <motion.button
                // whileHover={{ scale: 1.05 }}
                // whileTap={{ scale: 0.95 }}
                className="px-8 py-4 text-teal-700 border-1 border-teal-700 rounded-xl font-semibold text-lg hover:bg-teal-700 hover:text-white cursor-pointer transition-colors"
              >
                Schedule a Demo
              </motion.button>
            </motion.div>

            {/* Security Badge */}
            {/* <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-100 to-emerald-100 rounded-full text-green-800 text-sm"
            >
              <Shield className="w-4 h-4" />
              256-bit Encryption • GDPR Compliant • SOC 2 Certified
            </motion.div> */}
          </div>

          {/* Decorative bottom border */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 1 }}
            className="h-1 bg-gradient-to-r from-transparent via-primary to-transparent"
          />
        </motion.div>

        {/* Floating testimonials */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={inView ? { y: 0, opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="mt-12 flex flex-wrap justify-center gap-6 text-gray-600"
        >
          {[
            "No credit card required",
            "14-day free trial",
            "Cancel anytime",
            "24/7 support",
            "Bank-level security"
          ].map((text, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-gray-200"
            >
              <div className="w-2 h-2 rounded-full bg-green-500"></div>
              {text}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}