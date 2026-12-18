import React from 'react';
import SectionHeading from '../components/SectionHeading';
import RecruitmentMetrics from '../components/RecruitmentMetrics';

export default function RecruitmentAnalytics() {
  return (
    <section
      id="analytics"
      className="section-pad bg-[#F8F5EF]"
      aria-labelledby="analytics-heading"
    >
      <div className="site-container space-y-10">
        <SectionHeading
          eyebrow="Recruitment & Workforce Analytics"
          title="Understand the Hiring Journey, Not Just the Numbers."
          description="Clear reporting definitions help hiring teams observe where candidates enter, advance or require clearer role communication—demonstrated below with a fictional sample dataset."
          titleId="analytics-heading"
        />

        <RecruitmentMetrics />
      </div>
    </section>
  );
}
