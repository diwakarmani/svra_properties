"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { useInView } from "react-intersection-observer";
import { ArrowRight } from "lucide-react";

export default function PowerfulFeatures() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const features = [
    {
      title: "Smart Rental Agreement Management",
      description:
        "Create, manage, and securely store all rental agreements and tenant communications in one centralized, accessible location.",
      icon: "/images/features/1.png",
      cta: "Manage Agreements Now",
    },
    {
      title: "Advanced Property Analytics",
      description:
        "Access detailed performance reports, cash flow projections, and market insights to maximize returns.",
      icon: "/images/features/2.png",
      cta: "View Analytics Demo",
    },
    {
      title: "Comprehensive Expense Management",
      description:
        "Effortlessly track, categorize and manage expenses with real-time insights.",
      icon: "/images/features/3.png",
      cta: "Explore Expense Tools",
    },
    {
      title: "Multi-User Role System",
      description:
        "Assign tailored permissions to Owners, Managers, Tenants, and Investors.",
      icon: "/images/features/4.png",
      cta: "See Role Benefits",
    },
    {
      title: "Maintenance & Service Requests",
      description:
        "Track repair status and manage service history efficiently.",
      icon: "/images/features/5.png",
      cta: "Learn More",
    },
    {
      title: "Secure Document Storage",
      description:
        "Store vital property documents securely and access anytime.",
      icon: "/images/features/6.png",
      cta: "Discover Security",
    },
  ];

  return (
    <section
      ref={ref}
      id="features"
      className="py-16 md:py-24 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Heading */}
        <div className="text-center mb-14 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Powerful Features for Every Role
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
              Everything you need to manage properties efficiently
            </p>
          </motion.div>
        </div>

        {/* Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              className="group flex flex-col sm:flex-row gap-6 bg-gray-50 hover:bg-white transition-all duration-300 p-6 md:p-8 rounded-2xl border border-gray-100 hover:shadow-lg"
            >
              {/* Image */}
              <div className="flex-shrink-0">
                <img
                  src={feature.icon}
                  alt={feature.title}
                  className="w-16 h-16 sm:w-20 sm:h-20 object-contain transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Content */}
              <div className="flex flex-col">
                <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>

                <p className="text-sm md:text-base text-gray-600 mb-4 leading-relaxed">
                  {feature.description}
                </p>

                <motion.button
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-2 text-teal-700 font-semibold group/button"
                >
                  {feature.cta}
                  <ArrowRight className="w-4 h-4 transition-transform group-hover/button:translate-x-1" />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
