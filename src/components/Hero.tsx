/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Star, CheckCircle, MapPin } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative h-[420px] flex bg-brand-darkest overflow-hidden border-b border-brand-medium">
      {/* Left Side: Image */}
      <div className="w-[45%] relative h-full">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ 
            backgroundImage: `linear-gradient(135deg, rgba(5,31,32,0.8), rgba(11,43,38,0.2)), url('https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&q=80&w=800')` 
          }}
        ></div>
      </div>

      {/* Right Side: Content */}
      <div className="w-[55%] flex items-center px-[60px] py-[48px] bg-brand-darkest">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-xl"
        >
          <span className="text-brand-light-green text-[11px] font-bold uppercase tracking-[2.5px] mb-3 block">
            TRUSTED SINCE 2014 · ELECTRONIC CITY
          </span>
          
          <h1 className="font-serif text-[46px] leading-[1.1] text-brand-off-white mb-5">
            Your Dream Property, <br />
            Our Expertise
          </h1>
          
          <p className="text-white text-[15px] leading-[1.6] opacity-90 mb-8 max-w-[500px]">
            Ashok Enterprises is a professional real estate consultancy helping families and businesses find the right property across Bengaluru — with transparency and trust.
          </p>
          
          <div className="flex gap-4 mb-8">
            <a 
              href="#contact" 
              className="bg-brand-light-green text-brand-darkest font-bold py-3.5 px-7 rounded-sm text-sm hover:brightness-110 hover:-translate-y-0.5 active:translate-y-0 transition-all text-center flex items-center justify-center gap-2 shadow-lg hover:shadow-brand-light-green/20"
            >
              Book Free Consultation →
            </a>
            <a 
              href="#services" 
              className="bg-brand-medium text-white font-bold py-3.5 px-7 rounded-sm text-sm hover:brightness-125 hover:-translate-y-0.5 active:translate-y-0 transition-all text-center shadow-lg hover:shadow-brand-medium/20"
            >
              View Our Services
            </a>
          </div>
          
          <div className="flex gap-6 pt-5 border-t border-brand-medium text-[13px] text-brand-light-green">
            <div className="flex items-center gap-1.5">
              <Star className="w-3.5 h-3.5 text-brand-gold fill-current" />
              <span>4.6 Rating</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle className="w-3.5 h-3.5" />
              <span>9+ Google Reviews</span>
            </div>
            <div className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" />
              <span>Bengaluru Expert</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
