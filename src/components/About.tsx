/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Check } from "lucide-react";

export default function About() {
  const points = [
    "Transparent and honest advisory",
    "Deep knowledge of Electronic City & surroundings",
    "End-to-end property assistance",
    "Legal documentation support",
  ];

  return (
    <section id="about" className="bg-brand-off-white py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        {/* Left: Image */}
        <div className="relative group">
          <div className="aspect-[4/5] rounded-brand overflow-hidden shadow-2xl">
            <img 
              src="https://picsum.photos/seed/real-estate-office/800/1000" 
              alt="Ashok Enterprises Office" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-brand-light-green rounded-brand z-[-1] hidden md:block opacity-20"></div>
        </div>

        {/* Right: Content */}
        <div>
          <span className="text-brand-medium text-[11px] font-bold uppercase tracking-[2px] mb-4 block">
            ABOUT US
          </span>
          <h2 className="font-serif text-3xl md:text-[38px] leading-tight text-brand-darkest mb-8">
            Who Is Ashok Enterprises?
          </h2>
          <p className="text-brand-darkest/80 leading-[1.7] mb-8 text-lg">
            Ashok Enterprises is a trusted real estate consultancy firm based in Electronic City, Bengaluru. Led by a highly professional and down-to-earth consultant, the firm specializes in residential and commercial property transactions, legal documentation guidance, and investment advisory. 
          </p>
          <p className="text-brand-darkest/80 leading-[1.7] mb-10 italic border-l-4 border-brand-light-green pl-6">
            Clients describe us as 'very professional,' 'value for money,' and 'strongly recommended' — because we believe in building relationships, not just closing deals.
          </p>
          
          <ul className="space-y-4">
            {points.map((point, index) => (
              <li key={index} className="flex items-center gap-4 text-brand-darkest font-medium">
                <div className="w-6 h-6 rounded-full bg-brand-light-green/20 flex items-center justify-center text-brand-medium shrink-0">
                  <Check className="w-4 h-4" />
                </div>
                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
