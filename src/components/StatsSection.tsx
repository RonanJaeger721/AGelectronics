/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { ShieldCheck, CalendarRange, Clock, Handshake, Eye } from "lucide-react";
import { STATS } from "../data";

export default function StatsSection() {
  const [counts, setCounts] = useState<number[]>(STATS.map(() => 0));

  useEffect(() => {
    const duration = 1200; // millisecond duration for animation
    const steps = 30;
    const stepDuration = duration / steps;

    const timers = STATS.map((stat, index) => {
      let currentStep = 0;
      const target = stat.value;

      const interval = setInterval(() => {
        currentStep++;
        const newValue = Math.floor((target / steps) * currentStep);

        setCounts((prev) => {
          const updated = [...prev];
          updated[index] = newValue >= target ? target : newValue;
          return updated;
        });

        if (currentStep >= steps) {
          clearInterval(interval);
          setCounts((prev) => {
            const updated = [...prev];
            updated[index] = target;
            return updated;
          });
        }
      }, stepDuration);

      return interval;
    });

    return () => {
      timers.forEach((t) => clearInterval(t));
    };
  }, []);

  const icons = [
    <ShieldCheck className="w-6 h-6 text-brand-blue" />,
    <Handshake className="w-6 h-6 text-brand-red" />,
    <Eye className="w-6 h-6 text-brand-blue" />,
    <Clock className="w-6 h-6 text-brand-red" />
  ];

  return (
    <section className="py-16 bg-brand-dark text-white relative overflow-hidden">
      {/* Starfield ambient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(15,76,129,0.15),transparent_60%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          
          {STATS.map((stat, idx) => (
            <div key={stat.id} className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-2 group">
              
              {/* Animated Icon Ring */}
              <div className="p-3 bg-white/5 rounded-2xl border border-white/10 group-hover:border-brand-red group-hover:bg-brand-red/10 transition-colors duration-300">
                {icons[idx] || <ShieldCheck className="w-6 h-6 text-brand-blue" />}
              </div>

              {/* Number and Label values */}
              <div className="space-y-1">
                <span className="block font-display font-black text-3xl md:text-4xl text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-white font-mono">
                  {counts[idx].toLocaleString()}
                  {stat.suffix}
                </span>
                <span className="block font-display font-bold text-xs uppercase tracking-wider text-brand-red">
                  {stat.label}
                </span>
                <p className="text-[11px] text-slate-400 font-normal leading-relaxed max-w-xs">
                  {stat.description}
                </p>
              </div>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
