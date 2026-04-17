/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Users, Landmark, MessageCircle, Zap } from "lucide-react";

export default function WhyChooseUs() {
  const features = [
    {
      title: "Personalized Service",
      description: "We treat every client's needs as unique and tailor our advisory accordingly.",
      icon: Users,
    },
    {
      title: "Local Market Expertise",
      description: "Years of experience in Electronic City and surrounding areas.",
      icon: Landmark,
    },
    {
      title: "Honest Communication",
      description: "No fake promises. Only transparent, realistic advice.",
      icon: MessageCircle,
    },
    {
      title: "Quick Turnaround",
      description: "From initial inquiry to final deal, we move fast without compromising quality.",
      icon: Zap,
    },
  ];

  return (
    <section className="bg-brand-off-white py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 md:mb-24">
          <h2 className="font-serif text-3xl md:text-[38px] leading-tight text-brand-darkest">
            Why Clients Trust Ashok Enterprises
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {features.map((feature, index) => (
            <div key={index} className="flex gap-6 items-start">
              <div className="w-16 h-16 rounded-full bg-brand-light-green/10 flex items-center justify-center shrink-0 text-brand-medium">
                <feature.icon className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-brand-darkest mb-3">
                  {feature.title}
                </h3>
                <p className="text-brand-darkest/70 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
