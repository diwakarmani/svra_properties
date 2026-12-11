import { Suspense } from 'react'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Challenges from '@/components/Challenges'
import PowerfulFeatures from '@/components/PowerfulFeatures'
import Onboarding from '@/components/Onboarding'
import FAQ from '@/components/FAQ'
import Roles from '@/components/Roles'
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
        <Roles />
        <Onboarding />
        <FAQ />
        <CTA />
        <Footer />
        {/* <Form /> */}
      {/* </Suspense> */}
    </main>
  )
}