const steps = [
  {
    number: "01",
    title: "Upload your contract",
    description:
      "Drag and drop your contract — MSA, SOW, NDA, or anything else — directly into the SaaS Law platform. We accept Word, PDF, and Google Docs.",
  },
  {
    number: "02",
    title: "AI flags the risks",
    description:
      "Our AI instantly surfaces non-standard clauses, missing protections, and high-risk language. You see a plain-English summary of every issue — no legalese.",
  },
  {
    number: "03",
    title: "Attorney reviews & redlines",
    description:
      "A SaaS-specialized attorney reviews the AI analysis, adds context, and produces a clean redline in under 2 hours. You get a tracked-changes document ready to send.",
  },
  {
    number: "04",
    title: "Negotiate & close",
    description:
      "Use our platform to manage back-and-forth with the counterparty. Every version is tracked. When both sides agree, execute and move on.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="w-full py-32 px-8 bg-[#0e0e1a]">
      <div className="max-w-6xl mx-auto w-full">
        <div className="max-w-2xl mb-20">
          <p className="text-indigo-400 text-sm font-semibold uppercase tracking-widest mb-4">
            How It Works
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
            From upload to approved
            <br />
            <span className="text-indigo-400">in one afternoon.</span>
          </h2>
          <p className="text-lg text-gray-400 leading-relaxed">
            Our process eliminates the back-and-forth that makes traditional legal
            review so slow. No intake calls, no retainers, no waiting.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-20">
          {steps.map((step) => (
            <div key={step.number}>
              <div className="text-6xl font-black text-white/[0.06] mb-5 leading-none">
                {step.number}
              </div>
              <h3 className="font-semibold text-white mb-3">{step.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Before / After */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="rounded-2xl p-8 border border-white/[0.06] bg-[#08080f]">
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-600 mb-6">
              Before SaaS Law
            </p>
            <ul className="space-y-4 text-sm text-gray-500">
              {[
                "Email contract to legal, wait 1–2 days for acknowledgment",
                "Schedule kickoff call to review priorities",
                "Wait 3–5 business days for first redline",
                "Multiple rounds of back-and-forth over 2–3 weeks",
                "Deal slips, counterparty loses interest",
                "Close date pushed to next quarter",
              ].map((item) => (
                <li key={item} className="flex gap-3 items-start">
                  <span className="text-red-500 mt-0.5 flex-shrink-0">✕</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl p-8 border border-indigo-500/20 bg-indigo-600/[0.05]">
            <p className="text-xs font-semibold uppercase tracking-widest text-indigo-400 mb-6">
              With SaaS Law
            </p>
            <ul className="space-y-4 text-sm text-gray-400">
              {[
                "Upload contract to platform — takes 60 seconds",
                "AI flags issues immediately, no kickoff needed",
                "Attorney review complete in under 2 hours",
                "Platform manages all revisions in one thread",
                "Counterparty closes same week",
                "Revenue recognized this quarter",
              ].map((item) => (
                <li key={item} className="flex gap-3 items-start">
                  <span className="text-green-400 mt-0.5 flex-shrink-0">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
