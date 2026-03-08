"use client";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { useInView } from "react-intersection-observer";

export default function Challenges() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const challenges = [
    {
      title: "Lack of Real-time Property Insights",
      description:
        "Property owners and investors lack immediate access to consolidated financial performance data, making it challenging to assess profitability, identify trends, and make informed decisions for their portfolio.",
      role: "Owner, Investor/Banker",
      img: "/images/challenges/2.png",
    },
    {
      title: "Disorganized Expense Management",
      description:
        "Property managers struggle with manual expense tracking, receipt management, and reconciling various vendor invoices, leading to errors, delays, and a lack of real-time financial oversight.",
      role: "Property Manager",
      img: "/images/challenges/1.png",
    },
    {
      title: "Confusing Rental Agreements",
      description:
        "Tenants often find rental agreements complex and difficult to understand, leading to misunderstandings about terms, responsibilities, and payment schedules, causing friction with property management.",
      role: "Tenant",
      img: "/images/challenges/3.png",
    },
  ];

  return (
    <section ref={ref} className="py-16 md:py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.2 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Common Property Management Challenges
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            We understand the pain points you face daily
          </p>
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {challenges.map((challenge, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              className="bg-white rounded-2xl shadow-lg border border-gray-200 transition-all duration-300 hover:border-teal-700 hover:shadow-xl overflow-hidden flex flex-col h-full"
            >
              {/* Image Container */}
              <div className="relative w-full aspect-video overflow-hidden bg-gray-100">
                <img
                  src={challenge.img}
                  alt={challenge.title}
                  className="w-full h-full object-cover transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-5 sm:p-6 flex flex-col flex-grow">
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3">
                  {challenge.title}
                </h3>

                <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-4 flex-grow">
                  {challenge.description}
                </p>

                {/* Role Badge */}
                <div className="mt-auto">
                  <span className="inline-block bg-teal-700 px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium text-white">
                    {challenge.role}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}