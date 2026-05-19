import { ChevronRight } from "lucide-react";
import { CATEGORIES } from "../data/bikeData";

export default function Categories() {
  return (
    <section id="categories" className="py-24 bg-neutral-900 border-t border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-red-500 font-bold text-xs uppercase tracking-widest block">Diverse Collections</span>
          <h2 className="text-3xl sm:text-5xl font-black uppercase italic text-white">Explore Bike Categories</h2>
          <div className="h-1 w-20 bg-red-600 mx-auto" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CATEGORIES.map((cat, idx) => (
              <div key={idx} className="bg-neutral-950 p-6 border border-neutral-800 flex items-center justify-between hover:border-red-600 transition-all group cursor-pointer">
                <div className="space-y-1">
                  <span className="text-xs text-red-500 font-mono font-bold tracking-widest block uppercase">[{cat.tag}]</span>
                  <h3 className="text-xl font-bold tracking-tight text-white group-hover:text-red-500 transition-colors">{cat.name}</h3>
                  <p className="text-neutral-500 text-xs">{cat.count}</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center text-white group-hover:bg-red-600 transition-all">
                  <ChevronRight className="w-5 h-5" />
                </div>
              </div>
          ))}
        </div>
      </div>
    </section>
  );
}