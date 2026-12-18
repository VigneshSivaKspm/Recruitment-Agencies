export const ANALYTICS_NOTICE =
  'Fictional recruitment dataset — not actual placement results.';

export const RECRUITMENT_FUNNEL_STAGES = [
  {
    stage: 'Applications Reviewed',
    count: 400,
    percentageOfStart: 100,
    note: 'Illustrative total expressions of interest reviewed against job-relevant role criteria.'
  },
  {
    stage: 'Candidates Meeting Initial Role Criteria',
    count: 160,
    percentageOfStart: 40,
    note: 'Candidates whose documented skills and background aligned with core role requirements.'
  },
  {
    stage: 'Interviews Coordinated',
    count: 80,
    percentageOfStart: 20,
    note: 'Structured conversation stages coordinated with hiring teams.'
  },
  {
    stage: 'Illustrative Offers Extended',
    count: 20,
    percentageOfStart: 5,
    note: 'Sample formal employment offers issued by fictional hiring organisations.'
  },
  {
    stage: 'Illustrative Offers Accepted',
    count: 16,
    percentageOfStart: 4,
    note: 'Sample appointments confirmed through mutual agreement on terms.'
  }
];

export const ILLUSTRATIVE_METRICS = [
  {
    label: 'Application-to-Interview Rate',
    value: '20%',
    formula: '80 interviews coordinated ÷ 400 applications reviewed',
    definition:
      'Share of reviewed applications progressing to structured interview conversations in this fictional sample.'
  },
  {
    label: 'Interview-to-Offer Rate',
    value: '25%',
    formula: '20 illustrative offers extended ÷ 80 interviews coordinated',
    definition:
      'Proportion of coordinated interview loops resulting in an illustrative employment offer.'
  },
  {
    label: 'Offer Acceptance Rate',
    value: '80%',
    formula: '16 illustrative offers accepted ÷ 20 illustrative offers extended',
    definition:
      'Percentage of illustrative offers accepted when role clarity and expectations aligned.'
  }
];

export const REPORT_MODULES = [
  {
    title: 'Vacancy Overview',
    summary: 'Example role categories and illustrative hiring requirements organised by department.'
  },
  {
    title: 'Recruitment Stage Overview',
    summary: 'A transparent visual representation of fictional recruitment stages from review to acceptance.'
  },
  {
    title: 'Interview Coordination',
    summary: 'Sample interview activity categories covering technical, functional and leadership conversations.'
  },
  {
    title: 'Hiring Progress',
    summary: 'Illustrative recruitment process status information structured for clear stakeholder visibility.'
  },
  {
    title: 'Recruitment Communication',
    summary: 'Examples of timely, respectful employer and candidate communication checkpoints.'
  }
];
