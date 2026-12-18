export const EMPLOYER_SOLUTION_CATEGORIES = [
  {
    id: 'startup-hiring',
    title: 'Startup Hiring',
    description:
      'Explore recruitment concepts for businesses building their initial teams and defining new roles.'
  },
  {
    id: 'business-expansion-hiring',
    title: 'Business Expansion Hiring',
    description:
      'Present workforce growth concepts for organisations introducing new services, locations or departments.'
  },
  {
    id: 'specialised-professional-recruitment',
    title: 'Specialised Professional Recruitment',
    description:
      'Explore recruitment approaches for positions requiring specific technical or professional capabilities.'
  },
  {
    id: 'replacement-hiring',
    title: 'Replacement Hiring',
    description:
      'Present recruitment coordination concepts for organisations seeking to fill existing roles.'
  },
  {
    id: 'project-based-hiring',
    title: 'Project-Based Hiring',
    description:
      'Explore defined-duration staffing models around project requirements.'
  },
  {
    id: 'seasonal-workforce-planning',
    title: 'Seasonal Workforce Planning',
    description:
      'Present workforce coordination concepts for changing operational demands.'
  },
  {
    id: 'leadership-hiring',
    title: 'Leadership Hiring',
    description:
      'Explore confidential and structured recruitment concepts for strategic management positions.'
  },
  {
    id: 'multi-location-recruitment',
    title: 'Multi-Location Recruitment',
    description:
      'Present recruitment coordination concepts for organisations operating across different locations.'
  }
];

export const HIRING_SELECTOR_OPTIONS = {
  organisationTypes: [
    'Startup',
    'Small business',
    'Medium-sized business',
    'Enterprise',
    'Industrial organisation',
    'Professional service business'
  ],
  hiringRequirements: [
    'Single vacancy',
    'Multiple vacancies',
    'Bulk hiring',
    'Leadership position',
    'Temporary staffing',
    'Specialised recruitment'
  ],
  experienceLevels: [
    'Entry level',
    'Junior professional',
    'Mid-level professional',
    'Senior professional',
    'Leadership'
  ]
};

export const HIRING_GUIDANCE_NOTICE =
  'Demonstration hiring guidance only. Actual recruitment requirements need individual assessment.';

export function getHiringGuidancePreview(orgType, requirement, level) {
  const recommendedServiceByRequirement = {
    'Single vacancy': {
      primary: 'Permanent Recruitment & Role Definition',
      secondary: 'Structured Interview Coordination',
      approach:
        'Clarifies job responsibilities, core role criteria and day-to-day collaboration expectations before sourcing begins.'
    },
    'Multiple vacancies': {
      primary: 'Coordinated Multi-Role Recruitment',
      secondary: 'Dedicated Recruitment Support',
      approach:
        'Organises parallel role scorecards, consistent interview stages and consolidated communication across hiring managers.'
    },
    'Bulk hiring': {
      primary: 'Bulk & Volume Hiring Coordination',
      secondary: 'Campus & Entry-Level Programmes',
      approach:
        'Structures batch scheduling, clear eligibility criteria and transparent candidate orientation sessions.'
    },
    'Leadership position': {
      primary: 'Executive Search & Confidential Brief',
      secondary: 'Transition & Onboarding Support Concepts',
      approach:
        'Prioritises confidential communication, strategic context alignment and multi-stakeholder leadership evaluation.'
    },
    'Temporary staffing': {
      primary: 'Temporary & Contract Staffing',
      secondary: 'Seasonal Workforce Planning',
      approach:
        'Aligns defined-duration work arrangements, shift or project milestones and clear engagement expectations.'
    },
    'Specialised recruitment': {
      primary: 'Specialised Professional & Technical Recruitment',
      secondary: 'HR Consulting & Role Architecture',
      approach:
        'Focuses on domain-specific capability mapping, practical skill evaluation and realistic role positioning.'
    }
  };

  const base =
    recommendedServiceByRequirement[requirement] || recommendedServiceByRequirement['Single vacancy'];

  return {
    summaryHeading: `${base.primary} for a ${orgType}`,
    recommendedCategory: base.primary,
    supportingCategory: base.secondary,
    focusSummary: `${base.approach} Tailored conceptually for ${level.toLowerCase()} expectations within a ${orgType.toLowerCase()} environment.`,
    considerations: [
      `Define clear, job-relevant competencies suited to ${level.toLowerCase()} responsibilities.`,
      `Align interview communication across stakeholders typical of a ${orgType.toLowerCase()}.`,
      'Present transparent working conditions, reporting structure and onboarding expectations.'
    ]
  };
}
