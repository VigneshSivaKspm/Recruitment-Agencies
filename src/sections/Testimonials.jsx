import React from 'react';
import { Quote } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import DemoNotice from '../components/DemoNotice';
import {
  EMPLOYER_TESTIMONIALS,
  CANDIDATE_TESTIMONIALS,
  TESTIMONIALS_NOTICE
} from '../data/testimonials';

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="section-pad bg-[#FFFFFF]"
      aria-labelledby="testimonials-heading"
    >
      <div className="site-container space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Employer & Candidate Perspectives"
            title="Professional Relationships That Begin With Understanding."
            titleId="testimonials-heading"
          />
          <DemoNotice
            message={TESTIMONIALS_NOTICE}
            tone="warm"
            className="lg:max-w-md"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Employer Perspectives */}
          <div className="bg-[#EDE7F1]/60 border border-[#DAD5DD] rounded-2xl p-6 sm:p-8 space-y-6">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#30243B] m-0">
              Employer Perspectives (Fictional Examples)
            </p>
            <div className="space-y-5">
              {EMPLOYER_TESTIMONIALS.map((item) => (
                <blockquote
                  key={item.id}
                  data-aos="fade-up"
                  className="bg-[#FFFFFF] border border-[#DAD5DD] rounded-xl p-5 sm:p-6 m-0 space-y-4"
                >
                  <Quote className="w-5 h-5 text-[#934631]" aria-hidden="true" />
                  <p className="font-editorial text-lg sm:text-xl text-[#30243B] leading-relaxed m-0">
                    “{item.quote}”
                  </p>
                  <footer className="text-sm text-[#615F66] border-t border-[#DAD5DD]/70 pt-3">
                    <span className="font-semibold text-[#30243B]">{item.author}</span>,{' '}
                    <span>{item.role}</span>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>

          {/* Candidate Perspectives */}
          <div className="bg-[#E3EBE4]/70 border border-[#47685D]/20 rounded-2xl p-6 sm:p-8 space-y-6">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#355348] m-0">
              Candidate Perspectives (Fictional Examples)
            </p>
            <div className="space-y-5">
              {CANDIDATE_TESTIMONIALS.map((item) => (
                <blockquote
                  key={item.id}
                  data-aos="fade-up"
                  className="bg-[#FFFFFF] border border-[#DAD5DD] rounded-xl p-5 sm:p-6 m-0 space-y-4"
                >
                  <Quote className="w-5 h-5 text-[#47685D]" aria-hidden="true" />
                  <p className="font-editorial text-lg sm:text-xl text-[#30243B] leading-relaxed m-0">
                    “{item.quote}”
                  </p>
                  <footer className="text-sm text-[#615F66] border-t border-[#DAD5DD]/70 pt-3">
                    <span className="font-semibold text-[#30243B]">{item.author}</span>,{' '}
                    <span>{item.role}</span>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
