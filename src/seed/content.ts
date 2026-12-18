import type { Project } from '../payload-types'
import { h2, h3, p, richText, ul } from './lexical'

/** Original placeholder copy for Planit Constructions. Replace with the client's content. */

export const services = [
  {
    title: 'Architecture',
    slug: 'architecture',
    shortDescription:
      'Site-led home design, from the first sketch to approved drawings, shaped around how your family lives.',
    intro: 'Good homes start with listening. We study your plot, your routines and your budget before drawing a single line.',
    points: ['Site analysis and Vastu-aware planning', '3D walkthroughs before construction begins', 'Structural and MEP drawings', 'Approvals support with the local authority'],
  },
  {
    title: 'Construction',
    slug: 'construction',
    shortDescription:
      'Turnkey home construction with fixed-price contracts, weekly progress updates and a dedicated site engineer.',
    intro: 'One team, one contract, one point of contact. We build what we design, so nothing is lost between drawing and site.',
    points: ['Fixed-price, itemised quotations', 'Quality checks at every stage', 'Weekly photo updates on WhatsApp', 'Branded materials with test reports'],
  },
  {
    title: 'Interiors',
    slug: 'interiors',
    shortDescription:
      'Warm, practical interiors with custom joinery, lighting design and finishes chosen to age well.',
    intro: 'Interiors that feel calm on day one and still work ten years later, designed together with the architecture.',
    points: ['Space planning and furniture layouts', 'Modular kitchens and wardrobes', 'Lighting and electrical design', 'Material and finish selection'],
  },
  {
    title: 'Landscaping',
    slug: 'landscaping',
    shortDescription:
      'Gardens, courtyards and terraces planted for the local climate and planned for easy upkeep.',
    intro: 'Outdoor spaces that cool the house, collect rainwater and give your family somewhere to slow down.',
    points: ['Native, low-water planting', 'Courtyards and terrace gardens', 'Rainwater harvesting', 'Outdoor lighting and paving'],
  },
  {
    title: 'Renovation',
    slug: 'renovation',
    shortDescription:
      'Careful renovations and extensions that update older homes without losing what made them special.',
    intro: 'We assess the structure first, then plan upgrades that add space, light and value with as little disruption as possible.',
    points: ['Structural assessment and repair', 'Floor additions and extensions', 'Kitchen and bathroom upgrades', 'Waterproofing and re-wiring'],
  },
] as const

export const serviceContent = (service: (typeof services)[number]) =>
  richText(
    p(service.intro),
    h2('What is included'),
    ul([...service.points]),
    h2('How we work'),
    p('Every engagement begins with a site visit and a conversation about your needs. You receive a written scope, a clear timeline and an itemised estimate before any work begins.'),
    p('During the project a single project manager keeps you informed, and you can see progress on site at any time.'),
  )

export const faqs = [
  { question: 'How much does it cost to build a house?', category: 'cost', answer: 'Costs depend on the size, specification and site conditions. After a site visit we share an itemised estimate with a per-square-foot breakdown so you can compare options clearly.', services: ['construction'] },
  { question: 'Do you offer fixed-price contracts?', category: 'cost', answer: 'Yes. Once the drawings and specifications are final, we sign a fixed-price contract. Any change you request later is priced and approved in writing before work starts.', services: ['construction'] },
  { question: 'How are payments structured?', category: 'cost', answer: 'Payments are linked to construction milestones such as foundation, slab and finishing, so you only pay for work that is complete.', services: [] },
  { question: 'How long does it take to build a home?', category: 'construction', answer: 'A typical two-storey home takes 9 to 14 months from groundbreaking, depending on size and finishes. We share a stage-by-stage schedule before starting.', services: ['construction'] },
  { question: 'Can I visit the site during construction?', category: 'construction', answer: 'Of course. Your site engineer will arrange visits at any stage, and you receive weekly photo updates as well.', services: ['construction', 'renovation'] },
  { question: 'Do you help with building approvals?', category: 'design', answer: 'Yes. Our architects prepare the drawings required for plan sanction and guide you through the approval process.', services: ['architecture'] },
  { question: 'Can you design interiors for a home you did not build?', category: 'interiors', answer: 'Yes. We take on interior projects for new and existing homes and apartments.', services: ['interiors'] },
  { question: 'Which areas do you work in?', category: 'general', answer: 'We work across the city and its surrounding areas. Contact us with your location and we will confirm.', services: [] },
] as const

type ProjectSeed = {
  title: string
  slug: string
  status: Project['status']
  category: Project['category']
  location: string
  areaSqft: number
  year: number
  featured: boolean
  services: string[]
  kind: 'exterior' | 'interior'
  summary: string
}

