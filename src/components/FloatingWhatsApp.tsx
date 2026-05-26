/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { MessageCircle, Phone, ArrowUp, Shield } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function FloatingWhatsApp() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 300);
    };
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const handleWhatsAppChat = () => {
    const text = encodeURIComponent(
      "Hi AG Electronics Sales Dpt GT Gadget Plus! I am visiting your website and would like a general security consultation regarding your cameras and alarms. Can you please assist me? Thank you!"
    );
    window.open(`https://wa.me/263777360972?text=${text}`, "_blank");
  };

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-center gap-3">
      <AnimatePresence>
        {isVisible && (
          <>
            {/* Scroll to Top Trigger */}
            <motion.button
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              onClick={handleScrollToTop}
              className="p-2.5 bg-brand-dark text-white hover:bg-brand-red rounded-full shadow-lg border border-white/10 flex items-center justify-center cursor-pointer transition-colors duration-300 group"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
            </motion.button>

            {/* Quick Showroom Call Button (Mobile Conversion Powerhouse) */}
            <motion.a
              href="tel:0777360972"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ delay: 0.05 }}
              className="p-3 bg-brand-blue hover:bg-brand-blue/90 text-white rounded-full shadow-lg border border-brand-blue/25 flex items-center justify-center cursor-pointer transition-all duration-300"
              title="Call Showroom"
            >
              <Phone className="w-5 h-5" />
            </motion.a>

            {/* Pulsing Green WhatsApp Bubble */}
            <motion.button
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ delay: 0.1 }}
              onClick={handleWhatsAppChat}
              className="relative p-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full shadow-2xl flex items-center justify-center cursor-pointer transition-all duration-300 group ring-4 ring-emerald-500/20"
              title="Chat on WhatsApp"
            >
              {/* Dynamic pulsing ring overlay */}
              <span className="absolute inset-0 bg-emerald-500 rounded-full animate-ping opacity-25 scale-102 pointer-events-none group-hover:hidden" />
              
              <MessageCircle className="w-6 h-6 fill-current" />
            </motion.button>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
