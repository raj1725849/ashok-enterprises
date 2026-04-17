/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Phone, MessageSquare } from "lucide-react";

export default function AnnouncementBar() {
  return (
    <div className="w-full bg-brand-medium h-8 flex items-center px-10 shadow-sm z-50 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto flex justify-between items-center text-[11px] uppercase tracking-[1px] font-semibold text-brand-off-white">
        <a 
          href="tel:+919632830833" 
          className="flex items-center gap-2 hover:text-white transition-colors"
          aria-label="Call +91 96328 30833"
        >
          <Phone className="w-3.5 h-3.5" />
          +91 96328 30833
        </a>
        
        <a 
          href="#contact" 
          className="hover:text-white transition-colors cursor-pointer hidden sm:block"
        >
          Get a Free Consultation
        </a>
        
        <a 
          href="https://wa.me/919632830833" 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center gap-2 hover:text-white transition-colors"
          aria-label="Connect on WhatsApp"
        >
          <MessageSquare className="w-3.5 h-3.5" />
          Connect on WhatsApp
        </a>
      </div>
    </div>
  );
}
