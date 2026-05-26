/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { ChevronDown, HelpCircle, MessageCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { FAQS } from "../data";

export default function FAQ() {
  const [activeId, setActiveId] = useState<string | null>("faq-1");
  const [selectedSubCat, setSelectedSubCat] = useState("All");

  const subCategories = ["All", "General", "Product Tech", "Pricing & Quotes"];

  // Filter questions
  const filteredFaqs = FAQS.filter(
    (f) => selectedSubCat === "All" || f.category === selectedSubCat
  );

  const toggleFaq = (id: string) => {
    setActiveId((prev) => (prev === id ? null : id));
  };

  const handleWhatsAppRedirect = () => {
    const text = encodeURIComponent(
      "Hi AG Electronics Sales Dpt! I have read your online FAQs and would like to ask a custom question regarding installation pricing. Thank you!"
    );
    window.open(`https://wa.me/263777360972?text=${text}`, "_blank");
  };

  return (
    <section id="faq" className="py-24 bg-white relative">
      <div className="max-w-4xl mx-auto px-4 md:px-6 relative z-10">
        
        {/* Header Titles */}
        <div className="text-center space-y-4 mb-12">
          <span className="text-xs font-mono font-bold text-brand-blue bg-brand-blue/10 px-3.5 py-1.5 rounded-full uppercase tracking-widest inline-block">
            COMMON CONCERNS
          </span>
          <h2 className="text-3xl font-display font-black text-brand-dark tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-500 font-normal text-sm max-w-2xl mx-auto leading-relaxed">
            Have questions about load-shedding batteries, warranties, or how we execute setups in Zimbabwe? Browse our compiled answers or reach our help team.
          </p>
        </div>

        {/* Sub-Category Filter Tags */}
        <div className="flex gap-2 justify-center pb-8 overflow-x-auto w-full scrollbar-none no-scrollbar">
          {subCategories.map((sub) => (
            <button
              key={sub}
              onClick={() => setSelectedSubCat(sub)}
              className={`px-4 py-1.5 rounded-full text-xs font-display font-bold uppercase tracking-wider cursor-pointer transition-all ${
                selectedSubCat === sub
                  ? "bg-brand-red text-white shadow-md shadow-brand-red/10 border-brand-red"
                  : "bg-slate-100 text-slate-500 hover:bg-slate-200"
              }`}
            >
              {sub}
            </button>
          ))}
        </div>

        {/* Expandable Accordion Column */}
        <div className="space-y-4">
          {filteredFaqs.map((faq, idx) => {
            const isOpen = activeId === faq.id;
            return (
              <div
                key={faq.id}
                className={`bg-slate-50 hover:bg-slate-100/80 rounded-2xl border transition-all duration-300 overflow-hidden text-left ${
                  isOpen ? "border-brand-blue bg-white shadow-lg" : "border-slate-100"
                }`}
              >
                {/* Accordion header button */}
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full px-6 py-5 flex justify-between items-center gap-4 text-left cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <HelpCircle className={`w-4 h-4 shrink-0 transition-colors ${isOpen ? "text-brand-red" : "text-brand-blue"}`} />
                    <span className="font-display font-black text-sm md:text-base text-brand-dark hover:text-brand-blue duration-300 transition-colors line-clamp-2 leading-tight">
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 shrink-0 transform transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-brand-red" : ""
                    }`}
                  />
                </button>

                {/* Animated content expansion */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="px-6 pb-6 pt-1 text-slate-600 text-xs md:text-sm leading-relaxed border-t border-slate-100/50">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* CTA help card */}
        <div className="mt-12 bg-brand-light rounded-3xl p-6 text-center border border-slate-100 space-y-4 max-w-xl mx-auto">
          <p className="text-xs text-slate-500 font-medium">
            Still got a custom security requirement or need a direct site inspection in Harare?
          </p>
          <button
            onClick={handleWhatsAppRedirect}
            className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white hover:bg-emerald-700/95 text-xs font-display font-bold uppercase tracking-widest rounded-xl cursor-pointer transition-colors duration-300 shadow-md shadow-emerald-600/10"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            <span>Ask Us On WhatsApp</span>
          </button>
        </div>

      </div>
    </section>
  );
}
