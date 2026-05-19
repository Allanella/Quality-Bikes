import { MessageSquare } from "lucide-react";
import { getWhatsAppLink } from "../data/bikeData";

export default function WhatsAppButton() {
  return (
    <a 
      href={getWhatsAppLink()}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl transition-transform hover:scale-110 flex items-center justify-center group"
      aria-label="Chat on WhatsApp"
    >
      <MessageSquare className="w-6 h-6 fill-white" />
      <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 ease-out whitespace-nowrap pl-0 group-hover:pl-2 font-bold text-sm text-white">
        Chat With Us
      </span>
    </a>
  );
}