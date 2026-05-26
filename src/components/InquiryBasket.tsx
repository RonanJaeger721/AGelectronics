/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { X, Trash2, Send, Plus, Minus, MessageSquare, ShieldCheck, HeartHandshake } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { InquiryItem } from "../types";

interface InquiryBasketProps {
  isOpen: boolean;
  onClose: () => void;
  items: InquiryItem[];
  onUpdateCount: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClear: () => void;
}

export default function InquiryBasket({
  isOpen,
  onClose,
  items,
  onUpdateCount,
  onRemoveItem,
  onClear
}: InquiryBasketProps) {
  const [customNotes, setCustomNotes] = useState("");

  const totalItemsCount = items.reduce((acc, curr) => acc + curr.quantity, 0);

  const handleWhatsAppCheckout = () => {
    if (items.length === 0) return;

    let itemsText = `Hello AG Electronics Sales Dpt (GT Gadget Plus)!\n\nI created a custom quote request list on your website. Here is my target security gear:\n`;

    items.forEach((item, index) => {
      itemsText += `\n${index + 1}. [${item.product.name}]`;
      itemsText += `\n   - Quantity: ${item.quantity}`;
      if (item.product.price) {
        itemsText += `\n   - Unit Price Indicator: ${item.product.price}`;
      }
      itemsText += `\n   - Category: ${item.product.category}\n`;
    });

    if (customNotes.trim()) {
      itemsText += `\nCustom Project Notes & Requirements:\n"${customNotes.trim()}"\n`;
    }

    itemsText += `\nPlease confirm final pricing, stock levels, and technical installation timeframes for Harare. Thank you!`;

    const encodedText = encodeURIComponent(itemsText);
    window.open(`https://wa.me/263777360972?text=${encodedText}`, "_blank");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-brand-dark/60 z-50 backdrop-blur-xs cursor-pointer"
          />

          {/* Core Drawer Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed bottom-0 top-0 right-0 w-full max-w-md bg-white shadow-2xl z-50 flex flex-col justify-between border-l border-slate-100"
          >
            {/* Header */}
            <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-brand-dark text-white">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-brand-red animate-pulse" />
                <div className="text-left">
                  <h3 className="font-display font-black text-sm">Quote Request Basket</h3>
                  <p className="text-[10px] font-mono text-slate-300 uppercase tracking-widest">
                    Harare Central Sales
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 bg-white/10 hover:bg-white/20 rounded-lg cursor-pointer text-white transition-colors"
                aria-label="Close Basket"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto p-5 space-y-6">
              {items.length === 0 ? (
                <div className="py-20 text-center space-y-4 max-w-xs mx-auto">
                  <div className="w-16 h-16 bg-brand-blue/5 rounded-full flex items-center justify-center mx-auto text-slate-500">
                    <Trash2 className="w-6 h-6 text-slate-400" />
                  </div>
                  <h4 className="font-display font-bold text-sm text-brand-dark">
                    Your basket is empty
                  </h4>
                  <p className="text-xs text-slate-500 leading-normal">
                    Browse our secure catalog of cameras, Centurion gate motors, alarms, lasers, and click "+ Quote" to configure.
                  </p>
                  <button
                    onClick={onClose}
                    className="py-2.5 px-5 bg-brand-blue hover:bg-brand-blue/90 text-white rounded-lg text-xs font-display font-bold uppercase tracking-widest cursor-pointer"
                  >
                    Browse Showcase
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  
                  {/* Clear All Ribbon */}
                  <div className="flex justify-between items-center text-xs pb-2 border-b border-slate-100">
                    <span className="text-slate-500 font-medium">
                      Items included ({totalItemsCount})
                    </span>
                    <button
                      onClick={onClear}
                      className="text-brand-red hover:underline text-[11px] font-bold uppercase tracking-wider font-display cursor-pointer"
                    >
                      Clear All
                    </button>
                  </div>

                  {/* Scrollable list of items */}
                  <div className="space-y-3">
                    {items.map((item) => (
                      <div
                        key={item.product.id}
                        className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex gap-3 relative group"
                      >
                        {/* Compact thumbnail */}
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-14 h-14 rounded-lg object-cover border border-slate-200"
                          referrerPolicy="no-referrer"
                        />

                        {/* Middle descriptions */}
                        <div className="flex-1 text-left space-y-1">
                          <h4 className="text-xs font-display font-bold text-brand-dark leading-snug line-clamp-1">
                            {item.product.name}
                          </h4>
                          <p className="text-[10px] text-slate-400 uppercase tracking-wide font-medium">
                            {item.product.category}
                          </p>
                          <div className="flex justify-between items-center pt-1">
                            <span className="text-xs font-mono font-bold text-brand-red">
                              {item.product.price || "Contact"}
                            </span>
                            
                            {/* Quantity buttons */}
                            <div className="flex items-center gap-1.5 bg-white border border-slate-200 rounded-lg p-0.5 shadow-sm scale-90">
                              <button
                                onClick={() => onUpdateCount(item.product.id, -1)}
                                className="p-1 hover:bg-slate-100 text-slate-500 rounded cursor-pointer"
                                aria-label="Decrease Quantity"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="text-xs font-mono font-bold px-1 text-brand-dark">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => onUpdateCount(item.product.id, 1)}
                                className="p-1 hover:bg-slate-100 text-slate-500 rounded cursor-pointer"
                                aria-label="Increase Quantity"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>

                          </div>
                        </div>

                        {/* Surgical delete clicker */}
                        <button
                          onClick={() => onRemoveItem(item.product.id)}
                          className="p-1 bg-white hover:bg-brand-red/10 border border-slate-100 text-slate-400 hover:text-brand-red rounded-lg cursor-pointer absolute right-2 top-2"
                          aria-label="Remove Item"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* Interactive Custom Specs Box (Conversion Hack) */}
                  <div className="space-y-2 pt-2 text-left">
                    <label className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold block">
                      Add Custom Project Requirements:
                    </label>
                    <textarea
                      value={customNotes}
                      onChange={(e) => setCustomNotes(e.target.value)}
                      placeholder="e.g. 'I need backup power for 6 hours...' or 'I live in Borrowdale, need site installation included...'"
                      className="w-full p-3 font-medium text-xs bg-slate-50 border border-slate-200 focus:bg-white focus:border-brand-blue rounded-xl outline-none resize-none h-20 text-brand-dark transition-all duration-300 placeholder:text-slate-400"
                    />
                  </div>

                </div>
              )}
            </div>

            {/* Footer Summary & Checkout buttons */}
            {items.length > 0 && (
              <div className="p-5 border-t border-slate-100 bg-slate-50 space-y-4">
                
                {/* Harare support indicator badge */}
                <div className="flex gap-2.5 items-center text-left text-[10px] text-slate-500 bg-white border border-slate-150 p-2.5 rounded-xl">
                  <HeartHandshake className="w-4 h-4 text-brand-red shrink-0" />
                  <span>
                    Our Sales Dpt will review this inquiry instantly and provide installation quotes for Harare properties.
                  </span>
                </div>

                {/* Combined Checkout CTA */}
                <button
                  onClick={handleWhatsAppCheckout}
                  className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-display font-bold uppercase tracking-widest text-xs rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-colors duration-300 shadow-lg shadow-emerald-600/10"
                >
                  <MessageSquare className="w-4 h-4 fill-current animate-bounce" />
                  <span>Send Quote to WhatsApp</span>
                </button>

                <p className="text-[9px] font-mono text-center text-slate-400 uppercase tracking-widest">
                  Direct Line: 0777360972 • Harare, Zimbabwe
                </p>
              </div>
            )}

          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
