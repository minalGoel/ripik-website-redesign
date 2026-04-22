"use client";

import { useState } from "react";

const faqs = [
  {
    q: "Does this work with our existing cameras — Hikvision, Axis, Dahua?",
    a: "Yes. Ripik.AI is camera-agnostic and has been deployed on Hikvision, Axis, Dahua, Bosch, Sony, and generic IP cameras. We audit your existing setup on Day 1 and confirm compatibility before any commitment. In over 95% of deployments, no new cameras have been needed.",
  },
  {
    q: "Do we need to connect to the cloud? Our IT security won't allow it.",
    a: "No cloud connection required — ever. Ripik.AI deploys fully air-gapped on your on-premises infrastructure. All processing happens locally. No data leaves your plant network. Our deployment has passed the IT security review of multiple Fortune 500 manufacturing groups.",
  },
  {
    q: "How long does implementation actually take? Your '5 days' claim sounds too fast.",
    a: "Day 1–2: Our OT engineers are on-site doing the camera audit and use-case scoping. Day 3–4: We train and validate the AI models on footage from your specific plant environment. Day 5–7: Go-live with your team observing. The timeline holds because we've done this 300+ times — the models are pre-trained on industrial environments and fine-tuned, not built from scratch.",
  },
  {
    q: "What happens when a model makes a wrong prediction — a false alert?",
    a: "False alert rates are typically below 3% by Week 2, as the model calibrates to your specific environment. Alert routing can be configured with confidence thresholds — only high-confidence anomalies trigger immediate action. Your team reviews a daily digest for lower-confidence signals. Every alert generates a feedback loop that improves accuracy automatically.",
  },
  {
    q: "Who do we call when something fails at 3am during a shift?",
    a: "A dedicated OT-literate engineer, not a helpdesk ticket. Our 15-minute SLA for critical alerts is staffed 24/7 by engineers who understand your process, not generic software support. For the first 90 days, you have a named Plant Success Manager whose number your shift supervisors can call directly.",
  },
  {
    q: "Do we need an AI team or data science capability to run this?",
    a: "No. Ripik.AI is designed to be operated by your existing plant and operations team. The dashboard is built for shift supervisors, not data scientists. If you want to build custom models in the future, the Ripik Vision Sandbox lets your team do this without writing code.",
  },
  {
    q: "How is this different from Cognex, Keyence, or other machine vision vendors?",
    a: "Cognex and Keyence require controlled lighting, precise camera placement, and dedicated integration engineers — they're built for discrete manufacturing quality inspection. Ripik.AI is built for uncontrolled industrial environments: variable lighting, dust, heat, and wide-area monitoring. We also run on your existing IP cameras (not proprietary hardware), deploy in days (not months), and cover process monitoring — conveyor health, thermal anomalies, material sizing — not just pass/fail quality gates.",
  },
  {
    q: "What does pricing look like?",
    a: "Ripik.AI is priced as an annual SaaS subscription based on the number of use cases deployed and the scale of deployment. A typical first deployment (2–3 use cases, one plant) is sized for a 6–9 month payback. We start with a paid pilot — not a free trial — so both sides are committed to success. Your ROI estimate from the calculator above is the baseline we hold ourselves to.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="section-light py-24 lg:py-28">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="eyebrow mb-4 block" style={{ color: "#1D6FE8" }}>
            FAQ
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#0F1D2E] mb-5">
            The questions every plant head asks
          </h2>
          <p className="text-[1.0625rem] text-[#4A6882] max-w-xl mx-auto leading-relaxed">
            No hand-waving. Here are the exact objections we hear from operations
            leaders — and the straight answers.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, i) => {
            const isOpen = open === i;
            return (
              <div
                key={i}
                className={`bg-white border rounded-xl overflow-hidden transition-all duration-200 ${
                  isOpen ? "border-blue-200 shadow-sm shadow-blue-100/50" : "border-[#E2EAF4]"
                }`}
              >
                <button
                  className="w-full flex items-start justify-between gap-4 px-6 py-4 text-left"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${i}`}
                  id={`faq-question-${i}`}
                >
                  <span
                    className={`font-display text-[0.9375rem] font-semibold leading-snug transition-colors ${
                      isOpen ? "text-blue-700" : "text-[#0F1D2E]"
                    }`}
                  >
                    {faq.q}
                  </span>
                  <div
                    className={`w-6 h-6 rounded-full border flex items-center justify-center flex-shrink-0 mt-0.5 transition-all duration-200 ${
                      isOpen
                        ? "border-blue-400 bg-blue-50 rotate-45"
                        : "border-[#CBD5E1] bg-white"
                    }`}
                    aria-hidden="true"
                  >
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <path
                        d="M5 2v6M2 5h6"
                        stroke={isOpen ? "#1D6FE8" : "#94A3B8"}
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                </button>

                <div
                  id={`faq-answer-${i}`}
                  role="region"
                  aria-labelledby={`faq-question-${i}`}
                  className={`transition-all duration-300 ease-in-out overflow-hidden ${
                    isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="px-6 pb-5 text-[0.9375rem] text-[#4A6882] leading-relaxed border-t border-[#F1F5F9] pt-4">
                    {faq.a}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <p className="text-center text-sm text-[#6A8CA4] mt-10">
          Still have questions?{" "}
          <a
            href="#contact"
            className="text-blue-600 font-semibold hover:text-blue-700 transition-colors underline underline-offset-2"
          >
            Talk directly to an OT engineer
          </a>{" "}
          — no sales rep, no script.
        </p>
      </div>
    </section>
  );
}
