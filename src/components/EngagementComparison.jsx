import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import Button from './Button';

export default function EngagementComparison({ models }) {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
        {models.map((model, idx) => (
          <article
            key={model.id}
            data-aos="fade-up"
            data-aos-delay={idx * 60}
            className="bg-[#FFFFFF] border border-[#DAD5DD] rounded-2xl p-6 flex flex-col justify-between hover:border-[#47685D] transition-colors"
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#934631] mb-2">
                {model.code}
              </p>
              <h3 className="font-editorial text-2xl text-[#30243B] font-medium">
                {model.title}
              </h3>

              <div className="mt-4 pt-4 border-t border-[#DAD5DD]/70">
                <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#47685D] mb-1">
                  Suitable For
                </p>
                <p className="text-sm text-[#26262B] leading-relaxed">{model.suitableFor}</p>
              </div>

              <div className="mt-4 pt-4 border-t border-[#DAD5DD]/70">
                <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#30243B] mb-2.5">
                  Illustrative Service Scope
                </p>
                <ul className="space-y-2 list-none p-0 m-0">
                  {model.scope.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-[#615F66]"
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
            </div>

            <p className="mt-6 pt-3 border-t border-[#DAD5DD]/70 text-xs text-[#615F66] mb-0">
              Scope &amp; terms depend on individual employer agreements.
            </p>
          </article>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#EDE7F1]/70 border border-[#DAD5DD] rounded-2xl p-6">
        <p className="text-sm text-[#30243B] m-0 max-w-2xl">
          These engagement structures illustrate how staffing approaches adapt to organisational
          goals without fixed timelines, replacement promises or automated fee quotes.
        </p>
        <Button href="#contact" className="shrink-0">
          Explore a Recruitment Strategy
        </Button>
      </div>
    </div>
  );
}
