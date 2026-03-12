import { ArrowRight, Calendar } from "lucide-react";

export default function CTA() {
  return (
    <section id="cta" className="w-full py-32 px-8 bg-[#08080f] border-t border-white/[0.06]">
      <div className="max-w-3xl mx-auto w-full text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
          Your next enterprise deal
          <br />
          shouldn&apos;t wait on legal.
        </h2>
        <p className="text-xl text-gray-400 mb-12 max-w-xl mx-auto leading-relaxed">
          Start your free trial today. No credit card required. First contract
          reviewed free.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-10">
          <a
            href="#"
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-indigo-600 text-white px-9 py-4 rounded-xl text-base font-semibold hover:bg-indigo-500 transition-colors shadow-lg shadow-indigo-900/40"
          >
            Start free trial
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="#"
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto text-gray-300 border border-white/10 px-9 py-4 rounded-xl text-base font-medium hover:bg-white/5 hover:text-white transition-colors"
          >
            <Calendar className="w-4 h-4" />
            Schedule a 30-min call
          </a>
        </div>

        <p className="text-gray-600 text-sm">
          No retainer. No long-term commitment. Cancel anytime.
        </p>
      </div>
    </section>
  );
}
