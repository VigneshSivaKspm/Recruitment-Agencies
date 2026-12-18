import React from 'react';
import { Search, RotateCcw } from 'lucide-react';

export default function JobFilters({
  filters,
  onFilterChange,
  onReset,
  options,
  resultCount,
  totalCount
}) {
  const hasActiveFilters =
    filters.keyword.trim() !== '' ||
    filters.industry !== 'All' ||
    filters.location !== 'All' ||
    filters.employmentType !== 'All' ||
    filters.experienceBand !== 'All';

  return (
    <div
      className="bg-[#FFFFFF] border border-[#DAD5DD] rounded-2xl p-5 sm:p-6 shadow-[0_10px_28px_-22px_rgba(48,36,59,0.2)]"
      aria-label="Filter sample career opportunities"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
        <div className="sm:col-span-2 lg:col-span-1">
          <label htmlFor="job-search-keyword" className="block text-xs font-semibold text-[#30243B] mb-1.5">
            Keyword Search
          </label>
          <div className="relative">
            <Search
              className="w-4 h-4 text-[#615F66] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <input
              id="job-search-keyword"
              type="search"
              value={filters.keyword}
              onChange={(e) => onFilterChange('keyword', e.target.value)}
              placeholder="Role or skill..."
              className="job-filter-control w-full pl-9 pr-3 text-sm"
            />
          </div>
        </div>

        <div>
          <label htmlFor="job-filter-industry" className="block text-xs font-semibold text-[#30243B] mb-1.5">
            Industry
          </label>
          <select
            id="job-filter-industry"
            value={filters.industry}
            onChange={(e) => onFilterChange('industry', e.target.value)}
            className="job-filter-control w-full px-3 text-sm cursor-pointer"
          >
            <option value="All">All industries</option>
            {options.industries.map((ind) => (
              <option key={ind} value={ind}>
                {ind}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="job-filter-location" className="block text-xs font-semibold text-[#30243B] mb-1.5">
            Location
          </label>
          <select
            id="job-filter-location"
            value={filters.location}
            onChange={(e) => onFilterChange('location', e.target.value)}
            className="job-filter-control w-full px-3 text-sm cursor-pointer"
          >
            <option value="All">All locations</option>
            {options.locations.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="job-filter-type" className="block text-xs font-semibold text-[#30243B] mb-1.5">
            Employment Type
          </label>
          <select
            id="job-filter-type"
            value={filters.employmentType}
            onChange={(e) => onFilterChange('employmentType', e.target.value)}
            className="job-filter-control w-full px-3 text-sm cursor-pointer"
          >
            <option value="All">All types</option>
            {options.employmentTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="job-filter-exp" className="block text-xs font-semibold text-[#30243B] mb-1.5">
            Experience Level
          </label>
          <select
            id="job-filter-exp"
            value={filters.experienceBand}
            onChange={(e) => onFilterChange('experienceBand', e.target.value)}
            className="job-filter-control w-full px-3 text-sm cursor-pointer"
          >
            <option value="All">All levels</option>
            {options.experienceBands.map((band) => (
              <option key={band} value={band}>
                {band}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-4 pt-3.5 border-t border-[#DAD5DD]/70 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-[#615F66]">
        <p aria-live="polite" className="m-0">
          Showing <span className="font-semibold text-[#30243B]">{resultCount}</span> of{' '}
          <span className="font-semibold text-[#30243B]">{totalCount}</span> sample roles
        </p>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#934631] hover:text-[#30243B] min-h-[36px] px-2.5 rounded-md hover:bg-[#EDE7F1]/70 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset filters</span>
          </button>
        )}
      </div>
    </div>
  );
}
