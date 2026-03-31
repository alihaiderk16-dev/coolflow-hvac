import { PhoneCall, Mail, Clock } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

interface FooterProps {
  onBookingClick: () => void
}

export default function Footer({ onBookingClick }: FooterProps) {
  return (
    <footer className="w-full bg-[#111D35]">
      {/* Main content */}
      <div className="max-w-7xl mx-auto px-6 max-sm:px-4">
        <div
          className={cn(
            'grid gap-16 pt-16 pb-12',
            'grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.2fr_1fr]',
            'md:gap-10 lg:gap-16',
          )}
        >
          {/* Left column */}
          <div>
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#1B2A4A] flex items-center justify-center flex-shrink-0">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" stroke="#FF6B2B" aria-hidden="true">
                  <line x1="12" y1="2" x2="12" y2="22" />
                  <line x1="2" y1="12" x2="22" y2="12" />
                  <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
                  <line x1="19.07" y1="4.93" x2="4.93" y2="19.07" />
                  <circle cx="12" cy="12" r="2.5" />
                  <line x1="12" y1="2" x2="10" y2="5" />
                  <line x1="12" y1="2" x2="14" y2="5" />
                  <line x1="12" y1="22" x2="10" y2="19" />
                  <line x1="12" y1="22" x2="14" y2="19" />
                  <line x1="2" y1="12" x2="5" y2="10" />
                  <line x1="2" y1="12" x2="5" y2="14" />
                  <line x1="22" y1="12" x2="19" y2="10" />
                  <line x1="22" y1="12" x2="19" y2="14" />
                </svg>
              </div>
              <span className="text-xl font-extrabold tracking-tight">
                <span className="text-white">Cool</span>
                <span className="text-[#FF6B2B]">Flow</span>
                {' '}
                <span className="text-white/60 font-semibold">HVAC</span>
              </span>
            </div>

            {/* Tagline */}
            <p className="mt-3 text-sm italic text-white/55 leading-relaxed">
              Stay Cool. Stay Comfortable. Stay Home.
            </p>

            {/* Location */}
            <p className="mt-2 text-sm text-white/40 leading-relaxed">
              Serving Phoenix, AZ and surrounding areas since 2009.
            </p>

            {/* Social icons */}
            <div className="mt-6 flex gap-3">
              {/* Facebook */}
              <a
                href="#"
                aria-label="CoolFlow HVAC on Facebook"
                className="w-9 h-9 rounded-lg bg-white/[0.07] hover:bg-white/[0.14] border border-white/10 flex items-center justify-center transition-colors duration-200"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>

              {/* Instagram */}
              <a
                href="#"
                aria-label="CoolFlow HVAC on Instagram"
                className="w-9 h-9 rounded-lg bg-white/[0.07] hover:bg-white/[0.14] border border-white/10 flex items-center justify-center transition-colors duration-200"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.5" fill="rgba(255,255,255,0.6)" stroke="none" />
                </svg>
              </a>
            </div>
          </div>

          {/* Right column */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-white/35 mb-5">
              Get in Touch
            </h3>

            {/* Phone */}
            <div className="flex items-start gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg flex-shrink-0 bg-[#FF6B2B]/15 flex items-center justify-center">
                <PhoneCall className="w-4 h-4 stroke-[#FF6B2B]" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs text-white/35 font-semibold uppercase tracking-wide">Phone</p>
                <a
                  href="tel:6025550194"
                  className="text-sm text-white/80 font-semibold hover:text-white transition-colors"
                >
                  (602) 555-0194
                </a>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg flex-shrink-0 bg-[#FF6B2B]/15 flex items-center justify-center">
                <Mail className="w-4 h-4 stroke-[#FF6B2B]" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs text-white/35 font-semibold uppercase tracking-wide">Email</p>
                <a
                  href="mailto:marcus@coolflowhvac.com"
                  className="text-sm text-white/80 font-semibold hover:text-white transition-colors break-all"
                >
                  marcus@coolflowhvac.com
                </a>
              </div>
            </div>

            {/* Hours */}
            <div className="flex items-start gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg flex-shrink-0 bg-[#FF6B2B]/15 flex items-center justify-center">
                <Clock className="w-4 h-4 stroke-[#FF6B2B]" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs text-white/35 font-semibold uppercase tracking-wide">Hours</p>
                <p className="text-sm text-white/80 font-semibold">
                  Mon–Sat 7am–8pm &nbsp;·&nbsp; Emergency: 24/7
                </p>
              </div>
            </div>

            {/* CTA */}
            <div className="mt-6">
              <Button
                variant="primary"
                size="sm"
                fullWidth
                onClick={onBookingClick}
              >
                Book a Free Inspection
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom strip */}
      <div className="border-t border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-6 max-sm:px-4 py-5 flex items-center justify-between flex-wrap gap-3">
          <p className="text-xs text-white/30 font-medium">
            &copy; 2025 CoolFlow HVAC. All rights reserved.
          </p>
          <div className="flex gap-3">
            <span className="bg-white/[0.07] text-white/40 text-xs font-semibold px-3 py-1 rounded-full">
              Licensed &amp; Insured
            </span>
            <span className="bg-white/[0.07] text-white/40 text-xs font-semibold px-3 py-1 rounded-full">
              Phoenix, AZ
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
