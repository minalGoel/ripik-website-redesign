"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function MobileStickyCTA() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    // Show after user has scrolled past the hero (~100vh)
    const handler = () => {
      setVisible(window.scrollY > window.innerHeight * 0.8);
    };
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  if (dismissed) return null;

  return (
    <div
      className={`lg:hidden fixed bottom-0 left-0 right-0 z-40 transition-all duration-400 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
      }`}
      role="complementary"
      aria-label="Quick actions"
    >
      <div className="bg-[#030B18]/95 backdrop-blur-xl border-t border-white/[0.08] px-4 py-3 pb-safe flex items-center gap-2.5">
        <Link
          href="#roi"
          className="btn-primary flex-1 text-sm !py-2.5 justify-center gap-1.5"
          aria-label="Calculate your plant ROI"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <rect x="1.5" y="1.5" width="11" height="11" rx="1.5" stroke="currentColor" strokeWidth="1.3"/>
            <path d="M4 7h6M4 4.5h2.5M4 9.5h3.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
          </svg>
          Calculate ROI
        </Link>
        <Link
          href="#peer-proof"
          className="btn-secondary flex-1 text-sm !py-2.5 justify-center gap-1.5"
          aria-label="Talk to a reference plant"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path d="M2 3a1 1 0 011-1h8a1 1 0 011 1v6a1 1 0 01-1 1H8l-3 2v-2H3a1 1 0 01-1-1V3z" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Speak to a Plant
        </Link>
        <button
          onClick={() => setDismissed(true)}
          className="w-8 h-8 flex items-center justify-center text-[#3A5A72] hover:text-white transition-colors flex-shrink-0"
          aria-label="Dismiss quick actions bar"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path d="M3 3l8 8M11 3l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </button>
      </div>
    </div>
  );
}
