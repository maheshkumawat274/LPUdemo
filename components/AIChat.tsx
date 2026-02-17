import React from "react";

const WhatsAppButton: React.FC = () => {
  // 👉 Apna WhatsApp number yaha daalein (country code ke sath, without + sign)
  const phoneNumber = "919999999999"; 

  // 👉 Default message jo auto-fill hoga
  const message = "Hello! I want information about LPUNEST 2026.";

  const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappURL}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 group"
    >
      {/* Tooltip */}
      <span className="absolute right-20 bottom-4 bg-black text-white text-xs px-3 py-1 rounded-md opacity-0 group-hover:opacity-100 transition">
        Chat with us
      </span>

      {/* Button */}
      <div className="w-16 h-16 bg-green-500 hover:bg-green-600 rounded-full shadow-2xl flex items-center justify-center transition-all animate-pulse">
        <i className="fab fa-whatsapp text-white text-3xl"></i>
      </div>
    </a>
  );
};

export default WhatsAppButton;
