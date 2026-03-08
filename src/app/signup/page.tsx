"use client";
import { motion } from "framer-motion";
import { fadeInUp, slideInLeft, slideInRight } from "@/lib/animations";
import {
  Users,
  Shield,
  Zap,
  User,
  Building,
  Briefcase,
  Mail,
  Phone,
  Lock,
  Check,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import Navbar from "@/components/Navbar";

export default function SignUpPage() {
  // const [selectedRole, setSelectedRole] = useState("Owner");

  const [showPassword, setShowPassword] = useState(false);
  const [selectedRole, setSelectedRole] = useState("Owner");
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const [checkbox, setCheckbox] = useState(false);

  const roles = [
    { id: "Owner", label: "Owner", icon: <User className="w-6 h-6" /> },
    {
      id: "Manager/Tenant",
      label: "Manager/Tenant",
      icon: <Building className="w-6 h-6" />,
    },
    {
      id: "Investor/Banker",
      label: "Investor/Banker",
      icon: <Briefcase className="w-6 h-6" />,
    },
  ];

  const features = [
    {
      icon: <Users className="w-6 h-6" color="teal" />,
      title: "Multi-Role Support",
      description: "Sign up as an owner, manager, tenant, investor, or banker",
    },
    {
      icon: <Shield className="w-6 h-6" color="teal" />,
      title: "Secure & Compliant",
      description: "Bank-level security with encrypted data protection",
    },
    {
      icon: <Zap className="w-6 h-6" color="teal" />,
      title: "Quick Setup",
      description: "Get up and running in minutes with our simple onboarding",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 flex items-center justify-center p-4">
      <div className="container max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-start md:mt-10">
          {/* Left Column - Info */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            // className='bg-red-500 '
          >
            {/* <div className="mb-8">
              <Link href="/" className="text-2xl font-bold text-primary">
                SVRA Properties
              </Link>
            </div> */}

            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Get Started with
              <span className="block text-gradient">SVRA Properties</span>
            </h1>
            <p className="text-xl text-gray-600 mb-10">
              Choose your role and create an account to start managing your
              properties efficiently.
            </p>

            {/* Features */}
            <div className="space-y-6 mb-12">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  initial="hidden"
                  animate="visible"
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-4"
                >
                  <div className="p-3 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-xl">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Stats */}
            {/* <div className="grid grid-cols-3 gap-4">
              {[
                { value: '99.9%', label: 'Uptime' },
                { value: '5,000+', label: 'Users' },
                { value: '4.9/5', label: 'Rating' },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 + 0.5 }}
                  className="text-center p-4 bg-white rounded-xl shadow-sm border border-gray-200"
                >
                  <div className="text-2xl font-bold text-primary">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </motion.div>
              ))}
            </div> */}
          </motion.div>

          {/* Right Column - Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="bg-white rounded-3xl shadow-2xl p-4 md:p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Create Account
            </h2>
            <p className="text-gray-600 mb-8">
              Select your role to get started
            </p>

            <form className="space-y-6">
              {/* Role Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Select Role
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-1">
                  {roles.map((role) => (
                    <motion.button
                      key={role.id}
                      type="button"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedRole(role.id)}
                      className={`py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                        selectedRole === role.id
                          ? "bg-teal-700 text-white"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      {role.label}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Name Fields */}
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    First Name
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Users className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="text"
                      placeholder="John"
                      className="pl-10 w-full text-black px-4 py-3 border border-gray-300 rounded-lg focus:border-teal-700 transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Last Name
                  </label>
                  <input
                    type="text"
                    placeholder="Doe"
                    className="w-full px-4 text-black py-3 border border-gray-300 rounded-lg focus:border-teal-700 transition-colors"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    className="pl-10 w-full text-black px-4 py-3 border border-gray-300 rounded-lg focus:border-teal-700 transition-colors"
                  />
                </div>
              </div>

              {/* Phone Number */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Phone className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    className="pl-10 w-full text-black px-4 py-3 border border-gray-300 rounded-lg focus:border-teal-700 transition-colors"
                  />
                </div>
              </div>

              {/* Company Name (Optional) */}

              {selectedRole !== "Manager/Tenant" && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <span>Company Name</span>
                    <span className="text-gray-500 text-sm ml-1">
                      (Optional)
                    </span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Building className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="text"
                      placeholder="Your Company"
                      className="pl-10 text-black w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-teal-700 transition-colors"
                    />
                  </div>
                </div>
              )}

              {selectedRole === "Owner" && (
                <div className="flex items-start">
                  <button
                    type="button"
                    onClick={() => setCheckbox(!checkbox)}
                    className="relative inline-flex items-start mt-1"
                  >
                    <div
                      className={`w-5 h-5 border rounded flex p-1 items-center justify-center transition-colors ${
                        checkbox
                          ? "bg-teal-600 border-teal-600"
                          : "border-gray-300"
                      }`}
                    >
                      {checkbox && <Check className="w-3 h-3 text-white" />}
                    </div>
                  </button>
                  <span className="ml-2 text-sm text-gray-700 p-1">
                    Are your owner of the Property?
                    {/* <Link href="/privacy" className="text-blue-600 hover:text-blue-700">
                Privacy Policy
              </Link> */}
                  </span>
                </div>
              )}

              {/* Password Fields */}
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Lock className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      className="pl-10 w-full px-4 py-3 text-black border border-gray-300 rounded-lg focus:border-teal-700 transition-colors"
                    />
                  </div>
                  <p className="mt-1 text-sm text-gray-500">
                    At least 8 characters
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Lock className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      className="pl-10 w-full px-4 py-3 border text-black border-gray-300 rounded-lg focus:border-teal-700 transition-colors"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center"
                    >
                      {/* {showPassword ? (
                            <FiEyeOff className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                          ) : (
                            <FiEye className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                          )} */}
                    </button>
                  </div>
                </div>
              </div>

              {/* Terms Agreement */}
              <div className="flex items-start">
                <button
                  type="button"
                  onClick={() => setAgreeToTerms(!agreeToTerms)}
                  className="relative inline-flex items-start mt-1"
                >
                  <div
                    className={`w-5 h-5 border rounded flex items-center justify-center transition-colors ${
                      agreeToTerms
                        ? "bg-blue-600 border-blue-600"
                        : "border-gray-300"
                    }`}
                  >
                    {agreeToTerms && <Check className="w-3 h-3 text-white" />}
                  </div>
                </button>
                <span className="ml-2 text-sm text-gray-700 p-1">
                  I agree to the{" "}
                  <Link
                    href="/terms"
                    className="text-blue-600 hover:text-blue-700"
                  >
                    Terms of Service
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="/privacy"
                    className="text-blue-600 hover:text-blue-700"
                  >
                    Privacy Policy
                  </Link>
                </span>
              </div>

              {/* Create Account Button */}
              <motion.button
                type="submit"
                className="w-full bg-teal-700  text-white font-semibold py-3 px-4 rounded-lg hover:teal-600 cursor-pointer transition-all duration-300"
              >
                Create Account
              </motion.button>

              {/* Sign In Link */}
              <p className="text-center text-gray-600">
                Already have an account?{" "}
                <Link
                  href="/signin"
                  className="text-teal-700 hover:underline font-semibold"
                >
                  Sign in here
                </Link>
              </p>
            </form>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
    // </div>
  );
}
