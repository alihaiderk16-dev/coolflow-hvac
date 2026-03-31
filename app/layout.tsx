import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const geistSans = Geist({ subsets: ['latin'], variable: '--font-sans' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-mono' })

export const metadata: Metadata = {
  title: "CoolFlow HVAC | Phoenix's Most Trusted HVAC Service",
  description:
    'Same-day HVAC repair, installation & maintenance in Phoenix, AZ. Licensed, insured, 500+ happy customers. Book your free inspection today.',
  keywords: [
    'HVAC Phoenix',
    'AC repair Phoenix',
    'heating repair Arizona',
    'same-day HVAC',
    'CoolFlow HVAC',
    'Marcus Delgado HVAC',
    'emergency AC repair Phoenix',
    'HVAC installation Phoenix AZ',
  ],
  authors: [{ name: 'CoolFlow HVAC' }],
  creator: 'CoolFlow HVAC',
  metadataBase: new URL('https://coolflowhvac.com'),
  openGraph: {
    title: "CoolFlow HVAC | Phoenix's Most Trusted HVAC Service",
    description:
      'Same-day HVAC repair, installation & maintenance in Phoenix, AZ. Licensed, insured, 500+ happy customers.',
    url: 'https://coolflowhvac.com',
    siteName: 'CoolFlow HVAC',
    images: [{ url: '/images/og-image.jpg', width: 1200, height: 630 }],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "CoolFlow HVAC | Phoenix's Most Trusted HVAC Service",
    description:
      'Same-day HVAC repair, installation & maintenance in Phoenix, AZ.',
    images: ['/images/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'LocalBusiness',
              name: 'CoolFlow HVAC',
              description:
                "Phoenix's most trusted HVAC service. Same-day repairs, expert installations, licensed and insured.",
              telephone: '+16025550194',
              email: 'marcus@coolflowhvac.com',
              url: 'https://coolflowhvac.com',
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Phoenix',
                addressRegion: 'AZ',
                addressCountry: 'US',
              },
              geo: {
                '@type': 'GeoCoordinates',
                latitude: 33.4484,
                longitude: -112.074,
              },
              openingHours: 'Mo-Sa 07:00-20:00',
              priceRange: '$$',
              aggregateRating: {
                '@type': 'AggregateRating',
                ratingValue: '4.9',
                reviewCount: '500',
              },
              founder: {
                '@type': 'Person',
                name: 'Marcus Delgado',
              },
              areaServed: [
                'Phoenix',
                'Scottsdale',
                'Tempe',
                'Chandler',
                'Mesa',
                'Gilbert',
              ],
            }),
          }}
        />
      </head>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
