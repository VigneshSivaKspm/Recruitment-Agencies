import React, { useState } from 'react';
import { FileText, CheckCircle2, Compass, Sparkles } from 'lucide-react';
import DemoNotice from './DemoNotice';

export default function CareerResourceTabs({ tabs }) {
  const [activeId, setActiveId] = useState(tabs[0].id);
  const activeTab = tabs.find((t) => t.id === activeId) || tabs[0];

  const handleKeyDown = (event, idx) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      setActiveId(tabs[(idx + 1) % tabs.length].id);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setActiveId(tabs[(idx - 1 + tabs.length) % tabs.length].id);
    }
  };

  return (
    <div className="bg-[#FFFFFF] border border-[#DAD5DD] rounded-2xl p-5 sm:p-8">
      <div
        role="tablist"
        aria-label="Interactive career preparation resources"
        className="flex flex-wrap gap-2 border-b border-[#DAD5DD] pb-4"
      >
        {tabs.map((tab, index) => {
          const isSelected = tab.id === activeTab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`career-tab-${tab.id}`}
              aria-selected={isSelected}
              aria-controls={`career-panel-${tab.id}`}
              onClick={() => setActiveId(tab.id)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className={`min-h-[44px] px-4 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                isSelected
                  ? 'bg-[#47685D] text-[#FFFFFF]'
                  : 'bg-[#F8F5EF] text-[#30243B] border border-[#DAD5DD] hover:bg-[#E3EBE4]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div
        id={`career-panel-${activeTab.id}`}
        role="tabpanel"
        aria-labelledby={`career-tab-${activeTab.id}`}
        className="pt-6"
      >
        <h3 className="type-feature text-[#30243B]">{activeTab.heading}</h3>
        <p className="type-body text-[#615F66] mt-2">{activeTab.intro}</p>

        {activeTab.sampleResume && (
          <div className="mt-6 space-y-4">
            <div className="bg-[#F8F5EF] border border-[#DAD5DD] rounded-xl p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#DAD5DD] pb-3.5">
                <div>
                  <h4 className="font-editorial text-xl text-[#30243B] m-0">
                    {activeTab.sampleResume.name}
                  </h4>
                  <p className="text-sm font-semibold text-[#47685D] m-0">
                    {activeTab.sampleResume.roleTitle}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#EDE7F1] text-xs font-semibold text-[#30243B]">
                  <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Sample Layout Only</span>
                </span>
              </div>
              <p className="text-xs text-[#615F66] m-0">
                Contact Placeholder: {activeTab.sampleResume.contactPlaceholder}
              </p>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#30243B] mb-1">
                  Professional Summary
                </p>
                <p className="text-sm text-[#26262B] m-0">{activeTab.sampleResume.summary}</p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#30243B] mb-1.5">
                  Relevant Skills
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {activeTab.sampleResume.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-md bg-[#FFFFFF] border border-[#DAD5DD] text-xs font-medium text-[#26262B]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#30243B] mb-1.5">
                  Employment Experience
                </p>
                {activeTab.sampleResume.experience.map((exp) => (
                  <div key={exp.role} className="space-y-1">
                    <p className="text-sm font-semibold text-[#30243B] m-0">
                      {exp.role}{' '}
                      <span className="font-normal text-[#615F66]">({exp.period})</span>
                    </p>
                    <ul className="list-disc pl-5 text-sm text-[#26262B] space-y-1 m-0">
                      {exp.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#DAD5DD]/70 text-sm">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#30243B] mb-1">
                    Education
                  </p>
                  <p className="text-[#26262B] m-0">{activeTab.sampleResume.education}</p>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#30243B] mb-1">
                    Project &amp; Achievements
                  </p>
                  <p className="text-[#26262B] m-0">
                    {activeTab.sampleResume.projects} {activeTab.sampleResume.achievements}
                  </p>
                </div>
              </div>
            </div>
            <DemoNotice
              message="Fictional résumé layout for educational reference only. Actual résumé uploads are not supported on this demonstration website."
              tone="sage"
            />
          </div>
        )}

        {activeTab.topics && (
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {activeTab.topics.map((topic) => (
              <div
                key={topic.title}
                className="bg-[#F8F5EF] border border-[#DAD5DD] rounded-xl p-4 flex items-start gap-3"
              >
                <CheckCircle2
                  className="w-4 h-4 text-[#47685D] mt-1 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <h4 className="text-sm font-bold text-[#30243B] m-0">{topic.title}</h4>
                  <p className="text-sm text-[#615F66] mt-1 mb-0">{topic.detail}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab.paths && (
          <div className="mt-6 space-y-3.5">
            {activeTab.paths.map((item) => (
              <div
                key={item.track}
                className="bg-[#F8F5EF] border border-[#DAD5DD] rounded-xl p-4 sm:p-5"
              >
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.08em] text-[#934631]">
                  <Compass className="w-4 h-4" aria-hidden="true" />
                  <span>{item.track}</span>
                </div>
                <p className="text-sm sm:text-base font-semibold text-[#30243B] mt-1.5 mb-1">
                  {item.progression}
                </p>
                <p className="text-sm text-[#615F66] m-0">{item.note}</p>
              </div>
            ))}
          </div>
        )}

        {activeTab.pillars && (
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {activeTab.pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="bg-[#F8F5EF] border border-[#DAD5DD] rounded-xl p-4 sm:p-5"
              >
                <div className="flex items-center gap-2 text-[#47685D] mb-1.5">
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                  <h4 className="text-sm font-bold text-[#30243B] m-0">{pillar.title}</h4>
                </div>
                <p className="text-sm text-[#615F66] m-0">{pillar.description}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
