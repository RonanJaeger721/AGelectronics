/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Star, Quote, Shield } from "lucide-react";
import { motion } from "motion/react";
import { TESTIMONIALS } from "../data";

export default function Testimonials() {
  return (
    <section className="py-24 bg-brand-light relative overflow-hidden">
      {/* Decorative vector overlays */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        
        {/* Section title */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-mono font-bold text-brand-red bg-brand-red/10 px-3 py-1.5 rounded-full uppercase tracking-wider inline-block">
            VERIFIED SUCCESS
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-black text-brand-dark tracking-tight">
            Loved By Zimbabwean Homeowners & Directors
          </h2>
          <p className="text-slate-500 font-normal text-sm leading-relaxed">
            See how the GT Electronics Sales Dpt sales and engineering dispatch secured valuable local investments, storefronts, and residences.
          </p>
        </div>

        {/* Testimonials 3-Card Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((test, idx) => (
            <motion.div
              key={test.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card hover:bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 text-left flex flex-col justify-between relative group"
            >
              
              {/* Giant decorative quotation mark */}
              <Quote className="absolute right-6 top-6 w-12 h-12 text-brand-blue/5 group-hover:text-brand-red/5 duration-500 transition-colors pointer-events-none" />

              <div className="space-y-6">
                
                {/* 5-Star Rating Array */}
                <div className="flex items-center text-amber-500 gap-0.5">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                {/* Testimonial Core Text */}
                <p className="text-xs md:text-sm text-slate-600 leading-relaxed italic relative z-10">
                  "{test.feedback}"
                </p>

              </div>

              {/* Client Avatar Information footer */}
              <div className="mt-8 pt-6 border-t border-slate-100/80 flex items-center gap-4">
                <img
                  src={test.avatar}
                  alt={test.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-brand-blue/10 shrink-0"
                  referrerPolicy="no-referrer"
                />
                <div className="space-y-0.5 text-left">
                  <h4 className="font-display font-bold text-sm text-brand-dark leading-tight">
                    {test.name}
                  </h4>
                  <p className="text-[10px] text-slate-500 font-medium">
                    {test.role} {test.company ? `• ${test.company}` : ""}
                  </p>
                  <p className="text-[9px] font-mono font-bold text-brand-red uppercase tracking-wider">
                    📍 {test.location}
                  </p>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

        {/* Small Bottom Security Notice widget */}
        <div className="mt-16 bg-white max-w-xl mx-auto rounded-2xl p-5 border border-slate-150 flex flex-col sm:flex-row items-center gap-4 shadow-sm text-left">
          <div className="p-3 bg-brand-blue/10 rounded-full text-brand-blue">
            <Shield className="w-6 h-6 text-brand-blue animate-pulse" />
          </div>
          <p className="text-xs text-slate-500 leading-relaxed font-normal">
            All reviews represent original physical handovers signed by Zimbabwean retail stores, solar projects, and Borrowdale/Glen Lorne residents. Contact us to learn about secure local integrations.
          </p>
        </div>

      </div>
    </section>
  );
}
