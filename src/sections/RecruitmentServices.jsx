import React from 'react';
import SectionHeading from '../components/SectionHeading';
import ServiceExplorer from '../components/ServiceExplorer';
import DemoNotice from '../components/DemoNotice';
import { RECRUITMENT_SERVICES } from '../data/recruitmentServices';

export default function RecruitmentServices() {
  return (
    <section id="services" className="section-pad bg-[#EDE7F1]/55" aria-labelledby="services-heading">
      <div className="site-container space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Recruitment & Staffing Services"
            title="Recruitment Solutions Built Around Real Business Needs."
            description="Select any recruitment practice below to explore illustrative hiring capabilities, role categories and structured delivery approaches."
            titleId="services-heading"
          />
          <DemoNotice
            message="All recruitment services and role categories presented here are illustrative demonstration concepts."
            tone="subtle"
            className="lg:max-w-sm"
          />
        </div>

        <ServiceExplorer services={RECRUITMENT_SERVICES} />
      </div>
    </section>
  );
}
