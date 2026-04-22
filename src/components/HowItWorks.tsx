import Link from "next/link";

const steps = [
  {
    days: "Day 1–2",
    phase: "Plant Assessment",
    headline: "Our OT engineers come to you",
    desc: "We walk your plant floor, audit your existing cameras, and scope the highest-impact use cases for your specific operation. No site preparation needed from your team.",
    deliverable: "Use-case prioritisation report",
    tasks: [
      "Camera compatibility audit",
      "Use-case ROI scoping",
      "Integration checkpoint with your IT/OT team",
    ],
    color: "blue",
    accentColor: "text-blue-400",
    borderColor: "border-blue-500/25",
    bgColor: "bg-blue-500/8",
    number: "01",
  },
  {
    days: "Day 3–4",
    phase: "Model Training",
    headline: "AI trained on your actual footage",
    desc: "We train and validate the Vision AI models on footage from your specific plant environment — your dust levels, your lighting, your camera angles. No generic models. No guesswork.",
    deliverable: "Validated AI models, ready for production",
    tasks: [
      "On-site footage collection",
      "Model training on your conditions",
      "Accuracy validation against your team's sign-off",
    ],
    color: "cyan",
    accentColor: "text-cyan-400",
    borderColor: "border-cyan-500/25",
    bgColor: "bg-cyan-500/8",
    number: "02",
  },
  {
    days: "Day 5–7",
    phase: "Go Live",
    headline: "Production deployment — your team in control",
    desc: "Agents go live with your operations team observing. Live alerts routed to your existing communication tools. Your team writes zero code and opens zero firewall ports.",
    deliverable: "Live agents, first alerts, dashboard access",
    tasks: [
      "Air-gapped deployment, no cloud connection",
      "Alert routing to your existing tools (WhatsApp, DCS, SCADA)",
      "Live handover with your plant team",
    ],
    color: "emerald",
    accentColor: "text-emerald-400",
    borderColor: "border-emerald-500/25",
    bgColor: "bg-emerald-500/8",
    number: "03",
  },
];

const support = [
  { label: "15-min SLA", desc: "Critical alert response" },
  { label: "90-day", desc: "Dedicated plant success manager" },
  { label: "24/7", desc: "OT-literate engineering support" },
  { label: "Local language", desc: "Support in Hindi & English" },
];

export default function HowItWorks() {
  return (
    <section className="section-navy py-24 lg:py-32 border-t border-white/[0.04]">
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="eyebrow mb-4 block">Implementation</span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white mb-5">
            What Happens in Your Plant,{" "}
            <span className="gradient-text">Week One</span>
          </h2>
          <p className="text-[1.0625rem] text-[#7A9CC4] max-w-xl mx-auto leading-relaxed">
            No months-long integration. No new hardware procurement. No
            AI engineer on your payroll. Here&apos;s exactly what the first week looks like.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Connector line — desktop only */}
          <div className="hidden lg:block absolute top-[3.25rem] left-0 right-0 h-px"
            style={{ background: "linear-gradient(90deg, transparent 5%, rgba(29,111,232,0.25) 20%, rgba(0,194,232,0.35) 50%, rgba(29,111,232,0.25) 80%, transparent 95%)" }}
          />

          <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
            {steps.map((step, idx) => (
              <div key={step.phase} className="relative flex flex-col">
                {/* Day badge */}
                <div className="flex items-center gap-3 mb-6">
                  <div className={`w-12 h-12 rounded-full glass flex items-center justify-center border ${step.borderColor} flex-shrink-0 relative z-10`}>
                    <span className={`font-display text-sm font-bold ${step.accentColor}`}>{step.number}</span>
                  </div>
                  <div>
                    <div className={`text-[0.6875rem] font-bold tracking-wider uppercase ${step.accentColor}`}>
                      {step.days}
                    </div>
                    <div className="text-xs font-semibold text-white/50">{step.phase}</div>
                  </div>
                </div>

                {/* Card */}
                <div className={`glass-hover rounded-2xl p-5 border ${step.borderColor} bg-gradient-to-br ${step.bgColor} to-transparent flex-1 flex flex-col`}>
                  <h3 className="font-display text-lg font-bold text-white mb-2 leading-snug">
                    {step.headline}
                  </h3>
                  <p className="text-sm text-[#5A7A96] leading-relaxed mb-5 flex-1">{step.desc}</p>

                  {/* Task list */}
                  <div className="space-y-2 mb-5">
                    {step.tasks.map((task) => (
                      <div key={task} className="flex items-start gap-2">
                        <svg className={`w-3.5 h-3.5 mt-0.5 flex-shrink-0 ${step.accentColor}`} viewBox="0 0 14 14" fill="none">
                          <path d="M2 7l3.5 3.5L12 3" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        <span className="text-xs text-[#4A6882]">{task}</span>
                      </div>
                    ))}
                  </div>

                  {/* Deliverable */}
                  <div className={`flex items-center gap-2 rounded-lg px-3 py-2 border ${step.borderColor} ${step.bgColor}`}>
                    <svg className={`w-3.5 h-3.5 flex-shrink-0 ${step.accentColor}`} viewBox="0 0 14 14" fill="none">
                      <rect x="2" y="2" width="10" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.3"/>
                      <path d="M4.5 7l2 2 3-3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    <span className={`text-[0.6875rem] font-semibold ${step.accentColor}`}>
                      {step.deliverable}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Support model */}
        <div className="mt-14 glass rounded-2xl p-6 border border-blue-500/15">
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6 items-center">
            <div className="lg:col-span-2">
              <div className="eyebrow mb-2 block">After Go-Live</div>
              <h3 className="font-display text-xl font-bold text-white leading-snug mb-1.5">
                When something fails at 3am — and it will — you know who to call.
              </h3>
              <p className="text-sm text-[#5A7A96]">
                Our support team understands OT systems, not just software tickets.
              </p>
            </div>
            <div className="lg:col-span-3 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {support.map((s) => (
                <div key={s.label} className="text-center bg-white/[0.03] rounded-xl p-3 border border-white/[0.06]">
                  <div className="font-display text-lg font-bold text-cyan-400">{s.label}</div>
                  <div className="text-[0.6875rem] text-[#4A6882] mt-0.5">{s.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Link href="#roi" className="btn-primary inline-flex gap-2 text-base">
            Calculate Your Plant ROI
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
