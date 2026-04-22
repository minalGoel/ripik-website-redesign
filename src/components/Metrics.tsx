const results = [
  {
    value: "82%",
    label: "Reduction in Crusher Blockages",
    context: "Cement manufacturer · Central India",
    agent: "JamGuard",
    color: "from-orange-600/20 to-orange-900/5",
    borderColor: "border-orange-500/25",
    valueColor: "text-orange-400",
    dotColor: "bg-orange-400",
  },
  {
    value: "70%",
    label: "Reduction in Temperature Failures",
    context: "Power plant · Switchyard monitoring",
    agent: "ThermoSense",
    color: "from-red-600/20 to-red-900/5",
    borderColor: "border-red-500/25",
    valueColor: "text-red-400",
    dotColor: "bg-red-400",
  },
  {
    value: "50%",
    label: "Reduction in Quality Defects",
    context: "Aerospace components · Welding inspection",
    agent: "Vision AI",
    color: "from-blue-600/20 to-blue-900/5",
    borderColor: "border-blue-500/25",
    valueColor: "text-blue-400",
    dotColor: "bg-blue-400",
  },
  {
    value: "5%",
    label: "Improvement in Power Efficiency",
    context: "Leading aluminum smelter · Potline optimisation",
    agent: "ThermoSense",
    color: "from-cyan-600/20 to-cyan-900/5",
    borderColor: "border-cyan-500/25",
    valueColor: "text-cyan-400",
    dotColor: "bg-cyan-400",
  },
];

const additionalStats = [
  { value: "2%", label: "Yield Boost", sub: "Process manufacturing client" },
  { value: "10%", label: "Throughput Gain", sub: "Chemical plant deployment" },
  { value: "15%", label: "Chemical Savings", sub: "Same deployment" },
  { value: "3%", label: "Fuel Reduction", sub: "Cement kiln optimisation" },
];

export default function Metrics() {
  return (
    <section id="metrics" className="section-dark py-24 lg:py-32 relative overflow-hidden">
      {/* Glow blob */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(29,111,232,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="eyebrow mb-4 block">Proven Impact</span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white mb-5">
            Results That Speak for Themselves
          </h2>
          <p className="text-[1.0625rem] text-[#7A9CC4] max-w-xl mx-auto leading-relaxed">
            Real outcomes from real deployments — across India&apos;s most demanding
            manufacturing environments.
          </p>
        </div>

        {/* Primary metric cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          {results.map((r) => (
            <div
              key={r.label}
              className={`metric-card bg-gradient-to-br ${r.color} ${r.borderColor} group`}
            >
              {/* Agent pill */}
              <div className="flex items-center gap-1.5 mb-5">
                <div className={`w-1.5 h-1.5 rounded-full ${r.dotColor} animate-pulse-glow`} />
                <span className="text-[0.6875rem] font-semibold text-[#4A6882] uppercase tracking-wider">
                  {r.agent}
                </span>
              </div>

              {/* Big number */}
              <div
                className={`font-display text-[3.5rem] font-bold leading-none mb-3 ${r.valueColor}`}
                style={{ textShadow: "0 0 40px currentColor" }}
              >
                {r.value}
              </div>

              {/* Label */}
              <p className="text-sm font-semibold text-white/80 leading-snug mb-2">{r.label}</p>

              {/* Context */}
              <p className="text-[0.6875rem] text-[#4A6882]">{r.context}</p>
            </div>
          ))}
        </div>

        {/* Secondary stats row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10">
          {additionalStats.map((s) => (
            <div
              key={s.label}
              className="glass rounded-xl p-4 text-center hover:border-blue-500/20 transition-colors"
            >
              <div className="font-display text-3xl font-bold gradient-text-blue mb-1">{s.value}</div>
              <div className="text-sm font-semibold text-white/70 mb-0.5">{s.label}</div>
              <div className="text-[0.6875rem] text-[#3A5A72]">{s.sub}</div>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="divider-glow mt-16" />

        {/* Bottom testimonial-style callout */}
        <div className="mt-16 text-center">
          <blockquote className="text-xl sm:text-2xl font-display font-medium text-white/80 max-w-3xl mx-auto leading-relaxed italic">
            &ldquo;Ripik.AI brings sector-specific knowledge, technical proficiency, and
            effective change management — accelerating value realisation in the most
            demanding manufacturing environments.&rdquo;
          </blockquote>
          <p className="text-sm text-[#3A5A72] mt-4 font-medium">
            Accel · Seed-stage investor in Ripik.AI
          </p>
        </div>
      </div>
    </section>
  );
}
