import Link from "next/link";

const features = [
  {
    title: "One-Click Deployment",
    desc: "Deploy hundreds of Vision AI agents instantly — no AI expertise required. Pre-built models and integrations slash go-live time to under a week.",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M9 2v5l3-3M9 7L6 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M3 10a6 6 0 1012 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    title: "Centralised Intelligence",
    desc: "Unified dashboard for seamless monitoring, analytics, and management of every Vision AI use case — with persona-based access control.",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <rect x="2" y="2" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.5"/>
        <rect x="10" y="2" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.5"/>
        <rect x="2" y="10" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.5"/>
        <rect x="10" y="10" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.5"/>
      </svg>
    ),
  },
  {
    title: "No-Code AI Sandbox",
    desc: "Build custom AI models without an AI engineer. Ripik's Visual Sandbox lets your team train, validate, and deploy domain-specific models independently.",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M5 9h8M5 6h5M5 12h3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <rect x="2" y="2" width="14" height="14" rx="2.5" stroke="currentColor" strokeWidth="1.5"/>
      </svg>
    ),
  },
  {
    title: "Enterprise-Grade Security",
    desc: "SOC 2, GDPR, and ISO certified. Enterprise-grade encryption with role-based access ensures your operational data remains secure and compliant.",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M9 2L3 5v4c0 3.5 2.6 6.7 6 7.5 3.4-.8 6-4 6-7.5V5L9 2z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M6 9l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: "On-Prem & Cloud",
    desc: "Deploy on your own infrastructure or in the cloud — Ripik Vision is architected to fit your security and latency requirements without compromise.",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M13.5 11.5a3 3 0 000-6 3 3 0 00-5.8-1A3.5 3.5 0 004.5 11.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M7 14h4M9 12v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    title: "Scales to Thousands",
    desc: "From a single plant to enterprise-wide deployment — Ripik Vision scales effortlessly to thousands of AI agents across distributed operations.",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M2 13l5-5 3 3 6-8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
];

const certs = ["SOC 2", "GDPR", "ISO 27001"];

export default function Platform() {
  return (
    <section id="platform" className="section-light py-24 lg:py-32">
      {/* Subtle blue tint at top */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(29,111,232,0.3) 30%, rgba(0,194,232,0.4) 50%, rgba(29,111,232,0.3) 70%, transparent)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-16 xl:gap-24 items-center">

          {/* ── Left: Platform mockup ── */}
          <div className="relative order-2 lg:order-1">
            {/* Main card */}
            <div className="bg-[#030B18] rounded-2xl border border-white/[0.08] overflow-hidden shadow-2xl shadow-blue-900/20">
              {/* Top bar */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[0.06] bg-white/[0.02]">
                <div className="w-2 h-2 rounded-full bg-red-400/60" />
                <div className="w-2 h-2 rounded-full bg-amber-400/60" />
                <div className="w-2 h-2 rounded-full bg-emerald-400/60" />
                <span className="ml-3 text-[0.6875rem] text-white/25 font-mono">Ripik Vision Platform · Production</span>
              </div>

              {/* Content area */}
              <div className="p-5">
                {/* Agents list header */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-semibold text-white/80">Deployed Agents</span>
                  <span className="text-xs font-semibold text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 rounded-full px-2.5 py-0.5">
                    247 Active
                  </span>
                </div>

                {/* Agent rows */}
                {[
                  { name: "BeltMind", plant: "Plant A — Line 3", pct: 94, color: "bg-blue-500" },
                  { name: "JamGuard", plant: "Plant A — Crusher 1", pct: 99, color: "bg-emerald-500" },
                  { name: "ThermoSense", plant: "Plant B — Kiln 2", pct: 88, color: "bg-amber-500" },
                  { name: "SizeSense", plant: "Plant C — Mill 1", pct: 96, color: "bg-cyan-500" },
                ].map((row) => (
                  <div
                    key={row.name}
                    className="flex items-center gap-3 py-2.5 border-b border-white/[0.05] last:border-0"
                  >
                    <div className={`w-2 h-2 rounded-full ${row.color} flex-shrink-0`} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-semibold text-white/80">{row.name}</span>
                        <span className="text-xs text-white/30">{row.pct}%</span>
                      </div>
                      <div className="h-1 bg-white/[0.06] rounded-full overflow-hidden">
                        <div
                          className={`h-full ${row.color} rounded-full opacity-70`}
                          style={{ width: `${row.pct}%` }}
                        />
                      </div>
                      <span className="text-[0.625rem] text-white/25 mt-0.5 block">{row.plant}</span>
                    </div>
                  </div>
                ))}

                {/* Bottom stat row */}
                <div className="grid grid-cols-3 gap-2.5 mt-4">
                  {[
                    { label: "Uptime", val: "99.9%", color: "text-emerald-400" },
                    { label: "Avg Accuracy", val: "96.8%", color: "text-blue-400" },
                    { label: "Alerts Resolved", val: "1,247", color: "text-cyan-400" },
                  ].map((s) => (
                    <div key={s.label} className="bg-white/[0.04] rounded-xl p-2.5 text-center">
                      <div className={`font-display text-base font-bold ${s.color}`}>{s.val}</div>
                      <div className="text-[0.6rem] text-white/25 mt-0.5">{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Cert badges */}
            <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2">
              {certs.map((c) => (
                <div
                  key={c}
                  className="bg-white border border-blue-100 rounded-full px-3 py-1 shadow-sm shadow-blue-100/50"
                >
                  <span className="text-[0.625rem] font-bold text-blue-700 tracking-wider">{c}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right: Copy ── */}
          <div className="order-1 lg:order-2">
            <span className="eyebrow mb-4 block" style={{ color: "#1D6FE8" }}>
              Ripik Vision Platform
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#0F1D2E] mb-5 leading-tight">
              Unify Every AI Agent Under One Platform
            </h2>
            <p className="text-[1.0625rem] text-[#4A6882] leading-relaxed mb-10">
              Ripik Vision is the unified Computer Vision AI stack that hosts,
              manages, and scales your entire fleet of industrial AI agents —
              available on-premises or in the cloud, purpose-built for factory
              environments.
            </p>

            <div className="grid sm:grid-cols-2 gap-5 mb-10">
              {features.map((f) => (
                <div key={f.title} className="flex gap-3.5">
                  <div className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0 mt-0.5">
                    {f.icon}
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-bold text-[#0F1D2E] mb-1">{f.title}</h3>
                    <p className="text-xs text-[#6A8CA4] leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <Link href="#demo" className="btn-primary inline-flex gap-2">
              See the Platform in Action
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
