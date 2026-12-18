import serviceItImg from '../assets/recruitment/service-it.webp';
import serviceIndustrialImg from '../assets/recruitment/service-industrial.webp';
import retailImg from '../assets/industries/retail.webp';
import executiveMeetingImg from '../assets/recruitment/service-contract.jpg';
import campusGraduatesImg from '../assets/campus/graduates-men.jpg';
import resortOpsImg from '../assets/case-studies/resort-ops.webp';

export const CASE_STUDIES_NOTICE =
  'Fictional recruitment case studies — created for demonstration purposes.';

export const CASE_STUDIES = [
  {
    id: 'technology-team-expansion',
    code: 'Case Study 01',
    title: 'Technology Team Expansion',
    industry: 'Information Technology',
    challenge: 'A fictional software business wishes to expand its engineering team.',
    concept:
      'Organise role requirements, identify relevant technical capabilities and present a coordinated interview process.',
    requirements: [
      'Five software developers',
      'Two UI/UX designers',
      'One quality assurance professional'
    ],
    approachNotes:
      'This demonstration outlines how parallel technical tracks can share a consistent candidate communication cadence while preserving distinct role-specific evaluation criteria for engineering, product design and quality assurance.',
    image: serviceItImg,
    imageAlt: 'Software developers collaborating around monitors during product engineering'
  },
  {
    id: 'manufacturing-workforce-development',
    code: 'Case Study 02',
    title: 'Manufacturing Workforce Development',
    industry: 'Manufacturing',
    challenge: 'A fictional manufacturing business requires additional technical and production personnel.',
    concept:
      'Present job-related skill requirements, work arrangement information and structured recruitment coordination.',
    requirements: [
      'Production supervisors',
      'Technical personnel',
      'Quality inspection professionals',
      'Maintenance professionals'
    ],
    approachNotes:
      'Demonstrates clear communication of shift patterns, safety standards, mechanical competencies and plant floor supervision expectations prior to formal interviews.',
    image: serviceIndustrialImg,
    imageAlt: 'Industrial engineering and safety equipment inside a manufacturing plant'
  },
  {
    id: 'retail-expansion',
    code: 'Case Study 03',
    title: 'Retail Expansion',
    industry: 'Retail',
    challenge: 'A fictional retail business plans to expand operations across additional locations.',
    concept:
      'Organise multiple vacancy categories and demonstrate location-based hiring coordination.',
    requirements: [
      'Store managers',
      'Sales associates',
      'Inventory coordinators',
      'Customer support professionals'
    ],
    approachNotes:
      'Illustrates how multi-site hiring plans group store leadership and customer-facing roles separately while maintaining consistent onboarding orientation across cities.',
    image: retailImg,
    imageAlt: 'Modern retail store checkout and customer service counter'
  },
  {
    id: 'leadership-recruitment',
    code: 'Case Study 04',
    title: 'Leadership Recruitment',
    industry: 'Professional Services',
    challenge: 'A fictional organisation requires a senior operations leader.',
    concept:
      'Clarify role responsibilities, relevant leadership capabilities and structured professional evaluation.',
    requirements: [
      'Senior Operations Leader (Executive Search demonstration)'
    ],
    approachNotes:
      'Focuses on confidential stakeholder alignment, clear governance scope and respectful senior-level communication without public vacancy broadcasting.',
    image: executiveMeetingImg,
    imageAlt: 'Senior leadership discussion representing executive recruitment coordination'
  },
  {
    id: 'graduate-technology-recruitment',
    code: 'Case Study 05',
    title: 'Graduate Technology Recruitment',
    industry: 'Education and Technology',
    challenge: 'A fictional technology company wishes to introduce an entry-level development programme.',
    concept:
      'Demonstrate graduate role definitions, career awareness information and entry-level interview coordination.',
    requirements: [
      'Entry-level graduate software trainees',
      'Structured orientation & mentorship framework'
    ],
    approachNotes:
      'Showcases transparent entry-level expectations, foundational problem-solving discussions and accessible career orientation for recent graduates.',
    image: campusGraduatesImg,
    imageAlt: 'Graduates participating in an interactive career orientation programme'
  },
  {
    id: 'seasonal-hospitality-staffing',
    code: 'Case Study 06',
    title: 'Seasonal Hospitality Staffing',
    industry: 'Hospitality',
    challenge: 'A fictional hospitality organisation requires additional support during a higher-demand operational period.',
    concept:
      'Explore defined-duration staffing requirements, role coordination and candidate communication.',
    requirements: [
      'Front office coordinators',
      'Guest relations staff',
      'Defined-duration hospitality support roles'
    ],
    approachNotes:
      'Highlights clear communication of contract duration, shift expectations and guest-service training prior to peak seasonal operations.',
    image: resortOpsImg,
    imageAlt: 'Contemporary hospitality property prepared for seasonal guest operations'
  }
];
