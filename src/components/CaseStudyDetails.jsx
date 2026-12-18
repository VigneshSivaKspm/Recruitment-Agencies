import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import AccessibleModal from './AccessibleModal';
import DemoNotice from './DemoNotice';
import { CASE_STUDIES_NOTICE } from '../data/caseStudies';

export default function CaseStudyDetails({ study, onClose }) {
  if (!study) return null;

  return (
    <AccessibleModal
      isOpen={Boolean(study)}
      onClose={onClose}
      eyebrow={`${study.code} • ${study.industry}`}
      title={study.title}
    >
      <div className="space-y-5">
        <DemoNotice message={CASE_STUDIES_NOTICE} tone="warm" />

        <div className="rounded-xl overflow-hidden aspect-[16/9] bg-[#E5DCCE]">
          <img
            src={study.image}
            alt={study.imageAlt}
            width="900"
            height="506"
            className="w-full h-full object-cover"
          />
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-[0.08em] text-[#30243B] mb-1.5">
            Fictional Business Challenge
          </h4>
          <p className="text-sm sm:text-base text-[#26262B] m-0">{study.challenge}</p>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-[0.08em] text-[#30243B] mb-1.5">
            Recruitment Concept
          </h4>
          <p className="text-sm sm:text-base text-[#26262B] mb-2">{study.concept}</p>
          <p className="text-sm text-[#615F66] m-0">{study.approachNotes}</p>
        </div>

        <div className="bg-[#FFFFFF] border border-[#DAD5DD] rounded-xl p-4">
          <h4 className="text-xs font-bold uppercase tracking-[0.08em] text-[#934631] mb-2.5">
            Illustrative Hiring Requirement (Not Completed Hires)
          </h4>
          <ul className="space-y-2 list-none p-0 m-0">
            {study.requirements.map((req) => (
              <li key={req} className="flex items-start gap-2.5 text-sm text-[#26262B]">
                <CheckCircle2
                  className="w-4 h-4 text-[#47685D] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <span>{req}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </AccessibleModal>
  );
}
