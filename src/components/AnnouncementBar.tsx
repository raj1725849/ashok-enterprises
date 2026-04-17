/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Phone, MessageSquare } from "lucide-react";

export default function AnnouncementBar() {
  return (
    <div className="w-full bg-brand-medium h-10 md:h-8 flex items-center px-4 md:px-10 shadow-sm z-50 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto flex flex-row justify-between items-center text-[9px] md:text-[11px] uppercase tracking-[0.5px] md:tracking-[1px] font-semibold text-brand-off-white">
        <a 
          href="tel:+919632830833" 
          className="flex items-center gap-1.5 hover:text-white transition-colors shrink-0"
          aria-label="Call +91 96328 30833"
        >
          <Phone className="w-3 md:w-3.5 h-3 md:h-3.5" />
          <span className="hidden xs:inline">+91 96328 30833</span>
          <span className="xs:hidden">Call Us</span>
        </a>
        
        <a 
          href="#contact" 
          className="hover:text-white transition-colors cursor-pointer hidden md:block"
        >
          Get a Free Consultation
        </a>
        
        <a 
          href="https://wa.me/919632830833" 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 hover:text-white transition-colors shrink-0"
          aria-label="Connect on WhatsApp"
        >
          <MessageSquare className="w-3 md:w-3.5 h-3 md:h-3.5" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
