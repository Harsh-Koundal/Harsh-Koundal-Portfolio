export const personal = {
  name: 'Harsh Koundal', title: 'Backend-Focused Software Engineer', location: 'Himachal Pradesh, India',
  email: 'aharsh3039@gmail.com', resume: '/resume/Harsh-Koundal.pdf', githubUser: 'Harsh-Koundal', leetcodeUser: 'Harsh_Koundal',
  description: 'I build scalable backend systems, engineer reliable APIs, and turn complex problems into production-ready software.',
  socials: {
    GitHub: 'https://github.com/Harsh-Koundal',
    LinkedIn: 'https://www.linkedin.com/in/harsh-koundal-0a7485369/',
    LeetCode: 'https://leetcode.com/u/Harsh_Koundal/',
    Codolio: 'https://codolio.com/profile/aharsh009',
  },
};

export const onlineProfiles = [
  {name:'GitHub', image:'/icons/tech/github.svg', description:'Code and projects'},
  {name:'LinkedIn', image:'/icons/tech/linkedin.svg', description:'Professional profile'},
  {name:'LeetCode', image:'/icons/tech/leetcode.svg', description:'Problem solving'},
  {name:'Codolio', image:'/icons/tech/codolio.png', description:'Coding activity'},
] as const;

export const navigation = [
  ['home', 'Home'], ['about', 'About'], ['experience', 'Experience'], ['projects', 'Projects'],
  ['skills', 'Tech Stack'], ['toolbox', 'Toolbox'], ['certifications', 'Certifications'], ['achievements', 'Achievements'],
  ['education', 'Education'], ['contact', 'Contact'],
];

export const about = {
  intro: 'I’m a backend-focused software engineer who builds and maintains production applications.',
  paragraphs: [
    'At Zenlynx Technology, I work on ZenX, a platform that helps organizations manage ESG compliance and reporting. I build REST APIs, design data access boundaries between clients, and optimize database queries for reporting.',
    'My work spans API design, authentication, and deployment. I enjoy tracing how a request moves through the system, from authorization and database queries to caching and the response, then using what I learn to make it more reliable.',
  ],
  coreStack: 'MERN (MongoDB, Express, React, Node.js), Docker, PostgreSQL, and Redis',
};

export const experience = {
  company: 'Zenlynx Technology', location: 'Remote, India', time: 'July 2025 – Present',
  previousRoles: [
    {title: 'Frontend Engineer Intern', date: 'July 2025', dateTime: '2025-07', milestone: 'Joined'},
    {title: 'Software Engineer Intern', date: 'October 2025', dateTime: '2025-10', milestone: 'Promoted'},
  ],
  currentRole: {title: 'Software Engineer (SWE-I)', date: 'January 1, 2026', dateTime: '2026-01-01', milestone: 'Promoted · Full-time'},
  stack: ['TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Prisma', 'Redis', 'Docker', 'AWS EC2', 'Nginx', 'Jest', 'Supertest'],
  achievements: [
    ['API design at production scale', 'Built and shipped 50+ REST endpoints for ZenX.', 'Contributed to API architecture and system design using Node.js, TypeScript, Express, and Prisma.'],
    ['Reporting performance', 'Reduced report generation time from 900 ms to 250 ms.', 'Eliminated N+1 query patterns across five or more reporting modules with Prisma eager loading, cutting report generation time by about 72%.'],
    ['Redis caching and rate limiting', 'Reduced repeated database reads on reporting routes.', 'Introduced Redis caching and rate limiting to protect report-generation endpoints from excess requests.'],
    ['Authentication and tenant isolation', 'Implemented JWT sessions and department-scoped RBAC.', 'Used access and refresh tokens across Admin, Vendor, and User roles. Designed a multi-tenant PostgreSQL schema to restrict access to each user’s organization and department.'],
    ['Critical-flow testing', 'Covered authentication and critical APIs with Jest and Supertest.', 'Restructured API response contracts across three or more modules to remove redundant database calls.'],
    ['Production deployments and releases', 'Deployed Dockerized applications on AWS EC2 and VPS infrastructure.', 'Used Nginx with SSL, maintained the production repository, and handled ongoing releases.'],
  ],
};

