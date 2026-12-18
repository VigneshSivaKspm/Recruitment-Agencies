import serviceItImg from '../assets/recruitment/service-it.webp';
import manufacturingImg from '../assets/recruitment/service-industrial.webp';
import healthcareImg from '../assets/industries/healthcare.webp';
import financeImg from '../assets/candidates/candidate-workplace.jpg';
import retailImg from '../assets/industries/retail.webp';
import logisticsImg from '../assets/case-studies/delivery-team.webp';
import constructionImg from '../assets/industries/construction.webp';
import campusGraduatesImg from '../assets/campus/graduates-woman.jpg';
import hospitalityImg from '../assets/industries/hospitality.webp';
import architectureImg from '../assets/industries/architecture.webp';

export const INDUSTRIES_DATA = [
  {
    id: 'information-technology',
    code: '01',
    name: 'Information Technology',
    summary:
      'Structured hiring concepts for software product companies, engineering centres and digital transformation teams.',
    capabilityNote:
      'Focuses on role clarity, practical technical competencies, collaboration habits and clear team context.',
    categories: [
      'Software development',
      'Data analytics',
      'Cloud infrastructure',
      'Technical support',
      'Product design',
      'Software testing',
      'Technology leadership'
    ],
    ctaLabel: 'View Illustrative IT Roles',
    ctaHref: '#careers',
    image: serviceItImg,
    imageAlt: 'Software engineers collaborating at dual monitors in a contemporary workspace'
  },
  {
    id: 'manufacturing-engineering',
    code: '02',
    name: 'Manufacturing & Engineering',
    summary:
      'Workforce and technical talent frameworks tailored to industrial production plants, design centres and quality teams.',
    capabilityNote:
      'Prioritises workplace safety awareness, hands-on engineering qualifications, shift planning and operational continuity.',
    categories: [
      'Mechanical engineering',
      'Electrical engineering',
      'Production management',
      'Quality assurance',
      'Maintenance',
      'Industrial operations'
    ],
    ctaLabel: 'Explore Engineering & Plant Roles',
    ctaHref: '#careers',
    image: manufacturingImg,
    imageAlt: 'Modern manufacturing facility representing structured engineering and production operations'
  },
  {
    id: 'healthcare',
    code: '03',
    name: 'Healthcare',
    summary:
      'Thoughtful recruitment concepts supporting hospital administration, diagnostic coordination and qualified clinical operations.',
    capabilityNote:
      'All clinical positions shown are strictly illustrative and require applicable statutory professional qualifications, registration and credential verification.',
    categories: [
      'Healthcare administration',
      'Front office operations',
      'Healthcare support roles',
      'Laboratory support roles',
      'Appropriately qualified clinical professionals'
    ],
    ctaLabel: 'Explore Healthcare Recruitment Concepts',
    ctaHref: '#employers',
    image: healthcareImg,
    imageAlt: 'Healthcare professionals collaborating inside a clean clinical facility'
  },
  {
    id: 'banking-financial-services',
    code: '04',
    name: 'Banking & Financial Services',
    summary:
      'Precision-oriented hiring concepts for accounting teams, financial operations, advisory support and customer relations.',
    capabilityNote:
      'Emphasises regulatory awareness, numerical integrity, structured documentation and dependable client communication.',
    categories: [
      'Accounts',
      'Financial operations',
      'Customer support',
      'Business administration',
      'Financial analysis',
      'Sales and operations'
    ],
    ctaLabel: 'Explore Finance Role Concepts',
    ctaHref: '#careers',
    image: financeImg,
    imageAlt: 'Financial analytics workstation displaying structured operational data'
  },
  {
    id: 'retail-ecommerce',
    code: '05',
    name: 'Retail & E-Commerce',
    summary:
      'Coordinated hiring concepts for multi-store retail networks, merchandising operations and digital commerce teams.',
    capabilityNote:
      'Balances store-level customer experience roles with inventory coordination, seasonal planning and digital marketing.',
    categories: [
      'Retail sales',
      'Store operations',
      'E-commerce management',
      'Inventory coordination',
      'Customer support',
      'Digital marketing'
    ],
    ctaLabel: 'Explore Retail Staffing Concepts',
    ctaHref: '#employers',
    image: retailImg,
    imageAlt: 'Contemporary retail store operations and customer point-of-service environment'
  },
  {
    id: 'logistics-transportation',
    code: '06',
    name: 'Logistics & Transportation',
    summary:
      'Operational workforce concepts supporting distribution hubs, warehouse coordination and supply chain administration.',
    capabilityNote:
      'Focuses on safety discipline, dispatch coordination, multi-shift readiness and clear operational reporting.',
    categories: [
      'Logistics coordination',
      'Warehouse operations',
      'Transportation administration',
      'Supply chain management',
      'Fleet administration',
      'Operations support'
    ],
    ctaLabel: 'Explore Logistics Workforce Solutions',
    ctaHref: '#employers',
    image: logisticsImg,
    imageAlt: 'Logistics distribution corridor supporting coordinated supply chain operations'
  },
  {
    id: 'construction-real-estate',
    code: '07',
    name: 'Construction & Real Estate',
    summary:
      'Project-aligned recruitment concepts covering civil engineering, site supervision, planning and property operations.',
    capabilityNote:
      'Accounts for project timelines, multi-location site deployment, safety adherence and technical documentation.',
    categories: [
      'Civil engineering',
      'Site supervision',
      'Project coordination',
      'Sales',
      'Property administration',
      'Construction operations'
    ],
    ctaLabel: 'Explore Infrastructure Hiring Concepts',
    ctaHref: '#employers',
    image: constructionImg,
    imageAlt: 'Active construction and civil engineering site with structured project oversight'
  },
  {
    id: 'education-training',
    code: '08',
    name: 'Education & Training',
    summary:
      'Academic and programme-support hiring concepts connecting educators, coordinators and institutional operations teams.',
    capabilityNote:
      'Values subject clarity, learner empathy, curriculum organisation and responsible institutional communication.',
    categories: [
      'Teaching professionals',
      'Academic administration',
      'Programme coordinators',
      'Admissions support',
      'Training professionals',
      'Educational technology roles'
    ],
    ctaLabel: 'Explore Education Recruitment Concepts',
    ctaHref: '#campus-recruitment',
    image: campusGraduatesImg,
    imageAlt: 'Graduates and academic facilitators participating in an interactive learning workshop'
  },
  {
    id: 'hospitality-tourism',
    code: '09',
    name: 'Hospitality & Tourism',
    summary:
      'Service-focused staffing and management concepts for hotels, guest relations teams and seasonal peak operations.',
    capabilityNote:
      'Centres on guest warmth, front-office coordination, flexible shift planning and reliable service standards.',
    categories: [
      'Hotel administration',
      'Front office operations',
      'Hospitality management',
      'Food service operations',
      'Travel coordination',
      'Customer experience'
    ],
    ctaLabel: 'Explore Hospitality Staffing',
    ctaHref: '#employers',
    image: hospitalityImg,
    imageAlt: 'Welcoming contemporary hospitality venue representing guest experience operations'
  },
  {
    id: 'business-professional-services',
    code: '10',
    name: 'Business & Professional Services',
    summary:
      'Consultative recruitment concepts for corporate offices, HR departments, client services and operational leadership.',
    capabilityNote:
      'Aligns cross-functional communication, analytical rigour and long-term organisational culture fit.',
    categories: [
      'Administration',
      'Human resources',
      'Client services',
      'Business development',
      'Marketing',
      'Operations management'
    ],
    ctaLabel: 'Explore Corporate Role Concepts',
    ctaHref: '#careers',
    image: architectureImg,
    imageAlt: 'Architecture and professional advisory team reviewing project plans together'
  }
];
