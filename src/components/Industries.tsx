/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Home, Briefcase, ShoppingBag, Warehouse, Landmark, School, Building2, ShieldCheck, Factory } from "lucide-react";
import { motion } from "motion/react";

export default function Industries() {
  const industries = [
    {
      title: "Suburban Homes",
      icon: <Home className="w-5 h-5 text-brand-blue" />,
      tag: "Residential",
      desc: "Smart multi-zone alarm gateways, biometric locks, video doorbells, and perimeter pet-immune motion beams."
    },
    {
      title: "Commercial Offices",
      icon: <Briefcase className="w-5 h-5 text-brand-red" />,
      tag: "Corporate",
      desc: "Centralized camera server racks, modern biometric employee login clocks, magnetic doors, and audio intercoms."
    },
    {
      title: "Retail Shops & Malls",
      icon: <ShoppingBag className="w-5 h-5 text-brand-blue" />,
      tag: "Shops & Outlets",
      desc: "Eliminate stock shrinkage with high-density full-color coverage and glass-shatter noise detection alarms."
    },
    {
      title: "Industrial & Warehouses",
      icon: <Warehouse className="w-5 h-5 text-brand-red" />,
      tag: "Logistics",
      desc: "Heavy-duty electric fencing, solar backed camera arrays, and long-range quad-laser beams."
    },
    {
      title: "Mining & Industrial Sites",
      icon: <Factory className="w-5 h-5 text-brand-blue" />,
      tag: "Enterprise",
      desc: "Industrial-grade security monitors, remote thermal camera feeds, and robust automated entrance barriers."
    },
    {
      title: "Schools & Colleges",
      icon: <School className="w-5 h-5 text-brand-red" />,
      tag: "Education",
      desc: "Access control systems, security monitors in command rooms, and smart fire-smoke sensors."
    },
    {
      title: "Apartment Complexes",
      icon: <Building2 className="w-5 h-5 text-brand-blue" />,
      tag: "Residential Housing",
      desc: "Centurion gate motor gates, localized numeric key fobs, and robust perimeter defense spikes."
    },
    {
      title: "Commercial Buildings",
      icon: <Landmark className="w-5 h-5 text-brand-red" />,
      tag: "Real Estate",
      desc: "Full elevator access integration, CCTV arrays, and round-the-clock emergency siren systems."
    }
  ];

  return (
    <section id="industries" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        
        {/* Title Content */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-mono font-bold text-brand-blue bg-brand-blue/10 px-3.5 py-1.5 rounded-full uppercase tracking-widest inline-block">
            DEPLOYMENT BLUEPRINTS
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-black text-brand-dark tracking-tight">
            Industries We Safely Serve
          </h2>
          <p className="text-slate-500 font-normal text-sm inline-block leading-relaxed">
            Every business and sector has distinct vulnerability matrices. AG Electronics engineered setups are designed with industry-specific, certified hardware to fit custom localized security profiles in Zimbabwe.
          </p>
        </div>

        {/* 8-Card Grid Area */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {industries.map((ind, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              whileHover={{ scale: 1.02 }}
              className="p-6 bg-slate-50/75 hover:bg-white rounded-2xl border border-slate-100 flex flex-col justify-between text-left hover:shadow-xl duration-300 transition-all relative overflow-hidden group"
            >
              {/* Corner decor glows */}
              <div className="absolute -top-12 -right-12 w-24 h-24 bg-brand-blue/5 group-hover:bg-brand-red/5 rounded-full blur-xl pointer-events-none transition-colors" />

              <div className="space-y-4">
                
                {/* Badge and Icon header */}
                <div className="flex justify-between items-center">
                  <div className="p-2.5 bg-white shadow-sm rounded-xl group-hover:bg-brand-blue/10 duration-300 transition-colors">
                    {ind.icon}
                  </div>
                  <span className="text-[9px] font-mono tracking-wider font-bold text-slate-400 group-hover:text-brand-red uppercase transition-colors">
                    {ind.tag}
                  </span>
                </div>

                {/* Narrative content block */}
                <div className="space-y-1.5">
                  <h4 className="font-display font-black text-sm text-brand-dark">
                    {ind.title}
                  </h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed">
                    {ind.desc}
                  </p>
                </div>

              </div>

              {/* Secure partner seal indicator */}
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-[9px] font-mono font-bold text-slate-400">
                <span>ARMGUARD PARTNER</span>
                <span className="text-[8px] bg-emerald-500/10 text-emerald-600 px-1.5 py-0.5 rounded">
                  GUARANTEED
                </span>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
