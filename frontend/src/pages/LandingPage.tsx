import { useEffect } from 'react'
import LandingNav from '../components/landing/LandingNav'
import HeroSection from '../components/landing/HeroSection'
import Scroll3DTruckSection from '../components/landing/Scroll3DTruckSection'
import EditorialManifestoSection from '../components/landing/EditorialManifestoSection'
import ArchitecturalGesturesSection from '../components/landing/ArchitecturalGesturesSection'
import InteractiveSpacesSection from '../components/landing/InteractiveSpacesSection'
import HowItWorksSection from '../components/landing/HowItWorksSection'
import VastuSection from '../components/landing/VastuSection'
import TestimonialsSection from '../components/landing/TestimonialsSection'
import CTASection from '../components/landing/CTASection'
import LandingFooter from '../components/landing/LandingFooter'

export default function LandingPage() {
  useEffect(() => {
    document.title = 'AASHRAY — Your Space. Your Style. Your Dream Home.'
  }, [])

  return (
    <div className="min-h-screen bg-deep-green">
      <LandingNav />
      <HeroSection />
      <Scroll3DTruckSection />
      <EditorialManifestoSection />
      <ArchitecturalGesturesSection />
      <InteractiveSpacesSection />
      <HowItWorksSection />
      <VastuSection />
      <TestimonialsSection />
      <CTASection />
      <LandingFooter />
    </div>
  )
}
