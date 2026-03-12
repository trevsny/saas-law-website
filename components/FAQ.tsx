"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "How does the 2-hour turnaround actually work?",
    a: "When you upload a contract, our AI immediately analyzes it for non-standard clauses, missing protections, and common red flags specific to SaaS agreements. This analysis is handed off to a SaaS-specialized attorney who validates the findings, adds strategic context, and produces a redlined document. Because the AI does the heavy lifting of reading and flagging, the attorney spends their time on what matters — judgment, not reading.",
  },
  {
    q: "Are these real attorneys reviewing my contracts?",
    a: "Yes. SaaS Law is a licensed law firm. Every contract is reviewed and redlined by a licensed attorney. The AI accelerates the process but does not replace the legal judgment. Your redlines carry the weight of attorney-client work product.",
  },
  {
    q: "What types of contracts can you review?",
    a: "We specialize in commercial SaaS agreements: Master Service Agreements, SaaS Subscription Agreements, Statements of Work, NDAs, Data Processing Agreements, reseller and partner agreements, and vendor contracts. If it's a commercial contract a SaaS company touches, we handle it.",
  },
  {
    q: "How much does it cost?",
    a: "SaaS Law operates on a flat monthly subscription — no billable hours, no per-contract fees, no surprises. Plans are based on contract volume. Free trial included with no credit card required. Book a call and we'll walk you through pricing for your contract volume.",
  },
  {
    q: "Is my contract data secure and confidential?",
    a: "All contracts are covered by attorney-client privilege. Data is encrypted in transit and at rest, stored on SOC 2 compliant infrastructure, and never used to train AI models. We take confidentiality seriously — it's the foundation of what a law firm does.",
  },
  {
    q: "What if I need to negotiate back-and-forth multiple times?",
    a: "All revisions are managed inside the platform. When your counterparty sends a revised version, you upload it and we turn around another set of redlines in the same timeframe. There's no limit on revision rounds within your plan.",
  },
  {
    q: "Can SaaS Law replace my in-house legal team?",
    a: "For many early and growth-stage SaaS companies, yes — SaaS Law handles the commercial contract work that would otherwise require a full-time in-house counsel. For companies with existing legal teams, we often function as a force multiplier, handling contract review so in-house counsel can focus on strategic work.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="w-full py-32 px-8 bg-[#0e0e1a] border-t border-white/[0.06]">
      <div className="max-w-3xl mx-auto w-full">
        <div className="text-center mb-16">
          <p className="text-indigo-400 text-sm font-semibold uppercase tracking-widest mb-4">
            FAQ
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
            Common questions
          </h2>
        </div>

        <div className="space-y-2">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="rounded-xl border border-white/[0.06] bg-[#08080f] overflow-hidden"
            >
              <button
                className="w-full flex items-center justify-between px-7 py-6 text-left"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className="font-medium text-gray-200 text-sm pr-6">
                  {faq.q}
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-gray-600 flex-shrink-0 transition-transform ${
                    open === i ? "rotate-180" : ""
                  }`}
                />
              </button>
              {open === i && (
                <div className="px-7 pb-6">
                  <p className="text-sm text-gray-500 leading-relaxed">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
