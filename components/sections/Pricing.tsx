'use client'

import { Check, X } from 'lucide-react'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

interface PricingProps {
  onBookingClick: () => void
}

const basicFeatures = [
  { label: 'Single unit inspection',    included: true },
  { label: 'Filter replacement check',  included: true },
  { label: 'Thermostat calibration',    included: true },
  { label: 'Basic performance report',  included: true },
  { label: 'Priority scheduling',       included: false },
  { label: 'Parts discount',            included: false },
  { label: 'Emergency coverage',        included: false },
]

const comfortFeatures = [
  { label: '2 seasonal tune-ups per year',  included: true },
  { label: 'Filter replacements included',  included: true },
  { label: 'Thermostat calibration',        included: true },
  { label: 'Priority next-day scheduling',  included: true },
  { label: '10% discount on all parts',     included: true },
  { label: 'Free service call visits',      included: true },
  { label: 'After-hours emergency',         included: false },
]

const eliteFeatures = [
  { label: '4 seasonal tune-ups per year',   included: true },
  { label: 'Unlimited filter replacements',  included: true },
  { label: 'Smart thermostat check',         included: true },
  { label: 'Priority same-day scheduling',   included: true },
  { label: '20% off all parts & labor',      included: true },
  { label: 'Free service call visits',       included: true },
  { label: '24/7 emergency after-hours',     included: true },
]

function FeatureRow({
  label,
  included,
  dark = false,
}: {
  label: string
  included: boolean
  dark?: boolean
}) {
  return (
    <li className="flex items-center gap-3 text-sm">
      {included ? (
        <span className={`flex items-center justify-center w-5 h-5 rounded-full flex-shrink-0 ${dark ? 'bg-[#FF6B2B]/20' : 'bg-green-100'}`}>
          <Check className={`w-3 h-3 ${dark ? 'text-[#FF6B2B]' : 'text-green-600'}`} strokeWidth={2.5} />
        </span>
      ) : (
        <span className={`flex items-center justify-center w-5 h-5 rounded-full flex-shrink-0 ${dark ? 'bg-white/10' : 'bg-[#F1F5F9]'}`}>
          <X className={`w-3 h-3 ${dark ? 'text-white/30' : 'text-[#9CA3AF]'}`} strokeWidth={2.5} />
        </span>
      )}
      <span className={
        included
          ? dark ? 'text-white/85' : 'text-[#1A1A1A]'
          : dark ? 'text-white/30 line-through' : 'text-[#9CA3AF] line-through'
      }>
        {label}
      </span>
    </li>
  )
}

export default function Pricing({ onBookingClick }: PricingProps) {
  return (
    <section id="pricing" className="bg-white section-padding">
      <div className="container-base">

        {/* Header */}
        <AnimatedSection animation="fade-up" delay={0} className="text-center mb-16">
          <Badge variant="orange">Pricing Plans</Badge>
          <h2 className="font-extrabold text-[#1B2A4A] text-3xl md:text-4xl mt-3 mb-4 text-balance">
            Simple, Honest Pricing
          </h2>
          <p className="text-[#6B7280] text-lg max-w-xl mx-auto text-pretty">
            No hidden fees. No surprise charges. Just fair HVAC service with plans that fit any homeowner.
          </p>
        </AnimatedSection>

        {/* Cards grid */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 items-start">

          {/* Card 1 — Basic Tune-Up */}
          <AnimatedSection animation="fade-up" delay={100}>
            <Card variant="default" hover padding="lg" className="relative">
              <p className="text-xs font-bold uppercase tracking-widest text-[#6B7280] mb-3">
                Basic Tune-Up
              </p>
              <div className="flex items-baseline gap-1 mb-1">
                <span className="font-extrabold text-[#1B2A4A] text-5xl">$89</span>
                <span className="text-[#6B7280] text-lg">one-time</span>
              </div>
              <p className="text-[#6B7280] text-sm italic mb-6">Per visit</p>
              <div className="border-t border-[#E5E7EB] mb-6" />
              <ul className="flex flex-col gap-3 mb-8">
                {basicFeatures.map((f) => (
                  <FeatureRow key={f.label} label={f.label} included={f.included} />
                ))}
              </ul>
              <Button variant="outline" size="md" fullWidth onClick={onBookingClick}>
                Book This Plan
              </Button>
            </Card>
          </AnimatedSection>

          {/* Card 2 — Comfort Plan (Popular) */}
          <AnimatedSection animation="fade-up" delay={200}>
            <div className="relative md:scale-105 md:z-10">
              <Card variant="navy" hover padding="lg" className="relative">
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#FF6B2B] text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wide whitespace-nowrap">
                  Most Popular
                </span>
                <p className="text-xs font-bold uppercase tracking-widest text-white/60 mb-3">
                  Comfort Plan
                </p>
                <div className="flex items-baseline gap-1 mb-1">
                  <span className="font-extrabold text-white text-5xl">$29</span>
                  <span className="text-white/60 text-lg">/mo</span>
                </div>
                <p className="text-white/50 text-sm italic mb-6">Billed annually at $348</p>
                <div className="border-t border-white/15 mb-6" />
                <ul className="flex flex-col gap-3 mb-8">
                  {comfortFeatures.map((f) => (
                    <FeatureRow key={f.label} label={f.label} included={f.included} dark />
                  ))}
                </ul>
                <Button variant="primary" size="md" fullWidth onClick={onBookingClick}>
                  Book a Free Inspection
                </Button>
              </Card>
            </div>
          </AnimatedSection>

          {/* Card 3 — Elite Plan */}
          <AnimatedSection animation="fade-up" delay={300}>
            <Card variant="default" hover padding="lg" className="relative">
              <p className="text-xs font-bold uppercase tracking-widest text-[#6B7280] mb-3">
                Elite Plan
              </p>
              <div className="flex items-baseline gap-1 mb-1">
                <span className="font-extrabold text-[#1B2A4A] text-5xl">$49</span>
                <span className="text-[#6B7280] text-lg">/mo</span>
              </div>
              <p className="text-[#6B7280] text-sm italic mb-6">Billed annually at $588</p>
              <div className="border-t border-[#E5E7EB] mb-6" />
              <ul className="flex flex-col gap-3 mb-8">
                {eliteFeatures.map((f) => (
                  <FeatureRow key={f.label} label={f.label} included={f.included} />
                ))}
              </ul>
              <Button variant="navy" size="md" fullWidth onClick={onBookingClick}>
                Book a Free Inspection
              </Button>
            </Card>
          </AnimatedSection>
        </div>

        {/* Below cards */}
        <AnimatedSection animation="fade-up" delay={400} className="mt-12">
          <div className="bg-[#F8F9FA] rounded-2xl p-6 text-center mb-4">
            <p className="text-[#6B7280] text-sm">
              All plans include our 30-day workmanship guarantee. Cancel anytime. No contracts on monthly billing.
            </p>
          </div>
          <p className="text-center text-[#6B7280] text-sm">
            Need a one-time repair or installation? Pricing starts at $89.{' '}
            <button
              onClick={onBookingClick}
              className="text-[#FF6B2B] font-bold hover:underline"
            >
              Book your free inspection &rarr;
            </button>
          </p>
        </AnimatedSection>

      </div>
    </section>
  )
}
