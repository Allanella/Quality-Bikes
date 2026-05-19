"use client";

import React, { useState } from "react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    scooterClass: "Maxi Scooter (250cc+)",
    message: ""
  });

  return (
    <section id="contact" className="py-24 bg-neutral-900 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Showroom Information Column */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <span className="text-red-500 font-bold text-xs uppercase tracking-widest block">Get In Touch</span>
              <h2 className="text-3xl sm:text-5xl font-black uppercase italic text-white tracking-tight">Visit Our Showroom</h2>
              <div className="h-1 w-20 bg-red-600" />
            </div>
            
            <p className="text-neutral-400 text-sm leading-relaxed max-w-sm">
              Have questions about our current showroom stock, mechanical specifications, or pricing? Drop us a line or visit us directly.
            </p>

            <div className="space-y-6 text-sm">
              <div className="flex items-start gap-4">
                <div className="bg-neutral-950 p-3 border border-neutral-800 text-red-500 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold uppercase text-white tracking-wider text-xs">Showroom Address</h4>
                  <p className="text-neutral-400 mt-1">Kampala City Center, Central Region, Uganda</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-neutral-950 p-3 border border-neutral-800 text-red-500 shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold uppercase text-white tracking-wider text-xs">Direct Call Lines</h4>
                  <p className="text-neutral-400 mt-1 flex flex-col space-y-1">
                    <a href="tel:0759325975" className="hover:text-red-500 transition-colors">0759 325 975</a>
                    <a href="tel:0761446343" className="hover:text-red-500 transition-colors">0761 446 343</a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-neutral-950 p-3 border border-neutral-800 text-red-500 shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold uppercase text-white tracking-wider text-xs">Showroom Hours</h4>
                  <p className="text-neutral-400 mt-1">Monday - Saturday: 8:00 AM - 6:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Inquiry Form Column */}
          <div className="lg:col-span-7 bg-neutral-950 p-8 border border-neutral-800 relative">
            <form onSubmit={(e) => e.preventDefault()} className="space-y-5">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider font-bold text-neutral-400 mb-1.5">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="John Doe" 
                    className="w-full bg-neutral-900 border border-neutral-800 text-white px-4 py-3 text-sm focus:border-red-600 outline-none transition-colors" 
                    required 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-wider font-bold text-neutral-400 mb-1.5">Phone Number</label>
                  <input 
                    type="tel" 
                    placeholder="0759..." 
                    className="w-full bg-neutral-900 border border-neutral-800 text-white px-4 py-3 text-sm focus:border-red-600 outline-none transition-colors" 
                    required 
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider font-bold text-neutral-400 mb-1.5">Interested Scooter Class</label>
                <select 
                  className="w-full bg-neutral-900 border border-neutral-800 text-neutral-300 px-4 py-3 text-sm focus:outline-none focus:border-red-600 transition-colors"
                  value={formData.scooterClass}
                  onChange={(e) => setFormData({...formData, scooterClass: e.target.value})}
                >
                  <option value="Maxi Scooter (250cc+)">Maxi Scooter (250cc+)</option>
                  <option value="Touring Scooter">Touring Scooter</option>
                  <option value="Urban Cruiser (125cc)">Urban Cruiser (125cc)</option>
                  <option value="Sport Scooters">Sport Scooters</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider font-bold text-neutral-400 mb-1.5">Message / Requirements</label>
                <textarea 
                  rows={4} 
                  placeholder="Tell us what features or specific models you are looking for..." 
                  className="w-full bg-neutral-900 border border-neutral-800 text-white px-4 py-3 text-sm focus:border-red-600 outline-none resize-none transition-colors" 
                  required 
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                />
              </div>

              <button 
                type="submit" 
                className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 uppercase text-xs tracking-wider transition-colors skew-x-[-10deg]"
              >
                <span className="inline-block skew-x-[10deg]">Submit Inquiry Message</span>
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}