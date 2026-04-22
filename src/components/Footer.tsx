import Link from "next/link";

const footerLinks = {
  "Vision AI Agents": [
    { label: "BeltMind", href: "#" },
    { label: "JamGuard", href: "#" },
    { label: "SizeSense", href: "#" },
    { label: "ThermoSense", href: "#" },
    { label: "All Use Cases", href: "#" },
  ],
  "Platform": [
    { label: "Ripik Vision", href: "#" },
    { label: "AI Sandbox", href: "#" },
    { label: "Ripik Optimus", href: "#" },
    { label: "Ripik Ingenium", href: "#" },
    { label: "Security & Compliance", href: "#" },
  ],
  "Industries": [
    { label: "Steel", href: "#" },
    { label: "Cement", href: "#" },
    { label: "Aluminum", href: "#" },
    { label: "Power", href: "#" },
    { label: "Pharma & Chemicals", href: "#" },
  ],
  "Company": [
    { label: "About Us", href: "#" },
    { label: "Why Ripik.AI", href: "#" },
    { label: "Success Stories", href: "#" },
    { label: "Partner with Us", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Contact", href: "#" },
  ],
};

const certs = ["SOC 2 Type II", "GDPR Compliant", "ISO 27001"];

export default function Footer() {
  return (
    <footer className="bg-[#020810] border-t border-white/[0.05]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Main footer */}
        <div className="py-16 grid sm:grid-cols-2 lg:grid-cols-6 gap-10">
          {/* Brand column */}
          <div className="sm:col-span-2">
            {/* Logo */}
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-md shadow-blue-600/20">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8C3 5.24 5.24 3 8 3s5 2.24 5 5-2.24 5-5 5S3 10.76 3 8z" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
                  <path d="M8 5.5v5M5.5 8h5" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </div>
              <span className="text-white font-bold text-xl tracking-tight font-display">
                Ripik<span className="text-cyan-400">.</span>AI
              </span>
            </div>

            <p className="text-sm text-[#4A6882] leading-relaxed mb-6 max-w-[16rem]">
              The Vision AI platform for process manufacturing — reducing variability
              and maximising yield, 24/7.
            </p>

            {/* Cert badges */}
            <div className="flex flex-wrap gap-2 mb-6">
              {certs.map((c) => (
                <span
                  key={c}
                  className="text-[0.6rem] font-bold tracking-wider text-[#3A5A72] border border-white/[0.07] rounded-full px-2.5 py-1 uppercase"
                >
                  {c}
                </span>
              ))}
            </div>

            {/* Social */}
            <div className="flex items-center gap-3">
              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/company/ripik-ai"
                className="w-8 h-8 rounded-lg glass flex items-center justify-center text-[#4A6882] hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/>
                  <circle cx="4" cy="4" r="2"/>
                </svg>
              </a>
              {/* Twitter/X */}
              <a
                href="#"
                className="w-8 h-8 rounded-lg glass flex items-center justify-center text-[#4A6882] hover:text-white transition-colors"
                aria-label="X (Twitter)"
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h4 className="text-xs font-bold tracking-[0.12em] uppercase text-[#3A5A72] mb-5">
                {section}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-[#4A6882] hover:text-white transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="py-6 border-t border-white/[0.05] flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[0.6875rem] text-[#2A3A4A]">
            © {new Date().getFullYear()} Ripik.AI Technologies Pvt. Ltd. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((item) => (
              <Link
                key={item}
                href="#"
                className="text-[0.6875rem] text-[#2A3A4A] hover:text-[#4A6882] transition-colors"
              >
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
