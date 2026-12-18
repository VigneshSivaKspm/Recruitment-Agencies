import React from 'react';
import SectionHeading from '../components/SectionHeading';
import CareerResourceTabs from '../components/CareerResourceTabs';
import Button from '../components/Button';
import { CAREER_SUPPORT_RESOURCES, CAREER_RESOURCE_TABS } from '../data/careerResources';
import candidatePrepImg from '../assets/candidates/candidate-prep.webp';

export default function CandidateSupport() {
  return (
    <section
      id="candidate-support"
      className="section-pad bg-[#E3EBE4]"
      aria-labelledby="candidate-support-heading"
    >
      <div className="site-container space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5" data-aos="fade-up">
            <SectionHeading
              eyebrow="Candidate Career Support"
              title="Your Career Is More Than Your Next Job."
              description="Thoughtful preparation helps professionals communicate their capabilities clearly, evaluate opportunities calmly and navigate career transitions with confidence."
              titleId="candidate-support-heading"
            />
            <div className="pt-1">
              <Button href="#careers">Explore Career Resources</Button>
            </div>
          </div>

          <div className="lg:col-span-6" data-aos="fade-up" data-aos-delay="80">
            <div className="editorial-image-wrap rounded-2xl overflow-hidden aspect-[16/10] bg-[#E5DCCE]">
              <img
                src={candidatePrepImg}
                alt="Professionals mapping out career preparation notes and role expectations on a planning wall"
                loading="lazy"
                width="1100"
                height="688"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {CAREER_SUPPORT_RESOURCES.map((item) => (
            <div
              key={item.id}
              className="bg-[#FFFFFF]/85 border border-[#47685D]/20 rounded-xl p-5"
            >
              <h3 className="font-editorial text-xl text-[#30243B] mb-1.5 font-medium">
                {item.title}
              </h3>
              <p className="text-sm text-[#615F66] m-0 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>

        <CareerResourceTabs tabs={CAREER_RESOURCE_TABS} />
      </div>
    </section>
  );
}
