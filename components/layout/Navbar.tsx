'use client'

import { useEffect, useState } from 'react'
import { Menu, X, PhoneCall } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

interface NavbarProps {
  onBookingClick: () => void
}

const NAV_LINKS = [
  { label: 'Services',  href: '#services'      },
  { label: 'Features',  href: '#features'      },
  { label: 'Pricing',   href: '#pricing'       },
  { label: 'Reviews',   href: '#social-proof'  },
  { label: 'FAQ',       href: '#faq'           },
]

export default function Navbar({ onBookingClick }: NavbarProps) {
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleBooking = () => {
    setMenuOpen(false)
    onBookingClick()
  }

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-white border-b border-[#E5E7EB] shadow-[0_2px_20px_rgba(27,42,74,0.08)]'
          : 'bg-transparent',
      )}
    >
      {/* Main bar */}
      <div className="max-w-7xl mx-auto px-6 max-md:px-4">
        <div className="flex items-center justify-between h-16 max-md:h-14">

          {/* Logo */}
          <a href="#" className="flex items-center gap-2 shrink-0" aria-label="CoolFlow HVAC home">
            <div className="w-8 h-8 rounded-lg bg-[#1B2A4A] flex items-center justify-center shrink-0">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <line x1="12" y1="2"  x2="12" y2="22" stroke="#FF6B2B" strokeWidth="2"  strokeLinecap="round"/>
                <line x1="2"  y1="12" x2="22" y2="12" stroke="#FF6B2B" strokeWidth="2"  strokeLinecap="round"/>
                <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" stroke="#FF6B2B" strokeWidth="2" strokeLinecap="round"/>
                <line x1="19.07" y1="4.93" x2="4.93" y2="19.07" stroke="#FF6B2B" strokeWidth="2" strokeLinecap="round"/>
                <circle cx="12" cy="12" r="2.5" fill="#FF6B2B"/>
              </svg>
            </div>
            <span className="font-extrabold text-xl font-sans leading-none">
              <span className={scrolled ? "text-[#1B2A4A]" : "text-white"}>Cool</span>
              <span className="text-[#FF6B2B]">Flow</span>
              <span className="text-[#6B7280] font-semibold"> HVAC</span>
            </span>
          </a>

          {/* Desktop nav links — lg+ */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={cn(
                  'relative text-sm font-semibold text-[#6B7280]',
                  'hover:text-[#1B2A4A] transition-colors duration-200',
                  'after:absolute after:bottom-[-2px] after:left-0',
                  'after:h-0.5 after:w-0 after:bg-[#FF6B2B]',
                  'after:transition-all after:duration-300',
                  'hover:after:w-full',
                )}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop right — lg+ */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:+16025550194"
              className="flex items-center gap-1.5 text-sm font-bold text-[#1B2A4A] hover:text-[#FF6B2B] transition-colors duration-200"
              aria-label="Call us at (602) 555-0194"
            >
              <PhoneCall className="w-4 h-4 stroke-[#FF6B2B]" aria-hidden="true" />
              (602) 555-0194
            </a>
            <Button variant="primary" size="sm" onClick={onBookingClick}>
              Book a Free Inspection
            </Button>
          </div>

          {/* Tablet center phone — md to lg */}
          <a
            href="tel:+16025550194"
            className="hidden md:flex lg:hidden items-center gap-1.5 text-sm font-bold text-[#1B2A4A] hover:text-[#FF6B2B] transition-colors duration-200"
            aria-label="Call us at (602) 555-0194"
          >
            <PhoneCall className="w-4 h-4 stroke-[#FF6B2B]" aria-hidden="true" />
            (602) 555-0194
          </a>

          {/* Hamburger — below lg */}
          <button
            className="lg:hidden flex items-center justify-center w-9 h-9 rounded-md hover:bg-black/5 transition-colors"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen
              ? <X   className="w-6 h-6 stroke-[#1B2A4A]" aria-hidden="true" />
              : <Menu className="w-6 h-6 stroke-[#1B2A4A]" aria-hidden="true" />
            }
          </button>
        </div>
      </div>

      {/* Mobile / tablet menu — below lg */}
      <div
        className={cn(
          'lg:hidden bg-white border-b border-[#E5E7EB] overflow-hidden',
          'transition-all duration-300 ease-in-out',
        )}
        style={{ maxHeight: menuOpen ? '500px' : '0px' }}
        aria-hidden={!menuOpen}
      >
        <div className="flex flex-col">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="pl-6 py-3 border-b border-[#E5E7EB] text-[#1B2A4A] font-semibold text-sm hover:text-[#FF6B2B] transition-colors"
            >
              {link.label}
            </a>
          ))}

          {/* Phone row */}
          <a
            href="tel:+16025550194"
            className="flex items-center gap-2 pl-6 py-3 text-[#1B2A4A] font-bold text-sm hover:text-[#FF6B2B] transition-colors"
            aria-label="Call us at (602) 555-0194"
          >
            <PhoneCall className="w-4 h-4 stroke-[#FF6B2B]" aria-hidden="true" />
            (602) 555-0194
          </a>

          {/* CTA */}
          <div className="mx-4 my-4">
            <Button variant="primary" size="md" fullWidth onClick={handleBooking}>
              Book a Free Inspection
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
