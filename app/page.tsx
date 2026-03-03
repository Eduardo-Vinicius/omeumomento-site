import { HeroSection } from "@/components/home/hero-section"
import { HighlightsSection } from "@/components/home/highlights-section"
import { WhySection } from "@/components/home/why-section"
import { PricingSection } from "@/components/home/pricing-section"
import { CTASection } from "@/components/home/cta-section"

export default function Home() {
  return (
    <>
      <HeroSection />
      <HighlightsSection />
      <WhySection />
      <PricingSection />
      <CTASection />
    </>
  )
}
