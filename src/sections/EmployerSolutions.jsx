import React from 'react';
import SectionHeading from '../components/SectionHeading';
import HiringRequirementSelector from '../components/HiringRequirementSelector';
import { EMPLOYER_SOLUTION_CATEGORIES } from '../data/employerSolutions';
import employerGrowthImg from '../assets/employers/employer-growth.webp';

export default function EmployerSolutions() {
  return (
    <section id="employers" className="section-pad bg-[#FFFFFF]" aria-labelledby="employers-heading">
      <div className="site-container space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5" data-aos="fade-up">
            <SectionHeading
              eyebrow="Employer Workforce Solutions"
              title="Your Business Is Growing. Your Team Should Grow With It."
              description="Recruitment requirements change according to business growth, operational priorities, specialised skill requirements and organisational structure. LEO Talent demonstrates how professional recruitment solutions can be organised around the specific needs of employers."
              titleId="employers-heading"
            />
          </div>

          <div className="lg:col-span-6" data-aos="fade-up" data-aos-delay="80">
            <div className="editorial-image-wrap rounded-2xl overflow-hidden aspect-[16/10] bg-[#E5DCCE] shadow-[0_18px_40px_-24px_rgba(48,36,59,0.28)]">
              <img
                src={employerGrowthImg}
                alt="Growing team collaborating warmly with laptops around a wooden office table"
                loading="lazy"
                width="1100"
                height="688"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {EMPLOYER_SOLUTION_CATEGORIES.map((category, idx) => (
            <article
              key={category.id}
              data-aos="fade-up"
              data-aos-delay={Math.min(idx * 40, 200)}
              className="bg-[#F8F5EF] border border-[#DAD5DD] rounded-xl p-5 flex flex-col justify-between"
            >
              <div>
                <span className="text-xs font-bold text-[#934631]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="font-editorial text-xl text-[#30243B] mt-1.5 mb-2 font-medium">
                  {category.title}
                </h3>
                <p className="text-sm text-[#615F66] m-0 leading-relaxed">
                  {category.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        <HiringRequirementSelector />
      </div>
    </section>
  );
}
