import React from 'react';
import { Building2, MessagesSquare, Target, ShieldCheck } from 'lucide-react';

const CAPABILITIES = [
  {
    icon: Building2,
    title: 'Industry-Focused Recruitment',
    description: 'Understand different business and workforce requirements'
  },
  {
    icon: MessagesSquare,
    title: 'Professional Candidate Communication',
    description: 'Present clear expectations throughout the recruitment journey'
  },
  {
    icon: Target,
    title: 'Employer-Centred Hiring Support',
    description: 'Explore recruitment solutions around organisational needs'
  },
  {
    icon: ShieldCheck,
    title: 'Responsible Recruitment',
    description: 'Consider fairness, privacy and job-relevant capabilities'
  }
];

export default function CapabilityStrip() {
  return (
    <section
      aria-label="Recruitment capability indicators"
      className="bg-[#FFFFFF] border-y border-[#DAD5DD] py-10 sm:py-12"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-[#DAD5DD]">
          {CAPABILITIES.map(({ icon: Icon, title, description }, idx) => (
            <div
              key={title}
              data-aos="fade-up"
              data-aos-delay={idx * 60}
              className="lg:px-6 first:lg:pl-0 last:lg:pr-0 flex items-start gap-3.5"
            >
              <div className="w-10 h-10 rounded-lg bg-[#EDE7F1] text-[#30243B] flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5" strokeWidth={1.65} aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-sm sm:text-base font-bold text-[#30243B] m-0 leading-snug">
                  {title}
                </h2>
                <p className="text-xs sm:text-sm text-[#615F66] mt-1 mb-0 leading-relaxed">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
