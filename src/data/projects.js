import smarttechCover from '../assets/projects/smarttech-cover.jpg'
import nuAccessCover from '../assets/projects/nu-access-cover.jpg'
import smartMoneyCover from '../assets/projects/smartmoney-cover.jpg'

export const projects = [
  {
    slug: 'smarttech-digital-platform',
    title: 'SmartTech Digital Centre website and digital services platform',
    shortTitle: 'SmartTech digital platform',
    category: 'Websites & web applications',
    preview: 'website',
    cover: smarttechCover,
    service: 'Web and software development',
    featured: true,
    summary:
      'A complete digital home for SmartTech, covering services, projects, promotions, nationwide coverage, and enquiries.',
    description: [
      'This platform brings the full SmartTech service offering into one clear, professional experience. Visitors can explore eight service categories, browse selected project work, review current offers, and send an enquiry directly through WhatsApp.',
      'The site is built as a responsive multi-page React application with a reusable component system, editable content files, and a WhatsApp-first contact flow that works without a backend.',
    ],
    scope: [
      'Brand-led design system with purple identity and bubble backgrounds',
      'Responsive multi-page website with route transitions',
      'Reusable service, project, and promotion components',
      'WhatsApp enquiry flow with form validation',
      'Search-friendly page metadata and Open Graph tags',
    ],
    tags: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'React Router'],
  },
  {
    slug: 'nu-access-student-management',
    title: 'NU-Access student management system',
    shortTitle: 'NU-Access student system',
    category: 'Software & database systems',
    preview: 'dashboard',
    cover: nuAccessCover,
    service: 'Web and software development',
    featured: true,
    summary:
      'A student management system concept that brings records, enrolment details, and access to student information into one organised interface.',
    description: [
      'NU-Access focuses on one of the most common administrative needs in education: keeping student records consistent and easy to reach.',
      'The system organises student profiles, enrolment details, and access to information through an administrative dashboard backed by a structured database.',
    ],
    scope: [
      'Student profile and record management',
      'Enrolment and access information',
      'Administrative dashboard views',
      'Database structure for student data',
    ],
    tags: ['Student records', 'Admin dashboard', 'Database', 'Web application'],
  },
  {
    slug: 'smartmoney-management-system',
    title: 'SmartMoney mobile money management system',
    shortTitle: 'SmartMoney management system',
    category: 'Software & database systems',
    preview: 'mobile',
    cover: smartMoneyCover,
    service: 'Web and software development',
    featured: true,
    summary:
      'A mobile money management system for recording transactions, tracking balances, and reviewing activity through clear reports.',
    description: [
      'SmartMoney brings mobile money activity into one organised system, so transactions and balances are easier to follow.',
      'The interface is designed around everyday use: record a transaction, check balances, and review activity in a report view without digging through messages or notebooks.',
    ],
    scope: [
      'Transaction recording and history',
      'Balance tracking',
      'Activity reports',
      'Mobile-friendly interface',
    ],
    tags: ['Finance tracking', 'Mobile UI', 'Reporting', 'Database'],
  },
]

export const projectCategories = [
  'All projects',
  ...new Set(projects.map((project) => project.category)),
]

export const getProject = (slug) => projects.find((project) => project.slug === slug)
