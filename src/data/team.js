import {
  BadgeCheck,
  Camera,
  Clapperboard,
  Code2,
  Cpu,
  Database,
  Download,
  FileSpreadsheet,
  Globe2,
  HardDrive,
  Headset,
  KeyRound,
  LifeBuoy,
  MonitorCog,
  Palette,
  PenLine,
  Settings2,
  Wrench,
} from 'lucide-react'
import brianPhoto from '../assets/team/brian-mwape.jpg'
import dannyPhoto from '../assets/team/danny-mwansa.jpg'
import givenPhoto from '../assets/team/given-kalulu.jpg'
import isaacPhoto from '../assets/team/isaac-chundwe.jpg'
import { representatives } from './site.js'

const findRep = (id) => representatives.find((person) => person.id === id)

export const team = [
  {
    id: 'given-kalulu',
    name: 'Given Kalulu',
    role: 'Creative Media & Content Lead',
    photo: givenPhoto,
    photoAlt:
      'Portrait of Given Kalulu, Creative Media and Content Lead at SmartTech Digital Centre',
    summary:
      'Leads the visual side of the brand, turning ideas into photography, video, and content that people remember.',
    strengths: [
      { label: 'Content Creation', icon: PenLine },
      { label: 'Photography', icon: Camera },
      { label: 'Videography', icon: Clapperboard },
      { label: 'Graphic Design', icon: Palette },
    ],
    rep: findRep('lusaka'),
  },
  {
    id: 'brian-mwape',
    name: 'Brian Mwape',
    role: 'Graphic Design & IT Support Specialist',
    photo: brianPhoto,
    photoAlt:
      'Portrait of Brian Mwape, Graphic Design and IT Support Specialist at SmartTech Digital Centre',
    summary:
      'Shapes brand identities and visuals, then stays on hand for the everyday IT questions that keep clients moving.',
    strengths: [
      { label: 'Graphic Design', icon: Palette },
      { label: 'Branding', icon: BadgeCheck },
      { label: 'Basic IT Services', icon: Wrench },
      { label: 'Technical Assistance', icon: LifeBuoy },
    ],
    rep: findRep('ndola'),
  },
  {
    id: 'isaac-chundwe',
    name: 'Isaac Chundwe',
    role: 'Lead Software & IT Solutions Engineer',
    photo: isaacPhoto,
    photoAlt:
      'Portrait of Isaac Chundwe, Lead Software and IT Solutions Engineer at SmartTech Digital Centre',
    summary:
      'Designs and builds the websites, software, and database systems clients run their work on, from first plan to deployment.',
    strengths: [
      { label: 'Web Development', icon: Globe2 },
      { label: 'Software Development', icon: Code2 },
      { label: 'Database Systems', icon: Database },
      { label: 'Operating System Installation', icon: MonitorCog },
      { label: 'Software Configuration', icon: Settings2 },
      { label: 'Hardware and Software Troubleshooting', icon: Wrench },
      { label: 'Digital Solutions', icon: Cpu },
    ],
    rep: findRep('chibombo'),
  },
  {
    id: 'danny-mwansa',
    name: 'Danny Mwansa',
    role: 'IT Systems & Technical Support Specialist',
    photo: dannyPhoto,
    photoAlt:
      'Portrait of Danny Mwansa, IT Systems and Technical Support Specialist at SmartTech Digital Centre',
    summary:
      'Sets up, activates, and maintains the systems clients use every day, with patient support when something goes wrong.',
    strengths: [
      { label: 'Operating System Installation', icon: MonitorCog },
      { label: 'Windows Configuration and Activation', icon: KeyRound },
      { label: 'Microsoft Office Installation and Activation', icon: FileSpreadsheet },
      { label: 'Software Installation', icon: Download },
      { label: 'Hardware Maintenance', icon: HardDrive },
      { label: 'Technical Support', icon: Headset },
    ],
    rep: findRep('kabwe'),
  },
]

export const teamIntro =
  'Our team combines creativity, technical expertise, and innovation to deliver quality technology solutions.'
