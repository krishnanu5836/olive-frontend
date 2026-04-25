import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import HowItWorks from './components/HowItWorks'
import Features from './components/Features'
import { Comparison, Testimonials, CTABanner, Footer } from './components/Sections'

export default function App() {
  return (
    <div>
      <div style={{ position: 'sticky', top: 0, zIndex: 200, background: 'var(--bg)' }}>
        <Navbar />
      </div>
      <main>
        <Hero />
        <HowItWorks />
        <Features />
        <Comparison />
        <Testimonials />
        <CTABanner />
        <Footer />
      </main>
    </div>
  )
}
