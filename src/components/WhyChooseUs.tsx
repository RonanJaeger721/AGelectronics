/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ShieldCheck, Video, Zap, Users, ShieldAlert, Award } from "lucide-react";
import { motion } from "motion/react";

export default function WhyChooseUs() {
  const handleScrollToShowcase = () => {
    const element = document.getElementById("products");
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
    <section id="why-choose-us" className="py-24 bg-[#0d1f33] text-white relative overflow-hidden select-none">
      
      {/* Decorative radial glows */}
      <div className="absolute top-1/4 left-1/4 w-[350px] h-[350px] bg-brand-blue/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-brand-blue/20 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Creative visual grid of circles and rounded square images from the reference image layout! */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-4 max-w-[460px] mx-auto items-center">
              
              {/* Top-Left: Circular operator image */}
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="aspect-square rounded-full overflow-hidden border-4 border-slate-700/50 shadow-2xl bg-slate-900"
              >
                <img 
                  src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=400&h=400&q=80"
                  alt="Monitoring agent facing laptop monitors"
                  className="w-full h-full object-cover grayscale brightness-90 hover:grayscale-0 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
              </motion.div>

              {/* Top-Right: Solid rounded white block with surveillance dome camera */}
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="aspect-square bg-white rounded-3xl p-5 shadow-2xl border border-white/5 flex items-center justify-center relative overflow-hidden group"
              >
                <div className="absolute top-2 right-2 flex items-center gap-1 bg-brand-blue text-white text-[7px] font-mono px-1 py-0.2 rounded font-extrabold uppercase">
                  <span>ACTIVE</span>
                </div>
                <img 
                  src="https://images.unsplash.com/photo-1524484478789-3483ed3f4fc4?auto=format&fit=crop&w=400&h=400&q=80"
                  alt="White dome camera mounted on wall"
                  className="w-4/5 h-4/5 object-contain"
                  referrerPolicy="no-referrer"
                />
              </motion.div>

              {/* Bottom-Left: Bullet Surveillance Camera on slate backdrop */}
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="aspect-square rounded-3xl bg-[#132840] border border-white/10 p-5 shadow-2xl flex items-center justify-center relative overflow-hidden group"
              >
                <img 
                  src="https://images.unsplash.com/photo-1628114264639-577e71c57bc5?auto=format&fit=crop&w=400&h=400&q=80"
                  alt="Outdoor sensory surveillance bullet camera"
                  className="w-4/5 h-4/5 object-contain brightness-95"
                  referrerPolicy="no-referrer"
                />
              </motion.div>

              {/* Bottom-Right: Circular operator control station image */}
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="aspect-square rounded-full overflow-hidden border-4 border-brand-blue/40 shadow-2xl bg-slate-950"
              >
                <img 
                  src="https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=400&h=400&q=80"
                  alt="Security control station operator screen"
                  className="w-full h-full object-cover scale-110"
                  referrerPolicy="no-referrer"
                />
              </motion.div>

            </div>
          </div>

          {/* Right Column: Custom Title & Copy with Crimson red Accent line */}
          <div className="lg:col-span-6 text-left flex flex-col space-y-6">
            
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-[#38bdf8] font-mono font-bold text-xs tracking-widest uppercase">
                  || 24 HOUR SECURITY
                </span>
              </div>
              
              <h2 className="text-3xl md:text-4xl xl:text-5xl font-display font-black text-white leading-tight tracking-tight pt-1">
                The Technology That Is Locking For Your Safety And Comfort
              </h2>
              
              <div className="w-16 h-1 bg-brand-blue rounded-full pt-0.5" />
            </div>

            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-xl font-normal">
              We provide cutting-edge automated infrastructure designed specifically to survive harsh microclimates and power grid drops in Zimbabwe. Keep absolute control over your environment from any location.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              
              {/* Feature element 1 */}
              <div className="flex gap-3.5 items-start">
                <div className="p-2.5 bg-brand-blue/10 border border-brand-blue/20 rounded-xl text-[#38bdf8] shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-display font-bold text-xs uppercase tracking-wider text-white">Genuine Armguard Stock</h4>
                  <p className="text-[11px] text-slate-400 leading-normal">
                    Factory-sealed gadgets with official distributor stickers, ensuring absolute peace of mind.
                  </p>
                </div>
              </div>

              {/* Feature element 2 */}
              <div className="flex gap-3.5 items-start">
                <div className="p-2.5 bg-brand-blue/10 border border-brand-blue/20 rounded-xl text-[#38bdf8] shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-display font-bold text-xs uppercase tracking-wider text-white">Verified Showroom Advisory</h4>
                  <p className="text-[11px] text-slate-400 leading-normal">
                    Work directly with our sales engineering department on Jason Moyo Ave.
                  </p>
                </div>
              </div>

            </div>

            {/* Shop button matches the reference image */}
            <div className="pt-4 text-left">
              <button
                onClick={handleScrollToShowcase}
                className="px-8 py-4 bg-brand-blue text-white hover:bg-[#0b385f] duration-300 transition-colors uppercase font-display font-black text-xs tracking-widest rounded-lg inline-flex items-center gap-2 cursor-pointer shadow-lg shadow-brand-blue/10"
              >
                <span>Shop New Catalog</span>
                <Video className="w-4 h-4 text-white" />
              </button>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

