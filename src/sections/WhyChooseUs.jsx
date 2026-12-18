import React from 'react';
import {
  Compass,
  Building2,
  MessagesSquare,
  Users,
  Scale,
  Lock,
  Layers,
  HeartHandshake
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import workshopImg from '../assets/insights/training.jpg';

const DIFFERENTIATORS = [
  {
    code: '01',
    icon: Compass,
    title: 'Understanding Before Recruitment',
    description:
      'Begin with the role, responsibilities, business requirements and relevant professional capabilities.'
  },
  {
    code: '02',
    icon: Building2,
    title: 'Industry-Specific Awareness',
    description:
      'Consider the differences between technology, manufacturing, retail, healthcare and other recruitment categories.'
  },
  {
    code: '03',
    icon: MessagesSquare,
    title: 'Clear Candidate Communication',
    description:
      'Present a recruitment experience that prioritises understandable role information and professional expectations.'
  },
  {
    code: '04',
    icon: Users,
    title: 'Structured Employer Collaboration',
    description:
      'Demonstrate meaningful coordination around recruitment requirements and hiring priorities.'
  },
  {
    code: '05',
    icon: Scale,
    title: 'Fair & Job-Relevant Evaluation',
    description:
      'Focus recruitment assessment concepts on relevant capabilities, qualifications and professional experience.'
  },
  {
    code: '06',
    icon: Lock,
    title: 'Responsible Information Handling',
    description:
      'Respect candidate confidentiality and avoid unnecessary personal information collection.'
  },
  {
    code: '07',
    icon: Layers,
    title: 'Flexible Workforce Solutions',
    description:
      'Present permanent recruitment, contract staffing, leadership recruitment and ongoing support concepts.'
  },
  {
    code: '08',
    icon: HeartHandshake,
    title: 'Long-Term Professional Relationships',
    description:
      'Recognise the importance of professional communication beyond the initial recruitment interaction.'
  }
];

export default function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      className="section-pad bg-[#FFFFFF]"
      aria-labelledby="why-choose-heading"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Editorial Anchor */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6" data-aos="fade-up">
            <SectionHeading
              eyebrow="Why Choose LEO Talent"
              title="Recruitment With a Human Perspective."
              description="Our approach treats hiring as a long-term human commitment—prioritising clarity, job relevance and respectful communication at every touchpoint."
              titleId="why-choose-heading"
            />
            <div className="editorial-image-wrap rounded-2xl overflow-hidden aspect-[4/3] bg-[#E5DCCE]">
              <img
                src={workshopImg}
                alt="Professionals collaborating over notebooks and project plans in a sunlit workspace"
                loading="lazy"
                width="900"
                height="675"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right Editorial Differentiator List */}
          <div className="lg:col-span-7 divide-y divide-[#DAD5DD] border-t border-b border-[#DAD5DD]">
            {DIFFERENTIATORS.map(({ code, icon: Icon, title, description }, idx) => (
              <div
                key={code}
                data-aos="fade-up"
                data-aos-delay={Math.min(idx * 35, 200)}
                className="py-6 sm:py-7 flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-6"
              >
                <div className="flex items-center gap-3 shrink-0 sm:w-28">
                  <span className="font-editorial text-2xl text-[#934631] font-medium">
                    {code}
                  </span>
                  <div className="w-9 h-9 rounded-lg bg-[#EDE7F1] text-[#30243B] flex items-center justify-center">
                    <Icon className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                </div>
                <div>
                  <h3 className="font-editorial text-2xl text-[#30243B] font-medium m-0">
                    {title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#615F66] mt-1.5 mb-0 leading-relaxed">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
