"use client";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, scaleUp } from "@/lib/animations";
import { useInView } from "react-intersection-observer";
import { Check, Star, Zap, Building2 } from "lucide-react";
import { useState } from "react";

export default function Pricing() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">(
    "monthly",
  );

  const plans = [
    {
      name: "Starter",
      description:
        "Essential tools for individual property owners to streamline tax and expense tracking.",
      price: billingCycle === "yearly" ? "$39.99" : "$49.99",
      period: billingCycle === "yearly" ? "/year" : "/monthly",
      savings: billingCycle === "yearly" ? "Save 20%" : null,
      features: [
        "1 Property",
        "Basic Expense Tracking",
        "Tax Document Generation",
        "Tenant Portal Access",
        "Email Support",
      ],
      icon: <Star className="w-6 h-6" />,
      gradient: "from-blue-100 to-blue-50",
      buttonText: "Start Free Trial",
      popular: false,
    },
    {
      name: "Professional",
      description:
        "Advanced features for growing property portfolios and small management teams.",
      price: billingCycle === "yearly" ? "$119.99" : "$149.99",
      period: billingCycle === "yearly" ? "/year" : "/monthly",
      savings: billingCycle === "yearly" ? "Save 20%" : null,
      features: [
        "Up to 10 Properties",
        "Advanced Expense Management",
        "Multi-User Access (3)",
        "Rental Agreement Templates",
        "Property Performance Analytics",
        "Priority Email & Chat Support",
      ],
      icon: <Zap className="w-6 h-6" />,
      gradient: "from-green-100 to-green-50",
      buttonText: "Choose Professional",
      popular: true,
    },
    {
      name: "Enterprise",
      description:
        "Comprehensive solution for large-scale property investors and management firms.",
      price: billingCycle === "yearly" ? "$399" : "$499",
      period: billingCycle === "yearly" ? "/year" : "/monthly",
      savings: billingCycle === "yearly" ? "Save 20%" : null,
      features: [
        "Unlimited Properties",
        "Full Tax & Expense Automation",
        "Custom User Roles",
        "Investor Reporting",
        "Dedicated Account Manager",
        "24/7 Phone Support",
        "API Access",
      ],
      icon: <Building2 className="w-6 h-6" />,
      gradient: "from-purple-100 to-purple-50",
      buttonText: "Contact Sales",
      popular: false,
    },
  ];

  return (
    <section ref={ref} id="pricing" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Simple, Transparent Pricing
            {/* <span className="block text-gradient"></span> */}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose the plan that fits your needs
          </p>

          {/* Billing Toggle */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="inline-flex items-center gap-4 mt-8 bg-gray-100 rounded-full p-1"
          >
            <button
              onClick={() => setBillingCycle("monthly")}
              className={`px-6 py-2 rounded-full transition-all ${
                billingCycle === "monthly"
                  ? "bg-white shadow-md text-green-600"
                  : "text-gray-600"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle("yearly")}
              className={`px-6 py-2 rounded-full transition-all ${
                billingCycle === "yearly"
                  ? "bg-white shadow-md text-green-600"
                  : "text-gray-600"
              }`}
            >
              Yearly{" "}
              <span className="text-sm text-green-600 ml-1">(Save 20%)</span>
            </button>
          </motion.div>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid lg:grid-cols-3 gap-8"
        >
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              variants={scaleUp}
              whileHover={{
                y: -15,
                transition: { duration: 0.3 },
              }}
              className={`relative ${plan.popular ? "lg:scale-105 lg:-translate-y-4" : ""}`}
            >
              {/* Popular Badge */}
              {/* {plan.popular && (
                <motion.div
                  initial={{ y: -20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-6 py-2 rounded-full text-sm font-semibold shadow-lg"
                >
                  Most Popular
                </motion.div>
              )} */}

              <div
                className={`relative rounded-2xl border p-8 transition-all duration-300
      ${
        plan.popular ? "border-teal-700 shadow-xl" : "border-gray-200 shadow-md"
      } bg-white`}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-teal-700 text-white text-sm px-4 py-1 rounded-full shadow-md">
                    Most Popular
                  </div>
                )}

                {/* Title */}
                <h2 className="text-2xl font-bold text-black mb-4">{plan.name}</h2>

                {/* Description */}
                <p className="text-gray-600 mb-6">{plan.description}</p>

                {/* Price */}
                <div className="mb-6">
                  <span className="text-4xl font-bold text-black">
                    {plan.price}
                  </span>
                  <span className="text-gray-500 ml-2">{plan.period}</span>
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 text-gray-700"
                    >
                      <Check className="text-teal-600 w-5 h-5 mt-1" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Button */}
                <button
                  className={`w-full py-3 rounded-lg font-medium transition-all duration-300
        ${
          plan.popular
            ? "bg-teal-700 text-white hover:bg-teal-800"
            : "border border-teal-700 text-teal-700 hover:bg-teal-50"
        }`}
                >
                  {plan.buttonText}
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-16 text-center"
        >
          <p className="text-gray-600 mb-8">
            All plans include 14-day free trial. No credit card required.
          </p>
          <div className="flex flex-wrap justify-center gap-8 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-green-500" />
              No setup fees
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-green-500" />
              Cancel anytime
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-green-500" />
              Priority support
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-green-500" />
              256-bit encryption
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
