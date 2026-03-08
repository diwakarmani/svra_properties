'use client'
import { motion } from 'framer-motion'
import { fadeInUp, slideInLeft, slideInRight } from '@/lib/animations'
import { Lock, Monitor, LogOut, Mail, LockIcon as LockKey, ArrowRight } from 'lucide-react'
import Link from 'next/link'

export default function SignInPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 flex items-center justify-center p-4">
      <div className="container max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Info */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
          >
            {/* <div className="mb-8">
              <Link href="/" className="text-2xl font-bold text-primary">
                SVRA Properties
              </Link>
            </div> */}

            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Welcome Back
            </h1>
            <p className="text-xl text-gray-600 mb-10">
              Sign in to your SVRA Properties account to access your properties, 
              manage taxes, and track expenses.
            </p>

            {/* Features */}
            <div className="space-y-6 mb-12">
              {[
                {
                  icon: <Lock className="w-6 h-6 text-green-600" />,
                  title: 'Secure Login',
                  description: 'Your account is protected with bank-level security'
                },
                {
                  icon: <Monitor className="w-6 h-6 text-blue-600" />,
                  title: 'Multi-Device Access',
                  description: 'Access your account from any device, anytime'
                },
                {
                  icon: <LogOut className="w-6 h-6 text-purple-600" />,
                  title: 'Session Management',
                  description: 'Automatic logout for enhanced security'
                }
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  initial="hidden"
                  animate="visible"
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-4"
                >
                  <div className="p-3 bg-white rounded-xl shadow-sm">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{feature.title}</h3>
                    <p className="text-gray-600">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-4">
              {['SSL Secure', 'GDPR', 'SOC 2', '256-bit'].map((badge, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 + 0.5 }}
                  className="px-4 py-2 bg-white rounded-lg shadow-sm border border-gray-200"
                >
                  <span className="text-sm text-gray-700">{badge}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column - Form */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
          >
            <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-5">
                Sign In
              </h2>
              <p className="text-gray-600 mb-8">
                Enter your credentials to access your account
              </p>

              <form className="space-y-6">
                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-black mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-black" />
                    <input
                      type="email"
                      placeholder="you@example.com"
                      className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl text-black focus:ring-2 focus:ring-teal-700 focus:border-transparent outline-none transition"
                    />
                  </div>
                </div>  

                {/* Password */}
                <div>
                  <label className="block text-sm font-medium text-black mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <LockKey className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-black" />
                    <input
                      type="password"
                      placeholder="********"
                      className="w-full pl-12 pr-12 py-3 border border-gray-300 rounded-xl text-black focus:ring-2 focus:ring-teal-700 focus:border-transparent outline-none transition"
                    />
                  </div>
                </div>

                {/* Remember Me & Forgot Password */}
                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="rounded border-gray-300" />
                    <span className="text-sm text-gray-700">Remember me for 30 days</span>
                  </label>
                  <a href="#" className="text-sm text-teal-700 hover:text-underline">
                    Forgot password?
                  </a>
                </div>

                {/* Submit Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full bg-gradient-to-r from-primary to-secondary text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2"
                >
                  Sign In
                  <ArrowRight className="w-5 h-5" />
                </motion.button>

                {/* Divider */}
                <div className="relative my-8">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-300"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-4 bg-white text-gray-500">Or continue with</span>
                  </div>
                </div>

                {/* Social Login */}
                <div className="grid grid-cols-2 gap-4">
                  <motion.button
                    whileHover={{ y: -2 }}
                    type="button"
                    className="flex items-center justify-center gap-2 py-3 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                    <span className='text-black'>Google</span>
                  </motion.button>
                  <motion.button
                    whileHover={{ y: -2 }}
                    type="button"
                    className="flex items-center justify-center gap-2 py-3 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors"
                  >
                    <svg className="w-5 h-5" fill="#0078D4" viewBox="0 0 24 24">
                      <path d="M23 12c0-6.075-4.925-11-11-11S1 5.925 1 12c0 5.1 3.47 9.375 8.175 10.575v-7.7H7.25v-2.9h1.925V9.8c0-1.9 1.125-2.95 2.85-2.95.825 0 1.7.15 1.7.15v1.85h-.95c-.95 0-1.25.6-1.25 1.2v1.4h2.1l-.35 2.9h-1.75v7.7C19.53 21.375 23 17.1 23 12z"/>
                    </svg>
                    <span className='text-black'>Microsoft</span>
                  </motion.button>
                </div>

                {/* Sign Up Link */}
                <p className="text-center text-gray-600">
                  Don't have an account?{' '}
                  <Link href="/signup" className="text-primary font-semibold hover:text-secondary">
                    Sign up here
                  </Link>
                </p>
              </form>
            </div>

            {/* Footer Note */}
            <p className="mt-8 text-center text-gray-500 text-sm">
              By signing in, you agree to our{' '}
              <a href="#" className="text-primary">Terms of Service</a> and{' '}
              <a href="#" className="text-primary">Privacy Policy</a>
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  )
}