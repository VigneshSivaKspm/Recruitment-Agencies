import logoAsset from '../assets/brand/logo.png';

export const BRAND_CONFIG = {
  businessName: 'LEO Talent',
  tagline: 'Connecting Talent. Creating Futures.',
  footerStatement: 'Connecting people. Opening possibilities.',
  philosophy:
    'Every successful organisation begins with people. Every meaningful career begins with an opportunity.',
  officialLogoUrl: 'https://www.legendaryone.in/logo.png',
  localLogoAsset: logoAsset,
  demonstrationStatus: {
    isDemo: true,
    shortNotice:
      'Demonstration website only — vacancies, metrics, case studies, team profiles and testimonials are fictional.',
    formNotice:
      'This is a demonstration website. Recruitment enquiries, résumés and job applications are not collected or submitted.',
    footerDisclaimer:
      'LEO Talent is a fictional demonstration recruitment agency website. Job vacancies, compensation ranges, recruitment statistics, case studies, team profiles and testimonials are illustrative.'
  },
  contactPlaceholders: {
    address: 'Business Centre, Your City, Tamil Nadu, India',
    phone: '+91 XXXXX XXXXX',
    email: 'hello@example.com',
    hours: 'Monday–Saturday, 9 AM–6 PM',
    closedNote: 'Sunday: Closed — demonstration only'
  },
  navigation: {
    main: [
      { id: 'hero', label: 'Home', href: '#hero' },
      { id: 'employers', label: 'For Employers', href: '#employers' },
      { id: 'careers', label: 'Find Opportunities', href: '#careers' },
      { id: 'services', label: 'Services', href: '#services' },
      { id: 'industries', label: 'Industries', href: '#industries' },
      { id: 'about', label: 'About', href: '#about' }
    ],
    primaryCta: { label: 'Find Talent', href: '#contact' },
    secondaryCta: { label: 'Explore Careers', href: '#careers' },
    employerLinks: [
      { label: 'Permanent Recruitment', href: '#services' },
      { label: 'Contract Staffing', href: '#services' },
      { label: 'Executive Search', href: '#executive-search' },
      { label: 'IT Recruitment', href: '#services' },
      { label: 'Bulk Hiring', href: '#services' },
      { label: 'HR Consulting', href: '#employers' }
    ],
    candidateLinks: [
      { label: 'Career Opportunities', href: '#careers' },
      { label: 'Career Guidance', href: '#candidate-support' },
      { label: 'Interview Preparation', href: '#candidate-support' },
      { label: 'Résumé Guidance', href: '#candidate-support' },
      { label: 'Graduate Recruitment', href: '#campus-recruitment' },
      { label: 'Career Insights', href: '#insights' }
    ],
    companyLinks: [
      { label: 'About Us', href: '#about' },
      { label: 'Industries', href: '#industries' },
      { label: 'Recruitment Process', href: '#employer-process' },
      { label: 'Our Team', href: '#team' },
      { label: 'Insights', href: '#insights' },
      { label: 'Contact', href: '#contact' }
    ]
  },
  themeColors: {
    deepAubergine: '#30243B',
    plumInk: '#21192A',
    eucalyptusGreen: '#47685D',
    deepEucalyptus: '#355348',
    warmIvory: '#F8F5EF',
    pureWhite: '#FFFFFF',
    softLilac: '#EDE7F1',
    sandstone: '#E5DCCE',
    terracotta: '#B7634D',
    darkTerracotta: '#934631',
    graphite: '#26262B',
    mutedSlate: '#615F66',
    softSage: '#E3EBE4',
    editorialBorder: '#DAD5DD',
    lightPlum: '#C9BCD1'
  },
  developerAttribution: {
    prefix: 'Crafted By',
    brandName: 'Legendary One',
    url: 'https://www.legendaryone.in/',
    gradient:
      'linear-gradient(90deg, #0066E6 0%, #22C8F4 28%, #65D6B1 55%, #91D66A 78%, #C9EE48 100%)'
  }
};
