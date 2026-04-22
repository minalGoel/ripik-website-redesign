import Link from "next/link";

const industries = [
  {
    name: "Steel",
    desc: "Surface inspection, ladle monitoring, and process control for integrated and electric arc furnace operations.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M3 20h18M6 20V10l6-6 6 6v10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M9 20v-5h6v5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    name: "Cement",
    desc: "Kiln health monitoring, crusher jam prevention, and particle size optimisation for consistent clinker quality.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6"/>
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6"/>
        <path d="M12 3v4M12 17v4M3 12h4M17 12h4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    name: "Aluminum",
    desc: "Potline optimisation, thermal profiling, and AlF₃ consumption reduction for smelting operations.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M12 3L4 7v5c0 5 3.5 9.7 8 11 4.5-1.3 8-6 8-11V7L12 3z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    name: "Power",
    desc: "Switchyard asset monitoring, boiler inspection, and coal grading for enhanced plant reliability.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M13 2L4 14h8l-1 8 9-12h-8l1-8z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    name: "Pharma",
    desc: "Ripik Optimus for intelligent scheduling alongside visual quality inspection in pharmaceutical manufacturing.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="1.6"/>
        <path d="M8 12h8M12 8v8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    name: "Oil & Gas",
    desc: "Equipment health surveillance, leak detection, and safety compliance monitoring across upstream and downstream assets.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M12 2v4M8 6h8M6 10h12l-2 10H8L6 10z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M9 14h6M10 17h4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    name: "Chemicals",
    desc: "Reaction vessel monitoring, fill level detection, and contamination inspection across chemical processing plants.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M9 3v8L4 19h16l-5-8V3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M9 3h6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    name: "Automotive & FMCG",
    desc: "Assembly line defect detection, packaging verification, and OEE improvement for high-throughput discrete manufacturing.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="8" width="18" height="8" rx="2" stroke="currentColor" strokeWidth="1.6"/>
        <circle cx="7" cy="16" r="2" stroke="currentColor" strokeWidth="1.6"/>
        <circle cx="17" cy="16" r="2" stroke="currentColor" strokeWidth="1.6"/>
        <path d="M5 8l2-4h10l2 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
];

export default function Industries() {
  return (
    <section id="industries" className="section-light py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="text-center mb-16">
          <span
            className="eyebrow mb-4 block"
            style={{ color: "#1D6FE8" }}
          >
            Industries We Serve
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#0F1D2E] mb-5">
            Built for the Hardest Environments
          </h2>
          <p className="text-[1.0625rem] text-[#4A6882] max-w-2xl mx-auto leading-relaxed">
            From blast furnaces to pharmaceutical lines — Ripik.AI&apos;s Vision AI
            platform is purpose-built for the unique demands of each industry vertical.
          </p>
        </div>

        {/* Industry grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {industries.map((industry) => (
            <div key={industry.name} className="industry-tile group">
              <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 mb-4 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-all duration-250">
                {industry.icon}
              </div>
              <h3 className="font-display text-base font-bold text-[#0F1D2E] mb-2">{industry.name}</h3>
              <p className="text-xs text-[#6A8CA4] leading-relaxed">{industry.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Link
            href="#"
            className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold text-sm transition-colors group"
          >
            See all industry solutions
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="group-hover:translate-x-0.5 transition-transform">
              <path d="M4 8h8M9 5l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
