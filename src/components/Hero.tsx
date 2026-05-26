/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowRight, ShieldCheck, CheckCircle2, ShoppingCart, MessageCircle } from "lucide-react";
import { motion } from "motion/react";

interface HeroProps {
  onShopClick: () => void;
  onWhatsAppClick: () => void;
}

export default function Hero({ onShopClick, onWhatsAppClick }: HeroProps) {
  const handleScrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 140;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <section id="hero" className="relative bg-white pt-8 pb-20 overflow-hidden select-none">
      
      {/* Alarmax-style curved gray backdrop circle on the right container side */}
      <div className="absolute right-0 top-0 bottom-0 w-2/3 md:w-1/2 bg-[#f4f7fa] rounded-l-[150px] md:rounded-l-[400px] pointer-events-none -z-10" />
      <div className="absolute right-10 top-1/4 w-[450px] h-[450px] bg-white rounded-full pointer-events-none -z-10 shadow-sm" />

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center min-h-[550px]">
          
          {/* Left Hero Content Section */}
          <div className="lg:col-span-6 text-left flex flex-col space-y-6">
            
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-6 bg-brand-blue rounded-full" />
              <span className="text-xs font-sans font-extrabold text-[#64748b] tracking-wider uppercase">
                Protect Your Home With Our Services
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black text-slate-900 leading-[1.05] tracking-tight">
              Advanced CCTV <br />
              <span className="text-brand-blue">Systems Harare</span>
            </h1>

            <p className="text-[#64748b] text-sm sm:text-base leading-relaxed max-w-lg">
              We have a wide range of smart products and installation services to protect your home, estate, country office or business warehouse from intrusion, fire, or theft. Sourced under the GT Electronics brand franchise.
            </p>

            {/* Micro Benefits Points List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-2 text-xs font-semibold text-slate-700">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-blue shrink-0" />
                <span>Showroom: Jason Moyo Avenue</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-blue shrink-0" />
                <span>12-Month Hardware Guarantee</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-blue shrink-0" />
                <span>Support: 0777360972</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-blue shrink-0" />
                <span>Sourced Armguard Network</span>
              </div>
            </div>

            {/* Main Action buttons resembling the reference image pink buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-1">
              <button
                onClick={() => handleScrollToSection("products")}
                className="px-8 py-4 bg-brand-blue text-white hover:bg-[#0b385f] duration-300 transition-colors uppercase font-display font-black text-xs tracking-widest rounded-lg flex items-center justify-center gap-2 shadow-lg shadow-brand-blue/15 cursor-pointer"
              >
                <span>Shop Catalog Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              
              <button
                onClick={onWhatsAppClick}
                className="px-8 py-4 bg-[#091a30] text-white hover:bg-[#122b4d] duration-300 transition-colors uppercase font-display font-black text-xs tracking-widest rounded-lg flex items-center justify-center gap-2 shadow-md cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Instant WhatsApp Expert</span>
              </button>
            </div>

          </div>

          {/* Right Hero Image Column - Gorgeous white camera with price sticker tag */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            
            <div className="relative w-full max-w-[450px] aspect-square flex items-center justify-center">
              
              {/* Rotating Dome/PTZ Camera with clean background matches Alarmax feel */}
              <motion.img
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7 }}
                src="https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=600&h=600&q=80"
                alt="Alarmax Premium PTZ Security Camera"
                className="w-[85%] h-[85%] object-contain select-none"
                referrerPolicy="no-referrer"
              />

              {/* Classic floating dark price badge overlay from Alarmax image */}
              <motion.div
                initial={{ opacity: 0, x: 20, y: -20 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="absolute top-[20%] right-[5%] bg-[#091a30] text-white rounded-full p-6 w-36 h-36 flex flex-col justify-center items-center shadow-2xl border-2 border-brand-blue/40 select-all"
              >
                <span className="text-[9px] uppercase font-mono tracking-widest text-slate-300 font-bold block text-center leading-tight">
                  CCTV ULTRA
                </span>
                <span className="text-[10px] uppercase font-mono tracking-widest text-brand-blue font-black text-center block">
                  CAMERA
                </span>
                <span className="text-lg font-display font-black text-white mt-1.5 leading-none">
                  $189<span className="text-xs font-normal">.00</span>
                </span>
                <button
                  onClick={onWhatsAppClick}
                  className="mt-2 text-[9px] text-[#22c55e] hover:underline uppercase font-extrabold tracking-widest text-center"
                >
                  BUY NOW ⚡
                </button>
              </motion.div>

              {/* Decorative target reticle simulating real live overlay */}
              <div className="absolute inset-0 border border-dashed border-[#e2e8f0] rounded-full p-8 pointer-events-none opacity-40">
                <div className="w-full h-full border border-spaced border-slate-300 rounded-full flex items-center justify-center">
                  <div className="w-4 h-4 bg-brand-red/20 rounded-full" />
                </div>
              </div>

            </div>

          </div>

        </div>

        {/* 4 Overlapping bestseller hardware cards at bottom row exactly like the Alarmax design! */}
        <div id="quick-services-preview" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-16 border-t border-slate-100">
          
          {/* Card 1 */}
          <div className="bg-white rounded-xl shadow-md border-b-4 border-brand-blue overflow-hidden p-5 flex flex-col justify-between items-center text-center transition-transform hover:-translate-y-1 duration-300 relative group">
            <div className="w-24 h-24 bg-[#f1f5f9] rounded-xl flex items-center justify-center overflow-hidden mb-4 shrink-0">
              <img 
                src="https://images.unsplash.com/photo-1524484478789-3483ed3f4fc4?auto=format&fit=crop&w=200&h=200&q=80"
                alt="CCTV Camera Pro"
                className="w-4/5 h-4/5 object-contain group-hover:scale-105 transition-transform"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="space-y-1 flex-1">
              <span className="text-[10px] uppercase tracking-wider text-slate-400 font-extrabold block">Industrial Series</span>
              <h3 className="font-display font-black text-xs text-slate-900 uppercase">CCTV Camera Pro</h3>
              <p className="text-brand-blue font-display font-black text-sm mt-1">$84.00</p>
            </div>
            <button
              onClick={() => handleScrollToSection("products")}
              className="mt-4 text-[10px] font-sans font-extrabold uppercase tracking-widest text-[#091a30] hover:text-brand-blue tracking-wider transition-colors inline-block"
            >
              Examine Device →
            </button>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-xl shadow-md border-b-4 border-brand-blue overflow-hidden p-5 flex flex-col justify-between items-center text-center transition-transform hover:-translate-y-1 duration-300 relative group">
            <div className="w-24 h-24 bg-[#f1f5f9] rounded-xl flex items-center justify-center overflow-hidden mb-4 shrink-0">
              <img 
                src="https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=200&h=200&q=80"
                alt="Camera Magnetic IP"
                className="w-4/5 h-4/5 object-contain group-hover:scale-105 transition-transform"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="space-y-1 flex-1">
              <span className="text-[10px] uppercase tracking-wider text-slate-400 font-extrabold block">WiFi Outdoor</span>
              <h3 className="font-display font-black text-xs text-slate-900 uppercase">Camera Magnetic IP</h3>
              <p className="text-brand-blue font-display font-black text-sm mt-1">$129.00</p>
            </div>
            <button
              onClick={() => handleScrollToSection("products")}
              className="mt-4 text-[10px] font-sans font-extrabold uppercase tracking-widest text-[#091a30] hover:text-brand-blue tracking-wider transition-colors inline-block"
            >
              Examine Device →
            </button>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-xl shadow-md border-b-4 border-brand-blue overflow-hidden p-5 flex flex-col justify-between items-center text-center transition-transform hover:-translate-y-1 duration-300 relative group">
            <div className="w-24 h-24 bg-[#f1f5f9] rounded-xl flex items-center justify-center overflow-hidden mb-4 shrink-0">
              <img 
                src="https://images.unsplash.com/photo-1628114264639-577e71c57bc5?auto=format&fit=crop&w=200&h=200&q=80"
                alt="Camera Sensor 4k"
                className="w-4/5 h-4/5 object-contain group-hover:scale-105 transition-transform"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="space-y-1 flex-1">
              <span className="text-[10px] uppercase tracking-wider text-slate-400 font-extrabold block">Active Sensory</span>
              <h3 className="font-display font-black text-xs text-slate-900 uppercase">Camera Sensor 4k</h3>
              <p className="text-brand-blue font-display font-black text-sm mt-1">$59.00</p>
            </div>
            <button
              onClick={() => handleScrollToSection("products")}
              className="mt-4 text-[10px] font-sans font-extrabold uppercase tracking-widest text-[#091a30] hover:text-brand-blue tracking-wider transition-colors inline-block"
            >
              Examine Device →
            </button>
          </div>

          {/* Card 4 */}
          <div className="bg-white rounded-xl shadow-md border-b-4 border-brand-blue overflow-hidden p-5 flex flex-col justify-between items-center text-center transition-transform hover:-translate-y-1 duration-300 relative group">
            <div className="w-24 h-24 bg-[#f1f5f9] rounded-xl flex items-center justify-center overflow-hidden mb-4 shrink-0">
              <img 
                src="https://images.unsplash.com/photo-1631553127988-34850123565f?auto=format&fit=crop&w=200&h=200&q=80"
                alt="Dome Camera Max"
                className="w-4/5 h-4/5 object-contain group-hover:scale-105 transition-transform"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="space-y-1 flex-1">
              <span className="text-[10px] uppercase tracking-wider text-slate-400 font-extrabold block">Classic Ceiling</span>
              <h3 className="font-display font-black text-xs text-slate-900 uppercase">Dome Camera Max</h3>
              <p className="text-brand-blue font-display font-black text-sm mt-1">$79.00</p>
            </div>
            <button
              onClick={() => handleScrollToSection("products")}
              className="mt-4 text-[10px] font-sans font-extrabold uppercase tracking-widest text-[#091a30] hover:text-brand-blue tracking-wider transition-colors inline-block"
            >
              Examine Device →
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}

