import React from 'react';
import { ShieldAlert, CheckCircle2 } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import RecruitmentTimeline from '../components/RecruitmentTimeline';
import { CANDIDATE_JOURNEY_STEPS, CANDIDATE_TRUST_NOTICE } from '../data/candidateJourney';
import candidateJourneyImg from '../assets/recruitment/service-permanent.webp';

export default function CandidateJourney() {
  return (
    <section
      id="candidate-journey"
      className="section-pad bg-[#EDE7F1]"
      aria-labelledby="candidate-journey-heading"
    >
      <div className="site-container space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Candidate Recruitment Journey"
              title="Know What to Expect at Every Step."
              description="Transparent recruitment stages help candidates prepare honestly, ask informed questions and evaluate employment terms with clarity."
              titleId="candidate-journey-heading"
            />
          </div>
          <div className="lg:col-span-5" data-aos="fade-up">
            <div className="editorial-image-wrap rounded-2xl overflow-hidden aspect-[16/10] bg-[#E5DCCE]">
              <img
                src={candidateJourneyImg}
                alt="Professionals collaborating in a calm, contemporary studio environment"
                loading="lazy"
                width="1000"
                height="625"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <RecruitmentTimeline items={CANDIDATE_JOURNEY_STEPS} variant="candidate" />

        <div
          className="bg-[#FFFFFF] border border-[#30243B]/20 rounded-2xl p-6 sm:p-8"
          data-aos="fade-up"
        >
          <div className="flex items-start gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-[#EDE7F1] text-[#934631] flex items-center justify-center shrink-0">
              <ShieldAlert className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#934631] m-0">
                Candidate Trust Notice
              </p>
              <h3 className="font-editorial text-2xl text-[#30243B] mt-1 mb-0 font-medium">
                General Candidate Awareness &amp; Safety Guidance
              </h3>
            </div>
          </div>

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 list-none p-0 m-0">
            {CANDIDATE_TRUST_NOTICE.map((notice) => (
              <li key={notice} className="flex items-start gap-2.5 text-sm text-[#26262B]">
                <CheckCircle2
                  className="w-4 h-4 text-[#47685D] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <span>{notice}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
