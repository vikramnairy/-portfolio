/**
 * Single source of truth for portfolio content.
 *
 * Rules for editing:
 * - Only add claims backed by real work, a public repository or an official record.
 * - Leave optional fields (liveUrl, githubUrl, resumeUrl, status) undefined rather than guessing.
 */

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

export interface ImageAsset {
  /** Base path without width suffix, e.g. '/images/coffee' → /images/coffee-640.webp, -1200.webp */
  base: string;
  width: number;
  height: number;
  alt: string;
  credit: { author: string; license: string; source: string };
}

export interface ContributionGroup {
  title: string;
  items: string[];
}

export interface SubProduct {
  name: string;
  status: string;
  summary: string;
  points: string[];
  technologies: string[];
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  current?: boolean;
  product?: { name: string; summary: string };
  groups: ContributionGroup[];
  alsoBuilding?: SubProduct;
  technologies: string[];
}

export type ProjectVisualKind = 'photo' | 'tenants' | 'dashboard' | 'ml';

export interface Project {
  id: string;
  name: string;
  subtitle: string;
  kind: string;
  status?: string;
  overview: string;
  problem: string;
  functionality: string[];
  contribution: string;
  technologies: string[];
  visual: ProjectVisualKind;
  image?: ImageAsset;
  githubUrl?: string;
  liveUrl?: string;
  linkNote?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  items: string[];
  note?: string;
}

export interface Education {
  id: string;
  degree: string;
  shortDegree: string;
  institution: string;
  location: string;
  period: string;
  cgpa: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
}

/* ------------------------------------------------------------------ */
/* Images (all from Wikimedia Commons, licences recorded per image)    */
/* ------------------------------------------------------------------ */

export const PORTRAIT = {
  sources: [
    { src: '/images/vikram-nairy-480.webp', width: 480 },
    { src: '/images/vikram-nairy-760.webp', width: 760 },
    { src: '/images/vikram-nairy-1074.webp', width: 1074 },
  ],
  fallback: '/images/vikram-nairy.jpg',
  width: 1074,
  height: 1464,
  alt: 'Portrait of Vikram Nairy wearing a navy suit and white shirt',
};

export const IMAGES = {
  coffee: {
    base: '/images/coffee',
    width: 1200,
    height: 1634,
    alt: 'Ripening red coffee cherries on a coffee plant in a Chikmagalur estate, Karnataka',
    credit: {
      author: 'Ashwin Kumar',
      license: 'CC BY-SA 2.0',
      source: 'https://commons.wikimedia.org/wiki/File:Chikmagalur_Coffee_Estate_(8322311510).jpg',
    },
  },
  code: {
    base: '/images/code',
    width: 1200,
    height: 800,
    alt: 'Source code in a dark code editor on a computer monitor',
    credit: {
      author: 'Sai Kiran Anagani',
      license: 'CC0',
      source: 'https://commons.wikimedia.org/wiki/File:CSS_code_on_a_screen_(Unsplash).jpg',
    },
  },
  server: {
    base: '/images/server',
    width: 1200,
    height: 800,
    alt: 'Rows of server racks with network cabling in a data centre',
    credit: {
      author: 'Carl Lender',
      license: 'CC BY 2.0',
      source: 'https://commons.wikimedia.org/wiki/File:Datacenter_Server_Racks_(22370909788).jpg',
    },
  },
  thali: {
    base: '/images/thali',
    width: 1200,
    height: 900,
    alt: 'A South Indian thali meal served on a banana leaf',
    credit: {
      author: 'Melanie M',
      license: 'CC BY 2.0',
      source: 'https://commons.wikimedia.org/wiki/File:A_Thali,_famous_South_Indian_meal_served_on_a_banana_leaf.jpg',
    },
  },
  pets: {
    base: '/images/pets',
    width: 1200,
    height: 1050,
    alt: 'A Chihuahua puppy and a tabby kitten playing together',
    credit: {
      author: 'S. J. Pyrotechnic',
      license: 'CC BY-SA 2.0',
      source: 'https://commons.wikimedia.org/wiki/File:Cute_cat_and_dog_1.jpg',
    },
  },
} satisfies Record<string, ImageAsset>;

/* ------------------------------------------------------------------ */
/* Personal                                                            */
/* ------------------------------------------------------------------ */

