/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Home, Building2, FileText, TrendingUp, Key, Map } from "lucide-react";

const services = [
  {
    title: "Residential Property Consulting",
    description: "Find your ideal home in Bengaluru's most sought-after localities including Electronic City, HSR Layout, and more.",
    icon: Home,
  },
  {
    title: "Commercial Property Advisory",
    description: "Office spaces, retail shops, and warehouses tailored to your business needs.",
    icon: Building2,
  },
  {
    title: "Legal Documentation Guidance",
    description: "We help you navigate property documents, sale deeds, and registration procedures.",
    icon: FileText,
  },
  {
    title: "Investment Advisory",
    description: "Identify high-ROI real estate investments in Bengaluru's growing micro-markets.",
    icon: TrendingUp,
  },
  {
    title: "Rental Assistance",
    description: "Connecting tenants and landlords with verified properties for smooth transactions.",
    icon: Key,
  },
  {
    title: "Site Visit Coordination",
    description: "We arrange and accompany you on property site visits so you can make informed decisions.",
    icon: Map,
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-brand-dark py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 md:mb-24">
          <span className="text-brand-light-green text-[11px] font-bold uppercase tracking-[2px] mb-4 block">
            WHAT WE OFFER
          </span>
          <h2 className="font-serif text-3xl md:text-[38px] leading-tight text-brand-off-white">
            Our Real Estate Services
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="bg-brand-mid-dark border border-brand-medium/30 p-8 rounded-brand transition-all duration-300 hover:-translate-y-2 hover:border-brand-light-green group"
            >
              <div className="w-14 h-14 bg-brand-medium/20 rounded-xl flex items-center justify-center text-brand-light-green mb-6 transition-colors group-hover:bg-brand-light-green/20">
                <service.icon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-brand-off-white mb-4 group-hover:text-white transition-colors">
                {service.title}
              </h3>
              <p className="text-brand-light-green/70 text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
