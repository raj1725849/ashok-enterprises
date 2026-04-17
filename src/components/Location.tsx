/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MapPin, Phone, Clock, MessageSquare } from "lucide-react";

export default function Location() {
  return (
    <section className="bg-brand-mid-dark py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-stretch">
        {/* Left: Map */}
        <div className="rounded-brand overflow-hidden shadow-2xl min-h-[400px]">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15557.94!2d77.6833!3d12.846!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae134000000001%3A0x7b0e000000000000!2sAshok%20Enterprises!5e0!3m2!1sen!2sin!4v1713333333333!5m2!1sen!2sin" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen={true} 
            loading="lazy" 
            referrerPolicy="no-referrer"
            title="Ashok Enterprises Location"
          ></iframe>
        </div>

        {/* Right: Contact Details */}
        <div className="bg-brand-dark p-8 md:p-12 rounded-brand flex flex-col justify-center border border-brand-medium/30">
          <h3 className="font-serif text-2xl md:text-3xl text-brand-off-white mb-8">
            Visit Our Office
          </h3>
          
          <div className="space-y-8">
            <div className="flex gap-4">
              <MapPin className="w-6 h-6 text-brand-light-green shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-brand-off-white mb-1 uppercase text-xs tracking-widest opacity-60">Address</h4>
                <p className="text-brand-light-green/90 leading-relaxed text-sm">
                  First Floor, 2, 6th Cross Rd, opposite ICICI Bank, Ananth Nagar Phase 2, Phase 1, Kammasandra, Electronic City, Bengaluru, Karnataka 560100
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <Phone className="w-6 h-6 text-brand-light-green shrink-0 mt-1" />
              <div className="flex flex-col">
                <h4 className="font-bold text-brand-off-white mb-1 uppercase text-xs tracking-widest opacity-60">Phone</h4>
                <a href="tel:+919632830833" className="text-brand-light-green hover:text-white transition-colors text-lg font-bold">
                  +91 96328 30833
                </a>
              </div>
            </div>

            <div className="flex gap-4">
              <Clock className="w-6 h-6 text-brand-light-green shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-brand-off-white mb-1 uppercase text-xs tracking-widest opacity-60">Working Hours</h4>
                <p className="text-brand-light-green/90 text-sm">Mon–Sat · Open until 6:00 PM</p>
                <p className="text-brand-light-green/90 text-sm">Sun · Closed</p>
              </div>
            </div>
          </div>

          <div className="mt-12">
            <a 
              href="https://wa.me/919632830833" 
              target="_blank"
              rel="noopener noreferrer"
              className="bg-brand-medium text-brand-off-white w-full py-4 px-6 rounded-brand flex items-center justify-center gap-3 hover:brightness-110 transition-all font-bold"
            >
              <MessageSquare className="w-5 h-5" />
              Chat Now on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