export const PERSONAL_INFO = {
  name: 'Vikram Nairy',
  title: 'Software Engineer · Full Stack Developer',
  role: 'Full Stack Engineer',
  heroLabel: 'Software Engineer / Full Stack Developer',
  heroHeading: "Hello, I'm Vikram Nairy.",
  heroHeadline: ['Designing experiences.', 'Building applications.', 'Solving real-world problems.'],
  heroIntro:
    "I'm a Full Stack Engineer passionate about creating modern web applications, developing intuitive interfaces, engineering reliable APIs and exploring intelligent software solutions.",
  summary:
    'I build modern software applications, develop intuitive user experiences, engineer reliable backend systems and turn real-world problems into practical technology solutions.',
  location: 'Bengaluru, Karnataka, India',
  /**
   * Set to a file in /public (for example '/Vikram_Nairy_Resume.pdf') to make the
   * Resume buttons download that PDF directly. When undefined, the buttons open the
   * built-in resume view, which can be saved as a PDF.
   */
  resumeUrl: undefined as string | undefined,
  contact: {
    email: 'vikramnairy17@gmail.com',
    github: 'https://github.com/vikramnairy',
    githubHandle: 'vikramnairy',
    linkedin: 'https://www.linkedin.com/in/vikram-nairy-548806280',
    linkedinHandle: 'vikram-nairy-548806280',
  },
  about: [
    'I am an MCA graduate from Bangalore Institute of Technology and a Full Stack Engineer at Shramic Networks, where I work on Shramic Krushi, a B2B workforce management platform for coffee estates in Karnataka.',
    'My work runs across the stack. On the frontend I build React and Flutter clients. On the backend I write Node.js, NestJS and TypeScript services, design REST APIs, and handle authentication and role-based access. Underneath, I model data in PostgreSQL with Prisma, MongoDB and Firebase Cloud Firestore.',
    'I also explore machine learning. My KCET Prediction Engine uses Python, XGBoost and Scikit-learn, from data preprocessing through model training and evaluation.',
    'I keep my problem solving sharp by practising data structures and algorithms in Java and C++.',
  ],
  interests: [
    'Frontend development',
    'Backend engineering',
    'REST API design',
    'Database design',
    'Authentication & access control',
    'Multi-tenant architecture',
    'AI & machine learning',
    'Data structures & algorithms',
  ],
};

/* ------------------------------------------------------------------ */
/* Experience                                                          */
/* ------------------------------------------------------------------ */

export const EXPERIENCES: Experience[] = [
  {
    id: 'shramic',
    role: 'Full Stack Engineer',
    company: 'Shramic Networks Private Limited',
    location: 'Koppal, India',
    period: 'February 2026 — Present',
    current: true,
    product: {
      name: 'Shramic Krushi',
      summary: 'B2B Coffee Estate Workforce Management Platform focused on Karnataka.',
    },
    groups: [
      {
        title: 'Frontend',
        items: ['Full-stack product development', 'React and Flutter client applications'],
      },
      {
        title: 'Backend',
        items: [
          'Node.js, NestJS and TypeScript backend development',
          'REST API development',
          'Background jobs for recovery and consistency checks',
        ],
      },
      {
        title: 'Security & onboarding',
        items: [
          'JWT authentication and role-based access control',
          'Super Admin, Writer and Estate Owner roles',
          'Estate onboarding and account provisioning',
        ],
      },
      {
        title: 'Data & quality',
        items: [
          'PostgreSQL, Prisma and Firebase Cloud Firestore integration',
          'Unit testing and Firebase Emulator integration testing',
        ],
      },
    ],
    alsoBuilding: {
      name: 'TrackBhojan',
      status: 'In development',
      summary: 'A tenant-aware platform built around a business membership model.',
      points: ['Customer application', 'Owner application', 'Super Admin application', 'Public Menu application'],
      technologies: ['Node.js', 'TypeScript', 'Express 5', 'Prisma'],
    },
    technologies: ['React', 'Flutter', 'Node.js', 'NestJS', 'TypeScript', 'PostgreSQL', 'Prisma', 'Cloud Firestore', 'JWT'],
  },
  {
    id: 'infosys',
    role: 'Software Developer Intern',
    company: 'Infosys Springboard 6.0',
    location: 'Remote',
    period: 'September 2025 — November 2025',
    groups: [
      {
        title: 'Contributions',
        items: [
          'Developed backend modules',
          'Built CRUD APIs',
          'Implemented JWT-based route security',
          'Added Socket.IO messaging',
          'Worked on MongoDB query optimisation',
        ],
      },
    ],
    technologies: ['Node.js', 'Express.js', 'MongoDB', 'JWT', 'Socket.IO', 'Git'],
  },
];

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */

