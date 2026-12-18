import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function CaseStudyCard({ study, onSelect, index }) {
  return (
    <article
      data-aos="fade-up"
      data-aos-delay={Math.min(index * 50, 200)}
      className="bg-[#FFFFFF] border border-[#DAD5DD] rounded-2xl overflow-hidden flex flex-col justify-between hover:border-[#47685D] transition-colors"
    >
      <div>
        <div className="editorial-image-wrap aspect-[16/10] bg-[#E5DCCE]">
          <img
            src={study.image}
            alt={study.imageAlt}
            loading="lazy"
            width="900"
            height="560"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <span className="text-xs font-bold uppercase tracking-[0.1em] text-[#934631]">
              {study.code}
            </span>
            <span className="px-2.5 py-0.5 rounded-md bg-[#EDE7F1] text-xs font-medium text-[#30243B]">
              {study.industry}
            </span>
          </div>
          <h3 className="font-editorial text-2xl text-[#30243B] font-medium">
            {study.title}
          </h3>
          <p className="text-sm text-[#615F66] mt-2.5 leading-relaxed">{study.challenge}</p>
          <p className="text-sm text-[#26262B] mt-2 leading-relaxed">
            <span className="font-semibold text-[#30243B]">Concept: </span>
            {study.concept}
          </p>
        </div>
      </div>

      <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-3 border-t border-[#DAD5DD]/70 flex items-center justify-between gap-3">
        <span className="text-xs text-[#615F66]">Fictional situation</span>
        <button
          type="button"
          onClick={() => onSelect(study)}
          className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-lg text-sm font-semibold text-[#30243B] hover:bg-[#EDE7F1] transition-colors cursor-pointer group"
        >
          <span>View Situation</span>
          <ArrowRight className="w-4 h-4 arrow-nudge shrink-0" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
