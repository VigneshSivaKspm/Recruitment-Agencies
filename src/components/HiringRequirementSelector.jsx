import React, { useState } from 'react';
import { SlidersHorizontal, CheckCircle2 } from 'lucide-react';
import DemoNotice from './DemoNotice';
import {
  HIRING_SELECTOR_OPTIONS,
  HIRING_GUIDANCE_NOTICE,
  getHiringGuidancePreview
} from '../data/employerSolutions';

export default function HiringRequirementSelector() {
  const [orgType, setOrgType] = useState(HIRING_SELECTOR_OPTIONS.organisationTypes[0]);
  const [requirement, setRequirement] = useState(HIRING_SELECTOR_OPTIONS.hiringRequirements[0]);
  const [level, setLevel] = useState(HIRING_SELECTOR_OPTIONS.experienceLevels[2]);

  const preview = getHiringGuidancePreview(orgType, requirement, level);

  return (
    <div className="bg-[#FFFFFF] border border-[#DAD5DD] rounded-2xl p-6 sm:p-8 shadow-[0_14px_34px_-24px_rgba(48,36,59,0.22)]">
      <div className="flex items-center gap-2.5 mb-2">
        <SlidersHorizontal className="w-4 h-4 text-[#47685D]" aria-hidden="true" />
        <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#934631] m-0">
          Demonstration Hiring Requirement Selector
        </p>
      </div>
      <h3 className="type-supporting text-[#30243B]">
        Explore Illustrative Recruitment Concepts by Requirement
      </h3>

      <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label htmlFor="selector-org-type" className="block text-xs font-semibold text-[#30243B] mb-1.5">
            Organisation Type
          </label>
          <select
            id="selector-org-type"
            value={orgType}
            onChange={(e) => setOrgType(e.target.value)}
            className="job-filter-control w-full px-3 text-sm cursor-pointer"
          >
            {HIRING_SELECTOR_OPTIONS.organisationTypes.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="selector-hiring-req" className="block text-xs font-semibold text-[#30243B] mb-1.5">
            Hiring Requirement
          </label>
          <select
            id="selector-hiring-req"
            value={requirement}
            onChange={(e) => setRequirement(e.target.value)}
            className="job-filter-control w-full px-3 text-sm cursor-pointer"
          >
            {HIRING_SELECTOR_OPTIONS.hiringRequirements.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="selector-exp-level" className="block text-xs font-semibold text-[#30243B] mb-1.5">
            Experience Level
          </label>
          <select
            id="selector-exp-level"
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            className="job-filter-control w-full px-3 text-sm cursor-pointer"
          >
            {HIRING_SELECTOR_OPTIONS.experienceLevels.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div
        className="mt-6 bg-[#F8F5EF] border border-[#DAD5DD] rounded-xl p-5 sm:p-6"
        aria-live="polite"
      >
        <div className="flex flex-wrap items-center gap-2 mb-2">
          <span className="px-2.5 py-1 rounded-md bg-[#30243B] text-[#FFFFFF] text-xs font-semibold">
            {preview.recommendedCategory}
          </span>
          <span className="px-2.5 py-1 rounded-md bg-[#E3EBE4] text-[#355348] text-xs font-semibold">
            Supporting: {preview.supportingCategory}
          </span>
        </div>
        <h4 className="font-editorial text-xl text-[#30243B] mt-2">
          {preview.summaryHeading}
        </h4>
        <p className="text-sm text-[#615F66] mt-2 leading-relaxed">{preview.focusSummary}</p>

        <ul className="mt-4 space-y-2 list-none p-0 m-0">
          {preview.considerations.map((point) => (
            <li key={point} className="flex items-start gap-2 text-sm text-[#26262B]">
              <CheckCircle2
                className="w-4 h-4 text-[#47685D] mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      <DemoNotice message={HIRING_GUIDANCE_NOTICE} tone="warm" className="mt-4" />
    </div>
  );
}
