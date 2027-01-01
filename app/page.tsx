import { vehicleOptions } from '@/lib/data'
import { AboutSection } from '@/components/about-section'
import { BrandStrip } from '@/components/brand-strip'
import { CategoryGrid } from '@/components/category-grid'
import { ContactSection } from '@/components/contact-section'
import { FeaturedProducts } from '@/components/featured-products'
import { Hero } from '@/components/hero'
import { VehicleFinder } from '@/components/vehicle-finder'
import { WhatsAppCta } from '@/components/whatsapp-cta'
import { WhyUs } from '@/components/why-us'

export default function HomePage() {
  return (
    <>
      <Hero />
      <VehicleFinder options={vehicleOptions} initialYear={new Date().getUTCFullYear()} />
      <CategoryGrid />
      <BrandStrip />
      <FeaturedProducts />
      <AboutSection />
      <WhyUs />
      <WhatsAppCta />
      <ContactSection />
    </>
  )
}
