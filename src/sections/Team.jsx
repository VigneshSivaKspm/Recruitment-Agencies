import React from 'react';
import SectionHeading from '../components/SectionHeading';
import DemoNotice from '../components/DemoNotice';
import { TEAM_PROFILES, TEAM_NOTICE } from '../data/team';

export default function Team() {
  return (
    <section id="team" className="section-pad bg-[#EDE7F1]/55" aria-labelledby="team-heading">
      <div className="site-container space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Professional Recruitment Consultants"
            title="The People Behind the Professional Connections."
            description="Illustrative consultant profiles representing the distinct advisory functions inside a human-centred talent acquisition practice."
            titleId="team-heading"
          />
          <DemoNotice
            message={`${TEAM_NOTICE} Portraits are illustrative stock imagery, not real named employees.`}
            tone="subtle"
            className="lg:max-w-md"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TEAM_PROFILES.map((member, idx) => (
            <article
              key={member.id}
              data-aos="fade-up"
              data-aos-delay={Math.min(idx * 50, 200)}
              className={`bg-[#FFFFFF] border border-[#DAD5DD] rounded-2xl overflow-hidden flex flex-col ${
                idx % 2 === 1 ? 'lg:translate-y-4' : ''
              }`}
            >
              <div className="editorial-image-wrap aspect-[4/4.3] bg-[#E5DCCE] relative">
                <img
                  src={member.image}
                  alt={member.imageAlt}
                  loading="lazy"
                  width="640"
                  height="690"
                  className="w-full h-full object-cover object-top"
                />
                <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-md bg-[#21192A]/80 text-[#F8F5EF] text-[11px] font-medium">
                  Illustrative Portrait
                </span>
              </div>
              <div className="p-5 sm:p-6">
                <p className="text-xs font-bold uppercase tracking-[0.1em] text-[#934631] m-0">
                  {member.role}
                </p>
                <h3 className="font-editorial text-2xl text-[#30243B] mt-1 mb-2 font-medium">
                  {member.name}
                </h3>
                <p className="text-sm text-[#615F66] m-0 leading-relaxed">{member.focus}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
