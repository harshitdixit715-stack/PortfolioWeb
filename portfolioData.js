/**
 * Central portfolio content & configuration.
 * Replace empty placeholder URLs (`''`) with your real profile, project,
 * photo, or resume links whenever ready.
 */

export const PERSONAL_INFO = {
  name: 'Harshit Dixit',
  initials: 'HD',
  role: 'Aspiring Software Developer | Data Science Enthusiast | Java Programmer',
  intro:
    "I'm a Computer Science Engineering student passionate about programming, problem-solving, Data Structures & Algorithms, and building practical software projects.",
  email: 'harshitdixit715@gmail.com',
  location: 'Mathura, Uttar Pradesh, India',
  university: 'GLA University, Mathura',
  graduationSpan: '2025–2029',
  profileImage: '/profile.jpeg',
  // Set to '/Harshit_Dixit_Resume.pdf' after placing your PDF inside `public/`.
  // When empty, clicking "Download Resume" opens an interactive printable Resume Preview.
  resumeUrl: '',
};

export const SOCIAL_LINKS = [
  {
    id: 'github',
    name: 'GitHub',
    icon: 'Github',
    url: 'https://github.com/harshitdixit715-stack',
    placeholderNote: 'GitHub profile URL placeholder — add your link in src/data/portfolioData.js',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    icon: 'Linkedin',
    url: 'https://www.linkedin.com/in/harshit-dixit-976b7035a/',
    placeholderNote: 'LinkedIn profile URL placeholder — add your link in src/data/portfolioData.js',
  },
  {
    id: 'leetcode',
    name: 'LeetCode',
    icon: 'Code2',
    url: 'https://leetcode.com/u/HarshitDixit78/',
    placeholderNote: 'LeetCode profile URL placeholder — add your link in src/data/portfolioData.js',
  },
];

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Education', href: '#education' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

export const ABOUT_DATA = {
  paragraphs: [
    'I am a B.Tech Computer Science Engineering student at GLA University, Mathura (2025–2029), driven by curiosity for how clean software systems and data-driven applications work under the hood.',
    'My core focus lies in strengthening my foundation in Java, C, Python, and Data Structures & Algorithms while applying Object-Oriented Programming and database principles to build practical, maintainable projects.',
  ],
  interests: [
    {
      label: 'Software Development',
      icon: 'Code2',
      detail: 'Clean architecture, modular design, and reliable applications',
    },
    {
      label: 'Java Programming',
      icon: 'Braces',
      detail: 'OOP, layered architecture, JDBC, and backend fundamentals',
    },
    {
      label: 'Data Structures & Algorithms',
      icon: 'GitBranch',
      detail: 'Algorithmic thinking and 300+ LeetCode problems solved',
    },
    {
      label: 'Data Science & AI/ML',
      icon: 'Brain',
      detail: 'Analytical workflows with Python, NumPy, Pandas, and Matplotlib',
    },
    {
      label: 'Problem Solving',
      icon: 'Sparkles',
      detail: 'Breaking down complex challenges into structured solutions',
    },
  ],
  highlights: [
    { value: '300+', label: 'LeetCode Problems Solved' },
    { value: '2025–29', label: 'B.Tech CSE · GLA University' },
    { value: 'Java & Python', label: 'Primary Tech Focus' },
  ],
};

