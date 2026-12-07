import { MotionConfig } from 'framer-motion'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { StudioIntro } from './components/StudioIntro'
import { Portfolio } from './components/Portfolio'
import { Services } from './components/Services'
import { Capabilities } from './components/Capabilities'
import { Process } from './components/Process'
import { Pricing } from './components/Pricing'
import { Testimonials } from './components/Testimonials'
import { FAQ } from './components/FAQ'
import { ContactCTA } from './components/ContactCTA'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#050505] text-[#F5F5F5]">
        <Navbar />
        <main id="main">
          <Hero />
          <StudioIntro />
          <Portfolio />
          <Services />
          <Capabilities />
          <Process />
          <Pricing />
          <Testimonials />
          <FAQ />
          <ContactCTA />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  )
}
