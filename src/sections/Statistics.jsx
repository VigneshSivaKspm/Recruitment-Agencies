import React from 'react';
import DemoNotice from '../components/DemoNotice';
import {
  AGENCY_STATISTICS,
  STATISTICS_NOTICE,
  SUPPORTING_CAPABILITIES
} from '../data/statistics';

export default function Statistics() {
  return (
    <section
      id="statistics"
      className="section-pad bg-[#30243B] text-[#FFFFFF]"
      aria-labelledby="statistics-heading"
    >
      <div className="site-container space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#C9BCD1]/20 pb-8">
          <div className="max-w-2xl">
            <p className="eyebrow-label text-[#C9BCD1] mb-3">
              <span className="inline-block w-5 h-[1.5px] bg-[#C9BCD1]" aria-hidden="true" />
              <span>Agency Scale &amp; Capabilities (Illustrative)</span>
            </p>
            <h2 id="statistics-heading" className="type-section text-[#FFFFFF] m-0">
              Demonstrating Breadth Across Sectors &amp; Career Stages.
            </h2>
          </div>

          <DemoNotice message={STATISTICS_NOTICE} tone="dark" className="lg:max-w-md" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-8">
          {AGENCY_STATISTICS.map((stat, idx) => (
            <div
              key={stat.label}
              data-aos="fade-up"
              data-aos-delay={idx * 40}
              className="border-t border-[#C9BCD1]/25 pt-5"
            >
              <p className="type-stat text-[#FFFFFF] m-0">{stat.value}</p>
              <h3 className="text-base font-bold text-[#65D6B1] mt-3 mb-1.5">{stat.label}</h3>
              <p className="text-xs sm:text-sm text-[#C9BCD1] m-0 leading-relaxed">
                {stat.description}
              </p>
            </div>
          ))}
        </div>

        <div className="pt-6 border-t border-[#C9BCD1]/20">
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#C9BCD1] mb-4">
            Supporting Agency Capabilities
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {SUPPORTING_CAPABILITIES.map((cap) => (
              <div
                key={cap}
                className="px-4 py-3 rounded-xl bg-[#21192A] border border-[#C9BCD1]/15 text-sm font-medium text-[#F8F5EF]"
              >
                {cap}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
