const testimonials = [
  {
    quote:
      "We were stalling on a $200K enterprise deal because legal couldn't turn around the MSA. SaaS Law had redlines back to the customer in 90 minutes. We closed the same week.",
    name: "Sarah K.",
    title: "VP of Sales, B2B SaaS Startup",
    avatar: "SK",
  },
  {
    quote:
      "I used to dread when a prospect sent us their paper. Now I just upload it and have something back to the customer the same afternoon. Our win rate has genuinely improved.",
    name: "Marcus T.",
    title: "CEO, Developer Tools Company",
    avatar: "MT",
  },
  {
    quote:
      "The platform gives me visibility I never had before. I can see exactly where every contract is, what the open issues are, and what's been agreed. It's replaced three email threads.",
    name: "Priya R.",
    title: "Head of Legal, Series B SaaS",
    avatar: "PR",
  },
  {
    quote:
      "Our previous firm billed us for every email. SaaS Law is a flat monthly fee and we close more deals than ever. The ROI paid for itself in the first month.",
    name: "James L.",
    title: "CFO, Vertical SaaS",
    avatar: "JL",
  },
  {
    quote:
      "I was skeptical about AI in legal. But the AI isn't replacing the lawyers — it's making them 10x faster. The quality of the redlines is the same. The speed is not.",
    name: "Aisha M.",
    title: "General Counsel, PLG Startup",
    avatar: "AM",
  },
  {
    quote:
      "We onboarded in a day. No long contracts with the firm, no billable hour surprises. It just works, and our legal costs dropped 60%.",
    name: "Tom B.",
    title: "COO, Infrastructure SaaS",
    avatar: "TB",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="w-full py-32 px-8 bg-[#08080f]">
      <div className="max-w-6xl mx-auto w-full">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <p className="text-indigo-400 text-sm font-semibold uppercase tracking-widest mb-4">
            Client Stories
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
            The deal closed.
            <br />
            The quarter was saved.
          </h2>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="break-inside-avoid bg-[#0e0e1a] rounded-2xl p-7 border border-white/[0.06]"
            >
              <div className="flex mb-5">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-amber-400 text-sm">★</span>
                ))}
              </div>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-indigo-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                  {t.avatar}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{t.name}</p>
                  <p className="text-xs text-gray-600 mt-0.5">{t.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
