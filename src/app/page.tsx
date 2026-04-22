import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import LogoStrip from "@/components/LogoStrip";
import AgentsShowcase from "@/components/AgentsShowcase";
import Platform from "@/components/Platform";
import Metrics from "@/components/Metrics";
import Industries from "@/components/Industries";
import Partners from "@/components/Partners";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-[#030B18]">
      <Navbar />
      <Hero />
      <LogoStrip />
      <AgentsShowcase />
      <Platform />
      <Metrics />
      <Industries />
      <Partners />
      <CTASection />
      <Footer />
    </main>
  );
}
