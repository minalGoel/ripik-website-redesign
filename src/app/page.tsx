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
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-[#030B18]">
      <Navbar />

      {/* 1. Immediate hook — zero-hardware, 5-day promise */}
      <Hero />

      {/* 2. Kill objections before they form */}
      <Differentiators />

      {/* 3. Social proof — who's already using this */}
      <LogoStrip />

      {/* 4. What the agents actually do */}
      <AgentsShowcase />

      {/* 5. How deployment actually works — week one */}
      <HowItWorks />

      {/* 6. The unified platform behind all agents */}
      <Platform />

      {/* 7. Real numbers from real plants */}
      <Metrics />

      {/* 8. Peer proof — talk to the plants directly */}
      <PeerProof />

      {/* 9. Industries served */}
      <Industries />

      {/* 10. Investors, cloud partners, team pedigree */}
      <Partners />

      {/* 11. ROI calculator + low-commitment first step */}
      <CTASection />

      <Footer />
    </main>
  );
}
