import { useEffect } from 'react'
import LandingNav from '../components/landing/LandingNav'
import HeroSection from '../components/landing/HeroSection'
import HomeDesignJourneySection from '../components/landing/HomeDesignJourneySection'
import HowItWorksSection from '../components/landing/HowItWorksSection'
import AITransformSection from '../components/landing/AITransformSection'
import ShowcaseSection from '../components/landing/ShowcaseSection'
import VastuSection from '../components/landing/VastuSection'
import TestimonialsSection from '../components/landing/TestimonialsSection'
import CTASection from '../components/landing/CTASection'
import LandingFooter from '../components/landing/LandingFooter'
import ScrollConcreteTruckBar from '../components/landing/ScrollConcreteTruckBar'

export default function LandingPage() {
  useEffect(() => {
    document.title = 'AASHRAY — Your Space. Your Style. Your Dream Home.'
  }, [])

  return (
    <div className="min-h-screen bg-deep-green pb-14">
      <LandingNav />
      <HeroSection />
      <HomeDesignJourneySection />
      <HowItWorksSection />
      <AITransformSection />
      <ShowcaseSection />
      <VastuSection />
      <TestimonialsSection />
      <CTASection />
      <LandingFooter />
      <ScrollConcreteTruckBar />
    </div>
  )
}
