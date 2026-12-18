import React from 'react';
import AudiencePathway from '../components/AudiencePathway';
import employerDiscussionImg from '../assets/employers/employer-discussion.webp';
import candidateWorkplaceImg from '../assets/recruitment/service-hr.jpg';

export default function AudiencePathways() {
  return (
    <section
      aria-label="Employer and candidate pathways"
      className="bg-[#F8F5EF] pb-14 sm:pb-20 lg:pb-24"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          <AudiencePathway
            eyebrow="Panel 01 — For Employers"
            title="Build the Team Your Ambition Deserves."
            description="Explore professional recruitment and workforce solutions designed around your organisation's hiring requirements, business objectives and workplace needs."
            capabilities={[
              'Permanent recruitment',
              'Contract staffing',
              'Leadership recruitment',
              'Specialised hiring',
              'Workforce planning'
            ]}
            ctaLabel="Explore Employer Solutions"
            ctaHref="#employers"
            image={employerDiscussionImg}
            imageAlt="Hiring managers and team leads collaborating around a conference table"
            theme="aubergine"
          />

          <AudiencePathway
            eyebrow="Panel 02 — For Candidates"
            title="Your Next Chapter Starts Here."
            description="Explore illustrative career opportunities, understand recruitment processes and discover resources to help you prepare for your next professional step."
            capabilities={[
              'Career exploration',
              'Job opportunity information',
              'Interview preparation',
              'Résumé guidance',
              'Professional development resources'
            ]}
            ctaLabel="Explore Career Opportunities"
            ctaHref="#careers"
            image={candidateWorkplaceImg}
            imageAlt="Professionals engaged in a respectful career conversation in a bright office"
            theme="sage"
          />
        </div>
      </div>
    </section>
  );
}
