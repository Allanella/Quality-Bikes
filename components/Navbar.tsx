"use client";

import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { getWhatsAppLink } from "../data/bikeData";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-neutral-950/90 backdrop-blur-md border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <span className="text-2xl font-black tracking-tighter text-white uppercase italic">
            Quality<span className="text-red-600">Bikes</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold tracking-wide uppercase">
          <a href="#hero" className="hover:text-red-500 transition-colors">Home</a>
          <a href="#about" className="hover:text-red-500 transition-colors">About Us</a>
          <a href="#categories" className="hover:text-red-500 transition-colors">Categories</a>
          <a href="#featured" className="hover:text-red-500 transition-colors">Showroom</a>
          <a href="#why-choose-us" className="hover:text-red-500 transition-colors">Why Us</a>
          <a href="#contact" className="hover:text-red-500 transition-colors">Contact</a>
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <a href="tel:0759325975" className="text-neutral-400 font-medium text-sm flex items-center gap-1 hover:text-white">
            <Phone className="w-4 h-4 text-red-600" /> 0759 325 975
          </a>
          <a href="#featured" className="bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 rounded-sm font-bold text-xs uppercase tracking-wider transition-all skew-x-[-10deg]">
            <span className="inline-block skew-x-[10deg]">Order Now</span>
          </a>
        </div>

        <button onClick={() => setMobileMenuOpen(true)} className="md:hidden text-white p-2">
          <Menu className="w-6 h-6" />
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-neutral-950/98 flex flex-col p-6 justify-between">
            <div>
              <div className="flex items-center justify-between pb-8 border-b border-neutral-800">
                <span className="text-xl font-black italic tracking-tight text-white">QUALITY<span className="text-red-600">BIKES</span></span>
                <button onClick={() => setMobileMenuOpen(false)} className="text-white p-2"><X className="w-6 h-6" /></button>
              </div>
              <nav className="flex flex-col gap-6 text-xl font-bold uppercase tracking-wider pt-10">
                {["hero", "about", "categories", "featured", "why-choose-us", "contact"].map((sec) => (
                  <a key={sec} href={`#${sec}`} onClick={() => setMobileMenuOpen(false)} className="hover:text-red-500 transition-colors capitalize">{sec.replace(/-/g, ' ')}</a>
                ))}
              </nav>
            </div>
            <div className="border-t border-neutral-800 pt-6 flex flex-col gap-4">
              <a href={getWhatsAppLink()} className="bg-green-600 text-center text-white py-3 font-bold rounded-sm uppercase tracking-wide">WhatsApp Inquiry</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}