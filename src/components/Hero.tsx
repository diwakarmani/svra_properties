"use client";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations"; // ✅ removed unused slideInRight
import { CircleCheck, MoveRight, Play } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-50 to-white">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>

      <div className="container mx-auto px-6 py-20 flex justify-center">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center text-center md:max-w-4xl" // ✅ fixed custom width
        >
          <motion.h1
            variants={fadeInUp}
            className="text-5xl md:text-6xl font-bold text-gray-900 mb-6"
          >
            Simplify Property
            <span className="block text-primary mt-1">Management</span>
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="text-xl text-gray-600 mb-8 leading-relaxed"
          >
            A comprehensive platform for property owners, managers, tenants, and
            investors to manage properties, expenses, claims, and rental
            agreements with ease.
          </motion.p>

          {/* Features Grid */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10"
          >
            {[
              {
                title: "Multi-Role Access",
                desc: "Owner, Manager, Tenant, Investor roles",
              },
              // {
              //   title: "Tax Compliance",
              //   desc: "Automated tax calculations and filing",
              // },
              {
                title: "Real-Time Analytics",
                desc: "Property performance insights",
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className="bg-white p-6 rounded-xl shadow-lg border border-gray-100"
              >
                <div className="flex items-start gap-2">
                  {" "}
                  {/* ✅ fixed flex layout */}
                  <CircleCheck className="text-teal-600 flex-shrink-0" />{" "}
                  {/* ✅ valid Tailwind color */}
                  <h3 className="font-semibold text-lg text-black">
                    {feature.title}
                  </h3>
                </div>
                <div className="text-left text-gray-600 text-sm mt-2">
                  {feature.desc}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            // initial={{ opacity: 0, y: 20 }}
            // animate={{ opacity: 1, y: 0 }}
            // transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 mb-10 md:mb-12"
          >
            <Link href={"/signup"} className="w-full sm:w-auto">
              <motion.button
                className="flex justify-center items-center w-full px-6 py-4 bg-teal-700 backdrop-blur-sm text-white font-semibold rounded-lg hover:bg-teal-600 transition-all duration-300 cursor-pointer"
              >
                <div className="text-sm mr-2">Get Started Free</div>
                <MoveRight className="group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </Link>

            <Link href={"/signin"} className="w-full sm:w-auto">
              <motion.button
                className="w-full text-sm px-8 py-4 bg-white/80 backdrop-blur-sm text-teal-700 font-semibold rounded-lg border border-teal-700  hover:bg-teal-700 hover:text-white transition-all duration-300 cursor-pointer"
              >
                Watch Demo
              </motion.button>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
