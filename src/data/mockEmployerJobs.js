export const jobSteps = ['Job Details', 'Requirements', 'Preferences', 'Review & Publish'];

export const employmentTypes = ['Full-time', 'Part-time', 'Contract', 'Internship'];
export const jobLevels = ['Entry level', 'Mid level', 'Senior level', 'Lead'];
export const yearsOptions = ['0', '1', '2', '3', '4', '5', '6', '7', '8+'];

export const aiActions = [
  {
    id: 'improve',
    title: 'Improve JD',
    description: 'Enhance clarity, structure and impact',
  },
  {
    id: 'autocomplete',
    title: 'Auto-Complete',
    description: 'Generate content based on role details',
  },
  {
    id: 'skills',
    title: 'Skills Recommendation',
    description: 'Get recommended skills for this role',
  },
];

export const previewBullets = [
  'Design, develop and deploy AI-driven applications',
  'Collaborate with cross-functional teams to define and deliver solutions',
  'Integrate machine learning models and APIs',
  'Optimize applications for performance and scalability',
  'Stay up to date with emerging AI technologies',
];

export const defaultForm = {
  title: 'AI Application Developer',
  department: 'Engineering',
  employmentType: 'Full-time',
  jobLevel: 'Mid level',
  location: ['Kuala Lumpur, Malaysia'],
  remote: false,
  description:
    'You will build intelligent, scalable AI-powered applications that solve real-world problems and deliver exceptional user experiences.',
  responsibilities: [
    'Design, develop and deploy AI-driven applications',
    'Collaborate with cross-functional teams to define and deliver solutions',
  ],
  skills: ['Python', 'Machine Learning', 'FastAPI', 'SQL', 'AWS'],
  qualifications: ['Bachelor degree in Computer Science or related field'],
  yearsMin: '2',
  yearsMax: '5',
  preferences: {
    targetUniversities: ['Universiti Malaya', 'Taylor\'s University'],
    communication: 'Collaborative communicator with strong stakeholder management.',
    workMode: 'Hybrid',
    applicationDeadline: '2026-06-25',
    priority: 'High',
    screeningNotes: 'Prioritize candidates with shipped projects and internship evidence.',
  },
};
