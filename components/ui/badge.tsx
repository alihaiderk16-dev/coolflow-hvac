import { cn } from '@/lib/utils'

interface BadgeProps {
  variant?: 'orange' | 'navy' | 'glass' | 'subtle'
  size?: 'sm' | 'md'
  icon?: React.ReactNode
  children: React.ReactNode
  className?: string
}

export function Badge({
  variant = 'orange',
  size = 'md',
  icon,
  children,
  className,
}: BadgeProps) {
  return (
    <span className={cn(
      'inline-flex items-center gap-2 rounded-full font-bold uppercase tracking-wider',
      size === 'sm' ? 'px-3 py-1 text-xs' : 'px-4 py-1.5 text-sm',
      variant === 'orange' && 'bg-[#FF6B2B]/10 text-[#FF6B2B] border border-[#FF6B2B]/20',
      variant === 'navy' && 'bg-[#1B2A4A] text-white',
      variant === 'glass' && 'bg-white/60 backdrop-blur-md border border-white/40 text-[#1B2A4A]',
      variant === 'subtle' && 'bg-[#E5E7EB] text-[#6B7280]',
      className
    )}>
      {icon && icon}
      {children}
    </span>
  )
}

export default Badge