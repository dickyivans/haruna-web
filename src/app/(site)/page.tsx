import { HeroSection } from "@/components/home/hero-section"
import { AboutSection } from "@/components/home/about-section"
import { GallerySection } from "@/components/home/gallery-section"
import { MenuSection } from "@/components/home/menu-section"
import { SpaceSection } from "@/components/home/space-section"
import { FacilitiesSection } from "@/components/home/facilities-section"
import { TestimonialSection } from "@/components/home/testimonial-section"
import { FranchiseSection } from "@/components/home/franchise-section"
import { CtaSection } from "@/components/home/cta-section"

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <GallerySection />
      <MenuSection />
      <SpaceSection />
      <FacilitiesSection />
      <TestimonialSection />
      <FranchiseSection />
      <CtaSection />
    </>
  )
}
