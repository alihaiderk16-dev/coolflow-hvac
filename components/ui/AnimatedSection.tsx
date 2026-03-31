'use client'

import { useRef, useEffect, CSSProperties } from 'react'
import { cn } from '@/lib/utils'

type Direction = 'up' | 'down' | 'left' | 'right'

interface AnimatedSectionProps {
  children: React.ReactNode
  delay?: number
  direction?: Direction
  distance?: number
  duration?: number
  className?: string
}

function getInitialTransform(direction: Direction, distance: number): string {
  switch (direction) {
    case 'up':    return `translateY(${distance}px)`
    case 'down':  return `translateY(-${distance}px)`
    case 'left':  return `translateX(${distance}px)`
    case 'right': return `translateX(-${distance}px)`
  }
}

export default function AnimatedSection({
  children,
  delay = 0,
  direction = 'up',
  distance = 28,
  duration = 600,
  className,
}: AnimatedSectionProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.style.opacity = '1'
            el.style.transform = 'translate(0, 0)'
            observer.disconnect()
          }
        })
      },
      { threshold: 0.12 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const initialStyle: CSSProperties = {
    opacity: 0,
    transform: getInitialTransform(direction, distance),
    transition: `opacity ${duration}ms cubic-bezier(0.4,0,0.2,1) ${delay}ms, transform ${duration}ms cubic-bezier(0.4,0,0.2,1) ${delay}ms`,
  }

  return (
    <div ref={ref} style={initialStyle} className={cn(className)}>
      {children}
    </div>
  )
}
