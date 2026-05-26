/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Phone, MapPin, Send, MessageCircle, Clock, Check, ShieldCheck, Mail } from "lucide-react";
import { motion } from "motion/react";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    msg: ""
  });

  const [isSent, setIsSent] = useState(false);

  const handleSubmitMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.msg) {
      alert("Please fill in Name, Phone/WhatsApp and Message.");
      return;
    }
    setIsSent(true);
    setTimeout(() => {
      setFormData({ name: "", email: "", phone: "", msg: "" });
    }, 1000);
  };

  const handleWhatsAppInstantGreeting = () => {
    const text = encodeURIComponent(
      "Hi AG Electronics / GT Gadget Plus! I would like to schedule a walk-in visit to your Jason Moyo Ave showroom in Harare. Please confirm your opening hours."
    );
    window.open(`https://wa.me/263777360972?text=${text}`, "_blank");
  };

  return (
    <section id="contact" className="py-24 bg-brand-light relative">
      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        
        {/* Core Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Coordinates & Information */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6 text-left">
            <div className="space-y-4">
              <span className="text-xs font-mono font-semibold text-brand-red bg-brand-red/10 px-3.5 py-1.5 rounded-full uppercase tracking-widest inline-block">
                HARARE SALES HUB
              </span>
              <h2 className="text-3xl md:text-4xl font-display font-black text-brand-dark tracking-tight leading-none pt-1">
                We Welcome Your Showroom Visit
              </h2>
              <p className="text-slate-500 font-normal text-xs md:text-sm leading-relaxed pt-1">
                Have questions about pricing packages, security cameras or Centurion automation? Chat with our team or walk into our retail sales department on Jason Moyo Ave in Harare.
              </p>
            </div>

            {/* Direct Information list cards */}
            <div className="space-y-4">
              {/* Address card */}
              <div className="p-4 bg-white rounded-2xl border border-slate-100/80 flex gap-4 shadow-sm">
                <div className="p-3 bg-brand-blue/5 text-brand-blue rounded-xl shrink-0">
                  <MapPin className="w-5 h-5 text-brand-blue" />
                </div>
                <div className="space-y-1.5 flex-1 select-all">
                  <h4 className="font-display font-bold text-xs uppercase tracking-wider text-slate-400">Physical Address:</h4>
                  <p className="text-xs font-bold text-brand-dark">
                    AG Electronics Sales Dpt<br />
                    GT Electronics Gadget Plus<br />
                    Jason Moyo Avenue, Harare, Zimbabwe
                  </p>
                  <p className="text-[10px] text-slate-400">
                    *Central location, secure street parking available.
                  </p>
                </div>
              </div>

              {/* Call/WhatsApp card */}
              <div className="p-4 bg-white rounded-2xl border border-slate-100/80 flex gap-4 shadow-sm">
                <div className="p-3 bg-brand-red/5 text-brand-red rounded-xl shrink-0">
                  <Phone className="w-5 h-5 text-brand-red" />
                </div>
                <div className="space-y-1 flex-1 select-all">
                  <h4 className="font-display font-bold text-xs uppercase tracking-wider text-slate-400">Hotline / WhatsApp:</h4>
                  <p className="text-sm font-mono font-bold text-brand-dark">
                    0777360972
                  </p>
                  <button
                    onClick={handleWhatsAppInstantGreeting}
                    className="text-[10px] text-brand-blue hover:underline font-bold uppercase tracking-wider block"
                  >
                    Click to greet on WhatsApp ✅
                  </button>
                </div>
              </div>

              {/* Timing clock card */}
              <div className="p-4 bg-white rounded-2xl border border-slate-100/80 flex gap-4 shadow-sm">
                <div className="p-3 bg-slate-100 text-slate-600 rounded-xl shrink-0">
                  <Clock className="w-5 h-5 text-slate-600" />
                </div>
                <div className="space-y-1 flex-1">
                  <h4 className="font-display font-bold text-xs uppercase tracking-wider text-slate-400">Showroom Hours:</h4>
                  <p className="text-xs text-brand-dark font-medium leading-relaxed">
                    <strong>Monday – Friday:</strong> 8:00 AM – 5:00 PM<br />
                    <strong>Saturday:</strong> 8:00 AM – 1:00 PM<br />
                    <span className="text-brand-red">Closed on Sundays & Holidays</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Micro Armguard Trust indicator */}
            <div className="p-4 bg-brand-dark text-white rounded-2xl text-left flex gap-3.5 items-center border border-white/5 shadow">
              <ShieldCheck className="w-7 h-7 text-brand-red shrink-0" />
              <p className="text-[11px] text-slate-300 leading-normal">
                Sourced partner brand <strong>Armguard Electronics</strong> supports extensive factory level warranty validation on all systems.
              </p>
            </div>
          </div>

          {/* Right Column: Interaction form */}
          <div className="lg:col-span-7">
            <div className="p-6 md:p-10 bg-white rounded-3xl shadow-xl border border-slate-100 text-left h-full flex flex-col justify-center relative">
              {!isSent ? (
                <form onSubmit={handleSubmitMessage} className="space-y-4">
                  <div className="space-y-2">
                    <h3 className="font-display font-black text-xl text-brand-dark leading-none">
                      Send Us a Quick Message
                    </h3>
                    <p className="text-xs text-slate-500 leading-loose">
                      Enter your project details below and our sales engineering department will contact you promptly.
                    </p>
                  </div>

                  {/* Input Row 1 Name */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold block">
                        Your Full Name:
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                        placeholder="e.g. Pride Mukaro"
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 focus:bg-white focus:border-brand-blue rounded-xl text-xs outline-none transition-all text-brand-dark font-semibold"
                      />
                    </div>
                    
                    {/* Input Row 2 phone */}
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold block">
                        WhatsApp or Phone:
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        required
                        placeholder="e.g. +263 77 736 0972"
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 focus:bg-white focus:border-brand-blue rounded-xl text-xs outline-none transition-all text-brand-dark font-mono font-semibold"
                      />
                    </div>
                  </div>

                  {/* Email Field helper */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold block">
                      Email address (Optional):
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. pride@company.co.zw"
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 focus:bg-white focus:border-brand-blue rounded-xl text-xs outline-none transition-all text-brand-dark font-semibold"
                    />
                  </div>

                  {/* Message box */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold block">
                      Explain Your Security Concerns / Requirements:
                    </label>
                    <textarea
                      value={formData.msg}
                      onChange={(e) => setFormData({ ...formData, msg: e.target.value })}
                      required
                      placeholder="e.g. I need a quotation for 4 outdoor cameras with night vision and a Centurion gate motor installed at my cottage in Avondale..."
                      className="w-full p-3 font-semibold text-xs bg-slate-50 border border-slate-200 focus:bg-white focus:border-brand-blue rounded-xl outline-none resize-none h-28 text-brand-dark transition-all duration-300 placeholder:text-slate-400"
                    />
                  </div>

                  {/* Submit Tab trigger */}
                  <button
                    type="submit"
                    className="w-full py-4 bg-brand-blue hover:bg-brand-blue/90 text-white font-display font-extrabold text-xs uppercase tracking-widest rounded-xl cursor-pointer transition-colors duration-300 flex items-center justify-center gap-2 shadow-lg shadow-brand-blue/15"
                  >
                    <Send className="w-4 h-4 text-white" />
                    <span>Submit Query Request</span>
                  </button>
                </form>
              ) : (
                /* Interactive Success screen form */
                <div className="py-20 text-center space-y-6">
                  <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto text-emerald-600">
                    <Check className="w-10 h-10 stroke-[3]" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-display font-black text-xl text-brand-dark">Query Submitted!</h3>
                    <p className="text-slate-500 text-xs max-w-sm mx-auto leading-relaxed">
                      Thank you. Your request is queued and our showroom technicians in Jason Moyo Ave are compiling a response ticket right now.
                    </p>
                  </div>
                  
                  {/* Secondary instant push to speed up */}
                  <div className="max-w-xs mx-auto pt-4 flex flex-col gap-2">
                    <button
                      onClick={handleWhatsUpDirectContactOfLead}
                      className="py-3 px-5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-display font-bold uppercase tracking-wider rounded-xl cursor-pointer flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 fill-current" />
                      <span>Speed Up via WhatsApp</span>
                    </button>
                    <button
                      onClick={() => setIsSent(false)}
                      className="text-[11px] font-semibold text-slate-400 hover:text-brand-dark duration-300 underline cursor-pointer"
                    >
                      Submit another query
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );

  function handleWhatsUpDirectContactOfLead() {
    const text = encodeURIComponent(
      "Hi AG Electronics! I just submitted my security query form on your website. Please check details and assist me synchronously. Thank you!"
    );
    window.open(`https://wa.me/263777360972?text=${text}`, "_blank");
  }
}
