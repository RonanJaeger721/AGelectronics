/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, CheckCircle, Flame, MessageSquare, Zap } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Product } from "../types";

interface ProductSliderProps {
  onAddToBasket: (prod: Product) => void;
}

export default function ProductSlider({ onAddToBasket }: ProductSliderProps) {
  const [activeIdx, setActiveIdx] = useState(0);

  const packages = [
    {
      id: "pkg-bronze",
      name: "Bronze Starter Home Shield Bundle",
      badge: "Easy DIY Setup",
      description: "Perfect for medium apartments and townhouses looking for a solid core perimeter lock & visual recording setup.",
      price: "$299",
      originalPrice: "$380",
      category: "CCTV & Cameras",
      specs: ["2x 4K Dome Cameras", "1x WiFi Security Gateway", "2x Door Alarm Contacts", "1x High-Output Alarm Siren"],
      image: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=650&q=80",
      features: [
        "Inbuilt Load-Shedding continuous power backup",
        "Mobile App alerts with cellular GSM notification system",
        "12-Month technical replacement warranty included"
      ]
    },
    {
      id: "pkg-silver",
      name: "Silver Business Fortress Combo",
      badge: "Harare Hot-Seller",
      description: "Highly requested package by retail shops and corporate warehouses in Harare Central. Covers visual security and gate locks.",
      price: "$650",
      originalPrice: "$790",
      category: "Alarm & Detectors",
      specs: ["4x Ultra-HD Smart Dome Cameras", "1x Central NVR Surveillance Server with 1TB drive", "1x Wireless Motion Detection Beam", "1x Biometric Touch door locker"],
      image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=650&q=80",
      features: [
        "AI Human filter alerts to exclude dogs or birds",
        "Wired and wireless sensor arrays tailored for multi-zone offices",
        "24-Month direct Armguard assistance warranty plan"
      ]
    },
    {
      id: "pkg-gold",
      name: "Gold Enterprise Industrial Armor",
      badge: "Heavy-Duty Perimeter",
      description: "Comprehensive security blanket designed for farming properties, residential estates, or warehouses. Maximum protection.",
      price: "$1,350",
      originalPrice: "$1,680",
      category: "Gate & Access",
      specs: ["8x 4K Human-tracking dome CCTV cameras", "Centurion D5 Fast Gate Automatic Motor", "Active Quad-Beam Laser alarms", "Enterprise Starlink Satellite Mount Setup"],
      image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=650&q=80",
      features: [
        "Invisible perimeter laser wall detects invaders before reach",
        "Heavy-duty fast Centurion motor keeps entry gate shielded",
        "24/7 priority technician dispatch support line based in Harare"
      ]
    }
  ];

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % packages.length);
  };

  const handlePrev = () => {
    setActiveIdx((prev) => (prev - 1 + packages.length) % packages.length);
  };

  const handlePackageInquire = (pkgName: string, price: string) => {
    const text = encodeURIComponent(
      `Hi AG Electronics! I would like to inquire about the special Turnkey Package: "${pkgName}" priced at ${price}. Please confirm installation timeline for Harare properties. Thanks!`
    );
    window.open(`https://wa.me/263777360972?text=${text}`, "_blank");
  };

  const currentPkg = packages[activeIdx];

  // Helper function to cast package to Product type
  const castToProduct = (pkg: typeof currentPkg): Product => {
    return {
      id: pkg.id,
      name: pkg.name,
      description: pkg.description,
      category: "Pre-made Packages",
      specs: pkg.specs,
      features: pkg.features,
      price: pkg.price,
      originalPrice: pkg.originalPrice,
      image: pkg.image,
      badge: pkg.badge
    };
  };

  return (
    <section id="packages" className="py-24 bg-brand-light relative">
      {/* Mesh lines decors */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        
        {/* Header content */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
          <div className="text-left space-y-3 max-w-2xl">
            <span className="text-xs font-mono font-bold text-brand-red bg-brand-red/10 px-3 py-1 rounded-full uppercase tracking-wider inline-block">
              LIMITED TIME COMBOS
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-black text-brand-dark tracking-tight">
              Pre-Configured Turnkey Packages
            </h2>
            <p className="text-slate-500 font-normal text-sm">
              We make security simple. Save up to 25% by selecting one of our specialized, fully pre-tested equipment combos containing cameras, backup cells, and remote setup.
            </p>
          </div>
          
          {/* Navigation Controls */}
          <div className="flex gap-2.5">
            <button
              onClick={handlePrev}
              className="p-3 bg-white hover:bg-brand-blue hover:text-white rounded-xl shadow-sm hover:shadow active:scale-95 cursor-pointer text-slate-700 hover:border-brand-blue border border-slate-100 transition-all"
              aria-label="Previous Package"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              className="p-3 bg-white hover:bg-brand-blue hover:text-white rounded-xl shadow-sm hover:shadow active:scale-95 cursor-pointer text-slate-700 hover:border-brand-blue border border-slate-100 transition-all"
              aria-label="Next Package"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Dynamic Package Slider View with AnimatePresence */}
        <div className="relative min-h-[480px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIdx}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-white rounded-3xl p-6 md:p-10 shadow-xl border border-slate-100 items-center"
            >
              
              {/* Product Package Image with tag */}
              <div className="lg:col-span-5 relative rounded-2xl overflow-hidden aspect-[4/3] bg-slate-100">
                <img
                  src={currentPkg.image}
                  alt={currentPkg.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                
                {/* Floating Highlight Sticker */}
                <div className="absolute top-4 left-4 z-10 bg-brand-red text-white text-[10px] font-display font-black uppercase tracking-wider px-3.5 py-1.5 rounded-full flex items-center gap-1 shadow-md">
                  <Flame className="w-4 h-4 text-white animate-pulse" />
                  <span>{currentPkg.badge}</span>
                </div>
              </div>

              {/* Package detailed checklist & specs */}
              <div className="lg:col-span-7 flex flex-col space-y-6 text-left">
                
                <div className="space-y-2">
                  <span className="text-[10px] font-mono tracking-widest uppercase text-brand-blue font-bold">
                    PREMIUM DEPLOYMENT BUNDLE
                  </span>
                  <h3 className="font-display font-black text-2xl text-brand-dark">
                    {currentPkg.name}
                  </h3>
                  <p className="text-slate-500 font-normal text-xs md:text-sm leading-relaxed">
                    {currentPkg.description}
                  </p>
                </div>

                {/* Sub specifications grid */}
                <div className="grid grid-cols-2 gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <div className="col-span-2 text-[9px] font-mono uppercase tracking-wider text-slate-400 font-bold">
                    Bundle Components List:
                  </div>
                  {currentPkg.specs.map((spec, sIdx) => (
                    <div key={sIdx} className="flex items-center gap-2 text-xs text-slate-700 font-medium">
                      <Zap className="w-3.5 h-3.5 text-brand-red shrink-0" />
                      <span className="line-clamp-1">{spec}</span>
                    </div>
                  ))}
                </div>

                {/* Main value-add bullets */}
                <div className="space-y-2.5">
                  {currentPkg.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex gap-2.5 items-start">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span className="text-xs text-slate-600 leading-normal">{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Pricing & Add to Quote button ribbon */}
                <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div className="flex items-baseline gap-3">
                    <span className="text-xs font-semibold text-slate-400">Total Bundle Value:</span>
                    <span className="text-xs text-slate-400 line-through font-mono">{currentPkg.originalPrice}</span>
                    <span className="text-xl font-mono font-black text-brand-red bg-brand-red/5 px-3 py-1 rounded">
                      {currentPkg.price}
                    </span>
                  </div>

                  <div className="flex gap-2 w-full sm:w-auto">
                    <button
                      onClick={() => onAddToBasket(castToProduct(currentPkg))}
                      className="flex-1 sm:flex-none px-6 py-3 bg-slate-100 text-slate-700 hover:bg-brand-blue hover:text-white rounded-xl font-display font-bold text-xs uppercase cursor-pointer tracking-wider transition-colors duration-300"
                    >
                      + Add to Basket
                    </button>
                    <button
                      onClick={() => handlePackageInquire(currentPkg.name, currentPkg.price)}
                      className="flex-1 sm:flex-none px-6 py-3 bg-brand-red text-white hover:bg-brand-red/90 rounded-xl font-display font-bold text-xs uppercase cursor-pointer tracking-wider transition-colors duration-300 flex items-center justify-center gap-1.5 shadow-md shadow-brand-red/10"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>WhatsApp Inquire</span>
                    </button>
                  </div>
                </div>

              </div>

            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}

function CheckCircle2(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}
