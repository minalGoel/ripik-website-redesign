import Link from "next/link";

const roiInputs = [
  { label: "Avg. downtime cost per hour (₹L)", placeholder: "e.g. 12" },
  { label: "Unplanned downtime incidents / month", placeholder: "e.g. 4" },
  { label: "Current yield loss estimate (%)", placeholder: "e.g. 2.5" },
];

export default function CTASection() {
  return (
    <section id="roi" className="section-dark py-24 lg:py-32 relative overflow-hidden">
      {/* Strong central glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(29,111,232,0.16) 0%, transparent 70%)",
        }}
      />
      <div className="absolute inset-0 bg-grid opacity-40 pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">

          {/* ── Left: Copy ── */}
          <div>
            <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-8">
              <div className="glow-dot" />
              <span className="eyebrow">Stop Deferring the Decision</span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white mb-6 leading-[1.06]">
              Every month without it
              <br />
              <span className="gradient-text">costs you more than the pilot.</span>
            </h2>

            <p className="text-[1.0625rem] text-[#7A9CC4] leading-relaxed mb-8">
              Unplanned downtime, crusher jams, thermal failures — each one is a known
              cost on your P&amp;L. Our ROI model takes 3 inputs and shows you the exact
              number in rupees. No email required to see the estimate.
            </p>

            {/* Two distinct CTAs serving different buyer stages */}
            <div className="space-y-3 mb-10">
              <Link
                href="#roi-form"
                className="btn-primary w-full sm:w-auto inline-flex gap-2 text-base justify-center sm:justify-start"
              >
                Calculate Your Plant ROI — 60 seconds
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

            {/* Trust signals */}
            <div className="space-y-2">
              {[
                "No new hardware required — runs on your existing cameras",
                "Air-gapped on-premises — no cloud connectivity, no IT risk",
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

          {/* ── Right: ROI calculator stub ── */}
          <div id="roi-form">
            <div className="glass rounded-2xl p-7 border border-blue-500/20">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 rounded-lg bg-blue-500/15 border border-blue-500/25 flex items-center justify-center">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <rect x="2" y="2" width="12" height="12" rx="2" stroke="#3B8FF5" strokeWidth="1.4"/>
                    <path d="M5 8h6M5 5.5h3M5 10.5h4" stroke="#3B8FF5" strokeWidth="1.3" strokeLinecap="round"/>
                  </svg>
                </div>
                <div>
                  <div className="text-sm font-bold text-white">Plant ROI Estimator</div>
                  <div className="text-[0.625rem] text-[#3A5A72]">3 inputs · 60 seconds · No email needed</div>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                {roiInputs.map((input) => (
                  <div key={input.label}>
                    <label className="block text-xs font-semibold text-[#5A7A96] mb-1.5">
                      {input.label}
                    </label>
                    <input
                      type="number"
                      placeholder={input.placeholder}
                      className="w-full bg-white/[0.05] border border-white/[0.1] rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-white/20 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/30 transition-all"
                    />
                  </div>
                ))}
              </div>

              {/* Estimated output — static placeholder */}
              <div className="bg-gradient-to-br from-blue-600/12 to-cyan-600/8 border border-blue-500/20 rounded-xl p-4 mb-5">
                <div className="text-[0.6875rem] text-[#4A6882] mb-1.5 font-semibold uppercase tracking-wide">
                  Estimated Annual Recoverable Value
                </div>
                <div className="font-display text-3xl font-bold gradient-text-blue">
                  ₹ — — —
                </div>
                <div className="text-[0.6875rem] text-[#3A5A72] mt-1">Enter your numbers above to calculate</div>
              </div>

              <button className="btn-primary w-full text-base gap-2 justify-center">
                Get My Full ROI Report
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>

              <p className="text-[0.6875rem] text-center text-[#2A3A4A] mt-3">
                Your numbers are never stored or shared.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
