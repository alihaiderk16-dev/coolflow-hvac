import { Zap, BadgeDollarSign, ShieldCheck, Wrench, BadgeCheck, Phone } from 'lucide-react'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const features = [
  {
    icon: Zap,
    title: 'Same-Day Response',
    description: "Book before noon, we're there the same day. Guaranteed for all Phoenix metro customers.",
  },
  {
    icon: BadgeDollarSign,
    title: 'Upfront Pricing',
    description: 'You approve the quote before we touch anything. Flat-rate pricing with no hourly surprises ever.',
  },
  {
    icon: ShieldCheck,
    title: 'Licensed & Insured Techs',
    description: 'Every technician is background-checked, NATE-certified, and covered by liability insurance.',
  },
  {
    icon: Wrench,
    title: 'All Brands Serviced',
    description: 'Carrier, Trane, Lennox, Rheem, Goodman. If it cools or heats, we work on it.',
  },
  {
    icon: BadgeCheck,
    title: '30-Day Guarantee',
    description: "Not happy? We come back and fix it free within 30 days. No arguments, no paperwork.",
  },
  {
    icon: Phone,
    title: '24/7 Emergency Line',
    description: 'AC dies at midnight in August? We answer. Always. A real person picks up, no voicemail.',
  },
]

export default function Features() {
  return (
    <section
      id="features"
      className="bg-[#1B2A4A] relative overflow-hidden py-24 md:py-16 sm:py-12"
    >
      <div aria-hidden="true" className="absolute top-0 right-0 w-96 h-96 rounded-full bg-[#FF6B2B]/8 blur-3xl pointer-events-none" />
      <div aria-hidden="true" className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-[#FF6B2B]/5 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <AnimatedSection delay={0} className="text-center mb-16">
          <Badge variant="orange">Why CoolFlow</Badge>
          <h2 className="font-extrabold text-white text-3xl md:text-4xl mt-3 mb-4">
            Every Job Comes With These. Standard.
          </h2>
          <p className="text-white/60 text-lg max-w-xl mx-auto">
            No upsells. No surprises. This is what every CoolFlow customer gets, every time.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => {
            const Icon = feature.icon
            return (
              <AnimatedSection key={feature.title} delay={i * 100}>
                <Card variant="glass-dark" hover padding="lg" className="h-full">
                  <div className="w-11 h-11 rounded-xl bg-[#FF6B2B]/15 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 stroke-[#FF6B2B]" strokeWidth={2} />
                  </div>
                  <h3 className="font-bold text-white text-base mb-2">{feature.title}</h3>
                  <p className="text-white/55 text-sm leading-relaxed">{feature.description}</p>
                </Card>
              </AnimatedSection>
            )
          })}
        </div>
      </div>
    </section>
  )
}