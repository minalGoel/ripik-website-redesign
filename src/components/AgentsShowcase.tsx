import Link from "next/link";

const agents = [
  {
    name: "BeltMind",
    tagline: "Conveyor Belt Intelligence",
    description:
      "Continuously scans conveyor belts for surface damage, misalignments, and edge wear — sending alerts before a failure shuts down production.",
    metric: "24/7 continuous surveillance",
    industry: "Mining · Steel · Cement",
    color: "blue",
    accentFrom: "from-blue-600/20",
    accentTo: "to-blue-900/10",
    borderHover: "hover:border-blue-500/40",
    iconColor: "text-blue-400",
    iconBg: "bg-blue-500/10 border-blue-500/20",
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <rect x="2" y="9" width="18" height="4" rx="2" stroke="currentColor" strokeWidth="1.6"/>
        <circle cx="6" cy="11" r="2.5" stroke="currentColor" strokeWidth="1.6"/>
        <circle cx="16" cy="11" r="2.5" stroke="currentColor" strokeWidth="1.6"/>
        <path d="M3 7.5C3 6.67 3.67 6 4.5 6h13c.83 0 1.5.67 1.5 1.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    name: "JamGuard",
    tagline: "Crusher Protection System",
    description:
      "Detects oversized rocks and foreign objects in real-time, stopping crusher jams before they happen and protecting expensive equipment.",
    metric: "82% reduction in blockages",
    industry: "Mining · Aggregates · Cement",
    color: "orange",
    accentFrom: "from-orange-600/15",
    accentTo: "to-orange-900/5",
    borderHover: "hover:border-orange-500/40",
    iconColor: "text-orange-400",
    iconBg: "bg-orange-500/10 border-orange-500/20",
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path d="M11 3L3 19h16L11 3z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M11 9v4M11 15.5h.01" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    name: "SizeSense",
    tagline: "Particle Size Analytics",
    description:
      "Delivers real-time visibility into particle size distribution across material streams, ensuring consistent grind quality and maximising throughput.",
    metric: "95%+ sizing accuracy",
    industry: "Cement · Mining · Chemicals",
    color: "cyan",
    accentFrom: "from-cyan-600/15",
    accentTo: "to-cyan-900/5",
    borderHover: "hover:border-cyan-500/40",
    iconColor: "text-cyan-400",
    iconBg: "bg-cyan-500/10 border-cyan-500/20",
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <circle cx="7" cy="11" r="3" stroke="currentColor" strokeWidth="1.6"/>
        <circle cx="15" cy="8" r="2" stroke="currentColor" strokeWidth="1.6"/>
        <circle cx="14" cy="15" r="2.5" stroke="currentColor" strokeWidth="1.6"/>
        <path d="M3 18h16" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    name: "ThermoSense",
    tagline: "Thermal Intelligence",
    description:
      "Detects hotspots, refractory wear, and impingement risk using intelligent thermal profiling — safeguarding assets and preventing unplanned shutdowns.",
    metric: "70% fewer thermal failures",
    industry: "Steel · Aluminum · Power",
    color: "red",
    accentFrom: "from-red-600/15",
    accentTo: "to-red-900/5",
    borderHover: "hover:border-red-500/40",
    iconColor: "text-red-400",
    iconBg: "bg-red-500/10 border-red-500/20",
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path d="M11 3v8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
        <path d="M8 6.5C6.3 7.6 5 9.7 5 12a6 6 0 0012 0c0-2.3-1.3-4.4-3-5.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
        <circle cx="11" cy="14" r="2" fill="currentColor" opacity=".5"/>
      </svg>
    ),
  },
];

export default function AgentsShowcase() {
  return (
    <section id="agents" className="section-dark py-24 lg:py-32">
      {/* Subtle section glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 100%, rgba(29,111,232,0.07) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="eyebrow mb-4 block">Vision AI Agents</span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white mb-5">
            Autonomous Agents Built for Industry
          </h2>
          <p className="text-[1.0625rem] text-[#7A9CC4] max-w-2xl mx-auto leading-relaxed">
            A suite of specialised Vision AI agents — each engineered for a specific
            industrial task, working in concert to deliver operational intelligence at scale.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {agents.map((agent) => (
            <div
              key={agent.name}
              className={`glass-hover rounded-2xl p-6 flex flex-col ${agent.borderHover} bg-gradient-to-br ${agent.accentFrom} ${agent.accentTo}`}
            >
              {/* Icon */}
              <div
                className={`w-11 h-11 rounded-xl border flex items-center justify-center mb-5 ${agent.iconBg} ${agent.iconColor}`}
              >
                {agent.icon}
              </div>

              {/* Name + tagline */}
              <div className="mb-3">
                <h3 className="font-display text-xl font-bold text-white tracking-tight">
                  {agent.name}
                </h3>
                <p className={`text-sm font-semibold mt-0.5 ${agent.iconColor}`}>
                  {agent.tagline}
                </p>
              </div>

              {/* Description */}
              <p className="text-sm text-[#6A8CA4] leading-relaxed mb-5 flex-1">
                {agent.description}
              </p>

              {/* Metric pill */}
              <div className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 border text-xs font-semibold mb-5 w-fit ${agent.iconBg} border-current/20 ${agent.iconColor}`}>
                <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor">
                  <circle cx="5" cy="5" r="3"/>
                </svg>
                {agent.metric}
              </div>

              {/* Industry tags */}
              <div className="flex flex-col gap-1 mb-5">
                <span className="text-[0.6875rem] font-medium text-[#3A5A72] uppercase tracking-wide">
                  Industries
                </span>
                <span className="text-xs text-[#5A7A96]">{agent.industry}</span>
              </div>

              {/* Link */}
              <Link
                href="#"
                className={`text-sm font-semibold flex items-center gap-1 group ${agent.iconColor} hover:opacity-80 transition-opacity`}
              >
                Learn more
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="group-hover:translate-x-0.5 transition-transform">
                  <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-14">
          <p className="text-[#5A7A96] text-sm mb-5">
            Ripik.AI offers 300+ use cases across process manufacturing verticals.
          </p>
          <Link href="#" className="btn-secondary inline-flex gap-2 group">
            View All Use Cases
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="group-hover:translate-x-0.5 transition-transform">
              <path d="M4 8h8M9 5l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
