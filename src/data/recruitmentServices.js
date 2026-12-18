import servicePermanentImg from '../assets/recruitment/service-permanent.webp';
import serviceContractImg from '../assets/recruitment/service-contract.jpg';
import serviceItImg from '../assets/recruitment/service-it.webp';
import serviceNonItImg from '../assets/recruitment/service-non-it.webp';
import executiveBoardroomImg from '../assets/executive-search/executive-boardroom.webp';
import serviceBulkImg from '../assets/recruitment/service-bulk.webp';
import campusGraduatesImg from '../assets/campus/graduates-men.jpg';
import serviceIndustrialImg from '../assets/recruitment/service-industrial.webp';
import serviceHrImg from '../assets/recruitment/service-hr.jpg';
import candidatePrepImg from '../assets/candidates/candidate-prep.webp';
import corporateServicesImg from '../assets/industries/corporate-services.webp';

export const RECRUITMENT_SERVICES = [
  {
    id: 'permanent-recruitment',
    code: '01',
    title: 'Permanent Recruitment',
    categoryLabel: 'Long-Term Hiring',
    description:
      'Present recruitment solutions for organisations seeking professionals for long-term employment opportunities.',
    detailHeading: 'Core Recruitment Capabilities',
    items: [
      'Requirement analysis',
      'Role definition',
      'Candidate sourcing concepts',
      'Job-related screening processes',
      'Interview coordination',
      'Employment offer coordination',
      'Onboarding support concepts'
    ],
    ctaLabel: 'Explore Permanent Recruitment',
    ctaHref: '#employers',
    image: servicePermanentImg,
    imageAlt: 'Recruitment consultant and hiring manager reviewing permanent role requirements together'
  },
  {
    id: 'temporary-contract-staffing',
    code: '02',
    title: 'Temporary & Contract Staffing',
    categoryLabel: 'Flexible Workforce',
    description:
      'Explore staffing models designed around project-based, seasonal and defined-duration workforce requirements.',
    detailHeading: 'Staffing Capabilities',
    items: [
      'Contract staffing',
      'Project-based staffing',
      'Seasonal staffing',
      'Temporary workforce planning',
      'Workforce coordination',
      'Staffing lifecycle support concepts'
    ],
    ctaLabel: 'Explore Staffing Solutions',
    ctaHref: '#employers',
    image: serviceContractImg,
    imageAlt: 'Operations specialists coordinating defined-duration workforce logistics on site'
  },
  {
    id: 'it-technology-recruitment',
    code: '03',
    title: 'IT & Technology Recruitment',
    categoryLabel: 'Digital & Engineering',
    description:
      'Present recruitment concepts for software development, digital product development, information technology and engineering teams.',
    detailHeading: 'Illustrative Hiring Categories',
    items: [
      'Software developers',
      'Frontend developers',
      'Backend developers',
      'Mobile application developers',
      'AI and ML professionals',
      'Data analysts',
      'DevOps professionals',
      'Software testing professionals',
      'UI/UX designers',
      'Technical support professionals'
    ],
    ctaLabel: 'Explore Technology Recruitment',
    ctaHref: '#careers',
    image: serviceItImg,
    imageAlt: 'Software engineering team collaborating across workstations in a technology studio'
  },
  {
    id: 'non-it-recruitment',
    code: '04',
    title: 'Non-IT Recruitment',
    categoryLabel: 'Commercial & Operations',
    description:
      'Showcase recruitment capabilities across administrative, operational, commercial and professional business functions.',
    detailHeading: 'Illustrative Hiring Categories',
    items: [
      'Sales professionals',
      'Marketing executives',
      'Human resources professionals',
      'Finance professionals',
      'Administrative professionals',
      'Customer service teams',
      'Operations professionals',
      'Business development professionals'
    ],
    ctaLabel: 'Explore Non-IT Recruitment',
    ctaHref: '#careers',
    image: serviceNonItImg,
    imageAlt: 'Business and finance professionals collaborating over strategic plans at an oak table'
  },
  {
    id: 'executive-search',
    code: '05',
    title: 'Executive Search',
    categoryLabel: 'Leadership Hiring',
    description:
      'Explore structured recruitment concepts for senior management and strategic leadership positions.',
    detailHeading: 'Illustrative Leadership Categories',
    items: [
      'General managers',
      'Department heads',
      'Finance leaders',
      'Technology leaders',
      'Operations leaders',
      'Human resources leaders',
      'Senior sales professionals',
      'Business leadership roles'
    ],
    ctaLabel: 'Explore Executive Search',
    ctaHref: '#executive-search',
    image: executiveBoardroomImg,
    imageAlt: 'Contemporary executive boardroom prepared for confidential leadership discussions'
  },
  {
    id: 'bulk-volume-hiring',
    code: '06',
    title: 'Bulk & Volume Hiring',
    categoryLabel: 'Coordinated Scale',
    description:
      'Present coordinated recruitment concepts for organisations with multiple similar vacancies or large workforce requirements.',
    detailHeading: 'Volume Coordination Capabilities',
    items: [
      'Large-volume requirement planning',
      'Job-related candidate sourcing concepts',
      'Recruitment coordination',
      'Interview scheduling concepts',
      'Workforce requirement organisation',
      'Onboarding coordination concepts'
    ],
    ctaLabel: 'Explore Volume Hiring',
    ctaHref: '#employers',
    image: serviceBulkImg,
    imageAlt: 'Group recruitment orientation and collaborative multi-vacancy briefing session'
  },
  {
    id: 'campus-recruitment',
    code: '07',
    title: 'Campus Recruitment',
    categoryLabel: 'Early-Career Talent',
    description:
      'Develop recruitment concepts connecting organisations with graduate and entry-level talent.',
    detailHeading: 'Campus Programme Concepts',
    items: [
      'Graduate recruitment programmes',
      'Campus recruitment planning',
      'Internship opportunity concepts',
      'Entry-level hiring',
      'Career awareness sessions',
      'Employer presentation concepts'
    ],
    ctaLabel: 'Explore Campus Recruitment',
    ctaHref: '#campus-recruitment',
    image: campusGraduatesImg,
    imageAlt: 'Recent graduates engaging in a structured career orientation workshop'
  },
  {
    id: 'recruitment-process-outsourcing',
    code: '08',
    title: 'Recruitment Process Outsourcing',
    categoryLabel: 'Embedded Workflow Support',
    description:
      'Present recruitment support concepts for organisations seeking assistance with defined parts of their talent acquisition workflows.',
    detailHeading: 'Process Support Scope',
    items: [
      'Recruitment requirement management',
      'Sourcing coordination',
      'Interview process coordination',
      'Recruitment communication',
      'Hiring progress reporting',
      'Recruitment workflow improvement'
    ],
    ctaLabel: 'Explore Recruitment Process Support',
    ctaHref: '#employer-process',
    isIllustration: true,
    imageAlt: 'Original diagram illustrating structured recruitment process outsourcing stages'
  },
  {
    id: 'industrial-technical-staffing',
    code: '09',
    title: 'Industrial & Technical Staffing',
    categoryLabel: 'Engineering & Plant',
    description:
      'Explore recruitment concepts for engineering, manufacturing, production and technical workforce requirements.',
    detailHeading: 'Illustrative Technical Categories',
    items: [
      'Mechanical engineers',
      'Electrical engineers',
      'Production supervisors',
      'Quality engineers',
      'Maintenance professionals',
      'Technicians',
      'Machine operators',
      'Warehouse professionals'
    ],
    ctaLabel: 'Explore Industrial Staffing',
    ctaHref: '#industries',
    image: serviceIndustrialImg,
    imageAlt: 'Engineering facility with protective safety helmets in a modern manufacturing plant'
  },
  {
    id: 'human-resources-consulting',
    code: '10',
    title: 'Human Resources Consulting',
    categoryLabel: 'Workforce Strategy',
    description:
      'Present workforce consulting concepts supporting organisational requirements and structured professional development.',
    detailHeading: 'Advisory Capabilities',
    items: [
      'Workforce planning',
      'Role structure development',
      'Recruitment process assessment',
      'Hiring strategy',
      'Employee onboarding concepts',
      'HR policy presentation concepts',
      'Talent development planning'
    ],
    ctaLabel: 'Explore HR Consulting',
    ctaHref: '#employers',
    image: serviceHrImg,
    imageAlt: 'Contemporary HR advisory studio arranged for workforce planning sessions'
  },
  {
    id: 'career-guidance',
    code: '11',
    title: 'Career Guidance',
    categoryLabel: 'Candidate Enablement',
    description:
      'Present candidate-focused resources designed to help professionals understand opportunities, communicate capabilities and prepare for recruitment processes.',
    detailHeading: 'Candidate Resource Areas',
    items: [
      'Résumé organisation',
      'Interview preparation',
      'Career exploration',
      'Professional communication',
      'Job search planning',
      'Skill development awareness'
    ],
    ctaLabel: 'Explore Career Resources',
    ctaHref: '#candidate-support',
    image: candidatePrepImg,
    imageAlt: 'Career adviser discussing interview readiness and professional goals with a candidate'
  },
  {
    id: 'overseas-recruitment-concepts',
    code: '12',
    title: 'Overseas Recruitment Concepts',
    categoryLabel: 'Educational Overview',
    description:
      'Present a general demonstration of recruitment coordination for opportunities involving international employers.',
    detailHeading: 'Educational Considerations',
    items: [
      'Employer verification',
      'Role requirements',
      'Employment terms',
      'Documentation considerations',
      'Recruitment authenticity',
      'Relevant official requirements'
    ],
    disclaimer:
      'Educational demonstration only: LEO Talent does not present actual overseas jobs, visa processing, migration services or verified recruitment licences, and makes no guarantees regarding overseas employment, visas or immigration approval.',
    ctaLabel: 'Explore International Recruitment Information',
    ctaHref: '#candidate-journey',
    image: corporateServicesImg,
    imageAlt: 'International commercial district architecture representing cross-border business coordination'
  }
];
