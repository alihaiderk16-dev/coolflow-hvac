'use client'

import { Star } from 'lucide-react'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const STATS = [
  { value: '500+', label: 'Jobs Completed' },
  { value: '4.9★', label: 'Google Rating' },
  { value: '2hrs', label: 'Avg. Emergency Response' },
  { value: '15yrs', label: 'Serving Phoenix' },
]

const REVIEWS = [
  {
    initials: 'ST',
    avatarBg: '#1B2A4A',
    quote: "Marcus and his team were at my door within 2 hours. AC fixed, fair price, no upsell. Will call again every single time.",
    name: 'Sarah T.',
    location: 'Scottsdale, AZ',
  },
  {
    initials: 'JR',
    avatarBg: '#374151',
    quote: "Best HVAC company in Phoenix. Installed our new unit in one day. Neat, professional, honest pricing. Sent their number to everyone on my street.",
    name: 'James R.',
    location: 'Tempe, AZ',
  },
  {
    initials: 'LM',
    avatarBg: '#4B5563',
    quote: "Called at 9pm on a Saturday. Marcus answered and had someone here by 11. Absolute lifesaver. Only HVAC company I'll ever use.",
    name: 'Linda M.',
    location: 'Chandler, AZ',
  },
]

function GoogleIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>
  )
}

export default function SocialProof() {
  return (
    <section id="social-proof" className="bg-white py-24 md:py-16 sm:py-12">
      <div className="max-w-6xl mx-auto px-6">

        <AnimatedSection delay={0} className="text-center mb-16">
          <Badge variant="orange">Social Proof</Badge>
          <h2 className="font-extrabold text-[#1B2A4A] text-3xl md:text-4xl mt-3 mb-4">
            Phoenix Trusts CoolFlow
          </h2>
          <p className="text-[#6B7280] text-lg max-w-xl mx-auto">
            Numbers, stories, and real words from real homeowners.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={100} className="max-w-5xl mx-auto mb-16">
          <div className="grid grid-cols-2 md:grid-cols-4 border border-[#E5E7EB] rounded-2xl overflow-hidden">
            {STATS.map((stat, i) => (
              <div
                key={stat.label}
                className={[
                  'bg-white hover:bg-[#1B2A4A] transition-all duration-300 group',
                  'py-9 px-7 text-center',
                  i < 3 ? 'border-r border-[#E5E7EB]' : '',
                  i < 2 ? 'border-b border-[#E5E7EB] md:border-b-0' : '',
                ].join(' ')}
              >
                <p className="font-extrabold text-[#FF6B2B] text-5xl leading-none mb-2 group-hover:text-[#FF6B2B]">
                  {stat.value}
                </p>
                <p className="font-semibold text-[#6B7280] text-sm group-hover:text-white/60 transition-colors">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </AnimatedSection>

        <AnimatedSection delay={150} className="max-w-5xl mx-auto mb-16">
          <div className="bg-[#1B2A4A] rounded-2xl p-10 md:p-14 relative overflow-hidden">
            <span aria-hidden="true" className="absolute top-4 left-8 text-[#FF6B2B]/8 text-[180px] font-extrabold leading-none pointer-events-none select-none">
              &ldquo;
            </span>
            <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-8 items-center relative z-10">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#FF6B2B] mb-3">
                  Case Study — Emergency Repair
                </p>
                <p className="text-white/90 text-lg leading-relaxed">
                  {"Sarah's AC failed on a Friday at 8pm during a Phoenix heatwave — "}
                  <strong className="text-white">112°F outside, two kids at home.</strong>
                  {" She called CoolFlow, Marcus answered immediately, and had a tech on-site within "}
                  <strong className="text-white">90 minutes.</strong>
                  {" Compressor replaced. System running. Family comfortable by 11pm."}
                </p>
              </div>
              <div className="text-center md:text-right flex-shrink-0">
                <span className="font-extrabold text-[#FF6B2B] text-7xl leading-none block">90</span>
                <span className="text-white/60 text-sm font-semibold block mt-1 max-w-[120px] md:ml-auto">
                  Minutes to on-site arrival
                </span>
              </div>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={200} className="max-w-5xl mx-auto mb-8 flex items-center gap-3">
          <h3 className="font-bold text-[#1B2A4A] text-xl">What Homeowners Are Saying</h3>
          <Star className="w-5 h-5 fill-amber-400 stroke-amber-400" />
        </AnimatedSection>

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEWS.map((review, i) => (
            <AnimatedSection key={review.name} delay={i * 150}>
              <Card variant="glass-light" hover padding="lg" className="relative h-full">
                <div className="absolute top-4 right-4 flex items-center gap-1">
                  <GoogleIcon />
                  <span className="text-xs text-[#9CA3AF] font-semibold">Google</span>
                </div>
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <span key={j} className="text-amber-400 text-base">★</span>
                  ))}
                </div>
                <p className="text-[#1A1A1A] text-sm leading-relaxed italic mb-5">
                  "{review.quote}"
                </p>
                <div className="flex items-center gap-3 mt-auto">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-white text-sm flex-shrink-0"
                    style={{ backgroundColor: review.avatarBg }}
                  >
                    {review.initials}
                  </div>
                  <div>
                    <p className="font-bold text-[#1B2A4A] text-sm">{review.name}</p>
                    <p className="text-[#9CA3AF] text-xs">{review.location}</p>
                  </div>
                </div>
              </Card>
            </AnimatedSection>
          ))}
        </div>

      </div>
    </section>
  )
}