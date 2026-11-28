export const quoteServices = [
  { id: 'web-design', label: 'Web Design and Development' },
  { id: 'software', label: 'Software and Web Application Development' },
  { id: 'database', label: 'Database Design and Management' },
  { id: 'it-support', label: 'IT Support and Technical Services' },
  { id: 'graphic-design', label: 'Graphic Design and Branding' },
  { id: 'data', label: 'Data Entry, Annotation and Analysis' },
  { id: 'office', label: 'Microsoft Office and Document Services' },
  { id: 'printing', label: 'Printing Services' },
  { id: 'business-support', label: 'Business Support and Online Registrations' },
  { id: 'research', label: 'Research, Proposals and Documentation' },
]

export const budgetOptions = [
  { value: 'under-2000', label: 'Under K2,000' },
  { value: '2000-5000', label: 'K2,000 to K5,000' },
  { value: '5000-15000', label: 'K5,000 to K15,000' },
  { value: '15000-40000', label: 'K15,000 to K40,000' },
  { value: 'above-40000', label: 'Above K40,000' },
  { value: 'not-sure', label: 'Not sure yet' },
]

export const quoteServiceLabel = (id) =>
  quoteServices.find((service) => service.id === id)?.label || id

const categoryServiceMap = {
  'web and software development': ['web-design', 'software'],
  'data and ai services': ['data'],
  'microsoft office and document services': ['office'],
  'business and online services': ['business-support'],
  'research and professional writing': ['research'],
  'graphic design and branding': ['graphic-design'],
  'cvs and professional documents': ['office'],
  'printing and digital support': ['printing'],
}

export function servicesFromQuery(value) {
  const text = String(value || '').toLowerCase().trim()
  if (!text) return []

  const exact = quoteServices.find((service) => service.label.toLowerCase() === text)
  if (exact) return [exact.id]
  if (categoryServiceMap[text]) return categoryServiceMap[text]

  const selected = new Set()
  const add = (...ids) => ids.forEach((id) => selected.add(id))

  if (/web|website/.test(text)) add('web-design')
  if (/software|application/.test(text)) add('software')
  if (/database/.test(text)) add('database')
  if (/it support|technical/.test(text)) add('it-support')
  if (/graphic|branding/.test(text)) add('graphic-design')
  if (/data|annotation|analytic/.test(text)) add('data')
  if (/office|document|cv/.test(text)) add('office')
  if (/print/.test(text)) add('printing')
  if (/business|online|registration/.test(text)) add('business-support')
  if (/research|writing|proposal/.test(text)) add('research')

  return quoteServices.filter((service) => selected.has(service.id)).map((service) => service.id)
}

export const budgetLabel = (value) =>
  budgetOptions.find((option) => option.value === value)?.label || value

export const enquiryStatuses = [
  { value: 'new', label: 'New' },
  { value: 'reviewing', label: 'Reviewing' },
  { value: 'quoted', label: 'Quoted' },
  { value: 'in-progress', label: 'In Progress' },
  { value: 'completed', label: 'Completed' },
  { value: 'rejected', label: 'Rejected' },
]

export const statusLabel = (value) =>
  enquiryStatuses.find((status) => status.value === value)?.label || value