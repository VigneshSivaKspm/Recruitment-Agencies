import employerDiscussionImg from '../assets/employers/employer-discussion.webp';
import candidatePrepImg from '../assets/candidates/candidate-prep.webp';
import serviceNonItImg from '../assets/recruitment/service-non-it.webp';
import blueprintImg from '../assets/insights/blueprint.jpg';
import employerGrowthImg from '../assets/employers/employer-growth.webp';
import trainingImg from '../assets/insights/training.jpg';
import deliveryTeamImg from '../assets/case-studies/delivery-team.webp';
import campusGraduatesImg from '../assets/campus/graduates-woman.jpg';

export const INSIGHTS_ARTICLES = [
  {
    id: 'write-clear-job-description',
    code: 'Article 01',
    audience: 'Employers',
    category: 'Employer Resources',
    readTime: '4 min read',
    title: 'How to Write a Job Description That Communicates Clearly',
    summary:
      'Explore how clearly defined responsibilities, job-related skills and employment expectations can help professionals understand a role.',
    image: employerDiscussionImg,
    imageAlt: 'Hiring managers aligning on clear role responsibilities during a planning meeting',
    content: [
      'A thoughtful job description is often the first conversation between an organisation and a prospective colleague. When expectations are vague or overloaded with buzzwords, qualified professionals hesitate while unsuitable applications multiply.',
      'Start with the actual work the person will perform during their first six months. Distinguish clearly between essential job-relevant skills and helpful background familiarity so candidates can evaluate their readiness honestly.',
      'Include practical context: team size, reporting lines, work arrangement, location and how progress is reviewed. Transparent communication respects the candidate’s time and strengthens every subsequent interview conversation.'
    ]
  },
  {
    id: 'prepare-first-professional-interview',
    code: 'Article 02',
    audience: 'Candidates',
    category: 'Career Resources',
    readTime: '5 min read',
    title: 'Preparing for Your First Professional Interview',
    summary:
      'Understand how to review role requirements, prepare relevant examples and communicate your professional capabilities.',
    image: candidatePrepImg,
    imageAlt: 'Professional preparing examples and notes before an interview conversation',
    content: [
      'Effective interview preparation begins with reading the role description line by line. Note the core responsibilities and reflect on academic projects, internships or earlier work where you demonstrated similar habits.',
      'Rather than memorising scripted answers, organise three or four honest stories covering what the situation required, the steps you personally took and what you learned along the way.',
      'Remember that interviews are two-way conversations. Preparing thoughtful questions about onboarding, team workflows and daily expectations helps you assess whether the opportunity aligns with your long-term growth.'
    ]
  },
  {
    id: 'permanent-vs-contract-staffing',
    code: 'Article 03',
    audience: 'Employers',
    category: 'Workforce Planning',
    readTime: '4 min read',
    title: 'Permanent Recruitment vs Contract Staffing',
    summary:
      'Explore how different staffing models may address different organisational requirements and employment arrangements.',
    image: serviceNonItImg,
    imageAlt: 'Workforce planners reviewing permanent and contract staffing options',
    content: [
      'Organisations rarely face static staffing needs throughout the year. Core product, finance and leadership functions typically benefit from permanent employment structures that build institutional continuity.',
      'Defined-duration or contract staffing, by contrast, allows teams to support seasonal demand peaks, specialised project transitions or temporary operational coverage without overextending long-term headcount commitments.',
      'Whichever arrangement fits the business requirement, clarity on work scope, reporting expectations and onboarding support remains essential for a respectful working relationship.'
    ]
  },
  {
    id: 'effective-professional-resume',
    code: 'Article 04',
    audience: 'Candidates',
    category: 'Career Resources',
    readTime: '4 min read',
    title: 'What Makes a Professional Résumé Effective?',
    summary:
      'Discover the value of clear structure, relevant experience, understandable skill descriptions and accurate professional information.',
    image: blueprintImg,
    imageAlt: 'Structured planning documents illustrating clean résumé layout and clarity',
    content: [
      'Hiring managers and recruitment consultants scan résumés quickly to understand relevance, not to admire ornate graphics. Clean hierarchy, legible typography and concise bullet points allow your experience to speak clearly.',
      'Lead with a brief, factual summary tailored to the target role category, followed by verifiable responsibilities and practical skills. Avoid inflating job titles or listing tools you have never applied in practice.',
      'Consistent dates, error-free spelling and accurate role descriptions demonstrate attention to detail long before the first conversation takes place.'
    ]
  },
  {
    id: 'candidate-experience-matters',
    code: 'Article 05',
    audience: 'Employers',
    category: 'Recruitment Strategy',
    readTime: '5 min read',
    title: 'Why Candidate Experience Matters in Recruitment',
    summary:
      'Understand how clear timelines, respectful communication and understandable recruitment processes can influence candidate experiences.',
    image: employerGrowthImg,
    imageAlt: 'Collaborative team discussion reflecting respectful candidate communication',
    content: [
      'Every stage of a hiring process communicates something about an organisation’s workplace culture. Unexplained silence after interviews or shifting role scopes can leave lasting impressions across professional networks.',
      'Simple practices—confirming receipt of interest, sharing interview formats in advance and closing loops respectfully when a role moves in another direction—build lasting goodwill.',
      'Even candidates who are not selected for a current opening often become future applicants, colleagues or advocates when treated with consistent dignity.'
    ]
  },
  {
    id: 'building-teams-around-skills',
    code: 'Article 06',
    audience: 'Employers',
    category: 'Talent Acquisition',
    readTime: '4 min read',
    title: 'Building Teams Around Relevant Skills',
    summary:
      'Explore the importance of defining role-related capabilities and evaluating candidates according to meaningful professional requirements.',
    image: trainingImg,
    imageAlt: 'Professionals discussing practical capabilities in a structured session',
    content: [
      'Focusing recruitment evaluations on demonstrable, job-relevant capabilities reduces unconscious bias and widens access to capable professionals from varied educational or industry backgrounds.',
      'Before opening interviews, hiring teams benefit from agreeing on three to five essential competencies and how each will be explored through practical conversation rather than trivia.',
      'Skills-centred hiring supports fairer comparisons and helps new joiners settle into clear expectations from day one.'
    ]
  },
  {
    id: 'career-transitions-understanding-skills',
    code: 'Article 07',
    audience: 'Candidates',
    category: 'Career Development',
    readTime: '5 min read',
    title: 'Career Transitions Begin With Understanding Your Skills',
    summary:
      'Discover how transferable abilities, learning opportunities and clear career objectives can support professional transitions.',
    image: deliveryTeamImg,
    imageAlt: 'Professionals collaborating across logistics and operational workflows',
    content: [
      'Changing functions or industries rarely means starting completely from zero. Problem-solving, stakeholder communication, analytical rigour and operational coordination travel well across sectors.',
      'Begin by mapping the daily activities you enjoy and excel at against adjacent role descriptions. Identify genuine skill gaps calmly and address them through structured learning or small practical projects.',
      'When explaining a transition to employers, connect the dots clearly: show why your prior perspective adds value and how you have prepared for the new domain.'
    ]
  },
  {
    id: 'graduate-recruitment-future-teams',
    code: 'Article 08',
    audience: 'Employers',
    category: 'Campus Recruitment',
    readTime: '4 min read',
    title: 'How Graduate Recruitment Supports Future Teams',
    summary:
      'Explore how structured entry-level roles and professional development opportunities can support workforce planning.',
    image: campusGraduatesImg,
    imageAlt: 'Graduate cohort engaging in early-career orientation and mentoring',
    content: [
      'Welcoming early-career professionals brings curiosity, fresh perspective and long-term capability growth when paired with thoughtful mentorship.',
      'Successful graduate hiring depends on realistic entry-level expectations—evaluating foundational reasoning, willingness to learn and communication clarity rather than demanding years of prior experience.',
      'Structured onboarding, clear feedback cycles and peer guidance help graduates transition confidently from academic study into productive team contributors.'
    ]
  }
];
