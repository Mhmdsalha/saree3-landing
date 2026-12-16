import { AISection } from '@/components/AISection'
import { AnalyticsPreview } from '@/components/AnalyticsPreview'
import { DownloadSection } from '@/components/DownloadSection'
import { FAQ } from '@/components/FAQ'
import { Features } from '@/components/Features'
import { FinalCTA } from '@/components/FinalCTA'
import { Footer } from '@/components/Footer'
import { Hero } from '@/components/Hero'
import { HowItWorks } from '@/components/HowItWorks'
import { LauncherSection } from '@/components/LauncherSection'
import { MobileScanner } from '@/components/MobileScanner'
import { Navbar } from '@/components/Navbar'
import { Pricing } from '@/components/Pricing'
import { ProblemSolution } from '@/components/ProblemSolution'
import { Screenshots } from '@/components/Screenshots'
import { SecurityPrivacy } from '@/components/SecurityPrivacy'
import { TrustBadges } from '@/components/TrustBadges'
import { Testimonials } from '@/components/Testimonials'
import { TrialSection } from '@/components/TrialSection'
import { SupportSection } from '@/components/SupportSection'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustBadges />
        <TrialSection />
        <ProblemSolution />
        <Features />
        <AISection />
        <Screenshots />
        <HowItWorks />
        <MobileScanner />
        <AnalyticsPreview />
        <SecurityPrivacy />
        <LauncherSection />
        <Pricing />
        <Testimonials />
        <DownloadSection />
        <FAQ />
        <SupportSection />
        <FinalCTA />
      </main>
      <Footer />
    </>
  )
}
