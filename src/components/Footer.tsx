/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Phone, MessageCircle, MapPin, ShieldCheck, Mail, ArrowUpRight, Award, Key, Sliders, PlayCircle } from "lucide-react";
import { motion } from "motion/react";

interface FooterProps {
  onOpenQuoteModal: () => void;
}

export default function Footer({ onOpenQuoteModal }: FooterProps) {
  const handleWhatsAppCTA = () => {
    const text = encodeURIComponent(
      "Hi AG Electronics Sales Dpt GT Gadget Plus! I am ready to upgrade my security system. Please guide me through CCTV and gate motor options. Thank you!"
    );
    window.open(`https://wa.me/263777360972?text=${text}`, "_blank");
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <footer className="bg-brand-dark text-white relative pt-20 overflow-hidden">
      {/* Visual neon background accents */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4/5 h-[1px] bg-gradient-to-r from-transparent via-brand-red/30 to-transparent" />
      <div className="absolute bottom-[10%] left-[5%] w-[300px] h-[300px] bg-brand-blue/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10 space-y-16">
        
        {/* Core CTA Box panel (Upgrade Your Security Today) */}
        <div className="w-full bg-gradient-to-br from-slate-900 to-brand-dark rounded-3xl p-8 md:p-14 border border-brand-red/15 relative overflow-hidden text-center max-w-5xl mx-auto shadow-2xl">
          {/* Subtle grid and decorative circles */}
          <div className="absolute inset-0 bg-radial-gradient(ellipse_at_center,rgba(15,76,129,0.2),transparent_75%) pointer-events-none" />
          <div className="absolute -left-12 -bottom-12 w-32 h-32 bg-brand-red/10 rounded-full blur-2xl" />

          <div className="max-w-3xl mx-auto space-y-6 relative z-10">
            <span className="text-xs font-mono font-bold text-brand-red bg-brand-red/10 border border-brand-red/20 px-4 py-1.5 rounded-full uppercase tracking-wider inline-block">
              PROACTIVE SHIELD SETUP
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-black tracking-tight leading-none text-white">
              Upgrade Your Security Today
            </h2>
            <p className="text-slate-300 font-normal text-xs md:text-sm leading-relaxed max-w-xl mx-auto">
              Protect your home, business, or country agricultural property with reliable electronic security solutions from AG Electronics – GT Electronics Gadget Plus Harare. Keep your peace of mind intact.
            </p>

            {/* Direct Mobile dial or chat triggers */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-3">
              <button
                onClick={handleWhatsAppCTA}
                className="px-8 py-4 bg-emerald-600 hover:bg-emerald-500 rounded-xl font-display font-bold text-xs uppercase tracking-wider cursor-pointer transition-all flex items-center justify-center gap-2 group shadow-xl shadow-emerald-600/10"
              >
                <MessageCircle className="w-5 h-5 fill-current" />
                <span>WhatsApp 0777360972</span>
              </button>
              
              <a
                href="tel:0777360972"
                className="px-8 py-4 bg-brand-blue hover:bg-brand-blue/95 rounded-xl font-display font-bold text-xs uppercase tracking-wider cursor-pointer transition-all flex items-center justify-center gap-2 group shadow-xl shadow-brand-blue/15"
              >
                <Phone className="w-4 h-4 text-white" />
                <span>Call Showroom Now</span>
              </a>
            </div>
          </div>
        </div>

        {/* Corporate Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pt-10 border-t border-white/10 select-none">
          
          {/* Column 1: Brand details */}
          <div className="space-y-4 text-left">
            <div className="flex items-center gap-1.5">
              <div className="p-1 bg-brand-blue rounded-md text-white shrink-0">
                <ShieldCheck className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-display font-black tracking-tight text-white block">
                AG Electronics
              </span>
            </div>
            <p className="text-[11px] text-slate-400 font-normal leading-relaxed">
              Serving Zimbabwe under the GT Electronics Gadget Plus franchise. Certified stockist of professional Armguard Electronics camera and alarm setups setup on Jason Moyo Ave.
            </p>
            
            {/* Sourced partners seals info */}
            <div className="pt-2 flex items-center gap-2.5">
              <Award className="w-5 h-5 text-brand-red shrink-0" />
              <span className="text-[9px] font-mono tracking-widest text-[#94a3b8] uppercase font-bold">
                Armguard Affiliation Seal
              </span>
            </div>
          </div>

          {/* Column 2: Quick navigation anchors */}
          <div className="space-y-4 text-left">
            <h4 className="font-display font-extrabold text-xs uppercase tracking-wider text-brand-red">
              Quick Shortcuts
            </h4>
            <div className="flex flex-col gap-2.5 text-[11px] font-medium text-slate-400">
              <button onClick={() => scrollToSection("hero")} className="hover:text-brand-blue text-left transition-colors cursor-pointer">
                Home Banner
              </button>
              <button onClick={() => scrollToSection("about")} className="hover:text-brand-blue text-left transition-colors cursor-pointer">
                About our team
              </button>
              <button onClick={() => scrollToSection("services")} className="hover:text-brand-blue text-left transition-colors cursor-pointer">
                Hardware Divisions
              </button>
              <button onClick={() => scrollToSection("products")} className="hover:text-brand-blue text-left transition-colors cursor-pointer">
                Bestseller Cameras
              </button>
              <button onClick={() => scrollToSection("packages")} className="hover:text-brand-blue text-left transition-colors cursor-pointer">
                Security Packages
              </button>
              <button onClick={() => scrollToSection("faq")} className="hover:text-brand-blue text-left transition-colors cursor-pointer">
                FAQs and Help
              </button>
            </div>
          </div>

          {/* Column 3: Bullet services list */}
          <div className="space-y-4 text-left">
            <h4 className="font-display font-extrabold text-xs uppercase tracking-wider text-brand-blue">
              Our Security Catalog
            </h4>
            <div className="flex flex-col gap-2.5 text-[11px] font-medium text-slate-400">
              <span className="cursor-default">Security Cameras & CCTV</span>
              <span className="cursor-default">Home Alarm Systems</span>
              <span className="cursor-default">Gate Motors & Automation</span>
              <span className="cursor-default">Biometric Access Controls</span>
              <span className="cursor-default">Outdoor Laser Active Beams</span>
              <span className="cursor-default">Personal Self Defense Stun Baton</span>
              <span className="cursor-default">Starlink Brackets & Mesh Setup</span>
            </div>
          </div>

          {/* Column 4: Contact links */}
          <div className="space-y-4 text-left">
            <h4 className="font-display font-extrabold text-xs uppercase tracking-wider text-brand-red">
              Headquarters location
            </h4>
            <div className="space-y-3.5 text-[11px] text-slate-400 leading-normal">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-red mt-0.5 shrink-0" />
                <span>
                  Jason Moyo Avenue,<br />
                  Harare, Zimbabwe
                </span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-brand-blue shrink-0" />
                <span className="font-mono">0777360972</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-slate-500 shrink-0" />
                <span className="font-mono select-all">info@agelectronics.co.zw</span>
              </p>
              <button
                onClick={onOpenQuoteModal}
                className="w-full text-center py-2.5. bg-white/5 hover:bg-white/10 text-white border border-white/10 text-[10px] font-display font-bold uppercase tracking-widest rounded-lg transition-transform duration-300"
              >
                Configure Custom Quote
              </button>
            </div>
          </div>

        </div>

        {/* Bottom copyright segment */}
        <div className="pt-8 pb-10 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center text-[10px] text-slate-500 gap-4">
          <p className="font-medium text-center sm:text-left">
            © 2026 AG Electronics Sales Dpt & GT Electronics Gadget Plus – Harare. All rights reserved.
          </p>
          <div className="flex gap-4 text-slate-500">
            <span>Powered by Armguard Electronics Network Zimbabwe</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
