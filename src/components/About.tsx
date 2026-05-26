/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CheckCircle2, ShieldCheck, HeartHandshake, Award, Users } from "lucide-react";
import { motion } from "motion/react";

export default function About() {
  const coreValues = [
    {
      icon: <Award className="w-6 h-6 text-brand-blue" />,
      title: "Gold Standard Sourcing",
      desc: "We prioritize authentic products from leading globally verified security brands (such as Centurion, Hikvision, and Ajax)."
    },
    {
      icon: <Users className="w-6 h-6 text-brand-blue" />,
      title: "Professional Support Team",
      desc: "Our sales department and certified technicians in Harare are trained to construct, program, and maintain systems flawlessly."
    },
    {
      icon: <HeartHandshake className="w-6 h-6 text-brand-blue" />,
      title: "Reliability & Dedication",
      desc: "We believe in long-term relationships. All of our Zimbabwe clients enjoy direct support lines, swift call-outs, and immediate response."
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-brand-blue" />,
      title: "100% Secure Custom Fit",
      desc: "Every residence, mining operation, or commercial retail outlet is unique. We design specialized, budget-conscious tech scopes."
    }
  ];

  return (
    <section id="about" className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Visual Illustration with realistic security hardware highlight */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-100 bg-slate-50 p-4">
              <div className="absolute top-8 right-8 z-20 bg-brand-blue/95 text-white p-4 rounded-xl shadow-lg flex flex-col items-center">
                <span className="font-display font-black text-2xl">100%</span>
                <span className="text-[9px] font-mono tracking-widest uppercase font-bold text-slate-300">Tested Gear</span>
              </div>

              <div className="rounded-xl overflow-hidden aspect-[4/5] bg-slate-200">
                <img
                  src="https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=700&q=80"
                  alt="AG Electronics sales Dpt & GT Gadget Plus"
                  className="w-full h-full object-cover filter brightness-95 contrast-105 hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Informative highlight ribbon */}
              <div className="mt-4 p-3 bg-brand-dark rounded-xl text-left">
                <p className="text-xs text-brand-blue font-mono font-bold tracking-wider uppercase">Official Partner Brand</p>
                <p className="text-sm font-semibold text-white font-display mt-0.5">Armguard Electronics Certified Stockist</p>
              </div>
            </div>
            {/* Decorative background vectors */}
            <div className="absolute -z-10 -bottom-8 -right-8 w-24 h-24 bg-brand-blue/10 rounded-full blur-xl" />
          </motion.div>

          {/* Right Narrative block */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7 flex flex-col space-y-6 text-left"
          >
            <div className="space-y-2">
              <span className="text-xs font-mono font-black uppercase text-brand-blue tracking-widest bg-brand-blue/10 px-3 py-1 rounded-full">
                ABOUT OUR BUSINESS
              </span>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-brand-dark tracking-tight leading-tight pt-2">
                Zimbabwe's Premier Electronics & Advanced Security Specialists
              </h2>
            </div>

            <p className="text-slate-600 leading-relaxed text-sm md:text-base">
              At <strong className="text-brand-dark">AG Electronics Sales Dpt</strong> and <strong className="text-brand-dark">GT Electronics Gadget Plus</strong>, we are fully committed to securing lives, investments, and physical assets across Zimbabwe. As a trusted supplier affiliated with the acclaimed brand <strong className="text-brand-blue">Armguard Electronics</strong>, we engineer custom electronics setups for residential homes, corporate headquarters, heavy-duty industrial warehouses, and mining sectors.
            </p>

            <p className="text-slate-600 leading-relaxed text-xs md:text-sm">
              Whether you require premium continuous 4K CCTV surveillance, wireless perimeter sensors that prevent intrusions, secure gate automation systems (like Centurion), biometric access controllers, or high-speed Starlink satellite setups — our Harare team is ready to deliver dependable excellence.
            </p>

            {/* Core Pillars List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-slate-100">
              {coreValues.map((val, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="flex-shrink-0 mt-1">
                    <div className="p-2 bg-slate-100 rounded-lg">
                      {val.icon}
                    </div>
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-display font-bold text-sm text-brand-dark">{val.title}</h4>
                    <p className="text-xs text-slate-500 leading-relaxed">{val.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