export const projects: ProjectSeed[] = [
  { title: 'Courtyard House', slug: 'courtyard-house', status: 'completed', category: 'residential', location: 'Whitefield', areaSqft: 3400, year: 2025, featured: true, services: ['architecture', 'construction', 'landscaping'], kind: 'exterior', summary: 'A family home arranged around a planted central courtyard that brings light and cross-ventilation into every room.' },
  { title: 'Terrace Villa', slug: 'terrace-villa', status: 'completed', category: 'residential', location: 'Sarjapur Road', areaSqft: 4200, year: 2024, featured: true, services: ['architecture', 'construction', 'interiors'], kind: 'exterior', summary: 'Stepped terraces give each floor its own garden and shade the rooms below from the afternoon sun.' },
  { title: 'Brick & Light Residence', slug: 'brick-and-light-residence', status: 'ongoing', category: 'residential', location: 'Hennur', areaSqft: 2800, year: 2026, featured: true, services: ['architecture', 'construction'], kind: 'exterior', summary: 'Exposed brick walls and deep window reveals keep this compact home cool without relying on air-conditioning.' },
  { title: 'Lakeside Apartment Interiors', slug: 'lakeside-apartment-interiors', status: 'completed', category: 'interiors', location: 'Hebbal', areaSqft: 1850, year: 2025, featured: true, services: ['interiors'], kind: 'interior', summary: 'Oak joinery, soft lime-wash walls and hidden storage turn a standard apartment into a calm retreat.' },
  { title: 'Studio Office Fit-out', slug: 'studio-office-fit-out', status: 'completed', category: 'commercial', location: 'Indiranagar', areaSqft: 2600, year: 2024, featured: false, services: ['interiors', 'renovation'], kind: 'interior', summary: 'A converted bungalow becomes a bright design studio with flexible workspaces and a shared kitchen.' },
  { title: 'Heritage Home Renewal', slug: 'heritage-home-renewal', status: 'ongoing', category: 'renovation', location: 'Basavanagudi', areaSqft: 3100, year: 2026, featured: true, services: ['renovation', 'interiors'], kind: 'exterior', summary: 'Restoring a 1960s family home: new structure where needed, original details kept wherever possible.' },
  { title: 'Garden Pavilion', slug: 'garden-pavilion', status: 'completed', category: 'landscaping', location: 'Devanahalli', areaSqft: 5200, year: 2023, featured: false, services: ['landscaping', 'architecture'], kind: 'exterior', summary: 'A shaded pavilion, native planting and a rainwater pond on a weekend farmhouse plot.' },
  { title: 'Twin Gable Homes', slug: 'twin-gable-homes', status: 'ongoing', category: 'residential', location: 'Yelahanka', areaSqft: 6400, year: 2026, featured: false, services: ['architecture', 'construction', 'landscaping'], kind: 'exterior', summary: 'Two homes for two generations of one family, sharing a garden while keeping their own entrances.' },
]

export const projectDescription = (project: ProjectSeed) =>
  richText(
    p(project.summary),
    h3('The brief'),
    p('The family wanted a home that would be easy to maintain, stay comfortable through the summer and leave room to grow.'),
    h3('Our approach'),
    p('We oriented the plan to the site, kept the structure simple and used durable, locally available materials. Every decision was checked against the budget agreed at the start.'),
  )

export const testimonials = [
  { name: 'Anita & Rahul M.', role: 'Homeowners, Whitefield', quote: 'Planit made building our first home feel simple. The weekly updates meant we never had to wonder what was happening on site.', rating: 5, featured: true },
  { name: 'Suresh K.', role: 'Homeowner, Sarjapur Road', quote: 'The final cost matched the estimate. That alone made the whole experience stress-free.', rating: 5, featured: true },
  { name: 'Divya R.', role: 'Interiors client, Hebbal', quote: 'They listened to how we actually live and designed storage for everything. The apartment feels twice as big.', rating: 5, featured: true },
  { name: 'Farhan A.', role: 'Studio owner, Indiranagar', quote: 'Our office was finished on schedule, and the team handled every approval and detail.', rating: 4, featured: true },
  { name: 'Lakshmi & Venkat S.', role: 'Renovation clients, Basavanagudi', quote: 'They kept the character of our old house while making it safe and comfortable for the next thirty years.', rating: 5, featured: true },
  { name: 'Meera P.', role: 'Homeowner, Yelahanka', quote: 'Clear drawings, honest advice and a site that was always clean and organised.', rating: 5, featured: false },
]

export const jobs = [
  {
    title: 'Site Engineer (Civil)',
    location: 'On site, across the city',
    type: 'full-time' as const,
    description: richText(
      p('Lead day-to-day work on two or three residential sites, coordinating trades and keeping quality and safety on track.'),
      h3('You will'),
      ul(['Plan weekly work and material requirements', 'Run quality checks at every construction stage', 'Share progress updates with clients and the project manager']),
      h3('You bring'),
      ul(['A degree or diploma in civil engineering', '3+ years of residential site experience', 'Clear communication in English and the local language']),
    ),
  },
  {
    title: 'Interior Designer',
    location: 'Studio',
    type: 'full-time' as const,
    description: richText(
      p('Design warm, practical interiors with our architecture team, from concept through to site execution.'),
      h3('You bring'),
      ul(['A degree in interior design or architecture', 'A portfolio of completed residential work', 'Working knowledge of SketchUp or similar 3D tools']),
    ),
  },
]

export const workSteps = [
  { title: 'Meet & listen', description: 'We visit your site and learn about your family, plans and budget.' },
  { title: 'Concept design', description: 'Floor plans and 3D views that show how your home will look and feel.' },
  { title: 'Estimate & contract', description: 'An itemised, fixed-price estimate and a clear stage-wise schedule.' },
  { title: 'Approvals', description: 'Working drawings, structural design and help with plan sanction.' },
  { title: 'Construction', description: 'A dedicated site engineer, quality checks at every stage and weekly updates.' },
  { title: 'Handover & care', description: 'A final walkthrough, documentation and support after you move in.' },
]
