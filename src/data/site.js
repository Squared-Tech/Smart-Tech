export const whatsappNumber = '260763884623'
export const whatsappLabel = 'Chat with us on WhatsApp'
export const representativeWhatsappLabel = 'Talk to a Representative'

export const site = {
  name: 'SmartTech Digital Centre',
  shortName: 'SmartTech',
  tagline: 'Smart Digital Solutions. Real Business Growth.',
  description:
    'SmartTech Digital Centre is an ICT, software development, digital services, and business support centre with representatives serving Chibombo, Kabwe, Lusaka, and Ndola, Zambia.',
  email: 'chundweisaac@gmail.com',
  emailHref: 'mailto:chundweisaac@gmail.com',
  coverage: ['Chibombo', 'Kabwe', 'Lusaka', 'Ndola', 'All of Zambia'],
}

export const representatives = [
  {
    id: 'lusaka',
    town: 'Lusaka',
    name: 'Given Kalulu',
  },
  {
    id: 'chibombo',
    town: 'Chibombo',
    name: 'Isaac Chundwe',
  },
  {
    id: 'ndola',
    town: 'Ndola',
    name: 'Brian Mwape',
  },
  {
    id: 'kabwe',
    town: 'Kabwe',
    name: 'Danny Mwansa',
  },
]

export const defaultRepresentativeId = 'chibombo'

let activeRepresentativeId = defaultRepresentativeId

export const isRepresentativeId = (id) => representatives.some((rep) => rep.id === id)

export const getRepresentative = (id = activeRepresentativeId) =>
  representatives.find((rep) => rep.id === id) ||
  representatives.find((rep) => rep.id === defaultRepresentativeId) ||
  representatives[0]

export const setActiveRepresentative = (id) => {
  if (isRepresentativeId(id)) activeRepresentativeId = id
  return getRepresentative()
}

export const repLocationLabel = (rep) => rep.town
export const repAreaLabel = (rep) => `${rep.town} representative`

const enquiryIntro = 'Hello SmartTech Digital Centre, this is a website enquiry.'

export const whatsappLink = (message = '') => {
  const body = message
    ? `${enquiryIntro}\n\n${message}`
    : `${enquiryIntro}\n\nI would like to enquire about your services.`
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(body)}`
}

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Team', to: '/team' },
  { label: 'Services', to: '/services' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Promotions', to: '/promotions' },
  { label: 'Contact', to: '/contact' },
]

export const govDisclaimer =
  'SmartTech Digital Centre provides application assistance and document preparation only. We are not a government agency, and all registrations, approvals, and official documents remain the responsibility of the relevant authority.'

export const links = {
  email: site.emailHref,
}
