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

const DOT_COLS = 14
const DOT_ROWS = 16

export default function Hero({ onBookingClick }: HeroProps) {
  return (
    <section className="relative min-h-screen overflow-hidden" style={{ paddingTop: '64px' }}>
      {/* ── SVG Background ───────────────────────────────────────── */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Base fill */}
        <rect width="1440" height="900" fill="#1B2A4A" />

        {/* Dot grid — left half */}
        {Array.from({ length: DOT_ROWS }).map((_, row) =>
          Array.from({ length: DOT_COLS }).map((_, col) => (
            <circle
              key={`dot-${row}-${col}`}
              cx={col * 32 + 24}
              cy={row * 32 + 24}
              r={1}
              fill="white"
              fillOpacity={0.04}
            />
          )),
        )}

        {/* Large radial glow — top-right */}
        <defs>
          <radialGradient id="glowGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FF6B2B" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#FF6B2B" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="1150" cy="140" r="400" fill="url(#glowGrad)" />

        {/* House outline — centered-right, subtle */}
        {/* Roof triangle */}
        <polygon
          points="950,340 1100,220 1250,340"
          fill="#243659"
          stroke="none"
        />
        {/* Walls */}
        <rect x="970" y="340" width="260" height="200" fill="#243659" />
        {/* Door */}
        <rect x="1055" y="430" width="60" height="110" fill="#1B2A4A" />

        {/* AC unit — bottom-right */}
        <rect x="1240" y="680" width="120" height="70" rx="6" fill="#243659" />
        <rect x="1250" y="690" width="100" height="50" rx="4" fill="#1B2A4A" />
        {/* AC vent lines */}
        {[0, 1, 2, 3, 4].map((i) => (
          <rect
            key={`vent-${i}`}
            x={1258 + i * 18}
            y="700"
            width="8"
            height="30"
            rx="2"
            fill="#243659"
          />
        ))}

        {/* Air flow curves from AC */}
        <g stroke="#FF6B2B" strokeOpacity="0.15" strokeWidth="1.5" fill="none">
          <path d="M 1300 680 Q 1220 600 1100 560" />
          <path d="M 1290 672 Q 1190 580 1060 550" />
          <path d="M 1280 665 Q 1160 565 1020 545" />
          <path d="M 1270 658 Q 1130 545 980 540" />
          <path d="M 1310 678 Q 1250 610 1150 575" />
          <path d="M 1320 685 Q 1280 630 1200 600" />
          <path d="M 1260 652 Q 1100 530 940 530" />
        </g>
      </svg>

      {/* ── Overlay gradient ─────────────────────────────────────── */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#111D35]/90 via-[#1B2A4A]/80 to-[#1B2A4A]/70" />

      {/* ── Main content ─────────────────────────────────────────── */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen text-center px-6 pt-16 pb-32">

        {/* 1. Badge */}
        <AnimatedSection delay={0} className="mb-6">
          <Badge variant="orange" className="border-2 border-[#FF6B2B] bg-[#FF6B2B]/20 text-white">
            Phoenix&apos;s #1 HVAC Service — Since 2009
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
            From emergency repairs to full installations — Marcus Delgado and the CoolFlow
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
