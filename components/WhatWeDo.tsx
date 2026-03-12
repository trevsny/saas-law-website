import {
  FileText,
  ShieldCheck,
  Zap,
  RefreshCw,
  MessageSquare,
  Lock,
} from "lucide-react";

const services = [
  {
    icon: FileText,
    title: "Master Service Agreements",
    description:
      "We negotiate and redline your MSAs with enterprise buyers — protecting your IP, limiting liability, and keeping standard terms that don't require custom legal review every time.",
  },
  {
    icon: RefreshCw,
    title: "Statements of Work",
    description:
      "Scope creep starts in the SOW. We tighten your deliverable definitions, milestone schedules, and acceptance criteria so disputes don't eat into your margins.",
  },
  {
    icon: Lock,
    title: "NDAs & Confidentiality",
    description:
      "Mutual and one-way NDAs reviewed and returned same-day. Stop losing momentum on deals over a simple NDA that's been in legal review for a week.",
  },
  {
    icon: ShieldCheck,
    title: "SaaS Subscription Agreements",
    description:
      "Your standard customer agreement sets the baseline for every deal. We build agreements that protect you at scale — from data handling to auto-renewal to termination rights.",
  },
  {
    icon: MessageSquare,
    title: "Vendor & Partner Contracts",
    description:
      "API agreements, reseller deals, subprocessor agreements — reviewed with your business model in mind so every integration and partnership is protected.",
  },
  {
    icon: Zap,
    title: "Redlines & Negotiation",
    description:
      "Received a customer's red-lined agreement? We respond with counter-redlines fast. Our AI flags non-standard clauses instantly and our attorneys close the deal.",
  },
];

export default function WhatWeDo() {
  return (
    <section id="what-we-do" className="w-full py-32 px-8 bg-[#08080f]">
      <div className="max-w-6xl mx-auto w-full">
        <div className="max-w-2xl mb-20">
          <p className="text-indigo-400 text-sm font-semibold uppercase tracking-widest mb-4">
            Services
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
            Every contract between
            <br />
            you and your revenue.
          </h2>
          <p className="text-lg text-gray-400 leading-relaxed">
            SaaS Law handles the full range of commercial agreements that SaaS
            companies deal with — from your first enterprise deal to your
            thousandth renewal.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((svc) => {
            const Icon = svc.icon;
            return (
              <div
                key={svc.title}
                className="group p-7 rounded-2xl border border-white/[0.06] bg-[#0e0e1a] hover:border-indigo-500/30 hover:bg-indigo-600/[0.04] transition-all"
              >
                <div className="w-11 h-11 bg-indigo-600/15 rounded-xl flex items-center justify-center mb-5 group-hover:bg-indigo-600 transition-colors">
                  <Icon className="w-5 h-5 text-indigo-400 group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-semibold text-white mb-3">{svc.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {svc.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
