import Link from "next/link";

export default function CTASection() {
  return (
    <section id="demo" className="section-dark py-24 lg:py-32 relative overflow-hidden">
      {/* Strong central glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(29,111,232,0.18) 0%, transparent 70%)",
        }}
      />
      {/* Grid overlay */}
      <div className="absolute inset-0 bg-grid opacity-50 pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 lg:px-10 text-center">
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-8">
          <div className="glow-dot" />
          <span className="eyebrow">Get Started Today</span>
        </div>

        {/* Headline */}
        <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-white mb-6 leading-[1.06]">
          Ready to Transform Your
          <br />
          <span className="gradient-text">Manufacturing Operations?</span>
        </h2>

        {/* Sub */}
        <p className="text-[1.0625rem] text-[#7A9CC4] leading-relaxed mb-10 max-w-2xl mx-auto">
          Join the manufacturers who have already eliminated unplanned downtime,
          improved yield, and reduced costs with Ripik.AI&apos;s Vision AI platform.
          A typical deployment goes live in under a week.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-14">
          <Link href="#" className="btn-primary text-base gap-2">
            Book a Free Demo
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
          <Link href="#" className="btn-secondary text-base gap-2 group">
            Talk to an Expert
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="group-hover:translate-x-0.5 transition-transform">
              <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        </div>

        {/* Trust signals */}
        <div className="flex items-center justify-center gap-6 sm:gap-10 flex-wrap">
          {[
            { icon: "🔒", text: "SOC 2 · GDPR · ISO Certified" },
            { icon: "⚡", text: "Live in under 1 week" },
            { icon: "🏭", text: "300+ use cases deployed" },
          ].map((item) => (
            <div key={item.text} className="flex items-center gap-2">
              <span className="text-base">{item.icon}</span>
              <span className="text-xs font-semibold text-[#4A6882]">{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
