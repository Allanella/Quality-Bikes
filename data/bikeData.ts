import { DollarSign, ShieldCheck, Award, Clock, ThumbsUp } from "lucide-react";

export const CATEGORIES = [
  { name: "Maxi Scooters", count: "12 Models", tag: "250cc+" },
  { name: "Touring Scooters", count: "8 Models", tag: "Comfort" },
  { name: "Urban Cruisers", count: "15 Models", tag: "125cc" },
  { name: "Sport Scooters", count: "10 Models", tag: "Performance" },
];

export const FEATURED_BIKES = [
  {
    id: 1,
    name: "Yamaha Majesty 250 (Premium Orange)",
    category: "Maxi Scooter",
    price: "UGX 7,500,000",
    image: "https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&q=80&w=600",
    video: "/majesty-orange.mp4", // Path to your uploaded video
    specs: "250cc Automatic, Spacious Underseat Storage, Pearl Metallic Orange Finish"
  },
  {
    id: 2,
    name: "Yamaha Majesty 250 (Deep Wine Black)",
    category: "Touring Scooter",
    price: "UGX 7,800,000",
    image: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&q=80&w=600",
    video: "/majesty-dark.mp4", // Path to your uploaded video
    specs: "Liquid-Cooled Engine, Premium Twin-Saddle, Custom Windshield & Chrome Bars"
  }
];

export const REASONS = [
  { title: "Affordable Prices", desc: "Premium quality imported scooters at highly competitive local market rates.", icon: DollarSign },
  { title: "Durable Rides", desc: "Engineered and selected specifically to handle Kampala's unique road terrains.", icon: ShieldCheck },
  { title: "Trusted Service", desc: "Years of reliable experience in scooter diagnostics, tuning, and sales.", icon: Award },
  { title: "Comfy Maxi Models", desc: "Stocking spacious, fuel-efficient form factors perfect for long commutes.", icon: ThumbsUp },
  { title: "Fast Customer Response", desc: "Instant WhatsApp updates and rapid showroom support.", icon: Clock },
];

export const getWhatsAppLink = (bikeName?: string) => {
  const baseNumber = "256759325975";
  const text = bikeName 
    ? `Hello Quality Bikes Kampala, I am interested in inquiring about the "${bikeName}" scooter. Please provide more details.`
    : "Hello Quality Bikes Kampala, I would like to make an inquiry about your available premium scooters.";
  return `https://wa.me/${baseNumber}?text=${encodeURIComponent(text)}`;
};