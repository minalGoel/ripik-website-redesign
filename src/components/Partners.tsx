const cloudPartners = [
  {
    name: "Microsoft Azure",
    badge: "Preferred Partner",
    desc: "Azure-certified industrial AI deployment",
  },
  {
    name: "Google Cloud",
    badge: "Technology Partner",
    desc: "GCP-optimised Vision AI workloads",
  },
  {
    name: "Amazon Web Services",
    badge: "Technology Partner",
    desc: "AWS-integrated edge and cloud deployments",
  },
];

const investors = [
  { name: "Accel", role: "Lead Investor" },
  { name: "Y Combinator", role: "YC Qualified" },
  { name: "45 Angels", role: "Distinguished Angel Network" },
];

const teamCredentials = ["Google", "MIT", "IIT Bombay", "IIT Delhi", "IIT Kharagpur"];

export default function Partners() {
  return (
    <section className="section-navy py-24 lg:py-32 border-t border-white/[0.04]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="eyebrow mb-4 block">Ecosystem &amp; Backing</span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white mb-5">
            Built with the Best, Backed by the Best
          </h2>
          <p className="text-[1.0625rem] text-[#7A9CC4] max-w-xl mx-auto leading-relaxed">
            Premier cloud providers, tier-1 investors, and a founding team from the
            world&apos;s most respected institutions.
          </p>
        </div>

        {/* Cloud partners */}
        <div className="mb-14">
          <p className="text-center text-[0.6875rem] font-bold tracking-[0.15em] uppercase text-[#3A5A72] mb-7">
            Cloud Partners
          </p>
          <div className="grid sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
            {cloudPartners.map((p) => (
              <div key={p.name} className="partner-logo flex-col gap-2 py-5">
                <span className="text-white/70 font-display font-bold text-base">{p.name}</span>
                <span className="text-[0.625rem] font-semibold tracking-wider text-cyan-500/80 uppercase">
                  {p.badge}
                </span>
                <span className="text-[0.6875rem] text-[#3A5A72]">{p.desc}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="divider-glow mb-14" />

        {/* Investors + team */}
        <div className="grid sm:grid-cols-2 gap-12">
          {/* Investors */}
          <div>
            <p className="text-[0.6875rem] font-bold tracking-[0.15em] uppercase text-[#3A5A72] mb-7">
              Investors &amp; Recognition
            </p>
            <div className="space-y-3">
              {investors.map((inv) => (
                <div
                  key={inv.name}
                  className="flex items-center justify-between glass rounded-xl px-5 py-3.5"
                >
                  <span className="font-display font-bold text-white/80">{inv.name}</span>
                  <span className="text-xs text-[#4A6882] font-medium">{inv.role}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Team pedigree */}
          <div>
            <p className="text-[0.6875rem] font-bold tracking-[0.15em] uppercase text-[#3A5A72] mb-7">
              Team Pedigree
            </p>
            <p className="text-sm text-[#6A8CA4] leading-relaxed mb-5">
              Ripik.AI is built by some of the brightest minds in AI and industrial
              engineering — alumni of the world&apos;s top technology institutions and companies.
            </p>
            <div className="flex flex-wrap gap-2">
              {teamCredentials.map((cred) => (
                <span
                  key={cred}
                  className="glass rounded-full px-3.5 py-1.5 text-xs font-semibold text-white/60 border border-white/[0.08]"
                >
                  {cred}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
