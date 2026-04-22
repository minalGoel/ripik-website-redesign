import Link from "next/link";

const stats = [
  { value: "0", unit: "New Hardware", label: "Runs on your existing cameras" },
  { value: "5", unit: "Days to Live", label: "Not months. Not quarters." },
  { value: "95%+", unit: "Accuracy", label: "In production, not in demo" },
  { value: "300+", unit: "Use Cases", label: "Across steel, cement, aluminum" },
];

const feedItems = [
  { agent: "BeltMind-07", status: "All Clear", color: "text-emerald-400", dot: "bg-emerald-400" },
  { agent: "ThermoSense-02", status: "Hotspot Alert", color: "text-amber-400", dot: "bg-amber-400" },
  { agent: "JamGuard-01", status: "All Clear", color: "text-emerald-400", dot: "bg-emerald-400" },
  { agent: "SizeSense-04", status: "Calibrating", color: "text-blue-400", dot: "bg-blue-400" },
];

const chartBars = [38, 62, 44, 78, 55, 91, 68];

export default function Hero() {
  return (
    <section className="section-dark bg-grid min-h-screen flex items-center relative overflow-hidden">
      {/* Primary radial glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[640px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 0%, rgba(29,111,232,0.28) 0%, transparent 70%)",
        }}
      />
      {/* Cyan accent right */}
      <div
        className="absolute top-1/3 right-0 w-[500px] h-[500px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 100% 50%, rgba(0,194,232,0.07) 0%, transparent 70%)",
        }}
      />
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#030B18] to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-28 pb-20 lg:pt-36 lg:pb-28 w-full">
        <div className="grid lg:grid-cols-[1fr_1fr] gap-12 xl:gap-20 items-center">

          {/* ── Left: Copy ── */}
          <div className="flex flex-col items-start">
            {/* Eyebrow */}
            <div className="glass rounded-full px-4 py-1.5 mb-7 inline-flex items-center gap-2">
              <div className="glow-dot" />
              <span className="eyebrow">Vision AI for Process Manufacturing</span>
            </div>

            {/* Headline — leads with the zero-hardware, 5-day promise */}
            <h1 className="font-display text-[2.6rem] sm:text-[3.25rem] lg:text-[3.6rem] xl:text-[4rem] font-bold leading-[1.06] tracking-[-0.025em] mb-5">
              <span className="text-white">Live on your</span>
              <br />
              <span className="gradient-text">existing cameras.</span>
              <br />
              <span className="text-white">In 5 days.</span>
            </h1>

            {/* Sub — names the pain, then the solution */}
            <p className="text-[1.05rem] text-[#7A9CC4] leading-relaxed mb-3 max-w-[30rem]">
              Ripik.AI deploys autonomous Vision AI agents on the cameras already on
              your plant floor — air-gapped, on-premises, with zero new hardware and
              zero IT risk.
            </p>
            <p className="text-[0.9375rem] text-[#5A7A96] leading-relaxed mb-8 max-w-[30rem]">
              Unplanned downtime, crusher jams, thermal failures, yield loss — detected
              24/7 at{" "}
              <span className="text-white/70 font-semibold">
                95%+ accuracy before they cost you.
              </span>
            </p>

            {/* CTAs — peer proof and ROI, not "Book a Demo" */}
            <div className="flex flex-col sm:flex-row gap-3.5 mb-10 w-full sm:w-auto">
              <Link href="#roi" className="btn-primary gap-2 font-display text-[0.9375rem]">
                Calculate Your Plant ROI
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
              <Link href="#peer-proof" className="btn-secondary gap-2 font-display text-[0.9375rem] group">
                Talk to a Reference Plant
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="group-hover:translate-x-0.5 transition-transform">
                  <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-3 w-full">
              {stats.map((s) => (
                <div key={s.unit} className="glass rounded-xl p-3.5 text-center">
                  <div className="font-display text-[1.4rem] font-bold text-white leading-tight">
                    {s.value}
                  </div>
                  <div className="text-[0.75rem] font-semibold text-cyan-400 leading-tight mt-0.5">
                    {s.unit}
                  </div>
                  <div className="text-[0.6rem] text-[#3A5A72] mt-1 leading-tight">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right: Platform mockup ── */}
          <div className="hidden lg:flex justify-center lg:justify-end items-center relative">
            <div
              className="absolute inset-0 rounded-3xl pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse 80% 70% at 50% 50%, rgba(29,111,232,0.13) 0%, transparent 70%)",
              }}
            />

            <div className="glass rounded-2xl p-5 w-full max-w-[420px] animate-float relative">
              {/* Window chrome */}
              <div className="flex items-center gap-1.5 mb-4">
                <div className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
                <div className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
                <div className="flex-1 bg-white/[0.06] rounded h-5 ml-2 flex items-center px-3">
                  <div className="w-3 h-3 rounded-full border border-white/20 mr-2" />
                  <span className="text-[0.625rem] text-white/30">ripik.vision / dashboard</span>
                </div>
              </div>

              {/* KPI row */}
              <div className="grid grid-cols-3 gap-2.5 mb-3">
                {[
                  { label: "Active Agents", value: "247", color: "text-cyan-400" },
                  { label: "Alerts Today", value: "3", color: "text-amber-400" },
                  { label: "Accuracy", value: "97.2%", color: "text-blue-400" },
                ].map((kpi) => (
                  <div key={kpi.label} className="bg-white/[0.05] rounded-xl p-2.5">
                    <div className={`font-display text-lg font-bold ${kpi.color}`}>{kpi.value}</div>
                    <div className="text-[0.625rem] text-slate-500 mt-0.5">{kpi.label}</div>
                  </div>
                ))}
              </div>

              {/* Live feed */}
              <div className="bg-white/[0.04] rounded-xl p-3.5 mb-3">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-slate-300">Live Agent Feed</span>
                  <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-[0.625rem] font-semibold tracking-wider text-emerald-400 uppercase">Live</span>
                  </div>
                </div>
                <div className="space-y-1.5">
                  {feedItems.map((item) => (
                    <div key={item.agent} className="flex items-center justify-between py-1.5 border-b border-white/[0.05] last:border-0">
                      <div className="flex items-center gap-2">
                        <div className={`w-1.5 h-1.5 rounded-full ${item.dot}`} />
                        <span className="text-[0.6875rem] text-slate-300 font-medium">{item.agent}</span>
                      </div>
                      <span className={`text-[0.6875rem] font-semibold ${item.color}`}>{item.status}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Mini chart */}
              <div className="bg-white/[0.04] rounded-xl p-3.5">
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-[0.6875rem] text-slate-400 font-medium">Anomaly Detection · 7d</span>
                  <span className="text-[0.625rem] text-emerald-400 font-semibold">↑ 18% vs last week</span>
                </div>
                <div className="flex items-end gap-1.5 h-14">
                  {chartBars.map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-sm"
                      style={{
                        height: `${h}%`,
                        background: "linear-gradient(to top, #1D6FE8, #00C2E8)",
                        opacity: i === chartBars.length - 1 ? 1 : 0.5 + i * 0.07,
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Floating badge — bottom left */}
            <div className="absolute -bottom-3 -left-3 glass rounded-xl p-3 flex items-center gap-2.5 animate-float-delayed">
              <div className="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center flex-shrink-0">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M8 2a6 6 0 100 12A6 6 0 008 2zM5 8l2 2 4-4" stroke="#34d399" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div>
                <div className="text-xs font-semibold text-white">Jam Prevented</div>
                <div className="text-[0.625rem] text-slate-400">Crusher Line 3 · just now</div>
              </div>
            </div>

            {/* Floating badge — top right: existing camera callout */}
            <div className="absolute -top-3 -right-3 glass rounded-xl p-3 flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center flex-shrink-0">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <rect x="1" y="4" width="10" height="8" rx="1.5" stroke="#22d3ee" strokeWidth="1.3"/>
                  <path d="M11 7l4-2v6l-4-2V7z" stroke="#22d3ee" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div>
                <div className="text-xs font-semibold text-white">No New Cameras</div>
                <div className="text-[0.625rem] text-slate-400">Works on your existing setup</div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Trust bar ── */}
        <div className="mt-20 pt-8 border-t border-white/[0.07]">
          <p className="text-center text-[0.6875rem] text-[#3A5A72] font-semibold tracking-[0.15em] uppercase mb-7">
            In production at India&apos;s leading manufacturers
          </p>
          <div className="flex items-center justify-center gap-8 sm:gap-12 flex-wrap">
            {["Dalmia Bharat", "IMFA", "Godrej & Boyce", "Vedanta", "JSW Steel"].map((name) => (
              <span key={name} className="text-[#3A5A72] hover:text-[#5A7A96] text-sm font-semibold tracking-wide transition-colors duration-200">
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
