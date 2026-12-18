import React, { useState } from 'react';
import { CheckCircle2, ChevronDown } from 'lucide-react';
import Button from './Button';
import DemoNotice from './DemoNotice';
import { RPOWorkflowIllustration } from './ConnectionPath';

export default function ServiceExplorer({ services }) {
  const [selectedId, setSelectedId] = useState(services[0].id);
  const activeService = services.find((s) => s.id === selectedId) || services[0];

  return (
    <div>
      {/* Desktop Editorial Explorer */}
      <div className="hidden lg:grid lg:grid-cols-12 gap-8 items-start">
        <div
          className="lg:col-span-4 bg-[#FFFFFF] border border-[#DAD5DD] rounded-2xl p-2.5 space-y-1"
          role="tablist"
          aria-label="Recruitment and staffing services"
          aria-orientation="vertical"
        >
          {services.map((service) => {
            const isSelected = service.id === activeService.id;
            return (
              <button
                key={service.id}
                type="button"
                role="tab"
                id={`service-tab-${service.id}`}
                aria-selected={isSelected}
                aria-controls={`service-panel-${service.id}`}
                onClick={() => setSelectedId(service.id)}
                className={`w-full text-left px-4 py-3 rounded-xl flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#30243B] text-[#FFFFFF]'
                    : 'bg-transparent text-[#26262B] hover:bg-[#EDE7F1]/70'
                }`}
              >
                <span className="flex items-center gap-3 min-w-0">
                  <span
                    className={`text-xs font-bold tracking-wider shrink-0 ${
                      isSelected ? 'text-[#C9BCD1]' : 'text-[#934631]'
                    }`}
                  >
                    {service.code}
                  </span>
                  <span className="text-sm font-semibold truncate">{service.title}</span>
                </span>
                <span
                  className={`text-xs shrink-0 ${
                    isSelected ? 'text-[#C9BCD1]' : 'text-[#615F66]'
                  }`}
                  aria-hidden="true"
                >
                  →
                </span>
              </button>
            );
          })}
        </div>

        <div
          id={`service-panel-${activeService.id}`}
          role="tabpanel"
          aria-labelledby={`service-tab-${activeService.id}`}
          className="lg:col-span-8 bg-[#FFFFFF] border border-[#DAD5DD] rounded-2xl p-8 transition-all"
        >
          <div className="editorial-image-wrap rounded-2xl overflow-hidden aspect-[16/9] mb-6 bg-[#E5DCCE]">
            {activeService.isIllustration ? (
              <RPOWorkflowIllustration />
            ) : (
              <img
                src={activeService.image}
                alt={activeService.imageAlt}
                loading="lazy"
                width="1000"
                height="560"
                className="w-full h-full object-cover"
              />
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 mb-2">
            <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#934631]">
              Service {activeService.code}
            </span>
            <span className="text-xs text-[#615F66]">•</span>
            <span className="text-xs font-medium text-[#47685D]">
              {activeService.categoryLabel}
            </span>
          </div>

          <h3 className="type-feature text-[#30243B]">{activeService.title}</h3>
          <p className="type-body text-[#615F66] mt-3">{activeService.description}</p>

          <div className="mt-6 pt-6 border-t border-[#DAD5DD]">
            <h4 className="text-xs font-bold uppercase tracking-[0.1em] text-[#30243B] mb-3.5">
              {activeService.detailHeading}
            </h4>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 list-none p-0 m-0">
              {activeService.items.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[#26262B] font-medium"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#47685D] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {activeService.disclaimer && (
            <DemoNotice message={activeService.disclaimer} tone="warm" className="mt-5" />
          )}

          <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
            <Button href={activeService.ctaHref}>{activeService.ctaLabel}</Button>
            <span className="text-xs text-[#615F66]">
              Illustrative service concept — demonstration only
            </span>
          </div>
        </div>
      </div>

      {/* Mobile Accessible Accordion Explorer */}
      <div className="lg:hidden space-y-3">
        {services.map((service) => {
          const isOpen = service.id === selectedId;
          return (
            <div
              key={service.id}
              className="bg-[#FFFFFF] border border-[#DAD5DD] rounded-xl overflow-hidden"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`mobile-service-panel-${service.id}`}
                onClick={() => setSelectedId(isOpen ? '' : service.id)}
                className="w-full min-h-[54px] px-4 py-3.5 flex items-center justify-between gap-3 text-left cursor-pointer bg-[#FFFFFF] hover:bg-[#F8F5EF]"
              >
                <span className="flex items-center gap-3">
                  <span className="text-xs font-bold text-[#934631]">{service.code}</span>
                  <span className="text-base font-semibold text-[#30243B]">{service.title}</span>
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-[#30243B] shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {isOpen && (
                <div
                  id={`mobile-service-panel-${service.id}`}
                  className="px-4 pb-5 pt-2 border-t border-[#DAD5DD]/70 space-y-4"
                >
                  <div className="rounded-xl overflow-hidden aspect-[16/10] bg-[#E5DCCE]">
                    {service.isIllustration ? (
                      <RPOWorkflowIllustration />
                    ) : (
                      <img
                        src={service.image}
                        alt={service.imageAlt}
                        loading="lazy"
                        width="800"
                        height="500"
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>
                  <p className="text-sm text-[#615F66] leading-relaxed">{service.description}</p>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#30243B] mb-2">
                      {service.detailHeading}
                    </p>
                    <ul className="space-y-1.5 list-none p-0 m-0">
                      {service.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm text-[#26262B]"
                        >
                          <CheckCircle2
                            className="w-4 h-4 text-[#47685D] mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  {service.disclaimer && <DemoNotice message={service.disclaimer} tone="warm" />}
                  <Button href={service.ctaHref} className="w-full">
                    {service.ctaLabel}
                  </Button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
