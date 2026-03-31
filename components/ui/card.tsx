import { cn } from '@/lib/utils'

interface CardProps {
  variant?: 'default' | 'glass-light' | 'glass-dark' | 'navy'
  hover?: boolean
  padding?: 'sm' | 'md' | 'lg'
  className?: string
  children: React.ReactNode
}

export function Card({
  variant = 'default',
  hover = false,
  padding = 'md',
  className,
  children,
}: CardProps) {
  const variants = {
    'default': 'bg-white border border-[#E5E7EB]',
    'glass-light': 'bg-white/60 backdrop-blur-md border border-white/40 shadow-[0_8px_32px_rgba(0,0,0,0.08)]',
    'glass-dark': 'bg-[#1B2A4A]/40 backdrop-blur-md border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.08)]',
    'navy': 'bg-[#1B2A4A] border border-[#1B2A4A]',
  }

  const paddings = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  }

  return (
    <div className={cn(
      'rounded-2xl',
      variants[variant],
      paddings[padding],
      hover && 'transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_40px_rgba(27,42,74,0.16)] hover:border-transparent',
      className
    )}>
      {children}
    </div>
  )
}

export default Card