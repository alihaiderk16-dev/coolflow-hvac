import AnimatedSection from '@/components/ui/AnimatedSection'
import { Button } from '@/components/ui/button'

interface CTABannerProps {
  onBookingClick: () => void
}

export default function CTABanner({ onBookingClick }: CTABannerProps) {
  return (
    <section
      id="cta-banner"
      className="relative overflow-hidden bg-gradient-to-br from-[#FF6B2B] to-[#FF8C55] py-24 md:py-20 sm:py-16"
    >
      <div aria-hidden="true" className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-white/[0.07] pointer-events-none" />
      <div aria-hidden="true" className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-white/[0.07] pointer-events-none" />
      <div aria-hidden="true" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-white/[0.04] pointer-events-none" />

      <div className="relative z-10 text-center max-w-3xl mx-auto px-6">
        <AnimatedSection delay={0}>
          <h2 className="font-extrabold text-white leading-tight text-3xl md:text-5xl mb-4">
            Ready to Book Your Free Inspection?
          </h2>
        </AnimatedSection>

        <AnimatedSection delay={150}>
          <p className="text-white/85 text-lg md:text-xl max-w-xl mx-auto mb-10">
            Serving Phoenix, Scottsdale, Tempe, Chandler and surrounding areas.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={250}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="white" size="lg" onClick={onBookingClick}>
              Book a Free Inspection
            </Button>
            <a href="tel:6025550194">
              <Button
                variant="outline"
                size="lg"
                className="border-white/60 text-white hover:bg-white/10 hover:border-white"
              >
                (602) 555-0194
              </Button>
            </a>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}