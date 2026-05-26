/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Camera, ShieldAlert, Cpu, Fingerprint, Shield, Home, Zap, Wifi, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { SERVICES } from "../data";

interface ServicesProps {
  onSelectCategory: (category: string) => void;
}

export function getServiceIcon(iconName: string, className = "w-6 h-6 text-brand-blue") {
  switch (iconName) {
    case "Camera":
      return <Camera className={className} />;
    case "ShieldAlert":
      return <ShieldAlert className={className.replace("text-brand-blue", "text-brand-red")} />;
    case "Cpu":
      return <Cpu className={className} />;
    case "Fingerprint":
      return <Fingerprint className={className.replace("text-brand-blue", "text-brand-red")} />;
    case "Shield":
      return <Shield className={className} />;
    case "Home":
      return <Home className={className.replace("text-brand-blue", "text-brand-red")} />;
    case "Zap":
      return <Zap className={className} />;
    case "Wifi":
      return <Wifi className={className.replace("text-brand-blue", "text-brand-red")} />;
    default:
      return <Shield className={className} />;
  }
}

// Maps services to showcase filter slugs
function mapServiceToCategory(serviceId: string): string {
  switch (serviceId) {
    case "cctv-systems":
      return "CCTV & Cameras";
    case "home-alarms":
      return "Alarm & Detectors";
    case "gate-motors":
      return "Gate & Access";
    case "access-control":
      return "Gate & Access";
    case "industrial-solutions":
      return "Alarm & Detectors";
    case "smart-home":
      return "Smart Home & Tech";
    case "self-defense":
      return "Self-Defense & Personal";
    case "networking-solutions":
      return "Smart Home & Tech";
    default:
      return "All";
  }
}

export default function Services({ onSelectCategory }: ServicesProps) {
  return (
    <section id="services" className="py-24 bg-brand-light relative">
      {/* Visual decorative accents */}
      <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-white to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-full h-20 bg-gradient-to-t from-white to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-mono font-semibold text-brand-red bg-brand-red/10 px-3.5 py-1.5 rounded-full uppercase tracking-widest inline-block">
            Our Departments
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-black text-brand-dark tracking-tight">
            Comprehensive Electronic Security & Automation
          </h2>
          <p className="text-slate-500 font-normal text-sm md:text-base leading-relaxed">
            Professional components designed to fortify and automate. Select any division below to view corresponding certified hardware available at our Harare location.
          </p>
        </div>

        {/* Responsive Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((serv, index) => {
            const mappedCat = mapServiceToCategory(serv.id);
            return (
              <motion.div
                key={serv.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ y: -5 }}
                className="glass-card hover:bg-white rounded-2xl p-6 text-left shadow-sm hover:shadow-xl border border-slate-100 flex flex-col justify-between group transition-all duration-300 relative overflow-hidden"
              >
                {/* Visual blue glowing hover accent on left border */}
                <div className="absolute top-0 bottom-0 left-0 w-[4px] bg-brand-blue group-hover:bg-brand-red transition-all duration-300" />

                <div className="space-y-4">
                  {/* Badge & Icon Row */}
                  <div className="flex justify-between items-start">
                    <div className="p-3 bg-brand-dark/5 group-hover:bg-brand-blue/10 rounded-xl transition-colors duration-300">
                      {getServiceIcon(serv.icon, "w-6 h-6 text-brand-blue")}
                    </div>
                    {serv.badge && (
                      <span className="text-[9px] font-mono font-bold bg-brand-red text-white px-2 py-0.5 rounded uppercase tracking-wider">
                        {serv.badge}
                      </span>
                    )}
                  </div>

                  {/* Copy content */}
                  <div className="space-y-2">
                    <h3 className="font-display font-extrabold text-sm text-brand-dark group-hover:text-brand-blue transition-colors duration-300 line-clamp-1">
                      {serv.title}
                    </h3>
                    <p className="text-xs text-slate-500 leading-normal line-clamp-3">
                      {serv.description}
                    </p>
                  </div>
                </div>

                {/* Bullet checklist block & Quick button */}
                <div className="pt-6 mt-6 border-t border-slate-100 space-y-4">
                  <div className="space-y-1.5">
                    {serv.features.slice(0, 3).map((f, fi) => (
                      <p key={fi} className="text-[10px] text-slate-600 flex items-center gap-1.5">
                        <span className="w-1 h-1 bg-brand-red rounded-full flex-shrink-0" />
                        <span className="line-clamp-1">{f}</span>
                      </p>
                    ))}
                  </div>

                  {/* Interactive category mapping indicator button */}
                  <button
                    onClick={() => onSelectCategory(mappedCat)}
                    className="w-full py-2 px-3 bg-slate-50 hover:bg-brand-blue group-hover:bg-brand-blue font-display font-bold uppercase tracking-wider text-[10px] text-slate-600 group-hover:text-white rounded-lg flex items-center justify-between cursor-pointer transition-colors duration-300"
                  >
                    <span>View Hardware</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
