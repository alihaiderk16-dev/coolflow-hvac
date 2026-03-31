import * as React from 'react'
import { cn } from '@/lib/utils'

interface ButtonProps {
  variant?: 'primary' | 'outline' | 'navy' | 'ghost' | 'white'
  size?: 'sm' | 'md' | 'lg'
  fullWidth?: boolean
  icon?: React.ReactNode
  onClick?: () => void
  children: React.ReactNode
  className?: string
  href?: string
  type?: 'button' | 'submit'
}

export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  icon,
  onClick,
  children,
  className,
  href,
  type = 'button',
}: ButtonProps) {
  const base = 'inline-flex items-center justify-center gap-2 font-semibold rounded-lg transition-all duration-250 cursor-pointer'

  const variants = {
    primary: 'bg-[#FF6B2B] text-white hover:bg-[#E85A1E] hover:shadow-[0_6px_20px_rgba(255,107,43,0.35)] hover:scale-[1.01]',
    outline: 'border-2 border-[#1B2A4A] text-[#1B2A4A] hover:bg-[#1B2A4A] hover:text-white',
    navy: 'bg-[#1B2A4A] text-white hover:bg-[#111D35]',
    ghost: 'text-[#1B2A4A] hover:bg-[#1B2A4A]/5',
    white: 'bg-white text-[#1B2A4A] hover:bg-white/90',
  }

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  }

  const classes = cn(
    base,
    variants[variant],
    sizes[size],
    fullWidth && 'w-full',
    className
  )

  if (href) {
    return (
      <a href={href} className={classes} onClick={onClick}>
        {icon && icon}
        {children}
      </a>
    )
  }

  return (
    <button type={type} className={classes} onClick={onClick}>
      {icon && icon}
      {children}
    </button>
  )
}

export default Button