export const PROJECTS: Project[] = [
  {
    id: 'shramic-krushi',
    name: 'Shramic Krushi',
    subtitle: 'B2B Coffee Estate Workforce Management Platform',
    kind: 'Professional · Shramic Networks',
    status: 'Ongoing',
    overview: 'A B2B platform for managing the workforce of coffee estates in Karnataka, with web and mobile clients on a shared backend.',
    problem: 'Coffee estates need one dependable system to onboard estates, manage their workforce and give each person the right level of access.',
    functionality: [
      'Workforce management for coffee estates',
      'Estate onboarding and account provisioning',
      'JWT authentication with Super Admin, Writer and Estate Owner roles',
      'Node.js, NestJS and TypeScript backend services, with background jobs for recovery and consistency checks',
      'React and Flutter frontend applications',
      'PostgreSQL with Prisma, and Firebase Cloud Firestore',
    ],
    contribution: 'Full-stack development across the client apps, backend services, authentication, onboarding, data layer and tests.',
    technologies: ['React', 'Flutter', 'NestJS', 'Node.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Firestore'],
    visual: 'photo',
    image: IMAGES.coffee,
    linkNote: 'Proprietary product. No public repository or demo.',
  },
  {
    id: 'trackbhojan',
    name: 'TrackBhojan',
    subtitle: 'Multi-tenant platform with four connected applications',
    kind: 'Product',
    status: 'In development',
    overview: 'A tenant-aware system built on a business membership model, where one backend serves four separate applications.',
    problem: 'Each business needs its own isolated data and staff, while customers, owners and platform admins each need a different application.',
    functionality: [
      'Tenant-aware architecture with a business membership model',
      'Customer application',
      'Owner application',
      'Super Admin application',
      'Public Menu application',
    ],
    contribution: 'Building the Node.js, TypeScript, Express 5 and Prisma backend. The product is still in development.',
    technologies: ['Node.js', 'TypeScript', 'Express 5', 'Prisma'],
    visual: 'tenants',
    image: IMAGES.thali,
    linkNote: 'In development. No public repository or demo yet.',
  },
  {
    id: 'smarteduconnect',
    name: 'SmartEduConnect',
    subtitle: 'Academic Management Platform',
    kind: 'Personal project',
    overview: 'A role-based web app with separate dashboards for admins, faculty, students and parents, backed by an Express and MongoDB REST API.',
    problem: 'Schools spread attendance, assignments, grades and communication across separate tools, and every role needs a different view of the same data.',
    functionality: [
      'Attendance management',
      'Assignments, submissions and grades',
      'JWT authentication with role-based access',
      'Real-time chat over Socket.IO',
      'MongoDB schemas designed with Mongoose',
      'Dashboard metrics APIs and CSV report export',
    ],
    contribution: 'Sole contributor: built the Express API, MongoDB models, JWT authentication and the React frontend.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Socket.IO', 'JWT'],
    visual: 'dashboard',
    githubUrl: 'https://github.com/vikramnairy/SmartEduConnect',
  },
  {
    id: 'kcet',
    name: 'KCET Prediction Engine',
    subtitle: 'Machine learning prediction system',
    kind: 'AI / ML project',
    status: 'Completed June 2026',
    overview: 'A prediction system for KCET (Karnataka Common Entrance Test) built in Python with XGBoost and Scikit-learn.',
    problem: 'Students preparing for KCET admissions want a data-driven estimate rather than guesswork.',
    functionality: ['Data preprocessing', 'Machine learning with XGBoost', 'Model training', 'Model evaluation', 'Prediction workflow'],
    contribution: 'Built the data preprocessing, model training, evaluation and prediction workflow.',
    technologies: ['Python', 'XGBoost', 'Scikit-learn'],
    visual: 'ml',
    linkNote: 'No public repository or demo linked.',
  },
  {
    id: 'cuddle',
    name: 'Cuddle and Care',
    subtitle: 'Pet Care Platform',
    kind: 'Personal project',
    overview: 'A pet adoption and care web application with a Flask backend and Firebase for authentication and storage.',
    problem: 'People who want to adopt or care for pets need one place to find animals, services and ways to help.',
    functionality: [
      'Pet adoption listings',
      'Donation interface',
      'Flask services with server-side sessions',
      'Firebase Authentication for sign-in',
      'Firebase real-time storage for pet records and uploaded images',
      'Server-rendered pages using Flask’s Jinja templates',
    ],
    contribution: 'Sole contributor: built the Flask routes, the Firebase integration and the pages.',
    technologies: ['Flask', 'Firebase', 'JavaScript', 'HTML', 'CSS'],
    visual: 'photo',
    image: IMAGES.pets,
    githubUrl: 'https://github.com/vikramnairy/Cuddle-N-Care',
  },
];

