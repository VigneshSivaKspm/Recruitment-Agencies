import React, { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import DemoNotice from '../components/DemoNotice';
import CaseStudyCard from '../components/CaseStudyCard';
import CaseStudyDetails from '../components/CaseStudyDetails';
import { CASE_STUDIES, CASE_STUDIES_NOTICE } from '../data/caseStudies';

export default function CaseStudies() {
  const [activeStudy, setActiveStudy] = useState(null);

  return (
    <section
      id="case-studies"
      className="section-pad bg-[#F8F5EF]"
      aria-labelledby="case-studies-heading"
    >
      <div className="site-container space-y-8">
        <SectionHeading
          eyebrow="Demonstration Case Studies"
          title="Different Hiring Challenges. Thoughtful Recruitment Approaches."
          description="Six fictional recruitment scenarios illustrating how structured role definition and coordinated interviews support varied organisational needs."
          titleId="case-studies-heading"
        />

        <DemoNotice message={CASE_STUDIES_NOTICE} tone="warm" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CASE_STUDIES.map((study, index) => (
            <CaseStudyCard
              key={study.id}
              study={study}
              index={index}
              onSelect={setActiveStudy}
            />
          ))}
        </div>
      </div>

      <CaseStudyDetails study={activeStudy} onClose={() => setActiveStudy(null)} />
    </section>
  );
}
