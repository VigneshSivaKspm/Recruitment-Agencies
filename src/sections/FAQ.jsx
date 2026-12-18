import React, { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import FAQAccordion from '../components/FAQAccordion';
import { EMPLOYER_FAQS, CANDIDATE_FAQS } from '../data/faqs';

export default function FAQ() {
  const [tab, setTab] = useState('employers');

  return (
    <section id="faq" className="section-pad bg-[#F8F5EF]" aria-labelledby="faq-heading">
      <div className="site-container max-w-4xl space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Frequently Asked Questions"
            title="Recruitment Questions. Clear and Honest Answers."
            titleId="faq-heading"
          />

          <div
            role="tablist"
            aria-label="Frequently asked question categories"
            className="inline-flex bg-[#FFFFFF] border border-[#DAD5DD] rounded-xl p-1 shrink-0 self-start"
          >
            <button
              type="button"
              role="tab"
              id="faq-tab-employers"
              aria-selected={tab === 'employers'}
              aria-controls="faq-panel-employers"
              onClick={() => setTab('employers')}
              className={`min-h-[44px] px-4 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                tab === 'employers'
                  ? 'bg-[#30243B] text-[#FFFFFF]'
                  : 'text-[#30243B] hover:bg-[#EDE7F1]'
              }`}
            >
              For Employers
            </button>
            <button
              type="button"
              role="tab"
              id="faq-tab-candidates"
              aria-selected={tab === 'candidates'}
              aria-controls="faq-panel-candidates"
              onClick={() => setTab('candidates')}
              className={`min-h-[44px] px-4 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                tab === 'candidates'
                  ? 'bg-[#47685D] text-[#FFFFFF]'
                  : 'text-[#30243B] hover:bg-[#E3EBE4]'
              }`}
            >
              For Candidates
            </button>
          </div>
        </div>

        <div
          id={tab === 'employers' ? 'faq-panel-employers' : 'faq-panel-candidates'}
          role="tabpanel"
          aria-labelledby={tab === 'employers' ? 'faq-tab-employers' : 'faq-tab-candidates'}
        >
          <FAQAccordion
            items={tab === 'employers' ? EMPLOYER_FAQS : CANDIDATE_FAQS}
            prefix={tab}
          />
        </div>
      </div>
    </section>
  );
}
