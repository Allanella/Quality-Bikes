"use client";

import React, { useRef } from "react";
import { MessageSquare, Play } from "lucide-react";
import { FEATURED_BIKES, getWhatsAppLink } from "../data/bikeData";

export default function FeaturedBikes() {
  return (
    <section id="featured" className="py-24 bg-neutral-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="space-y-4 mb-16">
          <span className="text-red-500 font-bold text-xs uppercase tracking-widest block">
            Direct Showroom Footage
          </span>
          <h2 className="text-3xl sm:text-5xl font-black uppercase italic text-white tracking-tight">
            Featured In-Stock Scooters
          </h2>
          <div className="h-1 w-20 bg-red-600" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {FEATURED_BIKES.map((bike) => {
            const videoRef = useRef<HTMLVideoElement>(null);

            // Play video on desktop hover
            const handleMouseEnter = () => videoRef.current?.play();
            const handleMouseLeave = () => {
              if (videoRef.current) {
                videoRef.current.pause();
                videoRef.current.currentTime = 0;
              }
            };

            return (
              <div 
                key={bike.id} 
                className="bg-neutral-900 border border-neutral-800 flex flex-col justify-between group overflow-hidden transition-all hover:border-red-600"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                {/* Media Container */}
                <div className="relative bg-neutral-950 h-96 overflow-hidden border-b border-neutral-800 flex items-center justify-center">
                  <video
                    ref={videoRef}
                    src={bike.video}
                    poster={bike.image}
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
                  />
                  {/* Floating Video Badge */}
                  <div className="absolute top-4 right-4 bg-neutral-950/80 backdrop-blur-md border border-neutral-800 text-white px-2.5 py-1 text-[10px] uppercase font-bold tracking-widest flex items-center gap-1.5 rounded-sm">
                    <Play className="w-2.5 h-2.5 fill-red-600 text-red-600" /> Live Video
                  </div>
                </div>

                {/* Info Content */}
                <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                  <div>
                    <span className="text-red-500 text-xs font-bold tracking-wider uppercase mb-1 block">
                      {bike.category}
                    </span>
                    <h3 className="text-xl font-bold text-white uppercase tracking-tight">
                      {bike.name}
                    </h3>
                    <p className="text-neutral-400 text-xs mt-2 leading-relaxed">
                      {bike.specs}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-neutral-800/60 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-neutral-500 uppercase block tracking-wider font-semibold">
                        Showroom Price
                      </span>
                      <span className="text-red-500 font-black text-xl">
                        {bike.price}
                      </span>
                    </div>

                    <div className="flex gap-2">
                      <a 
                        href={getWhatsAppLink(bike.name)} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="bg-green-600 hover:bg-green-700 text-white font-bold px-4 py-2.5 text-xs uppercase tracking-wider transition-colors flex items-center gap-1.5 skew-x-[-10deg]"
                      >
                        <span className="inline-block skew-x-[10deg] flex items-center gap-1">
                          <MessageSquare className="w-3.5 h-3.5 fill-current" /> Buy
                        </span>
                      </a>
                    </div>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}