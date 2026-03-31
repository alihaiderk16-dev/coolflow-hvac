export type ButtonVariant =
  'primary' | 'outline' | 'ghost' | 'white' | 'navy'

export type ButtonSize = 'sm' | 'md' | 'lg'

export type CardVariant =
  'default' | 'glass-light' | 'glass-dark' | 'navy'

export type BadgeVariant =
  'orange' | 'navy' | 'glass' | 'subtle'

export type AnimationDirection =
  'up' | 'down' | 'left' | 'right'

export interface ServiceItem {
  icon: string
  title: string
  description: string
}

export interface PricingPlan {
  title: string
  price: string
  billing: string
  features: { text: string; included: boolean }[]
  isPopular?: boolean
  ctaLabel: string
}

export interface ReviewItem {
  quote: string
  initials: string
  name: string
  location: string
  avatarColor: string
}

export interface FAQItem {
  question: string
  answer: string
}

export interface StatItem {
  value: string
  label: string
}
