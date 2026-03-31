'use client'

import { useEffect, useState } from 'react'
import { ChevronUp } from 'lucide-react'

export default function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <button
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className={[
        'fixed bottom-6 right-6 z-50',
        'w-11 h-11 rounded-full',
        'bg-white/60 backdrop-blur-md',
        'border border-white/40',
        'shadow-[0_8px_32px_rgba(0,0,0,0.08)]',
        'flex items-center justify-center',
        'transition-all duration-300',
        'hover:bg-[#1B2A4A] hover:border-[#1B2A4A]',
        '[&>svg]:transition-[stroke] [&>svg]:duration-300',
        'hover:[&>svg]:stroke-white',
        visible ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none',
      ].join(' ')}
    >
      <ChevronUp className="w-5 h-5 stroke-[#1B2A4A]" strokeWidth={2.5} />
    </button>
  )
}
