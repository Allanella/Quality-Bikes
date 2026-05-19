"use client";

import { motion } from "framer-motion";
import { Zap, MessageSquare } from "lucide-react";
import { getWhatsAppLink } from "../data/bikeData";

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-[calc(100vh-5rem)] flex items-center justify-center bg-neutral-900 overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 to-transparent z-10" />
        <img src="https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&q=80&w=1600" alt="Premium Scooter Background" className="w-full h-full object-cover" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="lg:col-span-7 flex flex-col text-left space-y-6">
          <div className="inline-flex items-center gap-2 bg-red-600/10 border border-red-600/30 text-red-500 px-4 py-1.5 text-xs font-bold uppercase tracking-widest skew-x-[-10deg] w-fit">
            <span className="skew-x-[10deg] flex items-center gap-1.5"><Zap className="w-3.5 h-3.5 fill-current" /> Premium Scooter Showroom in Kampala</span>
          </div>
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight uppercase italic leading-none text-white">
            Quality Rides <br /> For <span className="text-red-600 underline decoration-wavy decoration-1">Every Road</span>
          </h1>
          <p className="text-neutral-400 text-base sm:text-xl max-w-xl font-normal leading-relaxed">
            Discover Kampala's ultimate collection of premium, durable, and affordable maxi scooters. Built for maximum comfort, highway cruising speed, and everyday urban durability.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <a href="#featured" className="bg-red-600 hover:bg-red-700 text-white font-bold px-8 py-4 uppercase tracking-wider text-sm transition-all skew-x-[-10deg]"><span className="inline-block skew-x-[10deg]">View Scooters</span></a>
            <a href="#contact" className="bg-neutral-800 hover:bg-neutral-700 text-white font-bold px-8 py-4 uppercase tracking-wider text-sm transition-all border border-neutral-700 skew-x-[-10deg]"><span className="inline-block skew-x-[10deg]">Contact Us</span></a>
            <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer" className="bg-green-600 hover:bg-green-700 text-white font-bold px-6 py-4 uppercase tracking-wider text-sm transition-all flex items-center gap-2 skew-x-[-10deg]"><span className="inline-block skew-x-[10deg] flex items-center gap-2"><MessageSquare className="w-4 h-4 fill-white" /> WhatsApp Inquiry</span></a>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.2 }} className="lg:col-span-5 relative">
          <div className="absolute inset-0 bg-red-600/10 rounded-full blur-3xl w-72 h-72 mx-auto top-10" />
          <div className="relative border-4 border-neutral-800 p-4 bg-neutral-950 skew-y-[-2deg] shadow-2xl">
            <img src="https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&q=80&w=700" alt="Showcase Scooter" className="w-full h-auto object-cover filter contrast-125" />
            <div className="absolute bottom-4 left-4 bg-red-600 text-white px-4 py-2 font-black text-xs uppercase tracking-widest">Kampala Ready Stock</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}