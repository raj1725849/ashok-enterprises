/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Facebook, Instagram, Linkedin, MessageSquare, MapPin, Phone, Clock } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-dark text-brand-light-green pt-16">
      <div className="max-w-7xl mx-auto px-10 grid grid-cols-1 md:grid-cols-3 gap-16 pb-16">
        {/* Col 1 */}
        <div className="space-y-6">
          <div className="footer-title">Our Office</div>
          <p className="text-[13px] leading-relaxed text-brand-light-green">
            First Floor, 2, 6th Cross Rd, Ananth Nagar Phase 2, Phase 1, Kammasandra, Electronic City, Bengaluru - 560100
          </p>
          <div className="flex gap-4">
            {[Facebook, Instagram, Linkedin, MessageSquare].map((Icon, i) => (
              <a 
                key={i}
                href="#" 
                className="w-10 h-10 rounded-full border border-brand-medium flex items-center justify-center hover:bg-brand-light-green hover:text-brand-dark transition-all"
              >
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>

        {/* Col 2 */}
        <div>
          <div className="footer-title">Quick Links</div>
          <ul className="space-y-4 text-sm text-brand-light-green/70">
            {["Home", "About", "Services", "Projects", "Reviews", "Contact"].map((link) => (
              <li key={link}>
                <a href={link === "Home" ? "#" : `#${link.toLowerCase().replace(/ /g, "-")}`} className="hover:text-white transition-colors">
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3 */}
        <div>
          <div className="footer-title">Contact</div>
          <p className="footer-info">
            +91 96328 30833<br />
            ashok.entp@gmail.com<br />
            Mon-Sat: 09:00 - 18:00
          </p>
        </div>
      </div>

      <div className="bg-brand-darkest h-12 flex items-center justify-between px-10 border-t border-brand-medium/20 text-center">
        <button 
          onClick={() => window.dispatchEvent(new CustomEvent('open-admin-login'))}
          className="text-[11px] text-brand-medium hover:text-brand-light-green transition-colors cursor-pointer"
        >
          Admin
        </button>
        <p className="text-[11px] text-brand-medium uppercase tracking-[2px]">
          © {currentYear} Ashok Enterprises. All Rights Reserved. | Electronic City, Bengaluru
        </p>
        <div className="w-10 md:hidden"></div> {/* Spacer for symmetry on mobile if needed */}
      </div>
    </footer>
  );
}
