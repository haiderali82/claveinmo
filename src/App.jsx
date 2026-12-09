import Navbar from './components/Navbar'
import Hero from './components/Hero'
import StatsSection from './components/StatsSection'
import HowItWorks from './components/HowItWorks'
import CircuitSection from './components/CircuitSection'
import AutomationSection from './components/AutomationSection'
import LeadSources from './components/LeadSources'
import SalesWebsite from './components/SalesWebsite'
import CaptureWebsite from './components/CaptureWebsite'
import DashboardSection from './components/DashboardSection'
import Comparison from './components/Comparison'
import Pricing from './components/Pricing'
import Clients from './components/Clients'
import FAQ from './components/FAQ'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <StatsSection />
        <HowItWorks />
        <CircuitSection />
        <AutomationSection />
        <LeadSources />
        <SalesWebsite />
        <CaptureWebsite />
        <DashboardSection />
        <Comparison />
        <Pricing />
        <Clients />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  )
}
