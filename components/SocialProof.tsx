export default function SocialProof() {
  const stats = [
    { value: "< 2hrs", label: "Average contract turnaround" },
    { value: "200+", label: "SaaS companies served" },
    { value: "$2.4M", label: "Revenue unlocked for clients" },
    { value: "98%", label: "Client satisfaction rate" },
  ];

  const logos = ["Acme Corp", "Globex", "Initech", "Umbrella", "Soylent Co", "Nakatomi"];

  return (
    <section className="w-full py-24 px-8 bg-[#0e0e1a] border-y border-white/[0.06]">
      <div className="max-w-6xl mx-auto w-full">
        <p className="text-center text-xs text-gray-600 font-semibold uppercase tracking-widest mb-10">
          Trusted by fast-growing SaaS companies
        </p>

        {/* Logo strip */}
        <div className="flex flex-wrap justify-center gap-10 mb-20">
          {logos.map((logo) => (
            <div key={logo} className="text-gray-700 font-bold text-lg tracking-tight select-none">
              {logo}
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-4xl md:text-5xl font-bold text-indigo-400 mb-3">{stat.value}</p>
              <p className="text-sm text-gray-500 leading-snug">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
