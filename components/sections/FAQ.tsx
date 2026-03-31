'use client'

import { useState } from 'react'
import { ChevronDown, PhoneCall } from 'lucide-react'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

const faqs = [
  {
    q: 'How much will my repair cost?',
    a: 'Every job is different, which is why we always inspect before we quote — and that inspection is 100% free. Once we know what\'s wrong, we give you a flat price before we touch anything. No hourly surprises, no hidden call-out fees. You approve the number, then we start.',
  },
  {
    q: "Who's actually showing up to my home?",
    a: "Every CoolFlow technician is background-checked, NATE-certified, and covered by our liability insurance. You'll get a text with your tech's name and photo before they arrive. Marcus personally trains every technician — the same standards he built the business on in 2009.",
  },
  {
    q: "Are you going to try and sell me a new unit I don't need?",
    a: "No. We fix what needs fixing. If your unit is repairable, we repair it. We only recommend a replacement when repair costs would exceed 50% of a new unit's price — and we'll show you the numbers so you can decide yourself. No pressure, ever.",
  },
  {
    q: 'My AC is struggling but still running. Can I wait?',
    a: 'You can — but a struggling unit is working twice as hard, which means higher electricity bills today and a full breakdown soon. A $90 tune-up now often prevents a $1,200 repair in August. The inspection is free. There\'s no reason to wait.',
  },
  {
    q: "What's the catch with the free inspection?",
    a: "There is no catch. We inspect your unit, tell you exactly what we find, and give you a written quote. If you don't want to proceed, you pay nothing and we leave. We'd rather earn your trust on a free visit than lose it on a pushy sales call.",
  },
  {
    q: 'How fast can you actually get here?',
    a: "Book before noon and we'll be there the same day — that's our standard. For emergencies, we run a 24/7 line and aim to be on-site within 2 hours across Phoenix, Scottsdale, Tempe and Chandler. We don't leave you sweating.",
  },
  {
    q: "I've been burned by HVAC companies before. Why is CoolFlow different?",
    a: "Because Marcus built this business on word-of-mouth in Phoenix — which only works if people actually trust you. Every job comes with a 30-day workmanship guarantee. If anything we touched stops working within 30 days, we come back and fix it at zero cost. No arguments, no paperwork.",
  },
  {
    q: "I'm not sure if you cover my area.",
    a: 'We service Phoenix, Scottsdale, Tempe, Chandler, Mesa, Gilbert and surrounding areas. If you\'re within 30 miles of central Phoenix, we\'ve got you. Still not sure? Call (602) 555-0194 and we\'ll confirm in 30 seconds.',
  },
]

interface FAQProps {
  onBookingClick: () => void
}

export default function FAQ({ onBookingClick }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i)

  return (
    <section id="faq" className="bg-[#F8F9FA] py-24 md:py-16 sm:py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-16 items-start">

          {/* Left sidebar */}
          <div className="lg:sticky lg:top-24">
            <AnimatedSection delay={0}>
              <Badge variant="orange">FAQ</Badge>
              <h2 className="font-extrabold text-[#1B2A4A] text-3xl md:text-4xl mt-3 mb-4 text-balance">
                Got Questions? Good.
              </h2>
              <p className="text-[#6B7280] text-lg mb-8">
                Real answers — no fluff, no runaround.
              </p>
            </AnimatedSection>

            <div className="mt-2 bg-[#1B2A4A] rounded-2xl p-8">
              <h4 className="font-bold text-white text-lg mb-2">Still not sure?</h4>
              <p className="text-white/60 text-sm leading-relaxed mb-6">
                Book your free inspection. You approve every quote before we touch anything.
              </p>
              <Button variant="primary" fullWidth size="md" onClick={onBookingClick}>
                Book a Free Inspection
              </Button>
              <p className="text-center mt-4 text-white/50 text-sm">
                Or call:{' '}
                <a
                  href="tel:6025550194"
                  className="text-white/80 font-bold hover:text-white transition-colors"
                >
                  (602) 555-0194
                </a>
              </p>
              <p className="text-center mt-2 text-white/35 text-xs">
                Avg. response: under 3 minutes
              </p>
            </div>
          </div>

          {/* Right accordion */}
          <div>
            <AnimatedSection delay={150}>
              <div className="divide-y divide-[#E5E7EB]">
                {faqs.map((item, i) => {
                  const isOpen = openIndex === i
                  return (
                    <div key={i} className="border-b border-[#E5E7EB]">
                      <button
                        onClick={() => toggle(i)}
                        aria-expanded={isOpen}
                        className="flex items-center justify-between gap-4 py-5 text-left w-full bg-transparent border-none cursor-pointer group"
                      >
                        <span
                          className={[
                            'font-bold text-base leading-snug flex-1 transition-colors duration-200',
                            isOpen
                              ? 'text-[#FF6B2B]'
                              : 'text-[#1B2A4A] group-hover:text-[#FF6B2B]',
                          ].join(' ')}
                        >
                          {item.q}
                        </span>
                        <span
                          className={[
                            'w-7 h-7 flex-shrink-0 rounded-lg flex items-center justify-center transition-all duration-300',
                            isOpen
                              ? 'bg-[#FF6B2B] rotate-180'
                              : 'bg-[#E5E7EB]',
                          ].join(' ')}
                        >
                          <ChevronDown
                            className="w-4 h-4 transition-colors duration-200"
                            style={{ stroke: isOpen ? 'white' : '#64748b' }}
                          />
                        </span>
                      </button>
                      <div
                        className="overflow-hidden transition-all duration-[400ms]"
                        style={{
                          maxHeight: isOpen ? '24rem' : '0',
                          opacity: isOpen ? 1 : 0,
                          paddingBottom: isOpen ? '1.25rem' : '0',
                        }}
                      >
                        <p className="text-[#6B7280] text-sm leading-[1.8]">{item.a}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </AnimatedSection>

            {/* Below accordion CTA */}
            <AnimatedSection delay={300}>
              <div className="mt-8 bg-[#FFF3ED] rounded-2xl p-8 text-center">
                <p className="font-bold text-[#1B2A4A] text-lg mb-6">
                  Still have a question?
                </p>
                <div className="flex items-center justify-center gap-3 flex-wrap">
                  <Button
                    variant="outline"
                    size="md"
                    icon={<PhoneCall className="w-4 h-4" />}
                    href="tel:6025550194"
                  >
                    (602) 555-0194
                  </Button>
                  <Button variant="primary" size="md" onClick={onBookingClick}>
                    Book a Free Inspection
                  </Button>
                </div>
                <p className="text-[#9CA3AF] text-xs mt-4">
                  Average response time: under 3 minutes.
                </p>
              </div>
            </AnimatedSection>
          </div>

        </div>
      </div>
    </section>
  )
}
