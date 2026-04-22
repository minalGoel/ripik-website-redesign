import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Differentiators from "@/components/Differentiators";
import LogoStrip from "@/components/LogoStrip";
import AgentsShowcase from "@/components/AgentsShowcase";
import HowItWorks from "@/components/HowItWorks";
import Platform from "@/components/Platform";
import Metrics from "@/components/Metrics";
import PeerProof from "@/components/PeerProof";
import Industries from "@/components/Industries";
import Partners from "@/components/Partners";
import FAQ from "@/components/FAQ";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";

export default function Home() {
  return (
    <>
      <Navbar />

      {/* 1. Hook — zero-hardware, 5-day promise (no scroll-reveal: must be immediately visible) */}
      <Hero />

      {/* 2. Kill objections before they form */}
      <ScrollReveal>
        <Differentiators />
      </ScrollReveal>

      {/* 3. Social proof — who's already in production */}
      <ScrollReveal delay={50}>
        <LogoStrip />
      </ScrollReveal>

      {/* 4. What the agents actually do */}
      <ScrollReveal>
        <AgentsShowcase />
      </ScrollReveal>

      {/* 5. Week-one implementation clarity */}
      <ScrollReveal>
        <HowItWorks />
      </ScrollReveal>

      {/* 6. The unified platform behind all agents */}
      <ScrollReveal>
        <Platform />
      </ScrollReveal>

      {/* 7. Real numbers from real plants */}
      <ScrollReveal>
        <Metrics />
      </ScrollReveal>

      {/* 8. Peer proof — talk to the plants directly */}
      <ScrollReveal>
        <PeerProof />
      </ScrollReveal>

      {/* 9. Industries served */}
      <ScrollReveal>
        <Industries />
      </ScrollReveal>

      {/* 10. Investors, cloud partners, team pedigree */}
      <ScrollReveal>
        <Partners />
      </ScrollReveal>

      {/* 11. Objection handling — every plant head question answered */}
      <ScrollReveal>
        <FAQ />
      </ScrollReveal>

      {/* 12. ROI calculator + low-commitment first step */}
      <ScrollReveal>
        <CTASection />
      </ScrollReveal>

      <Footer />
    </>
  );
}
