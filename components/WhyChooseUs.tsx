import { REASONS } from "../data/bikeData";

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="py-24 bg-neutral-950 border-t border-neutral-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-red-500 font-bold text-xs uppercase tracking-widest block">The Quality Advantage</span>
          <h2 className="text-3xl sm:text-5xl font-black uppercase italic text-white">Why Choose Quality Bikes</h2>
          <div className="h-1 w-20 bg-red-600 mx-auto" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {REASONS.map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <div key={idx} className="bg-neutral-900/60 p-6 border border-neutral-800 hover:border-neutral-700 transition-all flex flex-col space-y-4">
                <div className="text-red-500">
                  <IconComponent className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white uppercase tracking-tight">{item.title}</h3>
                  <p className="text-neutral-400 text-xs mt-2 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}