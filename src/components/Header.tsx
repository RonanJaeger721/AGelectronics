/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { Phone, MapPin, ShoppingBag, Menu, X, ShieldCheck, Clock, Mail } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface HeaderProps {
  basketCount: number;
  onOpenBasket: () => void;
  onOpenQuoteModal: () => void;
}

export default function Header({ basketCount, onOpenBasket, onOpenQuoteModal }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 140; // height of the tall custom double header
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <>
      {/* Upper Brand & Contact Details Level - Crisp White */}
      <div className="bg-white text-brand-dark border-b border-slate-100 py-4 px-4 md:px-8 relative z-50">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-center gap-4">
          
          {/* Logo Brand Wing */}
          <div 
            className="cursor-pointer flex items-center gap-2.5 group" 
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <div className="p-2.5 bg-brand-blue rounded-xl text-white shadow-md shadow-brand-blue/15 transition-transform group-hover:scale-105 duration-300">
              <ShieldCheck className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div className="text-left">
              <div className="flex items-baseline gap-1.5">
                <span className="text-2xl font-display font-black text-slate-900 tracking-tight leading-none">
                  AG <span className="text-brand-blue">Electronics</span>
                </span>
                <span className="text-[9px] bg-slate-100 uppercase tracking-widest text-[#64748b] font-bold px-1.5 py-0.5 rounded leading-none">
                  HQ
                </span>
              </div>
              <div className="text-[10px] uppercase font-mono tracking-widest text-slate-400 font-extrabold mt-1">
                GT Gadget Plus • Harare
              </div>
            </div>
          </div>

          {/* Sourced Contact information columns */}
          <div className="hidden lg:flex items-center gap-8 text-xs">
            
            {/* Call */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 border border-slate-100 rounded-full flex items-center justify-center text-brand-blue bg-brand-blue/5 shrink-0">
                <Phone className="w-4 h-4 text-brand-blue" />
              </div>
              <div className="text-left">
                <span className="text-[10px] text-slate-400 font-mono font-bold block uppercase tracking-wider leading-none">Make Call Anytime</span>
                <a href="tel:0777360972" className="text-xs font-bold text-slate-900 hover:text-brand-blue transition-colors font-mono tracking-tight mt-1 inline-block">
                  +263 77 736 0972
                </a>
              </div>
            </div>

            {/* Email & Showroom */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 border border-slate-100 rounded-full flex items-center justify-center text-brand-blue bg-brand-blue/5 shrink-0">
                <Mail className="w-4 h-4 text-brand-blue" />
              </div>
              <div className="text-left">
                <span className="text-[10px] text-slate-400 font-mono font-bold block uppercase tracking-wider leading-none">Showroom Location</span>
                <span className="text-xs font-bold text-slate-900 tracking-tight mt-1 block font-sans">
                  Jason Moyo Ave, Harare
                </span>
              </div>
            </div>

            {/* Timings */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 border border-slate-100 rounded-full flex items-center justify-center text-brand-blue bg-brand-blue/5 shrink-0">
                <Clock className="w-4 h-4 text-brand-blue" />
              </div>
              <div className="text-left">
                <span className="text-[10px] text-slate-400 font-mono font-bold block uppercase tracking-wider leading-none">Showroom Hours</span>
                <span className="text-xs font-bold text-slate-950 tracking-tight mt-1 block">
                  Mon - Sat: 08:00 - 17:00
                </span>
              </div>
            </div>

          </div>

          {/* Sourced small widget on mobile for instant calls */}
          <div className="flex lg:hidden items-center gap-3 text-xs w-full sm:w-auto justify-between">
            <a href="tel:0777360972" className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 rounded-lg text-slate-700 font-mono text-[11px] font-bold">
              <Phone className="w-3.5 h-3.5 text-brand-blue" />
              <span>0777360972</span>
            </a>
            
            {/* Mini Basket widget */}
            <button
              onClick={onOpenBasket}
              className="relative p-2 bg-slate-100 text-slate-700 rounded-lg flex items-center gap-1.5 hover:bg-slate-200 transition-colors"
            >
              <ShoppingBag className="w-4 h-4 text-brand-blue" />
              <span className="text-[11px] font-bold">{basketCount} Quotes</span>
            </button>
          </div>

        </div>
      </div>

      {/* Professional Brand Blue Navigation Bar */}
      <nav 
        className={`w-full z-40 transition-all duration-300 ${
          isScrolled 
            ? "fixed top-0 left-0 right-0 shadow-lg bg-brand-blue py-0" 
            : "relative bg-brand-blue py-0"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex justify-between items-center h-14">
          
          {/* Menu links container */}
          <div className="flex items-center gap-1 xl:gap-2 h-full">
            <button
              onClick={() => scrollToSection("hero")}
              className="text-white hover:bg-black/10 font-sans font-extrabold text-xs uppercase tracking-widest px-4 h-14 flex items-center transition-colors cursor-pointer"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="text-white hover:bg-black/10 font-sans font-extrabold text-xs uppercase tracking-widest px-4 h-14 flex items-center transition-colors cursor-pointer"
            >
              Our Company
            </button>
            <button
              onClick={() => scrollToSection("services")}
              className="text-white hover:bg-black/10 font-sans font-extrabold text-xs uppercase tracking-widest px-4 h-14 flex items-center transition-colors cursor-pointer"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection("products")}
              className="text-white hover:bg-black/10 font-sans font-extrabold text-xs uppercase tracking-widest px-4 h-14 flex items-center transition-colors cursor-pointer"
            >
              Bestsellers
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="text-white hover:bg-black/10 font-sans font-extrabold text-xs uppercase tracking-widest px-4 h-14 flex items-center transition-colors cursor-pointer"
            >
              Contact Us
            </button>
          </div>

          {/* Right utilities */}
          <div className="flex items-center gap-4 h-full">
            
            {/* Desktop-only Basket quote slider widget */}
            <button
              onClick={onOpenBasket}
              className="hidden lg:flex items-center gap-2 h-14 px-5 hover:bg-black/10 text-white transition-colors relative"
            >
              <div className="relative">
                <ShoppingBag className="w-4.5 h-4.5" />
                {basketCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-brand-red text-white font-black text-[9px] w-3.5 h-3.5 rounded-full flex items-center justify-center border border-brand-red">
                    {basketCount}
                  </span>
                )}
              </div>
              <span className="text-xs font-bold uppercase tracking-widest">Inquiry List</span>
            </button>

            {/* Custom "GET A QUOTE" Button Frame - Striking Red Contrast */}
            <button
              onClick={onOpenQuoteModal}
              className="h-14 px-6 md:px-8 bg-brand-red hover:bg-[#bf163e] text-white text-xs font-display font-black uppercase tracking-widest transition-colors duration-300 flex items-center shadow-[0_4px_12px_rgba(225,29,72,0.2)] shrink-0 cursor-pointer"
            >
              Get a Quote
            </button>

            {/* Mini Toggle for Mobile Nav Drawers */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden text-white flex items-center justify-center hover:bg-white/10 p-2 rounded-lg"
              aria-label="Toggle Navigation Menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>

        {/* Mobile menu expanded container */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden w-full bg-[#0b3152] border-t border-white/10 overflow-hidden shadow-2xl absolute left-0 right-0 z-40"
            >
              <div className="px-5 py-4 flex flex-col gap-2 font-semibold text-xs text-white">
                <button
                  onClick={() => scrollToSection("hero")}
                  className="text-left py-2.5 uppercase tracking-wider hover:bg-black/10 px-3 rounded-lg text-white"
                >
                  Home
                </button>
                <button
                  onClick={() => scrollToSection("about")}
                  className="text-left py-2.5 uppercase tracking-wider hover:bg-black/10 px-3 rounded-lg text-white"
                >
                  Our Company
                </button>
                <button
                  onClick={() => scrollToSection("services")}
                  className="text-left py-2.5 uppercase tracking-wider hover:bg-black/10 px-3 rounded-lg text-white"
                >
                  Services
                </button>
                <button
                  onClick={() => scrollToSection("products")}
                  className="text-left py-2.5 uppercase tracking-wider hover:bg-black/10 px-3 rounded-lg text-white"
                >
                  Bestsellers
                </button>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="text-left py-2.5 uppercase tracking-wider hover:bg-black/10 px-3 rounded-lg text-white"
                >
                  Contact Us
                </button>
                
                <div className="h-[1px] bg-white/10 my-2" />

                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenBasket();
                  }}
                  className="w-full text-center py-3 bg-white/10 hover:bg-white/15 text-white rounded-lg border border-white/15 font-mono font-bold uppercase tracking-wider text-[11px] flex items-center justify-center gap-2"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Basket List ({basketCount} items)</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
      
      {/* Scroll buffer spacer when Fixed */}
      {isScrolled && <div className="h-14 w-full" />}
    </>
  );
}

