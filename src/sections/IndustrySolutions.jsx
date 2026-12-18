import React from 'react';
import SectionHeading from '../components/SectionHeading';
import IndustrySelector from '../components/IndustrySelector';
import { INDUSTRIES_DATA } from '../data/industries';

export default function IndustrySolutions() {
  return (
    <section id="industries" className="section-pad bg-[#F8F5EF]" aria-labelledby="industries-heading">
      <div className="site-container space-y-8">
        <SectionHeading
          eyebrow="Industry-Specific Hiring Expertise"
          title="Different Industries. Different Talent Needs."
          description="Explore how recruitment approaches adapt to distinct workplace environments, technical standards and operational rhythms across ten major sectors."
          titleId="industries-heading"
        />

        <IndustrySelector industries={INDUSTRIES_DATA} />
      </div>
    </section>
  );
}
