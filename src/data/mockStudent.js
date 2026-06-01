export const student = {
  name: 'Vianne Chong',
  university: 'UTAR',
  programme: 'Final Year, Computer Science',
  subtitle: 'Final Year • Computer Science',
  careerDirection: 'AI Application Developer',
  readiness: 72,
  evidenceSources: 5,
  confidence: 'Medium-High',
  confidenceScore: 85,
  updated: '30 May 2026, 2:30 PM',
  avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=240&q=80',
};

export const skills = [
  {
    key: 'programming',
    name: 'Programming Fundamentals',
    score: 82,
    badge: 'Strong',
    summary: 'You show strong fundamentals through algorithm work, structured programming, and database-backed assignments.',
    evidence: [
      { title: 'Database System Assignment', impact: 'High', description: 'Designed normalized schemas, SQL queries, and reporting workflows.', tags: ['SQL', 'Database', 'PHP'] },
      { title: 'Algorithms Analysis', impact: 'High', description: 'Completed data structure and algorithm analysis with C++ implementations.', tags: ['C++', 'Data Structure'] },
    ],
    missing: ['More code review evidence', 'Unit test examples', 'Performance analysis notes'],
  },
  {
    key: 'fullstack',
    name: 'Full-stack Development',
    score: 76,
    badge: 'Strong',
    summary: 'You have demonstrated strong full-stack development skills through multiple projects involving frontend, backend, database, and real-time integration.',
    evidence: [
      { title: 'Smart Agriculture Dashboard (FYP)', impact: 'High', description: 'Built a full-stack IoT dashboard with real-time data visualization, user management, and Firebase integration.', tags: ['React', 'Firebase', 'Charts', 'IoT Integration'] },
      { title: 'RAG Assistant (GitHub Project)', impact: 'High', description: 'Developed a full-stack application with LLM integration, retrieval pipeline, and responsive UI.', tags: ['Next.js', 'Tailwind CSS', 'FastAPI', 'RAG'] },
      { title: 'Jabil Internship Dashboard', impact: 'Medium', description: 'Created internal dashboard for data tracking and reporting using Power BI and SQL.', tags: ['Power BI', 'SQL', 'Data Visualization'] },
    ],
    missing: ['More deployment to cloud platforms', 'Testing and documentation evidence', 'Complex state management in frontend applications'],
  },
  {
    key: 'aidata',
    name: 'AI / Data',
    score: 71,
    badge: 'Moderate',
    summary: 'Your AI and data readiness is supported by LLM/RAG work and reporting projects, with room to show deeper model evaluation.',
    evidence: [
      { title: 'RAG Assistant (GitHub Project)', impact: 'High', description: 'Integrated retrieval augmented generation for document question answering.', tags: ['LLM / RAG', 'Python', 'FastAPI'] },
      { title: 'MNC AI Analytics Intern', impact: 'Medium', description: 'Prepared analytics dashboards and summaries for operational data.', tags: ['Power BI', 'Deep Learning', 'SQL'] },
    ],
    missing: ['Model evaluation metrics', 'Larger datasets', 'Experiment documentation'],
  },
  {
    key: 'cloud',
    name: 'Cloud & Deployment',
    score: 64,
    badge: 'Moderate',
    summary: 'You have early deployment signals, but employers will benefit from clearer production hosting and DevOps evidence.',
    evidence: [
      { title: 'RAG Assistant Deployment Notes', impact: 'Medium', description: 'Documented API setup and frontend deployment plan.', tags: ['Cloud', 'FastAPI', 'Documentation'] },
    ],
    missing: ['AWS or Azure deployment', 'CI/CD pipeline evidence', 'Monitoring or logging setup'],
  },
  {
    key: 'software',
    name: 'Software Engineering',
    score: 48,
    badge: 'Developing',
    summary: 'Core software engineering evidence is developing, especially around testing, documentation, and maintainable delivery practices.',
    evidence: [
      { title: 'Smart Agriculture Dashboard (FYP)', impact: 'Medium', description: 'Structured a multi-module project with user roles and data flows.', tags: ['Software Testing', 'Documentation', 'React'] },
    ],
    missing: ['Automated tests', 'Architecture diagrams', 'Issue tracking evidence'],
  },
  {
    key: 'communication',
    name: 'Communication & Leadership',
    score: 70,
    badge: 'Moderate',
    summary: 'Hackathon and internship evidence shows collaboration and presentation ability with room for stronger leadership artifacts.',
    evidence: [
      { title: 'Hackathon — Best Practices Award', impact: 'High', description: 'Presented AI innovation and team delivery outcomes to judges.', tags: ['Team Leadership', 'Presentation', 'AI Innovation'] },
    ],
    missing: ['Peer feedback', 'Mentoring evidence', 'Long-form project reflection'],
  },
];
