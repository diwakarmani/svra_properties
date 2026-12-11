'use client'
import { motion } from 'framer-motion'
import { fadeInUp, staggerContainer } from '@/lib/animations'
import { useInView } from 'react-intersection-observer'
import { UserPlus, Home, BarChart } from 'lucide-react'
import Image from 'next/image'

export default function Onboarding() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const steps = [
    {
      number: '01',
      title: 'Sign In With Email',
      description: 'Use your email and a one-time code. New and returning users sign in the same way, with no password to remember.',
      icon: '/images/Onboarding/1.png',
      color: 'bg-blue-100 text-blue-600',
    },
    {
      number: '02',
      title: 'Add Your Properties',
      description: 'Securely import your property details, existing leases, and financial records. Our smart system will help categorize everything.',
      icon: '/images/Onboarding/2.png',
      color: 'bg-green-100 text-green-600',
    },
    {
      number: '03',
      title: 'Optimize & Analyze',
      description: 'Dive into your personalized dashboard. Track expenses, manage tenants, analyze tax implications, and generate insightful reports.',
      icon: '/images/Onboarding/3.png',
      color: 'bg-purple-100 text-purple-600',
    },
  ]

  return (
    <section ref={ref} id="how-it-works" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Get Started in
            <span className="block text-gradient">Minutes</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Simple onboarding process to get you up and running
          </p>
        </motion.div>

        {/* Animated connecting line */}
        {/* <div className="relative mb-12">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 1.5 }}
            className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-green-500 to-purple-500 transform -translate-y-1/2 z-0"
          />
        </div> */}

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid lg:grid-cols-3 gap-8 relative z-10"
        >
          {steps.map((step, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              // whileHover={{ 
              //   scale: 1.05,
              //   transition: { duration: 0.3 }
              // }}
              className="relative group"
            >
              <div className="relative max-w-md mx-auto">
                    
                    {/* Number Badge */}
                    <div className="absolute -top-5 -left-5 w-12 h-12 bg-teal-700 text-white 
                                    flex items-center justify-center rounded-full 
                                    text-xl font-semibold shadow-md">
                      {step.number}
                    </div>
              
                    {/* Card */}
                    <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 hover:border hover:border-teal-700">
                      
                      {/* Image */}
                      <div className="rounded-xl overflow-hidden mb-6">
                        <Image
                          src={step.icon} // put your image in public/images
                          alt={step.title}
                          width={500}
                          height={300}
                          className="w-full h-auto object-cover"
                        />
                      </div>
              
                      {/* Title */}
                      <h2 className="text-2xl font-bold text-black mb-4">
                        {step.title}
                      </h2>
              
                      {/* Description */}
                      <p className="text-gray-600 leading-relaxed">
                        {step.description}
                      </p>
              
                    </div>
                  </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  )
}