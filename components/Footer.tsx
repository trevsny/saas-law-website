import { Scale } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full py-16 px-8 bg-[#0e0e1a] border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto w-full">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-2">
            <a href="#" className="flex items-center gap-2.5 font-semibold text-white text-lg mb-4">
              <div className="w-7 h-7 bg-indigo-600 rounded-lg flex items-center justify-center">
                <Scale className="w-3.5 h-3.5 text-white" />
              </div>
              SaaS Law
            </a>
            <p className="text-sm text-gray-600 leading-relaxed max-w-xs">
              The AI-powered law firm built for SaaS companies. Contracts
              reviewed in hours, not days.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-600 mb-5">
              Services
            </p>
            <ul className="space-y-3 text-sm text-gray-600">
              {["MSA Review", "NDA Review", "SOW Review", "SaaS Agreements", "Vendor Contracts"].map(
                (item) => (
                  <li key={item}>
                    <a href="#" className="hover:text-gray-300 transition-colors">
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-600 mb-5">
              Company
            </p>
            <ul className="space-y-3 text-sm text-gray-600">
              {["About", "Blog", "Careers", "Privacy Policy", "Terms of Service"].map(
                (item) => (
                  <li key={item}>
                    <a href="#" className="hover:text-gray-300 transition-colors">
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/[0.06] pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-700">
            © {new Date().getFullYear()} SaaS Law. All rights reserved.
          </p>
          <p className="text-xs text-gray-700 text-center">
            Attorney advertising. Prior results do not guarantee a similar outcome.
          </p>
        </div>
      </div>
    </footer>
  );
}
