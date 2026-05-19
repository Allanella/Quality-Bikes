import { ShieldCheck, ThumbsUp, DollarSign, Headphones } from "lucide-react";

const PILLARS = [
  { title: "Quality Guarantee", desc: "Rigorous mechanical engine inspections across premium imported Japanese brands.", icon: ShieldCheck },
  { title: "Utmost Reliability", desc: "Heavy-duty body frames and suspensions built to master both rough patches and highway tarmac seamlessly.", icon: ThumbsUp },
  { title: "Affordable Pricing", desc: "Direct importer access means luxury touring specs without the inflated city markup.", icon: DollarSign },
  { title: "Aftersales Support", desc: "Comprehensive aftermarket tuning, oil services, and spare parts support.", icon: Headphones }
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-neutral-950 border-t border-neutral-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-5 space-y-6">
            <span className="text-red-500 font-bold text-xs uppercase tracking-widest block">Who We Are</span>
            <h2 className="text-3xl sm:text-5xl font-black uppercase italic text-white tracking-tight">Your Premium Maxi Scooter Showroom in Uganda.</h2>
            <p className="text-neutral-400 leading-relaxed">At Quality Bikes Kampala, we change how you ride. These luxurious, twist-and-go automatic touring machines provide maximum wind protection, storage comfort, and uncompromised engine reliability across East Africa.</p>
          </div>
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {PILLARS.map((item, idx) => (
              <div key={idx} className="bg-neutral-900 p-8 border border-neutral-800 hover:border-red-600/50 transition-all group">
                <div className="bg-neutral-950 w-12 h-12 flex items-center justify-center border border-neutral-800 text-red-500 mb-6 group-hover:bg-red-600 group-hover:text-white transition-all">
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold uppercase tracking-tight text-white mb-2">{item.title}</h3>
                <p className="text-neutral-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}