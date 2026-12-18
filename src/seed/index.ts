/**
 * Fills the database with placeholder content: `pnpm seed`.
 * Replaces existing content (pages, services, projects, testimonials, FAQs, jobs, media and
 * globals). Users and Leads are never touched.
 */
import config from '@payload-config'
import { type CollectionSlug, getPayload, type Payload, type RequestContext } from 'payload'

import type { Media } from '../payload-types'
import { faqs, jobs, projectDescription, projects, serviceContent, services, testimonials, workSteps } from './content'
import { logoImage, logoOriginal, placeholderImage, placeholderPdf, type PlaceholderKind } from './images'
import { p, richText } from './lexical'

const context: RequestContext = { disableRevalidate: true }
const RESET: CollectionSlug[] = ['pages', 'projects', 'services', 'faqs', 'testimonials', 'jobs', 'media']

let imageCount = 0

const uploadImage = async (payload: Payload, alt: string, kind: PlaceholderKind = 'exterior'): Promise<Media> => {
  imageCount += 1
  const data = await placeholderImage(kind, imageCount)
  return payload.create({
    collection: 'media',
    context,
    data: { alt },
    file: { data, mimetype: 'image/jpeg', name: `placeholder-${imageCount}.jpg`, size: data.length },
  })
}

const uploadFile = async (payload: Payload, alt: string, data: Buffer, name: string, mimetype: string) =>
  payload.create({ collection: 'media', context, data: { alt }, file: { data, mimetype, name, size: data.length } })

