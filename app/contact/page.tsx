'use client'

import { useState } from 'react'
import { PhoneCall, Mail, Clock, MapPin, ArrowLeft } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import BookingModal from '@/components/forms/BookingModal'

const FIELD_CLASS =
  'w-full px-4 py-3 rounded-xl bg-[#F8F9FA] border-2 border-[#E5E7EB] ' +
  'text-[#1A1A1A] text-sm transition-all duration-200 outline-none ' +
  'focus:border-[#FF6B2B] focus:shadow-[0_0_0_3px_rgba(255,107,43,0.12)]'

const LABEL_CLASS =
  'block text-xs font-bold text-[#1B2A4A] uppercase tracking-wider mb-2'

const CONTACT_ITEMS = [
  { icon: PhoneCall, label: 'Phone',        value: '(602) 555-0194' },
  { icon: Mail,      label: 'Email',        value: 'marcus@coolflowhvac.com' },
  { icon: Clock,     label: 'Hours',        value: 'Mon–Sat 7am–8pm · 24/7 Emergency' },
  { icon: MapPin,    label: 'Service Area', value: 'Phoenix & Surrounding Areas' },
]

export default function ContactPage() {
  const [modal, setModal] = useState(false)

  return (
    <>
      <Navbar onBookingClick={() => setModal(true)} />

      <main>
        {/* Hero strip */}
        <section className="bg-[#1B2A4A] pt-32 pb-16 px-6">
          <div className="max-w-7xl mx-auto">
            <a
              href="/"
              className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm font-semibold mb-8 transition-colors group"
            >
              <ArrowLeft
                className="w-4 h-4 group-hover:-translate-x-1 transition-transform"
                aria-hidden="true"
              />
              Back to Home
            </a>

            <Badge variant="glass">Get In Touch</Badge>
            <h1 className="font-extrabold text-white text-4xl md:text-5xl mt-4 mb-3 text-balance">
              Contact Marcus
            </h1>
            <p className="text-white/70 text-lg">
              Same-day response. No runaround.
            </p>
          </div>
        </section>

        {/* Content */}
        <section className="bg-[#F8F9FA] py-20 px-6">
          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">

            {/* Left — form */}
            <div>
              <h3 className="font-bold text-[#1B2A4A] text-xl mb-8">Send a Message</h3>

              <div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="c-name" className={LABEL_CLASS}>Full Name</label>
                    <input id="c-name" type="text" placeholder="John Smith" className={FIELD_CLASS} />
                  </div>
                  <div>
                    <label htmlFor="c-phone" className={LABEL_CLASS}>Phone</label>
                    <input id="c-phone" type="tel" placeholder="(602) 555-0000" className={FIELD_CLASS} />
                  </div>
                </div>

                <div className="mt-4">
                  <label htmlFor="c-email" className={LABEL_CLASS}>Email</label>
                  <input id="c-email" type="email" placeholder="you@example.com" className={FIELD_CLASS} />
                </div>

                <div className="mt-4">
                  <label htmlFor="c-subject" className={LABEL_CLASS}>Subject</label>
                  <input id="c-subject" type="text" placeholder="AC not cooling properly" className={FIELD_CLASS} />
                </div>

                <div className="mt-4">
                  <label htmlFor="c-message" className={LABEL_CLASS}>Message</label>
                  <textarea
                    id="c-message"
                    rows={5}
                    placeholder="Tell us what's going on with your HVAC system..."
                    className={FIELD_CLASS + ' resize-none'}
                  />
                </div>

                <div className="mt-6">
                  <Button variant="primary" size="lg" fullWidth>
                    Send Message
                  </Button>
                </div>

                <p className="mt-3 text-center text-[#9CA3AF] text-xs">
                  We respond within 30 minutes during business hours.
                </p>
              </div>
            </div>

            {/* Right — info */}
            <div>
              <h3 className="font-bold text-[#1B2A4A] text-xl mb-8">Contact Information</h3>

              {CONTACT_ITEMS.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-[#FF6B2B]/10 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 stroke-[#FF6B2B]" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#9CA3AF] mb-1">
                      {label}
                    </p>
                    <p className="text-[#1A1A1A] font-semibold">{value}</p>
                  </div>
                </div>
              ))}

              {/* Map placeholder */}
              <div className="mt-8 bg-[#1B2A4A] rounded-2xl h-48 flex flex-col items-center justify-center gap-3">
                <MapPin className="w-8 h-8 stroke-[#FF6B2B]" aria-hidden="true" />
                <p className="font-bold text-white">Phoenix, AZ</p>
                <p className="text-white/50 text-sm">Serving 30-mile radius</p>
                {/* TODO: Replace with Google Maps embed */}
              </div>
            </div>

          </div>
        </section>
      </main>

      <Footer onBookingClick={() => setModal(true)} />
      <BookingModal isOpen={modal} onClose={() => setModal(false)} />
    </>
  )
}
