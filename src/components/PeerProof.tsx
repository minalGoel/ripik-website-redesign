import Link from "next/link";

const references = [
  {
    plant: "Dalmia Bharat — Rajasthan Cement Plant",
    contact: "DGM Operations",
    useCase: "JamGuard — Crusher Jam Prevention",
    result: "82% reduction in crusher blockages in 6 months",
    detail: "Deployed on existing Hikvision IP cameras. No new hardware. Live in 5 days.",
    industry: "Cement",
    available: true,
  },
  {
    plant: "IMFA — Ferro Alloys Plant, Odisha",
    contact: "Head of Manufacturing",
    useCase: "Industry 4.0 — Process Optimisation",
    result: "ML-driven reduction in coke consumption and power costs",
    detail: "Integrated with existing DCS. Air-gapped deployment.",
    industry: "Steel & Alloys",
    available: true,
  },
  {
    plant: "Godrej & Boyce — Interio & Aerospace Division",
    contact: "Plant Operations Lead",
    useCase: "Visual Quality Inspection",
    result: "50% reduction in quality defects — welding inspection",
    detail: "Assembly line deployment. Live peer reference available.",
    industry: "Manufacturing",
    available: true,
  },
  {
    plant: "India's Leading Aluminum Smelter",
    contact: "Sr. Manager — Process Engineering",
    useCase: "ThermoSense — Potline Optimisation",
    result: "5% improvement in specific power consumption",
    detail: "Thermal profiling of smelting potlines. 20% AlF₃ consumption reduction.",
    industry: "Aluminum",
    available: false,
  },
];

export default function PeerProof() {
  return (
    <section id="peer-proof" className="section-dark py-24 lg:py-32 relative overflow-hidden">
      {/* Glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 50% 40% at 50% 80%, rgba(29,111,232,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="grid lg:grid-cols-2 gap-12 items-end mb-14">
          <div>
            <span className="eyebrow mb-4 block">Peer References</span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
              Don&apos;t take our word for it.
              <br />
              <span className="gradient-text">Talk to the plants.</span>
            </h2>
          </div>
          <div>
            <p className="text-[1.0625rem] text-[#7A9CC4] leading-relaxed mb-6">
              We&apos;ll connect you directly with plant operations leaders who are running
              Ripik.AI in production today — no intermediary, no sales rep on the call.
              A peer conversation is worth more than any demo.
            </p>
            <Link href="#contact" className="btn-primary inline-flex gap-2">
              Request a Reference Call
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
          </div>
        </div>

        {/* Reference cards */}
        <div className="grid sm:grid-cols-2 gap-5 mb-14">
          {references.map((ref) => (
            <div key={ref.plant} className="glass-hover rounded-2xl p-6 flex flex-col gap-4">
              {/* Header row */}
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-[0.6875rem] font-bold tracking-wider uppercase text-[#3A5A72] mb-1">
                    {ref.industry}
                  </div>
                  <h3 className="font-display text-base font-bold text-white leading-snug">{ref.plant}</h3>
                  <p className="text-xs text-[#4A6882] mt-0.5">{ref.contact}</p>
                </div>
                {ref.available ? (
                  <div className="flex items-center gap-1.5 glass rounded-full px-3 py-1 border border-emerald-500/20 flex-shrink-0">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-[0.625rem] font-semibold text-emerald-400 whitespace-nowrap">Peer available</span>
                  </div>
                ) : (
                  <div className="glass rounded-full px-3 py-1 border border-white/[0.08] flex-shrink-0">
                    <span className="text-[0.625rem] font-semibold text-[#3A5A72] whitespace-nowrap">Confidential</span>
                  </div>
                )}
              </div>

              {/* Use case */}
              <div className="bg-white/[0.03] rounded-xl p-3 border border-white/[0.06]">
                <div className="text-[0.6875rem] font-semibold text-cyan-500/70 mb-1 uppercase tracking-wide">Use Case</div>
                <div className="text-sm font-semibold text-white/70">{ref.useCase}</div>
              </div>

              {/* Result */}
              <div>
                <div className="text-sm font-bold text-white mb-1">{ref.result}</div>
                <p className="text-xs text-[#4A6882]">{ref.detail}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom quote */}
        <div className="divider-glow mb-14" />
        <div className="grid lg:grid-cols-3 gap-8">
          {[
            {
              quote:
                "The fact that it runs on our existing cameras was the deciding factor. We couldn't have justified new hardware spend through our procurement process.",
              role: "DGM Operations, Cement Manufacturer",
            },
            {
              quote:
                "Week one, they walked our floor. Week two, it was live. I've never seen a software deployment move that fast in a plant environment.",
              role: "Head of Manufacturing, Steel & Alloys",
            },
            {
              quote:
                "When the system flagged a hotspot at 2am and my shift team acted on it, we avoided what would have been a ₹2 crore unplanned shutdown.",
              role: "Sr. Manager Process Engineering, Aluminum",
            },
          ].map((q, i) => (
            <div key={i} className="glass rounded-2xl p-6 border border-white/[0.06]">
              <svg className="w-6 h-6 text-blue-500/40 mb-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M11.192 15.757c0-.88-.23-1.618-.69-2.217-.326-.412-.768-.683-1.327-.812-.55-.128-1.07-.137-1.54-.028-.16-.95.1-1.95.78-3 .53-.81 1.24-1.48 2.13-2.01L9.24 6c-1.52.88-2.67 1.98-3.44 3.32-.77 1.33-1.15 2.77-1.15 4.31 0 1.26.37 2.33 1.1 3.2.73.88 1.73 1.32 3 1.32.97 0 1.78-.3 2.42-.88.64-.59.96-1.34.96-2.24zm8.54 0c0-.88-.23-1.618-.69-2.217-.326-.412-.768-.683-1.327-.812-.55-.128-1.07-.137-1.54-.028-.16-.95.1-1.95.78-3 .53-.81 1.24-1.48 2.13-2.01L17.78 6c-1.52.88-2.67 1.98-3.44 3.32-.77 1.33-1.15 2.77-1.15 4.31 0 1.26.37 2.33 1.1 3.2.73.88 1.73 1.32 3 1.32.97 0 1.78-.3 2.42-.88.64-.59.96-1.34.96-2.24z"/>
              </svg>
              <blockquote className="text-sm text-[#7A9CC4] leading-relaxed mb-4 italic">
                &ldquo;{q.quote}&rdquo;
              </blockquote>
              <p className="text-[0.6875rem] font-semibold text-[#4A6882]">{q.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
