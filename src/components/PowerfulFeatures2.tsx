'use client'
import { motion } from 'framer-motion'
import { fadeInUp, staggerContainer, slideInLeft, slideInRight } from '@/lib/animations'
import { useInView } from 'react-intersection-observer'
import { Calculator, PieChart, FileText, Users, ArrowRight } from 'lucide-react'

export default function PowerfulFeatures() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const features = [
    {
      title: 'Automated Tax Filings',
      description: 'Simplify tax season with automatic categorization of income and expenses, generating ready-to-file reports for property owners and investors.',
      icon: <Calculator className="w-10 h-10" />,
      cta: 'Learn About Tax Tools',
      delay: 0.1,
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'Comprehensive Expense Tracking',
      description: 'Effortlessly track, categorize, and reconcile all property-related expenses. Gain real-time insights into your financial health.',
      icon: <PieChart className="w-10 h-10" />,
      cta: 'Explore Expense Management',
      delay: 0.2,
      gradient: 'from-green-500 to-emerald-500',
    },
    {
      title: 'Smart Rental Agreement Management',
      description: 'Create, manage, and securely store all rental agreements and tenant communications in one centralized, accessible location.',
      icon: <FileText className="w-10 h-10" />,
      cta: 'Manage Agreements Now',
      delay: 0.3,
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      title: 'Multi-User Role Collaboration',
      description: 'Assign specific roles (Owner, Manager, Tenant, Investor) with tailored permissions, fostering seamless collaboration and communication.',
      icon: <Users className="w-10 h-10" />,
      cta: 'See Role Benefits',
      delay: 0.4,
      gradient: 'from-orange-500 to-red-500',
    },
  ]

  return (
    <section ref={ref} id='features' className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <motion.div
            variants={slideInLeft}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Powerful Features for
              <span className="block text-gradient">Every Role</span>
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Everything you need to manage properties efficiently
            </p>
            
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "100px" }}
              transition={{ duration: 1 }}
              className="h-2 bg-gradient-to-r from-primary to-secondary rounded-full mb-8"
            />
            
            <p className="text-gray-700 leading-relaxed">
              Our platform is designed to address the specific needs of every stakeholder 
              in property management, from owners to tenants.
            </p>
          </motion.div>

          <motion.div
            variants={slideInRight}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="relative"
          >
            <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-8 shadow-2xl transform rotate-1">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-3xl blur-sm"></div>
              <div className="relative bg-white rounded-2xl p-8">
                Interactive demo preview
                <div className="space-y-6">
                  {[1, 2, 3].map((i) => (
                    <motion.div
                      key={i}
                      initial={{ x: -20, opacity: 0 }}
                      animate={inView ? { x: 0, opacity: 1 } : {}}
                      transition={{ delay: i * 0.2 }}
                      className="h-4 bg-gradient-to-r from-gray-200 to-gray-300 rounded w-full"
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              custom={index}
              whileHover={{ 
                y: -15,
                scale: 1.02,
                transition: { duration: 0.3 }
              }}
              className="group relative"
            >
              <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl blur opacity-0 group-hover:opacity-20 transition duration-500"></div>
              <div className="relative bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300 h-full">
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${feature.gradient} text-white mb-6`}>
                  {feature.icon}
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {feature.title}
                </h3>
                
                <p className="text-gray-600 mb-6">
                  {feature.description}
                </p>
                
                <motion.button
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-2 text-primary font-semibold group/button"
                >
                  {feature.cta}
                  <ArrowRight className="w-4 h-4 group-hover/button:translate-x-1 transition-transform" />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}