async function seed(): Promise<void> {
  const payload = await getPayload({ config })
  payload.logger.info('Seeding: clearing existing content…')
  // Home page blocks hold required media relations, so empty them before media is removed.
  await payload.updateGlobal({ slug: 'home-page', data: { layout: [] }, context })
  for (const collection of RESET) {
    const { docs } = await payload.find({ collection, limit: 0, depth: 0, pagination: false, draft: true })
    for (const doc of docs) await payload.delete({ collection, id: doc.id, context, overrideAccess: true })
  }

  payload.logger.info('Seeding: generating placeholder media…')
  const logo = await uploadFile(payload, 'Plan It – Designing Tomorrow logo', await logoImage(), 'planit-logo.png', 'image/png')
  const favicon = await uploadFile(payload, 'Plan It logo', await logoOriginal(), 'planit-favicon.jpg', 'image/jpeg')
  const brochure = await uploadFile(payload, 'Planit Constructions brochure', placeholderPdf(), 'planit-brochure.pdf', 'application/pdf')
  const heroImage = await uploadImage(payload, 'Contemporary two-storey home at dusk')
  const aboutImage = await uploadImage(payload, 'Planit team reviewing drawings on site')
  const missionImage = await uploadImage(payload, 'Light-filled living room in a Planit home', 'interior')
  const galleryImages: Media[] = []
  for (let i = 1; i <= 6; i++) {
    galleryImages.push(await uploadImage(payload, `Planit project detail ${i}`, i % 3 === 0 ? 'interior' : 'exterior'))
  }

  payload.logger.info('Seeding: services…')
  const serviceDocs = new Map<string, number>()
  for (const [order, service] of services.entries()) {
    const kind: PlaceholderKind = service.slug === 'interiors' ? 'interior' : 'exterior'
    const doc = await payload.create({
      collection: 'services',
      context,
      data: {
        title: service.title,
        slug: service.slug,
        shortDescription: service.shortDescription,
        content: serviceContent(service),
        heroImage: (await uploadImage(payload, `${service.title} by Planit Constructions`, kind)).id,
        gallery: [
          { image: (await uploadImage(payload, `${service.title} project view 1`, kind)).id },
          { image: (await uploadImage(payload, `${service.title} project view 2`, kind)).id },
          { image: (await uploadImage(payload, `${service.title} project view 3`, kind)).id },
        ],
        order,
        _status: 'published',
      },
    })
    serviceDocs.set(service.slug, doc.id)
  }

  payload.logger.info('Seeding: FAQs…')
  const faqsByService = new Map<string, number[]>()
  for (const [order, faq] of faqs.entries()) {
    const doc = await payload.create({
      collection: 'faqs',
      context,
      data: { question: faq.question, answer: richText(p(faq.answer)), category: faq.category, order },
    })
    for (const slug of faq.services) faqsByService.set(slug, [...(faqsByService.get(slug) ?? []), doc.id])
  }
  for (const [slug, ids] of faqsByService) {
    await payload.update({ collection: 'services', id: serviceDocs.get(slug) as number, context, data: { faqs: ids } })
  }

  payload.logger.info('Seeding: projects…')
  for (const project of projects) {
    const cover = await uploadImage(payload, `${project.title}, ${project.location}`, project.kind)
    const gallery = []
    for (let i = 1; i <= 5; i++) {
      const kind: PlaceholderKind = i % 2 === 0 ? 'interior' : project.kind
      gallery.push({ image: (await uploadImage(payload, `${project.title} – view ${i}`, kind)).id })
    }
    await payload.create({
      collection: 'projects',
      context,
      data: {
        title: project.title,
        slug: project.slug,
        status: project.status,
        category: project.category,
        location: project.location,
        areaSqft: project.areaSqft,
        year: project.year,
        featured: project.featured,
        coverImage: cover.id,
        gallery,
        description: projectDescription(project),
        services: project.services.map((slug) => serviceDocs.get(slug) as number),
        _status: 'published',
      },
    })
  }

  payload.logger.info('Seeding: testimonials and jobs…')
  for (const testimonial of testimonials) {
    await payload.create({ collection: 'testimonials', context, data: testimonial })
  }
  for (const job of jobs) {
    await payload.create({ collection: 'jobs', context, data: { ...job, isOpen: true } })
  }

  payload.logger.info('Seeding: pages…')
  const pages = [
    {
      title: 'About Us',
      slug: 'about',
      intro: 'A design-and-build studio for homes, bringing architects, engineers and interior designers together under one roof.',
      layout: [
        { blockType: 'aboutTeaser' as const, heading: 'Homes designed around the people who live in them', text: 'Planit Constructions was founded on a simple idea: the people who design a home should also be responsible for building it. That single line of responsibility means fewer surprises, honest pricing and homes that turn out the way they were drawn.', image: aboutImage.id, link: { label: 'See our work', url: '/projects' } },
        { blockType: 'stats' as const, items: [{ number: '150+', label: 'Homes built' }, { number: '12', label: 'Years of experience' }, { number: '40+', label: 'In-house specialists' }, { number: '98%', label: 'Handed over on time' }] },
        { blockType: 'mission' as const, heading: 'Build honestly. Build to last.', text: 'We believe a home is the biggest investment most families make. Our mission is to make that investment safe: clear contracts, quality materials, and a team that stays accountable long after handover.', image: missionImage.id },
        { blockType: 'cta' as const, heading: 'Start your home with a conversation', text: 'Tell us about your plot and your plans. We will call you back within one working day.', showLeadForm: true },
      ],
    },
    {
      title: 'How We Work',
      slug: 'work-cycle',
      intro: 'Six clear stages take your home from first meeting to handover, with one team accountable at every step.',
      layout: [
        { blockType: 'workSteps' as const, heading: 'From first meeting to moving in', steps: workSteps.map((step, i) => ({ number: String(i + 1).padStart(2, '0'), ...step })) },
        { blockType: 'cta' as const, heading: 'Ready for step one?', text: 'Book a free site visit with our architects.', showLeadForm: false, button: { label: 'Request a call', url: '/contact' } },
      ],
    },
    { title: 'Terms of Use', slug: 'terms', intro: 'Placeholder terms. Replace with text reviewed by your legal adviser.', layout: [{ blockType: 'richText' as const, content: richText(p('These placeholder terms describe how visitors may use this website. Replace this text with your final terms of use before launch.'), p('All content, drawings and photographs on this site belong to Planit Constructions unless stated otherwise.')) }] },
    { title: 'Privacy Policy', slug: 'privacy', intro: 'Placeholder policy. Replace with text reviewed by your legal adviser.', layout: [{ blockType: 'richText' as const, content: richText(p('When you submit the enquiry form we store your name, phone number, email address and message so that our team can contact you about your project.'), p('We do not sell your information. Contact us to have your details removed at any time. Replace this text with your final privacy policy before launch.')) }] },
    { title: 'Our Services', slug: 'services', intro: 'Architecture, construction, interiors, landscaping and renovation, delivered by one accountable team.', layout: [{ blockType: 'cta' as const, heading: 'Not sure where to start?', text: 'Tell us about your project and we will recommend the right services.', showLeadForm: true }] },
    { title: 'Our Projects', slug: 'projects', intro: 'Homes, interiors and gardens we have designed and built. Filter by status or type.', layout: [] },
    { title: 'Ongoing Projects', slug: 'ongoing', intro: 'Homes taking shape right now. Ask us about a site visit.', layout: [] },
    { title: 'Careers', slug: 'careers', intro: 'Join a team that designs and builds homes with care.', layout: [] },
    { title: 'Frequently Asked Questions', slug: 'faqs', intro: 'Straight answers about cost, timelines and how we work.', layout: [{ blockType: 'cta' as const, heading: 'Still have a question?', text: 'Our team is happy to help.', showLeadForm: false, button: { label: 'Contact us', url: '/contact' } }] },
    { title: 'Contact Us', slug: 'contact', intro: 'Call, WhatsApp or send us a message. We usually reply within one working day.', layout: [] },
  ]
  for (const page of pages) {
    await payload.create({ collection: 'pages', context, data: { ...page, _status: 'published' } })
  }

  payload.logger.info('Seeding: globals…')
  await payload.updateGlobal({
    slug: 'site-settings',
    context,
    data: {
      siteName: 'Planit Constructions',
      logo: logo.id,
      favicon: favicon.id,
      brochure: brochure.id,
      phones: [
        { label: 'Sales', number: '+91 98765 43210' },
        { label: 'Office', number: '+91 80 4000 0000' },
      ],
      whatsappNumber: '919876543210',
      email: 'enquiry@planitconstructions.in',
      address: 'Planit Constructions\n2nd Floor, Sample Building, MG Road\nBengaluru, Karnataka 560001',
      mapEmbedUrl: 'https://www.google.com/maps?q=MG+Road+Bengaluru&output=embed',
      mapLink: 'https://maps.google.com/?q=MG+Road+Bengaluru',
      socials: [
        { platform: 'instagram', url: 'https://www.instagram.com/' },
        { platform: 'facebook', url: 'https://www.facebook.com/' },
        { platform: 'youtube', url: 'https://www.youtube.com/' },
        { platform: 'linkedin', url: 'https://www.linkedin.com/' },
      ],
      defaultSeo: {
        title: 'Planit Constructions | Architecture, Construction & Interiors',
        description: 'Planit Constructions designs and builds homes: architecture, turnkey construction, interiors, landscaping and renovation by one accountable team.',
        ogImage: heroImage.id,
      },
    },
  })

  const servicesMenu = services.map((service) => ({ label: service.title, link: `/services/${service.slug}` }))
  await payload.updateGlobal({
    slug: 'header',
    context,
    data: {
      navItems: [
        { label: 'About', link: '/about' },
        { label: 'Services', link: '/services', children: servicesMenu },
        { label: 'Projects', link: '/projects', children: [{ label: 'All projects', link: '/projects' }, { label: 'Ongoing projects', link: '/projects/ongoing' }] },
        { label: 'How We Work', link: '/work-cycle' },
        { label: 'Careers', link: '/careers' },
        { label: 'FAQs', link: '/faqs' },
        { label: 'Contact', link: '/contact' },
      ],
      ctaLabel: 'Request a call',
      ctaLink: '/contact',
    },
  })

  await payload.updateGlobal({
    slug: 'footer',
    context,
    data: {
      columns: [
        { heading: 'Company', links: [{ label: 'About us', link: '/about' }, { label: 'How we work', link: '/work-cycle' }, { label: 'Careers', link: '/careers' }, { label: 'FAQs', link: '/faqs' }, { label: 'Contact', link: '/contact' }] },
        { heading: 'Services', links: servicesMenu },
        { heading: 'Projects', links: [{ label: 'All projects', link: '/projects' }, { label: 'Completed', link: '/projects?status=completed' }, { label: 'Ongoing', link: '/projects/ongoing' }] },
      ],
      bottomText: `© ${new Date().getFullYear()} Planit Constructions. All rights reserved.`,
      legalLinks: [{ label: 'Terms', link: '/terms' }, { label: 'Privacy', link: '/privacy' }],
    },
  })

  await payload.updateGlobal({
    slug: 'home-page',
    context,
    data: {
      layout: [
        { blockType: 'hero', heading: 'We plan it. We build it. You live it.', subheading: 'Architecture, construction and interiors for homes that are designed around your family and built to last.', backgroundImage: heroImage.id, primaryCTA: { label: 'Request a call', url: '/contact' }, secondaryCTA: { label: 'View projects', url: '/projects' } },
        { blockType: 'stats', items: [{ number: '150+', label: 'Homes built' }, { number: '12', label: 'Years of experience' }, { number: '1.2M', label: 'Sq ft delivered' }, { number: '98%', label: 'Handed over on time' }] },
        { blockType: 'aboutTeaser', heading: 'One team from first sketch to final key', text: 'Our architects, engineers and interior designers work together on every home. You get one contract, one point of contact and a price that does not change halfway through.', image: aboutImage.id, link: { label: 'More about us', url: '/about' } },
        { blockType: 'servicesGrid', heading: 'Everything your home needs, under one roof' },
        { blockType: 'projectSlider', heading: 'Recent homes', source: 'featured' },
        { blockType: 'mission', heading: 'Build honestly. Build to last.', text: 'Clear contracts, branded materials and quality checks at every stage. We build every home as if it were our own.', image: missionImage.id },
        { blockType: 'gallery', heading: 'Details we are proud of', layout: 'masonry', images: galleryImages.map((image) => ({ image: image.id })) },
        { blockType: 'testimonials', heading: 'What our clients say', source: 'featured' },
        { blockType: 'cta', heading: 'Planning to build? Let us talk.', text: 'Share a few details and our team will call you back within one working day.', showLeadForm: true },
      ],
    },
  })

  payload.logger.info(`Seed complete: ${imageCount} placeholder images, ${projects.length} projects, ${services.length} services.`)
}

await seed().catch((err: { message?: string; cause?: unknown; data?: { errors?: unknown } }) => {
  console.error(err.message, err.cause, JSON.stringify(err.data?.errors ?? null))
  process.exit(1)
})
process.exit(0)
