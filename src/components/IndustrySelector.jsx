import React, { useState } from 'react';
import { Layers } from 'lucide-react';
import Button from './Button';

export default function IndustrySelector({ industries }) {
  const [activeId, setActiveId] = useState(industries[0].id);
  const current = industries.find((ind) => ind.id === activeId) || industries[0];

  return (
    <div className="space-y-6">
      <div
        className="flex flex-wrap gap-2"
        role="tablist"
        aria-label="Industries served by LEO Talent demonstration"
      >
        {industries.map((industry) => {
          const isSelected = industry.id === current.id;
          return (
            <button
              key={industry.id}
              type="button"
              role="tab"
              id={`industry-tab-${industry.id}`}
              aria-selected={isSelected}
              aria-controls={`industry-panel-${industry.id}`}
              onClick={() => setActiveId(industry.id)}
              className={`min-h-[44px] px-4 py-2 rounded-lg text-sm font-semibold border transition-colors cursor-pointer ${
                isSelected
                  ? 'bg-[#30243B] text-[#FFFFFF] border-[#30243B]'
                  : 'bg-[#FFFFFF] text-[#30243B] border-[#DAD5DD] hover:bg-[#EDE7F1]'
              }`}
            >
              <span className="opacity-70 mr-1.5">{industry.code}</span>
              {industry.name}
            </button>
          );
        })}
      </div>

      <div
        id={`industry-panel-${current.id}`}
        role="tabpanel"
        aria-labelledby={`industry-tab-${current.id}`}
        className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 bg-[#FFFFFF] border border-[#DAD5DD] rounded-2xl p-5 sm:p-8 items-center"
      >
        <div className="lg:col-span-6">
          <div className="editorial-image-wrap rounded-2xl overflow-hidden aspect-[4/3] bg-[#E5DCCE]">
            <img
              src={current.image}
              alt={current.imageAlt}
              loading="lazy"
              width="1000"
              height="750"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-6 space-y-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#934631] mb-1.5">
              Industry {current.code}
            </p>
            <h3 className="type-feature text-[#30243B]">{current.name}</h3>
            <p className="type-body text-[#615F66] mt-3">{current.summary}</p>
          </div>

          <div className="bg-[#F8F5EF] border border-[#DAD5DD] rounded-xl p-4">
            <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#30243B] mb-2.5 flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#47685D]" aria-hidden="true" />
              <span>Typical Recruitment Categories (Illustrative)</span>
            </p>
            <div className="flex flex-wrap gap-2">
              {current.categories.map((cat) => (
                <span
                  key={cat}
                  className="px-3 py-1 rounded-md bg-[#FFFFFF] border border-[#DAD5DD] text-xs sm:text-sm font-medium text-[#26262B]"
                >
                  {cat}
                </span>
              ))}
            </div>
          </div>

          <p className="text-sm text-[#615F66] border-l-2 border-[#47685D] pl-3.5">
            {current.capabilityNote}
          </p>

          <div className="pt-1 flex flex-wrap items-center gap-4">
            <Button href={current.ctaHref}>{current.ctaLabel}</Button>
            <span className="text-xs text-[#615F66]">
              Illustrative categories — no actual employer partnerships implied.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
