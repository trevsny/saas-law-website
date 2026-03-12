"use client";
import { useState } from "react";
import { Menu, X, Scale } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#08080f]/80 backdrop-blur-xl border-b border-white/[0.06]">
      <div className="max-w-6xl mx-auto w-full px-8 flex items-center justify-between h-18" style={{ height: "4.5rem" }}>
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 font-semibold text-white text-lg">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
            <Scale className="w-4 h-4 text-white" />
          </div>
          SaaS Law
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-10 text-sm text-gray-400">
          <a href="#what-we-do" className="hover:text-white transition-colors">Services</a>
          <a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a>
          <a href="#testimonials" className="hover:text-white transition-colors">Clients</a>
          <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
        </div>

        {/* Desktop CTAs */}
        <div className="hidden md:flex items-center gap-4">
          <a href="#cta" className="text-sm text-gray-400 hover:text-white transition-colors">
            Schedule a call
          </a>
          <a
            href="#cta"
            className="text-sm bg-indigo-600 text-white px-5 py-2.5 rounded-lg hover:bg-indigo-500 transition-colors font-medium"
          >
            Start free trial
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-gray-400 hover:text-white transition-colors"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-white/[0.06] bg-[#0e0e1a] px-8 py-6 flex flex-col gap-5 text-sm text-gray-400">
          <a href="#what-we-do" onClick={() => setOpen(false)} className="hover:text-white transition-colors">Services</a>
          <a href="#how-it-works" onClick={() => setOpen(false)} className="hover:text-white transition-colors">How It Works</a>
          <a href="#testimonials" onClick={() => setOpen(false)} className="hover:text-white transition-colors">Clients</a>
          <a href="#faq" onClick={() => setOpen(false)} className="hover:text-white transition-colors">FAQ</a>
          <hr className="border-white/[0.06]" />
          <a href="#cta" onClick={() => setOpen(false)} className="hover:text-white transition-colors">Schedule a call</a>
          <a
            href="#cta"
            onClick={() => setOpen(false)}
            className="bg-indigo-600 text-white text-center py-3 rounded-lg font-medium hover:bg-indigo-500 transition-colors"
          >
            Start free trial
          </a>
        </div>
      )}
    </nav>
  );
}
