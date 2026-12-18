import React from 'react';
import { GraduationCap, CheckCircle2 } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';
import DemoNotice from '../components/DemoNotice';
import {
  CAMPUS_CAPABILITIES,
  GRADUATE_HIRING_CATEGORIES,
  CAMPUS_CANDIDATE_MESSAGE,
  CAMPUS_NOTE
} from '../data/campusRecruitment';
import campusGraduatesImg from '../assets/campus/graduates-woman.jpg';

export default function CampusRecruitment() {
  return (
    <section
      id="campus-recruitment"
      className="section-pad bg-[#FFFFFF]"
      aria-labelledby="campus-heading"
    >
      <div className="site-container space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6" data-aos="fade-up">
            <div className="editorial-image-wrap rounded-2xl overflow-hidden aspect-[4/3] bg-[#E5DCCE]">
              <img
                src={campusGraduatesImg}
                alt="University graduates celebrating completion of studies before beginning professional careers"
                loading="lazy"
                width="960"
                height="640"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5" data-aos="fade-up" data-aos-delay="80">
            <SectionHeading
              eyebrow="Campus & Graduate Recruitment"
              title="Potential Begins Before Experience."
              description="Graduate recruitment creates opportunities for organisations to connect with early-career professionals and for students to understand emerging workplace requirements. LEO Talent demonstrates campus recruitment concepts that connect educational preparation with relevant professional opportunities."
              titleId="campus-heading"
            />

            <blockquote className="bg-[#E3EBE4] border-l-4 border-[#47685D] rounded-r-xl p-4 sm:p-5 m-0 font-editorial text-lg sm:text-xl text-[#30243B]">
              “{CAMPUS_CANDIDATE_MESSAGE}”
            </blockquote>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              {[
                ...CAMPUS_CAPABILITIES,
                'Entry-level technology recruitment',
                'Engineering graduate recruitment'
              ].map((cap) => (
                <div key={cap} className="flex items-start gap-2 text-sm text-[#26262B]">
                  <CheckCircle2
                    className="w-4 h-4 text-[#47685D] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{cap}</span>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Button href="#careers">Explore Graduate Opportunities</Button>
            </div>
          </div>
        </div>

        <div className="bg-[#F8F5EF] border border-[#DAD5DD] rounded-2xl p-5 sm:p-8 space-y-5">
          <div className="flex items-center gap-2.5">
            <GraduationCap className="w-5 h-5 text-[#47685D]" aria-hidden="true" />
            <h3 className="font-editorial text-2xl text-[#30243B] m-0">
              Graduate Hiring Categories (Illustrative)
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {GRADUATE_HIRING_CATEGORIES.map((item) => (
              <div
                key={item.category}
                className="bg-[#FFFFFF] border border-[#DAD5DD] rounded-xl p-4"
              >
                <p className="text-xs font-bold uppercase tracking-[0.1em] text-[#934631] m-0">
                  {item.category}
                </p>
                <p className="text-sm font-semibold text-[#30243B] mt-1.5 mb-0">
                  {item.roles}
                </p>
              </div>
            ))}
          </div>

          <DemoNotice message={CAMPUS_NOTE} tone="subtle" />
        </div>
      </div>
    </section>
  );
}
