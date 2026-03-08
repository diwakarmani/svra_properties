import { Suspense } from 'react'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Challenges from '@/components/Challenges'
import PowerfulFeatures from '@/components/PowerfulFeatures'
import Onboarding from '@/components/Onboarding'
import Pricing from '@/components/Pricing'
import Testimonials from '@/components/Testimonials'
import CTA from '@/components/CTA'
import Footer from '@/components/Footer'
import Form from '@/components/Form'
// import LoadingSpinner from '@/components/LoadingSpinner'

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* <Suspense fallback={<LoadingSpinner />}> */}
        {/* <Navbar /> */}
        <Hero />
        <Challenges />
        <PowerfulFeatures />
        <Onboarding />
        <Pricing />
        <Testimonials />
        <CTA />
        <Footer />
        {/* <Form /> */}
      {/* </Suspense> */}
    </main>
  )
}