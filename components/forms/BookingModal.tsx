'use client'

import { useEffect } from 'react'
import { X, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

interface BookingModalProps {
  isOpen: boolean
  onClose: () => void
}

const FIELD_CLASS =
  'w-full px-4 py-3 rounded-xl bg-[#F8F9FA] border-2 border-[#E5E7EB] ' +
  'text-[#1A1A1A] text-sm transition-all duration-200 outline-none ' +
  'focus:border-[#FF6B2B] focus:shadow-[0_0_0_3px_rgba(255,107,43,0.12)]'

const LABEL_CLASS =
  'block text-xs font-bold text-[#1B2A4A] uppercase tracking-wider mb-2'

export default function BookingModal({ isOpen, onClose }: BookingModalProps) {
  // Body scroll lock
  useEffect(() => {
    if (!isOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prev }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-[9999] bg-[#111D35]/70 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Book a free inspection"
    >
      <div
        className="bg-white rounded-3xl p-10 md:p-12 w-full max-w-lg relative shadow-[0_25px_60px_rgba(0,0,0,0.20)] animate-[scaleIn_0.35s_cubic-bezier(0.34,1.56,0.64,1)_both]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 w-9 h-9 rounded-xl bg-[#F8F9FA] hover:bg-[#E5E7EB] transition-colors flex items-center justify-center"
        >
          <X className="w-4 h-4 stroke-[#6B7280]" aria-hidden="true" />
        </button>

        {/* Header */}
        <Badge variant="orange" className="mb-4">Free Inspection</Badge>
        <h2 className="font-extrabold text-[#1B2A4A] text-2xl mb-2">
          Book Your Free Inspection
        </h2>
        <p className="text-[#6B7280] text-sm">
          We&apos;ll confirm your appointment within 30 minutes.
        </p>

        {/* Form */}
        <div className="mt-6">
          {/* Row 1 */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="bm-name" className={LABEL_CLASS}>Full Name</label>
              <input
                id="bm-name"
                type="text"
                placeholder="John Smith"
                className={FIELD_CLASS}
              />
            </div>
            <div>
              <label htmlFor="bm-phone" className={LABEL_CLASS}>Phone Number</label>
              <input
                id="bm-phone"
                type="tel"
                placeholder="(602) 555-0000"
                className={FIELD_CLASS}
              />
            </div>
          </div>

          {/* Row 2 */}
          <div className="mt-4">
            <label htmlFor="bm-address" className={LABEL_CLASS}>Service Address</label>
            <input
              id="bm-address"
              type="text"
              placeholder="123 Main St, Phoenix, AZ"
              className={FIELD_CLASS}
            />
          </div>

          {/* Row 3 */}
          <div className="mt-4">
            <label htmlFor="bm-issue" className={LABEL_CLASS}>{"What's the issue?"}</label>
            <select id="bm-issue" className={FIELD_CLASS} defaultValue="">
              <option value="" disabled>Select an issue...</option>
              <option>AC Repair</option>
              <option>Heating Repair</option>
              <option>Duct Cleaning</option>
              <option>New Installation</option>
              <option>Emergency Service</option>
              <option>General Inspection</option>
              <option>Other</option>
            </select>
          </div>

          {/* Submit */}
          <div className="mt-6">
            <Button variant="primary" size="lg" fullWidth type="button" onClick={onClose}>
              Request Free Inspection
            </Button>
          </div>

          {/* Note */}
          <p className="mt-3 text-center text-[#9CA3AF] text-xs">
            No commitment. We&apos;ll call to confirm.
          </p>
        </div>
      </div>
    </div>
  )
}
