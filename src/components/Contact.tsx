/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { MessageSquare, Send } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    propertyType: "Residential",
    budget: "₹20L–₹50L",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // Simulation of form submission
    console.log("Form submitted:", formData);
  };

  return (
    <section id="contact" className="bg-brand-darkest py-20 md:py-32">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-[38px] leading-tight text-brand-off-white mb-4">
            Book Your Free Consultation
          </h2>
          <p className="text-brand-light-green/80">
            Fill in your details and Ashok will personally get back to you within 24 hours.
          </p>
        </div>

        {submitted ? (
          <div className="bg-brand-dark border border-brand-light-green p-12 rounded-brand text-center animate-pulse">
            <h3 className="text-2xl font-bold text-brand-off-white mb-4">Thank you!</h3>
            <p className="text-brand-light-green">We'll contact you within 24 hours.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-brand-light-green font-bold">Full Name</label>
                <input 
                  type="text" 
                  name="name"
                  required
                  placeholder="John Doe"
                  className="w-full bg-brand-dark border border-brand-medium/50 rounded-brand p-4 text-brand-off-white placeholder:text-brand-medium focus:border-brand-light-green outline-none transition-all"
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-brand-light-green font-bold">Phone Number</label>
                <input 
                  type="tel" 
                  name="phone"
                  required
                  placeholder="+91 00000 00000"
                  className="w-full bg-brand-dark border border-brand-medium/50 rounded-brand p-4 text-brand-off-white placeholder:text-brand-medium focus:border-brand-light-green outline-none transition-all"
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-brand-light-green font-bold">Email Address</label>
              <input 
                type="email" 
                name="email"
                required
                placeholder="john@example.com"
                className="w-full bg-brand-dark border border-brand-medium/50 rounded-brand p-4 text-brand-off-white placeholder:text-brand-medium focus:border-brand-light-green outline-none transition-all"
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-brand-light-green font-bold">Property Type</label>
                <select 
                  className="w-full bg-brand-dark border border-brand-medium/50 rounded-brand p-4 text-brand-off-white focus:border-brand-light-green outline-none appearance-none cursor-pointer transition-all"
                  onChange={(e) => setFormData({...formData, propertyType: e.target.value})}
                >
                  <option>Residential</option>
                  <option>Commercial</option>
                  <option>Investment</option>
                  <option>Rental</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-brand-light-green font-bold">Budget Range</label>
                <select 
                  className="w-full bg-brand-dark border border-brand-medium/50 rounded-brand p-4 text-brand-off-white focus:border-brand-light-green outline-none appearance-none cursor-pointer transition-all"
                  onChange={(e) => setFormData({...formData, budget: e.target.value})}
                >
                  <option>Under ₹20L</option>
                  <option>₹20L–₹50L</option>
                  <option>₹50L–₹1Cr</option>
                  <option>Above ₹1Cr</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-brand-light-green font-bold">Message / Requirements</label>
              <textarea 
                rows={4}
                placeholder="Tell us about the property you're looking for..."
                className="w-full bg-brand-dark border border-brand-medium/50 rounded-brand p-4 text-brand-off-white placeholder:text-brand-medium focus:border-brand-light-green outline-none transition-all resize-none"
                onChange={(e) => setFormData({...formData, message: e.target.value})}
              ></textarea>
            </div>

            <button 
              type="submit"
              className="w-full bg-brand-light-green text-brand-darkest font-bold py-5 rounded-brand hover:brightness-110 transition-all flex items-center justify-center gap-2"
            >
              Get Free Consultation <Send className="w-4 h-4" />
            </button>
          </form>
        )}

        <div className="mt-12 text-center">
          <div className="flex items-center justify-center gap-4 text-brand-medium mb-6">
            <div className="h-px w-20 bg-brand-medium/30"></div>
            <span>OR</span>
            <div className="h-px w-20 bg-brand-medium/30"></div>
          </div>
          <a 
            href="https://wa.me/919632830833" 
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-brand-light-green hover:text-white transition-colors font-medium border border-brand-light-green/20 py-3 px-8 rounded-full"
          >
            Prefer WhatsApp? Click here <MessageSquare className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
