/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from "react";
import { X, Calculator, ShieldCheck, Mail, CheckCircle, MessageSquare, Phone, MapPin } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface QuoteFormModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function QuoteFormModal({ isOpen, onClose }: QuoteFormModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    suburb: "Harare Central",
    facility: "Residential Home"
  });

  const [selectedTech, setSelectedTech] = useState<string[]>([
    "Security Cameras"
  ]);

  const [isSuccess, setIsSuccess] = useState(false);

  const securityTechList = [
    { name: "Security Cameras", baseCost: 120 },
    { name: "Alarm Systems", baseCost: 240 },
    { name: "Gate Motors", baseCost: 395 },
    { name: "Access Control Systems", baseCost: 180 },
    { name: "Industrial Solutions", baseCost: 450 },
    { name: "Smart Home Devices", baseCost: 150 },
    { name: "Self Defense Gadgets", baseCost: 45 },
    { name: "Networking & Starlink", baseCost: 150 }
  ];

  // Dynamic cost estimator range
  const estimatedCostRange = useMemo(() => {
    let base = 0;
    
    // Add selected tech baseline costs
    selectedTech.forEach((techName) => {
      const match = securityTechList.find((t) => t.name === techName);
      if (match) {
        base += match.baseCost;
      }
    });

    if (formData.facility === "Commercial Office") base += 100;
    if (formData.facility === "Warehouse / Industrial Site") base += 250;

    // Output range
    const lowRange = Math.round(base * 0.9);
    const highRange = Math.round(base * 1.15);

    return { low: lowRange, high: highRange };
  }, [selectedTech, formData.facility]);

  const toggleTech = (name: string) => {
    setSelectedTech((prev) =>
      prev.includes(name) ? prev.filter((t) => t !== name) : [...prev, name]
    );
  };

  const handleFormInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert("Please fill in your Name and WhatsApp/Phone number.");
      return;
    }
    setIsSuccess(true);
  };

  const handleSendToWhatsApp = () => {
    const textMessage = encodeURIComponent(
      `Hi AG Electronics GT Gadget Plus!\n\nI used your online Security Proposal Calculator. My requirements:\n` +
      `- Client: ${formData.name}\n` +
      `- Phone: ${formData.phone}\n` +
      `- Location: ${formData.suburb}, Harare\n` +
      `- Facility: ${formData.facility}\n` +
      `- Selected Technical Upgrades:\n` +
      selectedTech.map((t) => `  * ${t}`).join("\n") + `\n` +
      `- Estimated Budget Range: $${estimatedCostRange.low} - $${estimatedCostRange.high} USD\n\n` +
      `Please let me know if we can schedule a site assessment or order these parts. Thanks!`
    );
    window.open(`https://wa.me/263777360972?text=${textMessage}`, "_blank");
    setIsSuccess(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-brand-dark/60 backdrop-blur-xs z-50 cursor-pointer"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 15 }}
            className="fixed inset-0 m-auto w-full max-w-lg h-fit max-h-[90vh] bg-white rounded-3xl overflow-hidden shadow-2xl z-50 border border-slate-100 flex flex-col justify-between"
          >
            {/* Header */}
            <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-brand-dark text-white">
              <div className="flex items-center gap-2">
                <Calculator className="w-5 h-5 text-brand-red animate-pulse" />
                <div className="text-left">
                  <h3 className="font-display font-black text-sm">Interactive Security Quote</h3>
                  <p className="text-[10px] font-mono text-slate-300 uppercase tracking-widest">
                    Harare Sales Department
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 bg-white/10 hover:bg-white/20 rounded-lg cursor-pointer text-white transition-colors"
                aria-label="Close Modal"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            {/* Inner Content scrollable */}
            <div className="overflow-y-auto p-6 space-y-6 flex-1 text-left">
              {!isSuccess ? (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Step Title info */}
                  <div className="text-xs text-slate-500 bg-brand-light p-3.5 rounded-xl border border-slate-100">
                    <p className="font-semibold text-brand-dark flex items-center gap-1.5 mb-1 text-[13px] font-display">
                      <ShieldCheck className="w-4.5 h-4.5 text-brand-blue" />
                      Configure Your Security Upgrades
                    </p>
                    Choose your target tech elements below and receive an instant budgetary calibration before sending directly to our showroom sales department.
                  </div>

                  {/* Personal Fields Grid */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5 col-span-2 sm:col-span-1">
                      <label className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-black">
                        Your Full Name:
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleFormInputChange}
                        required
                        placeholder="e.g. Sandra Mpilo"
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 focus:bg-white focus:border-brand-blue rounded-xl text-xs outline-none transition-all text-brand-dark font-medium"
                      />
                    </div>
                    <div className="space-y-1.5 col-span-2 sm:col-span-1">
                      <label className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-black">
                        WhatsApp or Phone Number:
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleFormInputChange}
                        required
                        placeholder="e.g. 0777360972"
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 focus:bg-white focus:border-brand-blue rounded-xl text-xs outline-none transition-all text-brand-dark font-mono font-medium"
                      />
                    </div>
                  </div>

                  {/* Dropdowns */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5 col-span-2 sm:col-span-1">
                      <label className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-black">
                        Zimbabwe Suburb / Location:
                      </label>
                      <input
                        type="text"
                        name="suburb"
                        value={formData.suburb}
                        onChange={handleFormInputChange}
                        placeholder="e.g. Borrowdale / Glen Lorne"
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 focus:bg-white focus:border-brand-blue rounded-xl text-xs outline-none transition-all text-brand-dark font-medium"
                      />
                    </div>
                    <div className="space-y-1.5 col-span-2 sm:col-span-1">
                      <label className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-black">
                        Property Site Category:
                      </label>
                      <select
                        name="facility"
                        value={formData.facility}
                        onChange={handleFormInputChange}
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 focus:bg-white focus:border-brand-blue rounded-xl text-xs outline-none transition-all text-brand-dark font-medium"
                      >
                        <option>Residential Home</option>
                        <option>Commercial Office</option>
                        <option>Retail Store / Shop</option>
                        <option>Warehouse / Industrial Site</option>
                      </select>
                    </div>
                  </div>

                  {/* Multiple Choice Component select checkboxes */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-black">
                      Select Required Security Upgrades:
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {securityTechList.map((tech) => {
                        const active = selectedTech.includes(tech.name);
                        return (
                          <button
                            type="button"
                            key={tech.name}
                            onClick={() => toggleTech(tech.name)}
                            className={`p-2.5 rounded-xl border text-left cursor-pointer transition-all duration-300 flex items-center justify-between ${
                              active
                                ? "bg-brand-blue/5 border-brand-blue text-brand-blue"
                                : "bg-slate-50 border-slate-200 hover:border-slate-300 text-slate-600"
                            }`}
                          >
                            <span className="text-xs font-display font-semibold line-clamp-1">{tech.name}</span>
                            <span className="text-[9px] font-mono font-bold bg-white/50 border border-slate-100 px-1.5 py-0.5 rounded text-brand-red">
                              +${tech.baseCost}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Instant Calculation pricing summary board */}
                  <div className="p-4 bg-brand-dark text-white rounded-2xl border border-brand-red/15 space-y-1">
                    <div className="flex justify-between items-baseline">
                      <span className="text-[10px] font-mono uppercase text-slate-300 tracking-wider">Estimated Hardware Cost:</span>
                      <span className="font-mono font-black text-lg text-brand-red">
                        ${estimatedCostRange.low} - ${estimatedCostRange.high} <span className="text-xs">USD</span>
                      </span>
                    </div>
                    <p className="text-[9px] text-slate-400">
                      *Estimated budget indicators based on Harare warehouse retail averages. Excludes customized length-cabling and localized technician lab costs if requested.
                    </p>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full py-3.5 bg-brand-red text-white hover:bg-brand-red/90 text-xs font-display font-bold uppercase tracking-wider rounded-xl cursor-pointer transition-colors duration-300 shadow-md shadow-brand-red/15"
                  >
                    Analyze and Handover Quote
                  </button>
                </form>
              ) : (
                /* Success Layout */
                <div className="py-8 text-center space-y-6">
                  <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto text-emerald-600">
                    <CheckCircle className="w-10 h-10" />
                  </div>
                  
                  <div className="space-y-2">
                    <h4 className="font-display font-black text-lg text-brand-dark">
                      Security Analysis Generated!
                    </h4>
                    <p className="text-slate-500 text-xs px-2 leading-relaxed">
                      Your estimate is successfully calibrated at <strong>${estimatedCostRange.low} - ${estimatedCostRange.high} USD</strong>. 
                      Proceed with the secure WhatsApp pipeline to review layout drafts with an electronic technician.
                    </p>
                  </div>

                  {/* Specific success items */}
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-2 text-xs text-slate-600">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Facility Type:</span>
                      <span className="font-bold text-brand-dark">{formData.facility}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Harare Suburb:</span>
                      <span className="font-bold text-brand-dark">{formData.suburb}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Client Contact:</span>
                      <span className="font-mono text-brand-dark">{formData.phone}</span>
                    </div>
                  </div>

                  {/* Green WhatsApp checkout */}
                  <div className="flex flex-col gap-2">
                    <button
                      onClick={handleSendToWhatsApp}
                      className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-display font-black uppercase text-xs tracking-widest rounded-xl cursor-pointer flex items-center justify-center gap-2 transition-transform shadow-lg shadow-emerald-600/10"
                    >
                      <MessageSquare className="w-4 h-4 fill-current" />
                      <span>Send Blueprint to WhatsApp</span>
                    </button>
                    <button
                      onClick={() => setIsSuccess(false)}
                      className="text-slate-400 hover:text-brand-dark text-xs font-semibold underline cursor-pointer"
                    >
                      Edit selections
                    </button>
                  </div>

                </div>
              )}
            </div>

          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
