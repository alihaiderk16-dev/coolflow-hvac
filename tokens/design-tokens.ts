export const tokens = {
  colors: {
    text: {
      primary: '#1A1A1A',
      muted: '#6B7280',
      subtle: '#9CA3AF',
    },
    bg: {
      base: '#F8F9FA',
      surface: '#FFFFFF',
    },
    border: {
      base: '#E5E7EB',
    },
    accent: {
      navy: '#1B2A4A',
      navyDark: '#111D35',
      navyLight: '#243659',
    },
    cta: {
      primary: '#FF6B2B',
      hover: '#E85A1E',
      soft: '#FFF3ED',
    },
  },
  glass: {
    light: {
      background: 'rgba(255,255,255,0.60)',
      backdropBlur: 'blur(12px)',
      border: 'rgba(255,255,255,0.40)',
    },
    dark: {
      background: 'rgba(27,42,74,0.40)',
      backdropBlur: 'blur(12px)',
      border: 'rgba(255,255,255,0.10)',
    },
    orange: {
      background: 'rgba(255,107,43,0.10)',
      backdropBlur: 'blur(8px)',
      border: 'rgba(255,107,43,0.20)',
    },
  },
  typography: {
    fontFamily: {
      sans: ['Geist', 'sans-serif'],
      mono: ['Geist Mono', 'monospace'],
    },
    fontSize: {
      xs: '0.75rem',
      sm: '0.875rem',
      base: '1rem',
      lg: '1.125rem',
      xl: '1.25rem',
      '2xl': '1.5rem',
      '3xl': '1.875rem',
      '4xl': '2.25rem',
      '5xl': '3rem',
      '6xl': '3.75rem',
      '7xl': '4.5rem',
    },
    fontWeight: {
      regular: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
      extrabold: '800',
    },
  },
  spacing: {
    section: {
      desktop: '6rem',
      tablet: '4rem',
      mobile: '3rem',
    },
    container: {
      maxWidth: '80rem',
      paddingX: {
        desktop: '1.5rem',
        mobile: '1rem',
      },
    },
    card: {
      desktop: '2rem',
      mobile: '1.5rem',
    },
  },
  borderRadius: {
    card: '1rem',
    button: '0.5rem',
    badge: '9999px',
    modal: '1.5rem',
    icon: '0.75rem',
  },
  shadow: {
    card: '0 4px 24px rgba(27,42,74,0.08)',
    cardHover: '0 8px 40px rgba(27,42,74,0.16)',
    orange: '0 6px 20px rgba(255,107,43,0.30)',
    glass: '0 8px 32px rgba(0,0,0,0.08)',
    modal: '0 25px 60px rgba(0,0,0,0.20)',
  },
  animation: {
    duration: {
      fast: '150ms',
      base: '250ms',
      slow: '400ms',
      enter: '600ms',
    },
    easing: {
      smooth: 'cubic-bezier(0.4,0,0.2,1)',
      spring: 'cubic-bezier(0.34,1.56,0.64,1)',
    },
    stagger: '100ms',
  },
} as const

export type Tokens = typeof tokens
