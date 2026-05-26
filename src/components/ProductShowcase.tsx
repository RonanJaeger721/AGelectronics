/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from "react";
import { Search, Plus, MessageSquare, ShieldCheck, HelpCircle, ArrowRight, Check } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Product } from "../types";
import { PRODUCTS } from "../data";

interface ProductShowcaseProps {
  onAddToBasket: (prod: Product) => void;
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

export default function ProductShowcase({
  onAddToBasket,
  selectedCategory,
  onSelectCategory
}: ProductShowcaseProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [successAnimationId, setSuccessAnimationId] = useState<string | null>(null);

  const categories = [
    "All",
    "CCTV & Cameras",
    "Alarm & Detectors",
    "Gate & Access",
    "Smart Home & Tech",
    "Self-Defense & Personal"
  ];

  // Filter products by searching and category
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchCategory = selectedCategory === "All" || p.category === selectedCategory;
      const matchSearch =
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCategory && matchSearch;
    });
  }, [selectedCategory, searchQuery]);

  const handleInstantWhatsApp = (prod: Product) => {
    const text = encodeURIComponent(
      `Hi AG Electronics GT Gadget Plus! I am interested in your "${prod.name}" (${prod.price}) listed on your website. Can you please confirm stock availability and installation details for Harare? Thank you!`
    );
    window.open(`https://wa.me/263777360972?text=${text}`, "_blank");
  };

  const executeAddAnimation = (prod: Product) => {
    onAddToBasket(prod);
    setSuccessAnimationId(prod.id);
    setTimeout(() => {
      setSuccessAnimationId(null);
    }, 1500);
  };

  return (
    <section id="products" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-mono font-bold text-brand-blue bg-brand-blue/10 px-3 py-1.5 rounded-full uppercase tracking-widest inline-block">
            SECURITY CATALOGUE
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-black text-brand-dark tracking-tight">
            Advanced Electronics Showcase
          </h2>
          <p className="text-slate-500 font-normal text-sm md:text-base leading-relaxed">
            Browse our inventory of premium, enterprise-standard security cameras, alarm hubs, Centurion gate motors, and personal protection defense lasers.
          </p>
        </div>

        {/* Search and Category Filters Panel (Glassmorphism layout) */}
        <div className="glass-card rounded-2xl p-4 md:p-6 mb-12 shadow-sm border border-slate-100 flex flex-col items-center gap-6">
          
          {/* Dynamic Search Input with icon */}
          <div className="relative w-full max-w-xl">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <Search className="w-5 h-5" />
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search alarm hubs, dome cameras, biometric locks, sensors..."
              className="w-full pl-11 pr-5 py-3.5 bg-slate-50/80 border border-slate-200 focus:border-brand-blue focus:bg-white rounded-xl text-sm font-medium outline-none transition-all duration-300 placeholder:text-slate-400 text-brand-dark"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-brand-red text-xs font-semibold py-1 px-2 hover:bg-slate-100 rounded-md"
              >
                Clear
              </button>
            )}
          </div>

          {/* Interactive filter scrollbar list */}
          <div className="w-full">
            <div className="flex gap-2 pb-2 justify-start sm:justify-center overflow-x-auto scrollbar-none w-full no-scrollbar">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => onSelectCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-display font-bold uppercase tracking-wider transition-all duration-300 shrink-0 cursor-pointer ${
                    selectedCategory === cat
                      ? "bg-brand-blue text-white shadow-md shadow-brand-blue/15 scale-102"
                      : "bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-brand-dark"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Main Grid display with smooth layout transition */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((prod) => (
              <motion.div
                key={prod.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group relative bg-slate-50 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between"
              >
                {/* Image Wrap */}
                <div className="relative aspect-[4/3] bg-slate-200 overflow-hidden">
                  <img
                    src={prod.image}
                    alt={prod.name}
                    className="w-full h-full object-cover group-hover:scale-105 duration-700 transition-all"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Subtle hover gradient frame */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none opacity-80" />

                  {/* Badges Overlay */}
                  <div className="absolute top-3 inset-x-3 flex justify-between items-center z-10">
                    <span className="text-[9px] font-mono font-bold bg-brand-dark text-slate-200 px-2 py-1 rounded shadow-sm backdrop-blur-md uppercase tracking-wide">
                      {prod.category}
                    </span>
                    {prod.badge && (
                      <span className="text-[9px] font-display font-bold bg-brand-blue text-white px-2.5 py-1 rounded shadow-md uppercase tracking-wider">
                        {prod.badge}
                      </span>
                    )}
                  </div>
                </div>

                {/* Content Block */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4 text-left">
                  <div className="space-y-2">
                    <h3 className="font-display font-extrabold text-sm text-brand-dark leading-tight group-hover:text-brand-blue duration-300 transition-colors">
                      {prod.name}
                    </h3>
                    <p className="text-[11px] text-slate-500 leading-relaxed font-normal min-h-[32px]">
                      {prod.description}
                    </p>
                  </div>

                  {/* Technical Specs List in JetBrains Mono */}
                  <div className="bg-white/60 p-3 rounded-xl border border-slate-100/80 space-y-1">
                    <span className="text-[8.5px] font-mono tracking-widest text-slate-400 font-bold uppercase block">Specs Specifications:</span>
                    {prod.specs.slice(0, 3).map((spec, sIdx) => {
                      const splitSpec = spec.split(":");
                      return (
                        <div key={sIdx} className="flex justify-between text-[9px] font-mono text-slate-600">
                          <span className="text-slate-400">{splitSpec[0]}</span>
                          <span className="font-semibold text-brand-dark">{splitSpec[1]}</span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Actions Block */}
                  <div className="pt-3 border-t border-slate-100/60 flex flex-col gap-3">
                    {/* Price with promo strike */}
                    <div className="flex justify-between items-baseline">
                      <span className="text-slate-400 text-[10px] font-semibold">Harare Price:</span>
                      <div className="flex items-center gap-2">
                        {prod.originalPrice && (
                          <span className="text-xs text-slate-400 line-through font-mono">
                            {prod.originalPrice}
                          </span>
                        )}
                        <span className="text-sm font-mono font-bold text-brand-blue bg-brand-blue/5 px-2 py-0.5 rounded">
                          {prod.price}
                        </span>
                      </div>
                    </div>

                    {/* Twin conversion buttons */}
                    <div className="grid grid-cols-2 gap-2">
                      {/* Add to Basket */}
                      <button
                        onClick={() => executeAddAnimation(prod)}
                        className={`w-full py-2.5 rounded-lg text-[10px] font-display font-bold uppercase tracking-wider cursor-pointer flex items-center justify-center gap-1.5 transition-all duration-300 ${
                          successAnimationId === prod.id
                            ? "bg-emerald-600 text-white"
                            : "bg-slate-100 text-slate-700 hover:bg-brand-blue hover:text-white"
                        }`}
                      >
                        {successAnimationId === prod.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 animate-bounce" />
                            <span>Added!</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5" />
                            <span>+ Quote</span>
                          </>
                        )}
                      </button>

                      {/* WhatsApp Instant inquiry */}
                      <button
                        onClick={() => handleInstantWhatsApp(prod)}
                        className="w-full py-2.5 bg-brand-blue text-white hover:bg-[#0b385f] rounded-lg text-[10px] font-display font-bold uppercase tracking-wider cursor-pointer flex items-center justify-center gap-1 transition-all duration-300 shadow-sm"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>Inquire</span>
                      </button>
                    </div>

                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty Search Fallback */}
        {filteredProducts.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-12 text-center text-slate-400 max-w-sm mx-auto"
          >
            <HelpCircle className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-base font-display font-bold text-slate-700 mb-1">No products found</h3>
            <p className="text-xs text-slate-500 mb-4">
              We couldn't match any security items with your current keywords "{searchQuery}".
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                onSelectCategory("All");
              }}
              className="py-2 px-4 bg-slate-100 hover:bg-brand-blue hover:text-white rounded-lg text-xs font-display font-bold uppercase tracking-widest cursor-pointer inline-block"
            >
              Reset Filters
            </button>
          </motion.div>
        )}

      </div>
    </section>
  );
}