export type Project = {
  id: string; name: string; category: string; description: string; stack: string[];
  features: string[]; challenge: string; contributions: string; repo?: string;
  live?: string; embed?: boolean; login?: boolean; color: string; screenshots?: string[];
};
export const projects: Project[] = [
  {
    id: 'zenx', name: 'ZenX', category: 'Enterprise SaaS / Backend engineering', color: 'sage',
    description: 'A multi-tenant ESG compliance platform for managing data, organizational structures, reporting, and compliance workflows.',
    stack: ['Node.js', 'Express', 'React', 'TypeScript', 'Prisma', 'PostgreSQL', 'Redis', 'Docker'],
    features: ['Department-scoped RBAC and organization isolation', 'JWT authentication, caching and rate limiting', 'Reporting across five or more modules', 'Serves five client organizations and approximately 100 active users'],
    challenge: 'Keep tenant data isolated while reducing database work across complex reporting workflows.',
    contributions: 'At Zenlynx, I shipped 50+ REST endpoints, designed department-scoped data access, and reduced report generation from 900 ms to 250 ms by eliminating N+1 queries.',
  },
  {
    id: 'studyvault', name: 'StudyVault', category: 'Education / Full-stack application', color: 'violet',
    description: 'A centralized workspace for students and teachers to upload, organize, search, preview, and access study material.',
    stack: ['MongoDB', 'Express', 'React', 'Node.js', 'Cloudinary', 'Vercel', 'Render', 'Docker'],
    features: ['Authentication and resource APIs', 'PDF upload, preview and download', 'Search and categorization', 'Used by 50+ students'],
    challenge: 'Make scattered academic resources easy to find and preview while keeping file storage separate from the application.',
    contributions: 'Built the application for my BCA final-year project, integrated Cloudinary for PDF storage, and deployed and supported the application. It ranked first in the final-year project evaluation.',
    live: 'https://studyvault-eight.vercel.app/', embed: true, login: true, repo: 'https://github.com/Harsh-Koundal/StudyVault',
  },
  {
    id: 'dental', name: 'Dental Clinic Management System', category: 'Healthcare / Full-stack application', color: 'blue',
    description: 'A clinic management application with dedicated dashboards for patients and doctors.',
    stack: ['Node.js', 'Express', 'React', 'MongoDB'],
    features: ['Patient and doctor dashboards', 'Appointments and payments', 'Treatment updates and progress photos'],
    challenge: 'Serve two distinct user workflows while keeping treatment progress and payments in one place.',
    contributions: 'Developed the dashboards and treatment-tracking flows, and integrated clinic payments.',
    repo: 'https://github.com/Harsh-Koundal/Dental_Management_System',
  },
  {
    id: 'gitranker', name: 'Git Ranker', category: 'Developer tools / GitHub analytics', color: 'amber',
    description: 'A GitHub analytics platform that turns public contribution activity into developer reports and a global leaderboard.',
    stack: ['JavaScript', 'GitHub data', 'Render'],
    features: ['Contribution analytics', 'Developer performance reports', 'Global leaderboard'],
    challenge: 'Turn raw activity into interpretable analytics and relative rankings.',
    contributions: 'Built the analysis platform and leaderboard, deployed it on Render, and supported use by 50+ GitHub users.',
    repo: 'https://github.com/Harsh-Koundal/Git-ranker', live: 'https://gitranker.onrender.com/', embed: true,
  },
];

export const skills = {
  Languages: ['JavaScript', 'TypeScript', 'C++'],
  Backend: ['Node.js', 'Express', 'REST APIs', 'JWT', 'Authentication', 'Authorization', 'RBAC', 'Webhooks', 'Rate limiting'],
  Databases: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Prisma ORM', 'Mongoose', 'Indexing', 'Query optimization'],
  Frontend: ['React', 'Tailwind CSS', 'HTML5', 'CSS3'],
  DevOps: ['Docker', 'AWS EC2', 'VPS', 'Nginx', 'Linux', 'Git', 'GitHub', 'CI/CD', 'Cloudinary', 'Vercel', 'Render'],
  Testing: ['Jest', 'Supertest', 'Postman', 'VS Code', 'Git', 'GitHub'],
  Fundamentals: ['Data structures & algorithms', 'OOP', 'Operating systems', 'DBMS', 'Computer networks', 'System design'],
};

export const toolbox = [
  {id:'develop', title:'Develop', tools:['Linux', 'Terminal', 'VS Code'], description:'Build and debug applications in a Linux environment.'},
  {id:'collaborate', title:'Collaborate', tools:['Git', 'GitHub', 'CI/CD'], description:'Review changes, validate builds, and ship incremental releases.'},
  {id:'model', title:'Model & test', tools:['PostgreSQL', 'MongoDB', 'Redis', 'Prisma', 'Postman'], description:'Model application data, cache repeat reads, and verify API behavior.'},
  {id:'deploy', title:'Deploy', tools:['Docker', 'Nginx', 'AWS EC2'], description:'Package services and deploy them behind a reverse proxy with TLS.'},
] as const;

export const achievements = [
  ['Top Performer of the Month', 'Zenlynx Technology · 2026', 'Recognized for performance at Zenlynx Technology.'],
  ['First Place, BCA Final-Year Project', 'BCA project evaluation', 'StudyVault earned first position in the final-year project evaluation.'],
  ['Responsible Disclosure', 'Official acknowledgment', 'Reported a payment-gateway vulnerability to the affected organization through responsible disclosure.'],
];

type Certification = {
  id: string;
  title: string;
  issuer: string;
  type: string;
  issued: string;
  dateTime: string;
  image?: string;
  credentialUrl?: string;
};

export const certifications: Certification[] = [
  {
    id:'get-started-with-redis', title:'Get Started with Redis', issuer:'Redis', type:'Certificate of Completion',
    issued:'October 23, 2026', dateTime:'2026-10-23',
    image:'/certificates/redis-preview.webp', credentialUrl:'/certificates/Redis.pdf',
  },
];

export const purpose = {
  mission: 'To engineer reliable, secure, and scalable software systems that solve meaningful problems. I aim to turn complex requirements into practical solutions through thoughtful architecture, clean engineering, and continuous improvement.',
  vision: 'To become an exceptional software engineer capable of designing and building impactful technology at scale, contributing to more efficient businesses, more accessible products, and more useful technology.',
  values: ['Build for reliability.', 'Understand the problem before writing code.', 'Optimize based on evidence.', 'Treat security and maintainability as fundamentals.', 'Keep learning, keep building, keep improving.'],
};

export const quotes = [
  "Good engineering is not about writing more code. It’s about solving the right problem with the right architecture.",
  'Performance is not a feature added at the end. It is a decision made at the beginning.',
  'Build systems that don’t just work today, but remain reliable tomorrow.',
  'Every complex system becomes simpler when you understand the problem deeply.',
  'Consistency compounds. Every problem solved makes the next challenge easier.',
];
