import { ArrowRight, Clock, CheckCircle } from "lucide-react";

export default function Hero() {
  return (
    <section className="w-full pt-40 md:pt-52 pb-32 px-8 bg-[#08080f]">
      <div className="max-w-4xl mx-auto w-full text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-indigo-600/10 text-indigo-400 border border-indigo-500/20 text-sm font-medium px-4 py-2 rounded-full mb-10">
          <span className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse" />
          AI-Powered Legal Review
        </div>

        {/* Headline */}
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tight mb-8">
          Stop letting legal
          <br />
          <span className="text-indigo-400">slow your revenue.</span>
        </h1>

        {/* Subheadline */}
        <p className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto mb-5 leading-relaxed">
          Contracts reviewed and redlined in{" "}
          <span className="text-white font-semibold">under 2 hours</span>
          {" "}— not 3–5 business days.
        </p>

        <p className="text-base text-gray-600 mb-12">
          Trusted by 200+ SaaS companies to close deals faster
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <a
            href="#cta"
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-indigo-600 text-white px-8 py-4 rounded-xl text-base font-semibold hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-900/50"
          >
            Start free trial
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="#cta"
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto text-gray-300 px-8 py-4 rounded-xl text-base font-medium hover:text-white hover:bg-white/5 transition-colors border border-white/10"
          >
            Schedule a call
          </a>
        </div>

        {/* Differentiators */}
        <div className="flex flex-wrap justify-center gap-8 text-sm text-gray-500">
          {[
            "No retainer required",
            "MSAs, SOWs, NDAs & more",
            "Real attorneys, AI-accelerated",
          ].map((item) => (
            <div key={item} className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-indigo-500 flex-shrink-0" />
              {item}
            </div>
          ))}
        </div>
      </div>

      {/* Dashboard mockup */}
      <div className="max-w-5xl mx-auto w-full mt-24">
        <div className="rounded-2xl border border-white/[0.07] overflow-hidden shadow-2xl shadow-black/60 bg-[#0e0e1a]">
          {/* Browser chrome */}
          <div className="bg-[#131320] px-5 py-3.5 flex items-center gap-3 border-b border-white/[0.06]">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/70" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
              <div className="w-3 h-3 rounded-full bg-green-500/70" />
            </div>
            <div className="flex-1 bg-white/5 rounded-md mx-4 px-3 py-1.5 text-xs text-gray-600 text-center">
              app.saaslaw.com
            </div>
          </div>
          {/* Dashboard content */}
          <div className="p-8 md:p-10">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="font-semibold text-white text-base mb-1">Contract Review Dashboard</h3>
                <p className="text-sm text-gray-500">3 contracts pending · 1 ready</p>
              </div>
              <div className="bg-indigo-600 text-white text-xs px-4 py-2 rounded-lg font-medium">
                Upload Contract
              </div>
            </div>
            <div className="space-y-3">
              {[
                { name: "Acme Corp — MSA v3.docx", status: "Ready for review", time: "Just now", color: "green" },
                { name: "Globex Inc — SaaS Agreement.pdf", status: "AI reviewing...", time: "4 min ago", color: "indigo" },
                { name: "Initech — NDA Mutual.docx", status: "Redlines sent", time: "1 hr ago", color: "gray" },
                { name: "Umbrella Corp — SOW Q3.docx", status: "Approved ✓", time: "Yesterday", color: "gray" },
              ].map((row) => (
                <div
                  key={row.name}
                  className="flex items-center justify-between p-4 rounded-xl border border-white/[0.05] hover:bg-white/[0.03] transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-9 h-9 bg-indigo-600/15 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Clock className="w-4 h-4 text-indigo-400" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-200">{row.name}</p>
                      <p className="text-xs text-gray-600 mt-0.5">{row.time}</p>
                    </div>
                  </div>
                  <span
                    className={`text-xs font-medium px-3 py-1.5 rounded-full flex-shrink-0 ${
                      row.color === "green"
                        ? "bg-green-500/10 text-green-400"
                        : row.color === "indigo"
                        ? "bg-indigo-500/10 text-indigo-400"
                        : "bg-white/5 text-gray-500"
                    }`}
                  >
                    {row.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
