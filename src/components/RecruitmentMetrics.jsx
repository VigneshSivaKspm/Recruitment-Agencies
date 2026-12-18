import React from 'react';
import { BarChart3 } from 'lucide-react';
import DemoNotice from './DemoNotice';
import {
  ANALYTICS_NOTICE,
  RECRUITMENT_FUNNEL_STAGES,
  ILLUSTRATIVE_METRICS,
  REPORT_MODULES
} from '../data/recruitmentMetrics';

export default function RecruitmentMetrics() {
  return (
    <div className="space-y-8">
      <DemoNotice message={ANALYTICS_NOTICE} tone="warm" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
        <div
          className="lg:col-span-7 bg-[#FFFFFF] border border-[#DAD5DD] rounded-2xl p-6 sm:p-8"
          data-aos="fade-up"
        >
          <div className="flex items-center justify-between gap-3 border-b border-[#DAD5DD] pb-4 mb-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#934631] mb-1">
                Sample Dataset Visualisation
              </p>
              <h3 className="font-editorial text-2xl text-[#30243B] m-0">
                Illustrative Recruitment Stage Overview
              </h3>
            </div>
            <BarChart3 className="w-5 h-5 text-[#47685D] shrink-0" aria-hidden="true" />
          </div>

          <div
            className="space-y-5"
            role="region"
            aria-label="Fictional recruitment stage counts from 400 applications reviewed to 16 offers accepted"
          >
            {RECRUITMENT_FUNNEL_STAGES.map((row) => (
              <div key={row.stage} className="space-y-1.5">
                <div className="flex items-baseline justify-between gap-3 text-sm">
                  <span className="font-semibold text-[#30243B]">{row.stage}</span>
                  <span className="font-bold text-[#30243B] tabular-nums shrink-0">
                    {row.count}{' '}
                    <span className="text-xs font-normal text-[#615F66]">
                      ({row.percentageOfStart}%)
                    </span>
                  </span>
                </div>
                <div className="w-full h-3 rounded-full bg-[#EDE7F1] overflow-hidden" aria-hidden="true">
                  <div
                    className="h-full rounded-full bg-[#47685D] transition-all duration-500"
                    style={{ width: `${Math.max(row.percentageOfStart, 4)}%` }}
                  />
                </div>
                <p className="text-xs text-[#615F66] m-0">{row.note}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4" data-aos="fade-up" data-aos-delay="80">
          {ILLUSTRATIVE_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="bg-[#FFFFFF] border border-[#DAD5DD] rounded-2xl p-5 sm:p-6"
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-sm font-bold uppercase tracking-[0.08em] text-[#30243B] m-0">
                  {metric.label}
                </h3>
                <span className="font-editorial text-3xl sm:text-4xl font-medium text-[#47685D]">
                  {metric.value}
                </span>
              </div>
              <p className="text-xs font-semibold text-[#934631] mt-1.5 mb-2">
                {metric.formula}
              </p>
              <p className="text-sm text-[#615F66] m-0">{metric.definition}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {REPORT_MODULES.map((mod) => (
          <div
            key={mod.title}
            className="bg-[#FFFFFF] border border-[#DAD5DD] rounded-xl p-4 sm:p-5"
          >
            <h4 className="text-sm font-bold text-[#30243B] mb-1.5">{mod.title}</h4>
            <p className="text-xs sm:text-sm text-[#615F66] m-0 leading-relaxed">
              {mod.summary}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
