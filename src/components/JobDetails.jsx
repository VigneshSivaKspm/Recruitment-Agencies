import React from 'react';
import { MapPin, Clock, BriefcaseBusiness, IndianRupee, CheckCircle2 } from 'lucide-react';
import AccessibleModal from './AccessibleModal';
import DemoNotice from './DemoNotice';
import Button from './Button';
import { JOBS_NOTICE, SALARY_NOTE } from '../data/jobs';

export default function JobDetails({ job, onClose }) {
  if (!job) return null;

  return (
    <AccessibleModal
      isOpen={Boolean(job)}
      onClose={onClose}
      eyebrow={`Sample Role • ${job.industry}`}
      title={job.title}
    >
      <div className="space-y-6">
        <DemoNotice message={JOBS_NOTICE} tone="warm" />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-[#FFFFFF] border border-[#DAD5DD] rounded-xl p-4">
          <div className="flex items-start gap-2.5">
            <MapPin className="w-4 h-4 text-[#47685D] mt-0.5 shrink-0" aria-hidden="true" />
            <div>
              <p className="text-xs text-[#615F66] m-0">Location</p>
              <p className="text-sm font-semibold text-[#30243B] m-0">{job.location}</p>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <Clock className="w-4 h-4 text-[#47685D] mt-0.5 shrink-0" aria-hidden="true" />
            <div>
              <p className="text-xs text-[#615F66] m-0">Experience Requirement</p>
              <p className="text-sm font-semibold text-[#30243B] m-0">{job.experience}</p>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <BriefcaseBusiness className="w-4 h-4 text-[#47685D] mt-0.5 shrink-0" aria-hidden="true" />
            <div>
              <p className="text-xs text-[#615F66] m-0">Work Arrangement</p>
              <p className="text-sm font-semibold text-[#30243B] m-0">
                {job.employmentType} — {job.workArrangement}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <IndianRupee className="w-4 h-4 text-[#47685D] mt-0.5 shrink-0" aria-hidden="true" />
            <div>
              <p className="text-xs text-[#615F66] m-0">Salary Illustration</p>
              <p className="text-sm font-semibold text-[#30243B] m-0">{job.salaryRange}</p>
            </div>
          </div>
        </div>

        <div>
          <h4 className="text-base font-bold text-[#30243B] mb-2">Role Overview</h4>
          <p className="text-sm sm:text-base text-[#26262B] leading-relaxed">{job.overview}</p>
        </div>

        <div>
          <h4 className="text-base font-bold text-[#30243B] mb-2.5">
            Illustrative Responsibilities
          </h4>
          <ul className="space-y-2 list-none p-0 m-0">
            {job.responsibilities.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-[#26262B]">
                <CheckCircle2
                  className="w-4 h-4 text-[#47685D] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-base font-bold text-[#30243B] mb-2.5">Example Job-Related Skills</h4>
          <div className="flex flex-wrap gap-2">
            {job.skills.map((skill) => (
              <span
                key={skill}
                className="px-3 py-1.5 rounded-lg bg-[#EDE7F1] text-[#30243B] text-xs sm:text-sm font-medium"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <p className="text-xs text-[#615F66] bg-[#FFFFFF] border border-[#DAD5DD] rounded-lg px-3.5 py-2.5">
          {SALARY_NOTE}
        </p>

        <div className="pt-4 border-t border-[#DAD5DD] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <button
            type="button"
            disabled
            aria-disabled="true"
            title="Demonstration only — applications are not accepted on this website"
            className="inline-flex items-center justify-center min-h-[48px] px-5 rounded-lg bg-[#DAD5DD] text-[#615F66] text-sm font-semibold cursor-not-allowed"
          >
            Application Preview (Disabled in Demo)
          </button>
          <Button
            variant="secondary"
            href="#candidate-support"
            onClick={onClose}
            className="w-full sm:w-auto"
          >
            Explore Career Preparation Resources
          </Button>
        </div>
      </div>
    </AccessibleModal>
  );
}
