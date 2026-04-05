import React from 'react';
import { MessageCircle } from 'lucide-react';
import { SCHOOL_DATA } from '../../data/content';
import { motion } from 'framer-motion';

const WhatsAppButton: React.FC = () => {
  return (
    <motion.a
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: "spring", stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      href={`https://wa.me/${SCHOOL_DATA.whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-[90] bg-[#25D366] text-white p-5 rounded-3xl shadow-[0_20px_50px_rgba(37,211,102,0.3)] hover:shadow-[0_20px_50px_rgba(37,211,102,0.5)] transition-shadow flex items-center justify-center group"
      aria-label="Contact on WhatsApp"
    >
      <MessageCircle size={32} fill="currentColor" />
      <span className="absolute right-full mr-4 bg-white text-slate-900 px-6 py-3 rounded-2xl text-sm font-black opacity-0 group-hover:opacity-100 transition-all shadow-2xl whitespace-nowrap pointer-events-none translate-x-4 group-hover:translate-x-0">
        Admission Inquiry? Chat with us!
      </span>
      {/* Pulse effect */}
      <span className="absolute inset-0 rounded-3xl bg-[#25D366] animate-ping opacity-20 -z-10"></span>
    </motion.a>
  );
};

export default WhatsAppButton;
