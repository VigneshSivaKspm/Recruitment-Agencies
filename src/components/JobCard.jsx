import React from 'react';
import { MapPin, Clock, BriefcaseBusiness, ArrowRight } from 'lucide-react';

export default function JobCard({ job, onSelect }) {
  return (
    <article className="job-card-editorial p-5 sm:p-6 flex flex-col justify-between h-full">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#934631]">
            {job.industry}
          </span>
          <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-[#EDE7F1] text-[#30243B] text-xs font-medium">
            Sample Vacancy
          </span>
        </div>

        <h3 className="type-job-title text-[#30243B]">{job.title}</h3>

        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-xs sm:text-sm text-[#615F66]">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#47685D] shrink-0" aria-hidden="true" />
            <span>{job.location}</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <BriefcaseBusiness className="w-3.5 h-3.5 text-[#47685D] shrink-0" aria-hidden="true" />
            <span>{job.employmentType}</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#47685D] shrink-0" aria-hidden="true" />
            <span>{job.experience}</span>
          </span>
        </div>

        <p className="mt-3.5 text-sm text-[#615F66] leading-relaxed">
          {job.shortDescription}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {job.skills.map((skill) => (
            <span
              key={skill}
              className="px-2.5 py-1 rounded-md bg-[#F8F5EF] border border-[#DAD5DD] text-xs font-medium text-[#26262B]"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-5 pt-4 border-t border-[#DAD5DD]/80 flex items-center justify-between gap-3">
        <div>
          <p className="text-[11px] uppercase tracking-[0.06em] text-[#615F66] m-0">
            Illustrative Compensation
          </p>
          <p className="text-sm font-bold text-[#30243B] m-0">{job.salaryRange}</p>
        </div>
        <button
          type="button"
          onClick={() => onSelect(job)}
          className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-lg bg-[#F8F5EF] hover:bg-[#47685D] text-[#30243B] hover:text-[#FFFFFF] border border-[#DAD5DD] hover:border-[#47685D] text-sm font-semibold transition-colors cursor-pointer group"
        >
          <span>View Role Details</span>
          <ArrowRight className="w-4 h-4 arrow-nudge shrink-0" strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
