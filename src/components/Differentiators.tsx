const diffs = [
  {
    title: "Zero New Hardware",
    desc: "Deploys on Hikvision, Axis, Dahua, or any IP camera you already have. No capex. No procurement cycle.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <rect x="1" y="5" width="13" height="10" rx="2" stroke="currentColor" strokeWidth="1.6"/>
        <path d="M14 8.5l7-2.5v9l-7-2.5V8.5z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M5 15v2M9 15v2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
        <path d="M3 17h10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
      </svg>
    ),
    accent: "text-cyan-400",
    bg: "bg-cyan-500/8",
    border: "border-cyan-500/15",
    tag: "Kills procurement delay",
  },
  {
    title: "Air-Gapped On-Premises",
    desc: "Fully on-prem by default. No cloud connectivity required. Your IT and OT security teams have nothing to object to.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path d="M11 2L3 6v5c0 6 3.5 9.5 8 11 4.5-1.5 8-5 8-11V6L11 2z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M7.5 11l2.5 2.5 5-5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    accent: "text-blue-400",
    bg: "bg-blue-500/8",
    border: "border-blue-500/15",
    tag: "IT security approved",
  },
  {
    title: "Live in 5 Days",
    desc: "Our OT engineers come to your plant. Day 1–2 camera audit. Day 3–4 model training on your footage. Day 5 go-live. Your team writes zero code.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <circle cx="11" cy="11" r="9" stroke="currentColor" strokeWidth="1.6"/>
        <path d="M11 6v5l3 3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    accent: "text-emerald-400",
    bg: "bg-emerald-500/8",
    border: "border-emerald-500/15",
    tag: "No disruption to operations",
  },
  {
    title: "24/7 OT-Literate Support",
    desc: "15-minute SLA for critical alerts. Engineers who understand OT systems, not Tier-1 helpdesk tickets. A dedicated plant success manager for 90 days.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path d="M4.5 5.5A8.5 8.5 0 0118 11a8.5 8.5 0 01-13.5 5.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
        <path d="M4.5 5.5v4h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="11" cy="11" r="2" fill="currentColor" opacity=".4"/>
      </svg>
    ),
    accent: "text-orange-400",
    bg: "bg-orange-500/8",
    border: "border-orange-500/15",
    tag: "Who you call at 3am",
  },
];

export default function Differentiators() {
  return (
    <section className="section-dark py-14 border-b border-white/[0.05]">
      {/* Subtle top line */}
      <div className="divider-glow absolute top-0 left-0 right-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Label */}
        <p className="text-center text-[0.6875rem] font-bold tracking-[0.15em] uppercase text-[#3A5A72] mb-8">
          Why manufacturers choose Ripik over alternatives
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {diffs.map((d) => (
            <div
              key={d.title}
              className={`glass-hover rounded-2xl p-5 ${d.bg} border ${d.border} flex flex-col gap-4`}
            >
              {/* Icon + tag row */}
              <div className="flex items-start justify-between gap-2">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${d.bg} border ${d.border} ${d.accent}`}>
                  {d.icon}
                </div>
                <span className={`text-[0.6rem] font-bold tracking-wider uppercase px-2 py-1 rounded-full border ${d.border} ${d.accent} ${d.bg} whitespace-nowrap`}>
                  {d.tag}
                </span>
              </div>

              {/* Text */}
              <div>
                <h3 className="font-display text-base font-bold text-white mb-2">{d.title}</h3>
                <p className="text-[0.8125rem] text-[#5A7A96] leading-relaxed">{d.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
