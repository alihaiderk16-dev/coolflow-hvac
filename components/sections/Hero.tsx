'use client'

import AnimatedSection from '@/components/ui/AnimatedSection'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  ChevronDown,
  PhoneCall,
  CheckCircle2,
  ShieldCheck,
  Zap,
  Users,
  Star,
} from 'lucide-react'

interface HeroProps {
  onBookingClick: () => void
}

export default function Hero({ onBookingClick }: HeroProps) {
  return (
    <section className="relative min-h-screen overflow-hidden" style={{ paddingTop: '64px' }}>

      {/* ── Image Background ───────────────────────────────────────── */}
      <div
        className="absolute inset-0 w-full h-full"
        style={{
          backgroundImage: `url('/Hero pic.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      {/* ── Overlay gradient ─────────────────────────────────────── */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#111D35]/85 via-[#1B2A4A]/75 to-[#1B2A4A]/65" />

      {/* ── Main content ─────────────────────────────────────────── */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen text-center px-6 pt-16 pb-32">

        {/* 1. Badge */}
        <AnimatedSection delay={0} className="mb-6">
          <Badge variant="orange" className="border-2 border-[#FF6B2B] bg-[#FF6B2B]/20 text-white">
            Phoenix&apos;s #1 HVAC Service. Since 2009
          </Badge>
        </AnimatedSection>

        {/* 2. Headline */}
        <AnimatedSection delay={150}>
          <h1 className="font-extrabold text-white leading-tight mb-6 text-4xl md:text-6xl lg:text-7xl text-balance">
            Same-Day HVAC<br />
            <span className="text-[#FF6B2B]">Service You Can Trust</span>
          </h1>
        </AnimatedSection>

        {/* 3. Sub-copy */}
        <AnimatedSection delay={250}>
          <p className="text-white/70 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed text-pretty">
            From emergency repairs to full installations. Marcus Delgado and the CoolFlow
            team have kept Phoenix families comfortable since 2009. Licensed. Insured.
            Always on time.
          </p>
        </AnimatedSection>

        {/* 4. CTA buttons */}
        <AnimatedSection delay={350}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
            <Button variant="primary" size="lg" onClick={onBookingClick}>
              Book a Free Inspection
            </Button>
            <a href="tel:6025550194">
              <Button variant="white" size="lg" icon={<PhoneCall className="w-5 h-5" />}>
                (602) 555-0194
              </Button>
            </a>
          </div>
        </AnimatedSection>

        {/* 5. Trust note */}
        <AnimatedSection delay={450}>
          <p className="text-white/40 text-sm flex items-center justify-center gap-2">
            <CheckCircle2 className="w-4 h-4" strokeWidth={2} />
            No commitment &middot; 100% free &middot; 30-min inspection
          </p>
        </AnimatedSection>
      </div>

      {/* ── Trust badges strip ───────────────────────────────────── */}
      <div className="absolute bottom-0 left-0 right-0 bg-white/5 backdrop-blur-sm border-t border-white/10 py-4 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: ShieldCheck, label: 'Licensed & Insured' },
            { icon: Zap,         label: 'Same-Day Service'  },
            { icon: Users,       label: '500+ Customers'    },
            { icon: Star,        label: '15 Years Experience' },
          ].map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-2 justify-center md:justify-start"
            >
              <Icon className="w-4 h-4 text-[#FF6B2B] shrink-0" strokeWidth={2} />
              <span className="text-white text-sm font-semibold">{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Scroll indicator ─────────────────────────────────────── */}
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/30 text-xs font-medium pointer-events-none">
        <ChevronDown className="w-5 h-5 animate-bounce" strokeWidth={1.5} />
        <span>Scroll to explore</span>
      </div>

    </section>
  )
}