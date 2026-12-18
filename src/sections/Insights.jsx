import React, { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import ArticlePreview from '../components/ArticlePreview';
import ArticleDetails from '../components/ArticleDetails';
import { INSIGHTS_ARTICLES } from '../data/articles';

const AUDIENCE_TABS = ['All', 'Employers', 'Candidates'];

export default function Insights() {
  const [audienceFilter, setAudienceFilter] = useState('All');
  const [selectedArticle, setSelectedArticle] = useState(null);

  const visibleArticles =
    audienceFilter === 'All'
      ? INSIGHTS_ARTICLES
      : INSIGHTS_ARTICLES.filter((a) => a.audience === audienceFilter);

  return (
    <section
      id="insights"
      className="section-pad bg-[#F8F5EF]"
      aria-labelledby="insights-heading"
    >
      <div className="site-container space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Recruitment & Career Insights"
            title="Knowledge for Better Hiring and Stronger Careers."
            description="Editorial perspectives organised for hiring teams and job seekers—stored locally for demonstration."
            titleId="insights-heading"
          />

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter insights by audience"
          >
            {AUDIENCE_TABS.map((tab) => {
              const isSelected = audienceFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setAudienceFilter(tab)}
                  className={`min-h-[44px] px-4 rounded-lg text-sm font-semibold border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#30243B] text-[#FFFFFF] border-[#30243B]'
                      : 'bg-[#FFFFFF] text-[#30243B] border-[#DAD5DD] hover:bg-[#EDE7F1]'
                  }`}
                >
                  {tab === 'All' ? 'All Insights' : `For ${tab}`}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {visibleArticles.map((article, index) => (
            <ArticlePreview
              key={article.id}
              article={article}
              index={index}
              onSelect={setSelectedArticle}
            />
          ))}
        </div>
      </div>

      <ArticleDetails article={selectedArticle} onClose={() => setSelectedArticle(null)} />
    </section>
  );
}
