export const CAREER_SUPPORT_RESOURCES = [
  {
    id: 'resume-preparation',
    title: 'Résumé Preparation',
    description:
      'Explain how to organise experience, skills and professional achievements clearly.'
  },
  {
    id: 'interview-preparation',
    title: 'Interview Preparation',
    description:
      'Present general guidance for understanding role requirements, preparing relevant examples and communicating professional capabilities.'
  },
  {
    id: 'career-exploration',
    title: 'Career Exploration',
    description:
      'Help visitors understand different professional role categories and career paths.'
  },
  {
    id: 'skill-development-awareness',
    title: 'Skill Development Awareness',
    description:
      'Present the importance of identifying relevant skills and learning opportunities.'
  },
  {
    id: 'professional-communication',
    title: 'Professional Communication',
    description:
      'Explain how clear and respectful communication supports recruitment experiences.'
  },
  {
    id: 'career-transition-guidance',
    title: 'Career Transition Guidance',
    description:
      'Present considerations for professionals exploring new industries or different role categories.'
  }
];

export const CAREER_RESOURCE_TABS = [
  {
    id: 'prepare-resume',
    label: 'Prepare Your Résumé',
    heading: 'Sample Fictional Résumé Structure',
    intro:
      'A clear, factual résumé focuses on job-relevant experience, verifiable skills and concise project outcomes without clutter.',
    sampleResume: {
      name: 'Kavya Sundaram (Fictional Example)',
      roleTitle: 'Frontend Application Developer',
      contactPlaceholder: 'City, Tamil Nadu • email@example.com • +91 XXXXX XXXXX',
      summary:
        'Application developer with 3 years of experience building accessible web interfaces, collaborating with product designers and maintaining component libraries.',
      skills: [
        'JavaScript (ES6+)',
        'React',
        'Responsive CSS',
        'Accessibility Basics',
        'Git Collaboration'
      ],
      experience: [
        {
          role: 'Software Engineer — Fictional Tech Services',
          period: '2023 – Present',
          points: [
            'Developed reusable UI modules and improved form keyboard navigation across customer workflows.',
            'Collaborated with QA and backend engineers to document API states and edge cases.'
          ]
        }
      ],
      education: 'B.E. in Computer Science (Illustrative Academic Entry)',
      projects:
        'Internal Component Style Guide — Documented responsive layout patterns and typography tokens.',
      achievements:
        'Led peer code-review checklists focused on semantic HTML and readable state handling.'
    }
  },
  {
    id: 'prepare-interviews',
    label: 'Prepare for Interviews',
    heading: 'Structured Interview Preparation Topics',
    intro:
      'Thoughtful preparation helps candidates present genuine experience calmly and evaluate whether a role fits their career goals.',
    topics: [
      {
        title: 'Understanding the job description',
        detail:
          'Break down listed responsibilities into core day-to-day activities and match them honestly against your background.'
      },
      {
        title: 'Presenting relevant professional experiences',
        detail:
          'Organise concrete examples covering context, your specific contribution and the resulting outcome.'
      },
      {
        title: 'Explaining previous responsibilities',
        detail:
          'Describe the tools, team coordination and operational scope you handled in plain, accurate language.'
      },
      {
        title: 'Discussing role-related skills',
        detail:
          'Focus on foundational capabilities you have applied in practice and clarify areas where you are actively learning.'
      },
      {
        title: 'Preparing thoughtful questions',
        detail:
          'Ask about team structure, onboarding support, day-to-day priorities and how success is reviewed.'
      },
      {
        title: 'Understanding employment expectations',
        detail:
          'Clarify work location, shift or hybrid patterns, reporting lines and key role deliverables early.'
      }
    ]
  },
  {
    id: 'explore-career-paths',
    label: 'Explore Career Paths',
    heading: 'Understanding Role Categories & Progression',
    intro:
      'Comparing adjacent functions helps early-career and transitioning professionals identify natural next steps built on transferable strengths.',
    paths: [
      {
        track: 'Technology & Product',
        progression: 'Graduate Trainee → Developer / Analyst → Senior Specialist → Engineering / Product Lead',
        note: 'Builds from foundational execution toward architecture, mentoring and cross-team ownership.'
      },
      {
        track: 'Operations & Manufacturing',
        progression: 'Technical Trainee → Shift / Design Engineer → Production Supervisor → Plant / Operations Lead',
        note: 'Combines hands-on technical accuracy with safety discipline and team scheduling.'
      },
      {
        track: 'People, Finance & Commercial',
        progression: 'Executive / Coordinator → Specialist / Business Partner → Department Manager → Function Head',
        note: 'Connects structured documentation and client empathy with broader organisational planning.'
      }
    ]
  },
  {
    id: 'build-skills',
    label: 'Build Professional Skills',
    heading: 'Balancing Technical & Workplace Capabilities',
    intro:
      'Sustained career growth pairs domain knowledge with reliable communication, documentation and collaborative problem-solving.',
    pillars: [
      {
        title: 'Role-Specific Foundations',
        description:
          'Keep core tools, domain principles and practical problem-solving current through structured practice.'
      },
      {
        title: 'Written & Verbal Clarity',
        description:
          'Practise summarising complex updates clearly for colleagues, managers and non-specialist stakeholders.'
      },
      {
        title: 'Process & Documentation Habits',
        description:
          'Maintain accurate records, checklists and handover notes that make teams dependable.'
      },
      {
        title: 'Self-Directed Learning',
        description:
          'Identify one adjacent skill each quarter by reviewing role descriptions across your target industry.'
      }
    ]
  }
];
