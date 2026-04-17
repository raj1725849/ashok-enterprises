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
    <div className="bg-brand-mid-dark h-[100px] flex items-center border-b border-brand-medium">
      <div className="max-w-7xl w-full mx-auto px-10 grid grid-cols-4 items-center">
        {stats.map((stat, index) => (
          <div 
            key={index}
            className={`flex flex-col items-center justify-center text-center px-4 ${
              index !== stats.length - 1 ? "border-r border-brand-medium" : ""
            }`}
          >
            <span className="text-[30px] font-bold text-brand-off-white font-serif leading-none">
              {stat.value}
            </span>
            <span className="text-[12px] uppercase tracking-[1px] text-brand-light-green font-medium mt-1">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
