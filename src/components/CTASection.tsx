import Link from "next/link";
import ROICalculator from "./ROICalculator";

export default function CTASection() {
  return (
    <section id="roi" className="section-dark py-24 lg:py-32 relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(29,111,232,0.16) 0%, transparent 70%)",
        }}
      />
      <div className="absolute inset-0 bg-grid opacity-40 pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-start">

          {/* ── Left: Copy ── */}
          <div>
            <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-8">
              <div className="glow-dot" />
              <span className="eyebrow">Stop Deferring the Decision</span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white mb-6 leading-[1.06]">
              Every month without it
              <br />
              <span className="gradient-text">costs more than the pilot.</span>
            </h2>

            <p className="text-[1.0625rem] text-[#7A9CC4] leading-relaxed mb-8">
              Unplanned downtime, crusher jams, thermal failures — each is a known cost on your P&amp;L.
              Enter three numbers and see the annual recoverable value in rupees.
              No email required to get the estimate.
            </p>

            <div className="space-y-3 mb-10">
              <Link
                href="#roi-form"
                className="btn-primary w-full sm:w-auto inline-flex gap-2 text-base justify-center sm:justify-start"
              >
                Calculate Your Plant ROI
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
              <Link
                href="#peer-proof"
                className="btn-secondary w-full sm:w-auto inline-flex gap-2 text-base justify-center sm:justify-start group"
              >
                Talk to a Reference Plant
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="group-hover:translate-x-0.5 transition-transform">
                  <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
            </div>

            <div className="space-y-2.5">
              {[
                "Runs on your existing cameras — zero new hardware",
                "Air-gapped on-premises — no cloud connection, no IT risk",
                "Live in 5 days — or we extend the pilot at our cost",
              ].map((item) => (
                <div key={item} className="flex items-start gap-2.5">
                  <svg className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" viewBox="0 0 16 16" fill="none">
                    <path d="M3 8l3.5 3.5L13 4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <span className="text-sm text-[#5A7A96]">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right: Live ROI Calculator ── */}
          <div id="roi-form">
            <ROICalculator />
          </div>
        </div>
      </div>
    </section>
  );
}
