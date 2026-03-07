import Header from './components/layout/Header'
import AboutSection from './components/sections/AboutSection'
import Booking from './components/sections/Booking'
import CTASection from './components/sections/CTASection'
import FAQSection from './components/sections/FAQSection'
import FooterSection from './components/sections/FooterSection'
import GoalsSection from './components/sections/GoalsSection'
import HeroSection from './components/sections/HeroSection'
import PricingSection from './components/sections/PricingSection'
import ProcessSection from './components/sections/ProcessSection'
import ServicesBandSection from './components/sections/ServicesBandSection'
import TestimonialSection from './components/sections/TestimonialSection'
import WorkSection from './components/sections/WorkSection'

function App() {
  return (
    <div className='bg-white'>
      <Header />
      <HeroSection />
      <WorkSection />
      <GoalsSection />
      <ServicesBandSection />
      <ProcessSection />
      <AboutSection />
      <PricingSection />
      <TestimonialSection />
      <FAQSection />
      <CTASection />
      <Booking />
      <FooterSection />
    </div>
  )
}

export default App
