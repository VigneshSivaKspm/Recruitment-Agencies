import React from 'react';
import SectionHeading from '../components/SectionHeading';
import RecruitmentTimeline from '../components/RecruitmentTimeline';
import { EMPLOYER_PROCESS_STAGES } from '../data/employerProcess';

export default function EmployerProcess() {
  return (
    <section
      id="employer-process"
      className="section-pad bg-[#FFFFFF]"
      aria-labelledby="employer-process-heading"
    >
      <div className="site-container space-y-10">
        <SectionHeading
          eyebrow="Employer Recruitment Process"
          title="From Hiring Requirements to Meaningful Connections."
          description="An eight-stage recruitment workflow illustrating how role clarity, job-relevant evaluation and structured communication guide employer hiring decisions."
          titleId="employer-process-heading"
        />

        <RecruitmentTimeline items={EMPLOYER_PROCESS_STAGES} variant="employer" />
      </div>
    </section>
  );
}
