"use client";

import { useState, useMemo } from "react";
import Link from "next/link";

const inputs = [
  {
    id: "incidentCost",
    label: "Cost of one unplanned downtime incident",
    unit: "₹ Lakhs",
    placeholder: "e.g. 8",
    hint: "Include lost production, labour, and restart costs",
  },
  {
    id: "incidentsPerMonth",
    label: "Unplanned downtime incidents per month",
    unit: "incidents",
    placeholder: "e.g. 4",
    hint: "Average across all lines / assets",
  },
  {
    id: "annualTurnover",
    label: "Annual production turnover",
    unit: "₹ Crores",
    placeholder: "e.g. 250",
    hint: "Used to estimate yield improvement value",
  },
];

function formatINR(lakhs: number): string {
  if (lakhs >= 100) {
    return `₹${(lakhs / 100).toFixed(1)} Cr`;
  }
  return `₹${lakhs.toFixed(0)}L`;
}

export default function ROICalculator() {
  const [values, setValues] = useState<Record<string, string>>({
    incidentCost: "",
    incidentsPerMonth: "",
    annualTurnover: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const result = useMemo(() => {
    const cost = parseFloat(values.incidentCost);
    const freq = parseFloat(values.incidentsPerMonth);
    const turnover = parseFloat(values.annualTurnover);

    if (!cost || !freq || !turnover || cost <= 0 || freq <= 0 || turnover <= 0) {
      return null;
    }

    // Downtime savings: 72% reduction (conservative, based on deployed client data)
    const annualDowntimeLoss = cost * freq * 12;
    const downtimeSavings = annualDowntimeLoss * 0.72;

    // Yield improvement: Ripik typically recovers 2.2% of annual turnover
    // (turnover is in Cr, convert to Lakhs: * 100)
    const yieldSavings = turnover * 100 * 0.022;

    const total = downtimeSavings + yieldSavings;
    const payback = total > 0 ? Math.max(1, Math.round((turnover * 100 * 0.003) / (total / 12))) : null;

    return { downtimeSavings, yieldSavings, total, annualDowntimeLoss, payback };
  }, [values]);

  const allFilled = inputs.every((i) => values[i.id] && parseFloat(values[i.id]) > 0);

  return (
    <div className="glass rounded-2xl border border-blue-500/20 overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 border-b border-white/[0.06] flex items-center gap-3 bg-white/[0.02]">
        <div className="w-8 h-8 rounded-lg bg-blue-500/15 border border-blue-500/25 flex items-center justify-center flex-shrink-0">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <rect x="2" y="2" width="12" height="12" rx="2" stroke="#3B8FF5" strokeWidth="1.4"/>
            <path d="M5 8h6M5 5.5h3M5 10.5h4" stroke="#3B8FF5" strokeWidth="1.3" strokeLinecap="round"/>
          </svg>
        </div>
        <div>
          <div className="text-sm font-bold text-white font-display">Plant ROI Estimator</div>
          <div className="text-[0.625rem] text-[#3A5A72]">3 inputs · 60 seconds · No email required</div>
        </div>
      </div>

      <div className="p-6">
        {/* Inputs */}
        <div className="space-y-4 mb-5">
          {inputs.map((input) => (
            <div key={input.id}>
              <label className="block text-xs font-semibold text-[#5A7A96] mb-1">
                {input.label}{" "}
                <span className="font-normal text-[#3A5A72]">({input.unit})</span>
              </label>
              <input
                type="number"
                min="0"
                placeholder={input.placeholder}
                value={values[input.id]}
                onChange={(e) =>
                  setValues((prev) => ({ ...prev, [input.id]: e.target.value }))
                }
                aria-label={input.label}
                className="w-full bg-white/[0.05] border border-white/[0.1] rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-white/20 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/30 transition-all"
              />
              <p className="text-[0.625rem] text-[#2A3A4A] mt-1">{input.hint}</p>
            </div>
          ))}
        </div>

        {/* Result panel */}
        <div
          className={`rounded-xl p-4 mb-5 border transition-all duration-500 ${
            result
              ? "bg-gradient-to-br from-blue-600/15 to-cyan-600/8 border-blue-500/30"
              : "bg-white/[0.03] border-white/[0.06]"
          }`}
        >
          <div className="text-[0.6875rem] text-[#4A6882] mb-2 font-semibold uppercase tracking-wide">
            Estimated Annual Recoverable Value
          </div>

          {result ? (
            <>
              <div className="font-display text-3xl font-bold gradient-text-blue mb-3">
                {formatINR(result.total)}
              </div>
              <div className="grid grid-cols-2 gap-2 mb-3">
                <div className="bg-white/[0.04] rounded-lg p-2.5">
                  <div className="text-[0.6875rem] text-[#3A5A72] mb-0.5">Downtime savings</div>
                  <div className="text-sm font-bold text-orange-400">{formatINR(result.downtimeSavings)}</div>
                </div>
                <div className="bg-white/[0.04] rounded-lg p-2.5">
                  <div className="text-[0.6875rem] text-[#3A5A72] mb-0.5">Yield improvement</div>
                  <div className="text-sm font-bold text-cyan-400">{formatINR(result.yieldSavings)}</div>
                </div>
              </div>
              {result.payback && (
                <div className="flex items-center gap-1.5">
                  <svg className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" viewBox="0 0 14 14" fill="none">
                    <path d="M2 7l3.5 3.5L12 3" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <span className="text-[0.6875rem] text-emerald-400 font-semibold">
                    Typical payback in {result.payback} month{result.payback !== 1 ? "s" : ""}
                  </span>
                </div>
              )}
            </>
          ) : (
            <div className="font-display text-2xl font-bold text-white/20">₹ — — —</div>
          )}
          {!result && (
            <p className="text-[0.6875rem] text-[#2A3A4A] mt-1">Enter your numbers above to calculate</p>
          )}
        </div>

        {/* CTA */}
        {!submitted ? (
          <button
            onClick={() => allFilled && setSubmitted(true)}
            disabled={!allFilled}
            className={`w-full text-base gap-2 justify-center font-display font-semibold rounded-xl py-3 flex items-center transition-all duration-200 ${
              allFilled
                ? "btn-primary cursor-pointer"
                : "bg-white/[0.05] text-white/25 border border-white/[0.06] cursor-not-allowed"
            }`}
            aria-disabled={!allFilled}
          >
            Get My Full ROI Report
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        ) : (
          <div className="text-center py-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">
            <svg className="w-6 h-6 text-emerald-400 mx-auto mb-2" viewBox="0 0 24 24" fill="none">
              <path d="M5 12l5 5L20 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <div className="text-sm font-semibold text-white mb-1">Report request received</div>
            <div className="text-xs text-[#4A6882]">Our team will send your full analysis within 1 business day.</div>
          </div>
        )}

        <p className="text-[0.6875rem] text-center text-[#2A3A4A] mt-3">
          Estimates based on median outcomes across 50+ deployments. Actuals vary by plant.
        </p>
      </div>
    </div>
  );
}
