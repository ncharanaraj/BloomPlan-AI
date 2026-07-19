import { Navbar } from '@/components/shared/Navbar'
import { Footer } from '@/components/shared/Footer'
import { Hero } from '@/features/landing/components/Hero'
import { Features } from '@/features/landing/components/Features'
import { HowItWorks } from '@/features/landing/components/HowItWorks'
import { FAQ } from '@/features/landing/components/FAQ'
import { CTA } from '@/features/landing/components/CTA'

export function LandingPage() {
  return (
    <div className="min-h-screen bg-bg">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}
