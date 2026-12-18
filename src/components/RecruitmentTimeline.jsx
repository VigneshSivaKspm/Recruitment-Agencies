import React from 'react';
import ConnectionPath from './ConnectionPath';

export default function RecruitmentTimeline({ items, variant = 'employer' }) {
  const isCandidate = variant === 'candidate';

  return (
    <div className="relative">
      <div className="hidden lg:block mb-6">
        <ConnectionPath variant="horizontal" />
      </div>

      <ol
        className={`grid grid-cols-1 sm:grid-cols-2 ${
          items.length === 8 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
        } gap-4 sm:gap-6 list-none p-0 m-0`}
      >
        {items.map((item, idx) => {
          const number = item.stage || item.step;
          return (
            <li
              key={item.title}
              data-aos="fade-up"
              data-aos-delay={Math.min(idx * 40, 240)}
              className={`relative rounded-2xl p-5 sm:p-6 border flex flex-col justify-between ${
                isCandidate
                  ? 'bg-[#FFFFFF] border-[#DAD5DD]'
                  : 'bg-[#F8F5EF] border-[#DAD5DD]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span
                    className={`inline-flex items-center justify-center px-3 py-1 rounded-md text-xs font-bold tracking-[0.1em] ${
                      isCandidate
                        ? 'bg-[#EDE7F1] text-[#30243B]'
                        : 'bg-[#30243B] text-[#FFFFFF]'
                    }`}
                  >
                    {isCandidate ? `Step ${number}` : `Stage ${number}`}
                  </span>
                  {idx < items.length - 1 && (
                    <span
                      className="text-xs font-semibold text-[#47685D] hidden sm:inline"
                      aria-hidden="true"
                    >
                      →
                    </span>
                  )}
                </div>
                <h3 className="font-editorial text-xl sm:text-2xl text-[#30243B] font-medium">
                  {item.title}
                </h3>
                <p className="text-sm text-[#615F66] mt-2.5 leading-relaxed mb-0">
                  {item.description}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
