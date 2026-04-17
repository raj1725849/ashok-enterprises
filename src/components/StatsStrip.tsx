/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export default function StatsStrip() {
  const stats = [
    { value: "10+", label: "Years Exp" },
    { value: "4.6 ★", label: "Google Rating", isSpecial: true },
    { value: "500+", label: "Clients Served" },
    { value: "100%", label: "Transparent" },
  ];

  return (
    <div className="bg-brand-mid-dark min-h-[100px] py-8 lg:py-0 lg:h-[100px] flex items-center border-b border-brand-medium">
      <div className="max-w-7xl w-full mx-auto px-6 md:px-10 grid grid-cols-2 lg:grid-cols-4 items-center gap-y-8 lg:gap-y-0">
        {stats.map((stat, index) => (
          <div 
            key={index}
            className={`flex flex-col items-center justify-center text-center px-4 md:px-8 border-brand-medium ${
              index % 2 === 0 ? "border-r" : ""
            } lg:border-r lg:last:border-r-0`}
          >
            <span className="text-[24px] md:text-[30px] font-bold text-brand-off-white font-serif leading-none">
              {stat.value}
            </span>
            <span className="text-[10px] md:text-[12px] uppercase tracking-[1px] text-brand-light-green font-medium mt-1">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
