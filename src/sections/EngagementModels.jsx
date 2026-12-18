import React from 'react';
import SectionHeading from '../components/SectionHeading';
import EngagementComparison from '../components/EngagementComparison';
import { ENGAGEMENT_MODELS } from '../data/engagementModels';

export default function EngagementModels() {
  return (
    <section
      id="engagement-models"
      className="section-pad bg-[#F8F5EF]"
      aria-labelledby="engagement-models-heading"
    >
      <div className="site-container space-y-10">
        <SectionHeading
          eyebrow="Recruitment Engagement Models"
          title="The Right Recruitment Approach for Every Organisation."
          description="Compare illustrative recruitment service frameworks across permanent hiring, defined-duration staffing, ongoing support and leadership search."
          titleId="engagement-models-heading"
        />

        <EngagementComparison models={ENGAGEMENT_MODELS} />
      </div>
    </section>
  );
}
