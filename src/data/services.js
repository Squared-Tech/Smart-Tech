import {
  BrainCircuit,
  Code2,
  FileSpreadsheet,
  FileText,
  Globe2,
  Palette,
  PenLine,
  Printer,
} from 'lucide-react'

export const serviceCategories = [
  {
    id: 'web',
    title: 'Web and software development',
    icon: Code2,
    blurb:
      'Websites, web applications, custom software, and database solutions designed around how your organisation actually works.',
    items: [
      'Website design and development',
      'Web application development',
      'Custom software development',
      'Database design and management',
      'Business systems and information management solutions',
    ],
  },
  {
    id: 'data-ai',
    title: 'Data and AI services',
    icon: BrainCircuit,
    blurb:
      'Accurate data entry, cleaning, annotation, and preparation for analysis and AI training, handled with care and confidentiality.',
    items: [
      'Data entry',
      'Data editing and cleaning',
      'Data annotation and labeling',
      'Data analysis and reporting',
      'AI training data preparation',
      'Data organisation and processing',
    ],
  },
  {
    id: 'office',
    title: 'Microsoft Office and document services',
    icon: FileSpreadsheet,
    blurb:
      'Professional Word, Excel, PowerPoint, and Publisher work, from clean formatting to complete business reports.',
    items: [
      'Microsoft Word document preparation',
      'Microsoft Excel spreadsheets and data processing',
      'Microsoft PowerPoint presentations',
      'Microsoft Publisher and publication design',
      'Professional document formatting',
      'Business reports and document preparation',
    ],
  },
  {
    id: 'business-online',
    title: 'Business and online services',
    icon: Globe2,
    blurb:
      'Practical assistance with registrations, online applications, email recovery, and digital business documentation.',
    items: [
      'Online business registration support',
      'TPIN registration assistance',
      'PACRA registration assistance',
      'ZEMA and ECZ online application assistance',
      'Email recovery assistance',
      'Online application and form-filling support',
      'Digital business documentation',
    ],
    note: 'We provide application assistance only and are not a government agency. All approvals and official documents are issued by the relevant authority.',
  },
  {
    id: 'writing',
    title: 'Research and professional writing',
    icon: PenLine,
    blurb:
      'Well-structured proposals, business plans, reports, and research documents written and formatted to a professional standard.',
    items: [
      'Business proposals',
      'Business plans',
      'Project proposals',
      'Research writing and document preparation',
      'Professional reports',
      'Assignment typing and formatting',
    ],
  },
  {
    id: 'design',
    title: 'Graphic design and branding',
    icon: Palette,
    blurb:
      'Logos, business cards, flyers, social media graphics, and print-ready designs that keep your brand consistent.',
    items: [
      'Logo design',
      'Business cards',
      'Posters and flyers',
      'Business advertisements',
      'Social media graphics',
      'ID cards',
      'Receipts, invoices, and quotations',
    ],
  },
  {
    id: 'cv',
    title: 'CVs and professional documents',
    icon: FileText,
    blurb:
      'CVs, cover letters, application letters, and business correspondence that present you and your work clearly.',
    items: [
      'Professional CV and resume design',
      'Cover letters',
      'Job application letters',
      'Official letters',
      'Business correspondence',
      'Professional document editing',
    ],
  },
  {
    id: 'printing',
    title: 'Printing and digital support',
    icon: Printer,
    blurb:
      'Printing, photocopying, scanning, document editing, and general computer support arranged through your representative.',
    items: [
      'Document printing',
      'Photocopying',
      'Document scanning',
      'Document editing',
      'General computer and digital services',
    ],
  },
]

const shortTitles = {
  web: 'Web & software',
  'data-ai': 'Data & AI',
  office: 'Office & docs',
  'business-online': 'Business online',
  writing: 'Research & writing',
  design: 'Design & branding',
  cv: 'CVs & docs',
  printing: 'Printing & support',
}

export const serviceShortTitle = (category) => shortTitles[category.id] || category.title

export const featuredServices = serviceCategories.filter((category) =>
  ['web', 'data-ai', 'office', 'business-online', 'design', 'cv'].includes(category.id),
)
