import React from 'react';
import SectionHeading from '../components/SectionHeading';
import ConnectionPath from '../components/ConnectionPath';
import officeImg from '../assets/executive-search/executive-boardroom.webp';
import discussionImg from '../assets/insights/blueprint.jpg';

const CORE_VALUES = [
  'Respect for people',
  'Professional integrity',
  'Transparency',
  'Confidentiality',
  'Fairness',
  'Responsible communication',
  'Job-relevant evaluation',
  'Long-term professional relationships'
];

export default function About() {
  return (
    <section
      id="about"
      className="section-pad bg-[#E5DCCE]/45 relative overflow-hidden"
      aria-labelledby="about-heading"
    >
      <div className="site-container space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5" data-aos="fade-up">
            <SectionHeading
              eyebrow="About LEO Talent"
              title="People Are the Possibility Behind Every Business."
              titleId="about-heading"
            />
            <div className="space-y-4 text-sm sm:text-base text-[#26262B] leading-relaxed">
              <p className="m-0">
                LEO Talent is a demonstration recruitment agency brand built around the
                relationship between organisational requirements, professional capabilities and
                individual career aspirations.
              </p>
              <p className="m-0">
                Our concept brings together permanent recruitment, contract staffing, executive
                search, industry-specific hiring and career support within one professionally
                organised recruitment experience.
              </p>
              <p className="m-0">
                We believe meaningful recruitment begins with understanding the role, the
                organisation and the professional capabilities required to support its objectives.
                From entry-level opportunities to senior leadership recruitment concepts, LEO
                Talent demonstrates how professional recruitment agencies can support employer and
                candidate communication with clarity, responsibility and human understanding.
              </p>
            </div>

            <blockquote className="bg-[#FFFFFF] border-l-4 border-[#30243B] rounded-r-xl p-5 font-editorial text-xl sm:text-2xl text-[#30243B] m-0">
              “Great recruitment is not simply about filling a position. It is about understanding
              the potential behind every professional connection.”
            </blockquote>
          </div>

          <div className="lg:col-span-6 relative" data-aos="fade-up" data-aos-delay="80">
            <div className="editorial-image-wrap rounded-2xl overflow-hidden aspect-[4/3] bg-[#E5DCCE]">
              <img
                src={officeImg}
                alt="Sunlit modern recruitment consultancy corridor and meeting rooms"
                loading="lazy"
                width="1100"
                height="825"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="mt-4 sm:mt-0 sm:w-[58%] sm:-mt-16 sm:ml-auto relative z-10 bg-[#FFFFFF] p-2.5 rounded-2xl border border-[#DAD5DD] shadow-xl">
              <div className="editorial-image-wrap rounded-xl overflow-hidden aspect-[16/10] bg-[#E5DCCE]">
                <img
                  src={discussionImg}
                  alt="Recruitment consultant and client reviewing workforce plans together"
                  loading="lazy"
                  width="900"
                  height="560"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        <ConnectionPath variant="horizontal" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#FFFFFF] border border-[#DAD5DD] rounded-2xl p-6">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#934631] mb-2">
              Mission
            </p>
            <p className="text-sm sm:text-base text-[#26262B] m-0 leading-relaxed">
              To demonstrate a human-centred approach to talent acquisition that connects
              organisational requirements with relevant professional capabilities and meaningful
              career opportunities.
            </p>
          </div>

          <div className="bg-[#FFFFFF] border border-[#DAD5DD] rounded-2xl p-6">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#934631] mb-2">
              Vision
            </p>
            <p className="text-sm sm:text-base text-[#26262B] m-0 leading-relaxed">
              To represent a modern recruitment experience where professional communication,
              responsible hiring practices and workforce development work together.
            </p>
          </div>

          <div className="bg-[#FFFFFF] border border-[#DAD5DD] rounded-2xl p-6">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#934631] mb-3">
              Core Values
            </p>
            <div className="flex flex-wrap gap-1.5">
              {CORE_VALUES.map((val) => (
                <span
                  key={val}
                  className="px-2.5 py-1 rounded-md bg-[#F8F5EF] border border-[#DAD5DD] text-xs font-medium text-[#30243B]"
                >
                  {val}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
