import React from 'react';

export function ConnectionPath({ variant = 'hero', className = '' }) {
  if (variant === 'horizontal') {
    return (
      <svg
        viewBox="0 0 800 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`w-full h-auto pointer-events-none select-none ${className}`}
        aria-hidden="true"
      >
        <path
          d="M12 22 C 140 6, 260 38, 400 22 C 540 6, 660 38, 788 22"
          stroke="#47685D"
          strokeOpacity="0.35"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        <circle cx="12" cy="22" r="4" fill="#B7634D" />
        <circle cx="400" cy="22" r="5" fill="#30243B" />
        <circle cx="788" cy="22" r="4" fill="#47685D" />
      </svg>
    );
  }

  if (variant === 'footer') {
    return (
      <svg
        viewBox="0 0 1200 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`w-full h-auto pointer-events-none select-none ${className}`}
        aria-hidden="true"
      >
        <path
          d="M0 58 C 260 12, 460 72, 740 34 C 940 8, 1080 56, 1200 26"
          stroke="#C9BCD1"
          strokeOpacity="0.18"
          strokeWidth="1.25"
        />
        <circle cx="380" cy="48" r="3.5" fill="#47685D" />
        <circle cx="840" cy="28" r="3.5" fill="#B7634D" fillOpacity="0.7" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 560 360"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M24 310 C 120 290, 175 180, 280 175 C 385 170, 420 75, 534 44"
        stroke="#47685D"
        strokeOpacity="0.28"
        strokeWidth="1.5"
      />
      <path
        d="M50 335 C 180 250, 230 130, 360 125 C 440 122, 490 95, 540 70"
        stroke="#B7634D"
        strokeOpacity="0.24"
        strokeWidth="1.25"
        strokeDasharray="5 5"
      />
      <circle cx="152" cy="222" r="4.5" fill="#47685D" fillOpacity="0.6" />
      <circle cx="280" cy="175" r="5" fill="#30243B" fillOpacity="0.45" />
      <circle cx="412" cy="108" r="4" fill="#B7634D" fillOpacity="0.65" />
    </svg>
  );
}

export function RPOWorkflowIllustration({ className = '' }) {
  return (
    <div
      className={`w-full h-full min-h-[280px] bg-[#EDE7F1] border border-[#DAD5DD] rounded-2xl p-6 sm:p-8 flex flex-col justify-between ${className}`}
      role="img"
      aria-label="Diagram showing six connected recruitment process stages: Role Brief, Sourcing, Evaluation, Interview Coordination, Progress Reporting, and Workflow Alignment"
    >
      <div className="flex items-center justify-between border-b border-[#DAD5DD] pb-4">
        <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#30243B]">
          Illustrative RPO Workflow Diagram
        </span>
        <span className="text-xs font-medium text-[#615F66]">Modular Support View</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
        {[
          { num: '01', label: 'Requirement Intake', detail: 'Role scorecards & hiring scope' },
          { num: '02', label: 'Channel Sourcing', detail: 'Job-relevant outreach planning' },
          { num: '03', label: 'Screening Coordination', detail: 'Consistent criteria review' },
          { num: '04', label: 'Interview Scheduling', detail: 'Clear candidate communication' },
          { num: '05', label: 'Progress Visibility', detail: 'Structured pipeline summaries' },
          { num: '06', label: 'Workflow Refinement', detail: 'Continuous hiring feedback' }
        ].map((node) => (
          <div
            key={node.num}
            className="bg-[#FFFFFF] border border-[#DAD5DD] rounded-xl p-4 flex items-start gap-3"
          >
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-[#30243B] text-[#FFFFFF] text-xs font-semibold shrink-0">
              {node.num}
            </span>
            <div>
              <p className="text-sm font-semibold text-[#30243B] leading-snug">{node.label}</p>
              <p className="text-xs text-[#615F66] mt-0.5">{node.detail}</p>
            </div>
          </div>
        ))}
      </div>
      <p className="text-xs text-[#615F66] border-t border-[#DAD5DD] pt-3">
        Original schematic illustration demonstrating modular recruitment workflow coordination.
      </p>
    </div>
  );
}

export default ConnectionPath;