export const SKILL_CATEGORIES = [
  {
    id: 'languages',
    title: 'Programming Languages',
    icon: 'Terminal',
    accent: 'from-indigo-500/20 to-blue-500/10',
    skills: [
      { name: 'Java', icon: 'Braces', subtitle: 'OOP, Collections & JDBC' },
      { name: 'Python', icon: 'Code2', subtitle: 'Scripting & Data Analysis' },
      { name: 'C', icon: 'Terminal', subtitle: 'Procedural & Console Systems' },
      { name: 'SQL', icon: 'Database', subtitle: 'Relational Queries & MySQL' },
    ],
  },
  {
    id: 'data-science',
    title: 'Data Science',
    icon: 'BarChart3',
    accent: 'from-violet-500/20 to-indigo-500/10',
    skills: [
      { name: 'NumPy', icon: 'Cpu', subtitle: 'Numerical Arrays & Computation' },
      { name: 'Pandas', icon: 'Layers', subtitle: 'Data Manipulation & Cleaning' },
      { name: 'Matplotlib', icon: 'BarChart3', subtitle: 'Data Visualization & Plots' },
    ],
  },
  {
    id: 'core',
    title: 'Core Concepts',
    icon: 'Server',
    accent: 'from-sky-500/20 to-indigo-500/10',
    skills: [
      { name: 'Data Structures & Algorithms', icon: 'GitBranch', subtitle: 'Problem Solving & Complexity' },
      { name: 'Object-Oriented Programming', icon: 'Layers', subtitle: 'Abstraction, Encapsulation & Design' },
      { name: 'Operating Systems', icon: 'Cpu', subtitle: 'Processes, Memory & Scheduling' },
      { name: 'Computer Networks', icon: 'Network', subtitle: 'Protocols, Models & Architecture' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    icon: 'Wrench',
    accent: 'from-purple-500/20 to-sky-500/10',
    skills: [
      { name: 'Git & GitHub', icon: 'FolderGit2', subtitle: 'Version Control & Collaboration' },
      { name: 'IntelliJ IDEA', icon: 'Code', subtitle: 'Java Development & Debugging' },
    ],
  },
];

export const PROJECTS = [
  {
    id: 'library-management-system',
    title: 'Library Management System',
    category: 'Java & Database Application',
    description:
      'Console-based library management system with separate Admin and Student menus. Built using clean Repository and Service layers with persistent MySQL database connectivity via JDBC.',
    highlights: [
      'Role-separated Admin and Student interactive console menus',
      'Layered architecture separating Repository and Service responsibilities',
      'Persistent MySQL storage integrated via JDBC and OOP principles',
    ],
    technologies: ['Java', 'JDBC', 'OOP', 'MySQL'],
    githubUrl: 'https://github.com/harshitdixit715-stack/Library-Management',
    icon: 'BookOpen',
  },
  {
    id: 'quiz-game',
    title: 'Quiz Game',
    category: 'C Console Application',
    description:
      'Developed using C programming. An interactive console-based quiz game engineered with structured control flow, responsive user prompts, and real-time score tracking.',
    highlights: [
      'Interactive terminal interface built in C programming',
      'Modular question flow with instant answer evaluation',
      'Score calculation and structured console feedback',
    ],
    technologies: ['C', 'Console UI', 'Structured Programming'],
    githubUrl: 'https://github.com/harshitdixit715-stack/Quiz-Game',
    icon: 'Terminal',
  },
];

export const ACHIEVEMENTS = [
  {
    id: 'leetcode-300',
    title: '300+ Problems Solved on LeetCode',
    badge: 'Competitive Coding & DSA',
    description:
      'Demonstrated consistent problem-solving proficiency across arrays, strings, recursion, trees, graphs, and dynamic programming.',
    icon: 'Code2',
  },
  {
    id: 'adobe-hackathon',
    title: 'Adobe University Hackathon',
    badge: 'Hackathon Participation',
    description:
      'Participated in the Adobe University Hackathon, collaborating on problem analysis and rapid software solution ideation.',
    icon: 'Trophy',
  },
  {
    id: 'tcs-ion-achievement',
    title: 'TCS iON Certification',
    badge: 'Industry Recognition',
    description:
      'Earned TCS iON Certification, validating foundational professional and technical readiness.',
    icon: 'Award',
  },
  {
    id: 'gdg-gla',
    title: 'GDG on Campus – GLA University',
    badge: 'Developer Community',
    description:
      'Active engagement with Google Developer Groups (GDG) on Campus at GLA University, exploring modern engineering practices.',
    icon: 'Sparkles',
  },
];

export const EDUCATION = [
  {
    id: 'btech-cse',
    degree: 'B.Tech in Computer Science Engineering',
    institution: 'GLA University, Mathura',
    period: '2025–2029 (Expected)',
    score: 'Pursuing',
    details:
      'Focusing on Data Structures & Algorithms, Java Programming, Object-Oriented Design, Database Systems, Operating Systems, and Data Science.',
    current: true,
  },
  {
    id: 'intermediate',
    degree: 'Intermediate (Class XII)',
    institution: 'SKM Inter College, UP Board',
    period: 'Completed',
    score: '80.2%',
    details: 'Built a strong analytical foundation in Mathematics, Physics, and Computer fundamentals.',
    current: false,
  },
  {
    id: 'high-school',
    degree: 'High School (Class X)',
    institution: 'SKM Inter College, UP Board',
    period: 'Completed',
    score: '82%',
    details: 'Completed secondary education with distinction in core Science and Mathematics subjects.',
    current: false,
  },
];

export const CERTIFICATIONS = [
  {
    id: 'cert-tcs-ion',
    title: 'TCS iON Certificate',
    issuer: 'Tata Consultancy Services (TCS iON)',
    description:
      'Recognized for completing TCS iON certification coursework focused on foundational technical and career-readiness skills.',
    icon: 'BadgeCheck',
  },
  {
    id: 'cert-gdg-campus',
    title: 'GDG on Campus – GLA University',
    issuer: 'Google Developer Groups on Campus',
    description:
      'Certificate of engagement/participation with GDG on Campus at GLA University, Mathura.',
    icon: 'Award',
  },
];
