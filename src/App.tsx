import { CreativeMeshBackground } from './components/background/CreativeMeshBackground'
import { B2BPartnershipSection } from './components/B2BPartnershipSection'
import { FooterCTA } from './components/FooterCTA'
import { GDTXAdvantageSection } from './components/GDTXAdvantageSection'
import { HeroSection } from './components/HeroSection'
import { MajorsScrollytelling } from './components/MajorsScrollytelling'
import { RoadmapSection } from './components/RoadmapSection'
import { WhyVietMySection } from './components/WhyVietMySection'

export default function App() {
  return (
    <CreativeMeshBackground>
      <main>
        <HeroSection />
        <GDTXAdvantageSection />
        <RoadmapSection />
        <WhyVietMySection />
        <MajorsScrollytelling />
        <B2BPartnershipSection />
        <FooterCTA />
      </main>
    </CreativeMeshBackground>
  )
}
