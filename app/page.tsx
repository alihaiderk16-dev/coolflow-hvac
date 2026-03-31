'use client'

import { useState } from 'react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import BackToTop from '@/components/layout/BackToTop'
import Hero from '@/components/sections/Hero'
import Services from '@/components/sections/Services'
import Features from '@/components/sections/Features'
import Pricing from '@/components/sections/Pricing'
import SocialProof from '@/components/sections/SocialProof'
import FAQ from '@/components/sections/FAQ'
import CTABanner from '@/components/sections/CTABanner'
import BookingModal from '@/components/forms/BookingModal'

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const openModal = () => setIsModalOpen(true)
  const closeModal = () => setIsModalOpen(false)

  return (
    <>
      <Navbar onBookingClick={openModal} />
      <main>
        <Hero onBookingClick={openModal} />
        <Services />
        <Features />
        <Pricing onBookingClick={openModal} />
        <SocialProof />
        <FAQ onBookingClick={openModal} />
        <CTABanner onBookingClick={openModal} />
      </main>
      <Footer onBookingClick={openModal} />
      <BackToTop />
      <BookingModal isOpen={isModalOpen} onClose={closeModal} />
    </>
  )
}
