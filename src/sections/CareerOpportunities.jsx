import React, { useMemo, useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import DemoNotice from '../components/DemoNotice';
import JobFilters from '../components/JobFilters';
import JobCard from '../components/JobCard';
import JobDetails from '../components/JobDetails';
import { JOBS_DATA, JOBS_NOTICE, SALARY_NOTE } from '../data/jobs';

const INITIAL_FILTERS = {
  keyword: '',
  industry: 'All',
  location: 'All',
  employmentType: 'All',
  experienceBand: 'All'
};

export default function CareerOpportunities({ selectedJob, onSelectJob }) {
  const [filters, setFilters] = useState(INITIAL_FILTERS);

  const filterOptions = useMemo(() => {
    const unique = (key) => [...new Set(JOBS_DATA.map((j) => j[key]))].sort();
    return {
      industries: unique('industry'),
      locations: unique('location'),
      employmentTypes: unique('employmentType'),
      experienceBands: ['Entry level', 'Junior', 'Mid-level']
    };
  }, []);

  const filteredJobs = useMemo(() => {
    const kw = filters.keyword.trim().toLowerCase();
    return JOBS_DATA.filter((job) => {
      if (filters.industry !== 'All' && job.industry !== filters.industry) return false;
      if (filters.location !== 'All' && job.location !== filters.location) return false;
      if (filters.employmentType !== 'All' && job.employmentType !== filters.employmentType) {
        return false;
      }
      if (filters.experienceBand !== 'All' && job.experienceBand !== filters.experienceBand) {
        return false;
      }
      if (kw) {
        const haystack = [
          job.title,
          job.industry,
          job.location,
          job.shortDescription,
          ...job.skills
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(kw)) return false;
      }
      return true;
    });
  }, [filters]);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <section id="careers" className="section-pad bg-[#F8F5EF]" aria-labelledby="careers-heading">
      <div className="site-container space-y-8">
        <SectionHeading
          eyebrow="Illustrative Opportunities"
          title="Find a Role That Matches Your Ambition."
          description="Explore a selection of illustrative career opportunities across technology, business operations, manufacturing, marketing and professional services."
          titleId="careers-heading"
        />

        <DemoNotice message={JOBS_NOTICE} tone="warm" />

        <JobFilters
          filters={filters}
          onFilterChange={handleFilterChange}
          onReset={() => setFilters(INITIAL_FILTERS)}
          options={filterOptions}
          resultCount={filteredJobs.length}
          totalCount={JOBS_DATA.length}
        />

        {filteredJobs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {filteredJobs.map((job) => (
              <JobCard key={job.id} job={job} onSelect={onSelectJob} />
            ))}
          </div>
        ) : (
          <div className="bg-[#FFFFFF] border border-[#DAD5DD] rounded-2xl p-8 text-center">
            <p className="font-editorial text-2xl text-[#30243B] m-0">
              No sample opportunities match your current filter selection.
            </p>
            <p className="text-sm text-[#615F66] mt-2 mb-5">
              Adjust your search keyword or reset the filters to explore all illustrative roles.
            </p>
            <button
              type="button"
              onClick={() => setFilters(INITIAL_FILTERS)}
              className="btn-secondary-editorial"
            >
              Show All Sample Roles
            </button>
          </div>
        )}

        <p className="text-xs text-[#615F66] text-center max-w-3xl mx-auto pt-2 m-0">
          {SALARY_NOTE}
        </p>
      </div>

      <JobDetails job={selectedJob} onClose={() => onSelectJob(null)} />
    </section>
  );
}