/** Smaller public work, listed briefly under the main showcase. */
export const MORE_WORK = [
  {
    name: 'Blog Platform (MERN)',
    detail: 'Express 5 API with JWT and Google OAuth through Passport, OTP email via Nodemailer, admin dashboard and notifications.',
    href: 'https://github.com/vikramnairy/blog-post-mern',
  },
];

/* ------------------------------------------------------------------ */
/* Skills                                                              */
/* ------------------------------------------------------------------ */

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    items: ['React.js', 'Flutter', 'HTML5', 'CSS3', 'JavaScript', 'TypeScript'],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    items: ['Node.js', 'NestJS', 'Express.js', 'Flask', 'REST APIs', 'JWT', 'Role-Based Access Control', 'Multi-Tenant Architecture'],
  },
  {
    id: 'databases',
    title: 'Databases',
    items: ['PostgreSQL', 'Prisma ORM', 'MongoDB', 'MySQL', 'Firebase Cloud Firestore'],
  },
  {
    id: 'ai',
    title: 'AI & Machine Learning',
    items: ['Python', 'XGBoost', 'Scikit-learn', 'Data Preprocessing', 'Model Training', 'Model Evaluation', 'Prediction Systems'],
  },
  {
    id: 'languages',
    title: 'Programming Languages',
    items: ['Java', 'C', 'C++', 'JavaScript', 'TypeScript', 'Python', 'SQL'],
    note: 'Data Structures & Algorithms in Java and C++, practised with Striver’s learning resources.',
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    items: ['Git', 'GitHub', 'Postman', 'VS Code', 'Linux', 'Docker'],
  },
  {
    id: 'ai-tools',
    title: 'AI Development Tools',
    items: ['Kiro AI IDE / Agent'],
  },
];

/* ------------------------------------------------------------------ */
/* Education & certifications                                          */
/* ------------------------------------------------------------------ */

export const EDUCATION: Education[] = [
  {
    id: 'mca',
    degree: 'Master of Computer Applications',
    shortDegree: 'MCA',
    institution: 'Bangalore Institute of Technology',
    location: 'Bengaluru',
    period: '2024 — 2026',
    cgpa: '9.48/10',
  },
  {
    id: 'bca',
    degree: 'Bachelor of Computer Applications',
    shortDegree: 'BCA',
    institution: 'Dr. B. B. Hegde First Grade College',
    location: 'Kundapura',
    period: '2021 — 2024',
    cgpa: '8.21/10',
  },
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: 'infosys-internship-cert',
    title: 'Infosys Springboard Virtual Internship 6.0',
    issuer: 'Infosys Springboard',
    date: 'January 2026',
    description: 'Backend development with Node.js, Express.js and MongoDB, REST APIs and Agile practices.',
  },
  {
    id: 'angular-cert',
    title: 'Angular Web Developer Certification',
    issuer: 'Infosys Springboard',
    date: 'June 2025',
    description: 'Components, routing, reactive forms, dependency injection and services in Angular.',
  },
];

/* ------------------------------------------------------------------ */
/* Navigation                                                          */
/* ------------------------------------------------------------------ */

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const;

export type SectionId = (typeof NAV_ITEMS)[number]['id'];
