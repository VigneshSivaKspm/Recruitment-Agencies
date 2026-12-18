import React from 'react';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';
import { EXECUTIVE_CATEGORIES, EXECUTIVE_SEARCH_FRAMEWORK } from '../data/executiveRoles';
import executiveMeetingImg from '../assets/recruitment/service-contract.jpg';

export default function ExecutiveSearch() {
  return (
    <section
      id="executive-search"
      className="section-pad bg-[#30243B] text-[#FFFFFF]"
      aria-labelledby="executive-heading"
    >
      <div className="site-container space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6" data-aos="fade-up">
            <SectionHeading
              eyebrow="Executive & Leadership Recruitment"
              title="Leadership That Shapes What's Next."
              description="Leadership recruitment requires a clear understanding of organisational priorities, role responsibilities, professional capabilities and management expectations. LEO Talent demonstrates a structured approach to executive search, focusing on job-related expertise, relevant experience and professional communication."
              theme="dark"
              titleId="executive-heading"
            />

            <div className="bg-[#21192A] border border-[#C9BCD1]/20 rounded-2xl p-5 sm:p-6">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#C9BCD1] mb-3">
                Illustrative Leadership Role Categories Only
              </p>
              <div className="flex flex-wrap gap-2">
                {EXECUTIVE_CATEGORIES.map((role) => (
                  <span
                    key={role}
                    className="px-3 py-1.5 rounded-lg bg-[#30243B] border border-[#C9BCD1]/25 text-xs sm:text-sm text-[#F8F5EF] font-medium"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-1">
              <Button href="#contact">Explore Executive Recruitment</Button>
            </div>
          </div>

          <div className="lg:col-span-6" data-aos="fade-up" data-aos-delay="100">
            <div className="editorial-image-wrap rounded-2xl overflow-hidden aspect-[4/3] bg-[#21192A] border border-[#C9BCD1]/20">
              <img
                src={executiveMeetingImg}
                alt="Senior leaders in a confidential executive strategy discussion"
                loading="lazy"
                width="1000"
                height="750"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {EXECUTIVE_SEARCH_FRAMEWORK.map((item, idx) => (
            <div
              key={item.step}
              data-aos="fade-up"
              data-aos-delay={Math.min(idx * 50, 200)}
              className="bg-[#21192A] border border-[#C9BCD1]/20 rounded-2xl p-6"
            >
              <span className="text-xs font-bold tracking-[0.12em] text-[#65D6B1]">
                {item.step}
              </span>
              <h3 className="font-editorial text-2xl text-[#FFFFFF] mt-2 mb-2 font-medium">
                {item.title}
              </h3>
              <p className="text-sm text-[#C9BCD1] m-0 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
