/**
 * Seed script — populates Payload with placeholder content so the landing page
 * renders with something visible. Run via: npm run seed
 *
 * Requires: DATABASE_URL & PAYLOAD_SECRET in .env.local, Postgres running.
 */
import dotenv from 'dotenv'
// Explicitly load the local env file when running outside Next.js runtime.
dotenv.config({ path: '.env.local' })
import { getPayload } from 'payload'

/**
 * Inserts a baseline set of records so the UI has realistic placeholders on first boot.
 */
async function seed() {
  const payload = await getPayload({
    config: (await import('./payload.config')).default,
  })

  console.log('Seeding database…')

  // --- Users ---
  // "overrideAccess" is required because this script runs outside authenticated admin sessions.
  const existingUsers = await payload.find({ collection: 'users', limit: 1, overrideAccess: true })
  if (existingUsers.totalDocs === 0) {
    await payload.create({
      collection: 'users',
      data: {
        email: 'admin@7d.local',
        password: 'changeme123',
      },
      overrideAccess: true,
    })
    console.log('  Created admin user: admin@7d.local / changeme123')
  }

  // --- Capabilities ---
  const cap1 = await payload.create({
    collection: 'capabilities',
    data: {
      title: 'Creative Expression',
      summary: 'Placeholder — creative arts programmes that build confidence and connection.',
      tags: [{ tag: 'arts' }, { tag: 'expression' }],
      ndisMappingNotes: 'Maps to Capacity Building — Daily Activities.',
    },
    overrideAccess: true,
  })
  const cap2 = await payload.create({
    collection: 'capabilities',
    data: {
      title: 'Community Access',
      summary: 'Placeholder — supported community engagement and social participation.',
      tags: [{ tag: 'community' }, { tag: 'social' }],
      ndisMappingNotes: 'Maps to Core Supports — Assistance with Social & Community Participation.',
    },
    overrideAccess: true,
  })
  const cap3 = await payload.create({
    collection: 'capabilities',
    data: {
      title: 'Life Skills Development',
      summary: 'Placeholder — practical skill-building through creative project work.',
      tags: [{ tag: 'skills' }, { tag: 'independence' }],
    },
    overrideAccess: true,
  })
  console.log('  Created 3 capabilities')

  // --- People ---
  const person1 = await payload.create({
    collection: 'people',
    data: {
      name: 'Alex M.',
      roleTitle: 'Creative Facilitator',
      bio: 'Placeholder bio — experienced facilitator with a background in visual arts and community work.',
      disciplines: [{ tag: 'Visual Arts' }, { tag: 'Facilitation' }],
    },
    overrideAccess: true,
  })
  const person2 = await payload.create({
    collection: 'people',
    data: {
      name: 'Sam K.',
      roleTitle: 'Support Coordinator',
      bio: 'Placeholder bio — passionate about connecting people with the right supports.',
      disciplines: [{ tag: 'Coordination' }, { tag: 'NDIS' }],
    },
    overrideAccess: true,
  })
  console.log('  Created 2 people')

  // --- Journey ---
  const journey1 = await payload.create({
    collection: 'journeys',
    data: {
      isAnonymised: true,
      displayName: 'Jordan',
      startingPoint: 'Placeholder — Jordan was feeling isolated and disconnected from community activities.',
      whatWeDid: 'Placeholder — we co-designed a weekly creative workshop series.',
      outcomes: 'Placeholder — Jordan now attends independently and has formed lasting friendships.',
      relatedCapabilities: [cap1.id, cap2.id],
      relatedPeople: [person1.id],
    },
    overrideAccess: true,
  })
  console.log('  Created 1 journey')

  // --- Testimonials ---
  const testimonial1 = await payload.create({
    collection: 'testimonials',
    data: {
      authorType: 'carer',
      quote: 'Placeholder quote — "The change we\'ve seen has been remarkable. They actually look forward to going now."',
      attribution: 'A carer, Western Sydney',
    },
    overrideAccess: true,
  })
  const testimonial2 = await payload.create({
    collection: 'testimonials',
    data: {
      authorType: 'professional',
      quote: 'Placeholder quote — "A genuinely different model. The participants drive the programme."',
      attribution: 'Support coordinator',
    },
    overrideAccess: true,
  })
  console.log('  Created 2 testimonials')

  // --- Outcome Metrics ---
  const metric1 = await payload.create({
    collection: 'outcome-metrics',
    data: {
      title: 'Participant Retention',
      description: 'Placeholder — percentage of participants who continue beyond their first term.',
      timeframe: '6 months',
      measurementNote: 'Based on enrolment records, not clinical assessment.',
    },
    overrideAccess: true,
  })
  const metric2 = await payload.create({
    collection: 'outcome-metrics',
    data: {
      title: 'Community Connections',
      description: 'Placeholder — new community relationships formed through programme activities.',
      timeframe: '12 months',
    },
    overrideAccess: true,
  })
  console.log('  Created 2 outcome metrics')

  // --- Policies ---
  const policy1 = await payload.create({
    collection: 'policies',
    data: {
      title: 'Privacy Policy',
      summary: 'Placeholder — how we handle your information.',
      version: '1.0',
      effectiveDate: '2025-01-01',
      publicUrlSlug: 'privacy',
    },
    overrideAccess: true,
  })
  const policy2 = await payload.create({
    collection: 'policies',
    data: {
      title: 'Participant Safety',
      summary: 'Placeholder — our commitment to participant safety and wellbeing.',
      version: '1.0',
      effectiveDate: '2025-01-01',
      publicUrlSlug: 'safety',
    },
    overrideAccess: true,
  })
  console.log('  Created 2 policies')

  // --- Globals: SiteSettings ---
  await payload.updateGlobal({
    slug: 'site-settings',
    data: {
      siteName: '7D',
      primaryContactEmail: 'hello@7d.placeholder',
      primaryContactPhone: '0400 000 000',
      address: 'Placeholder address, Sydney NSW',
      socialLinks: [
        { platform: 'Instagram', url: 'https://instagram.com/placeholder' },
      ],
      seoDefaults: {
        titleTemplate: '%s | 7D',
        defaultDescription: 'Placeholder — NDIS-aligned creative support collective.',
      },
    },
    overrideAccess: true,
  })
  console.log('  Updated SiteSettings global')

  // --- Globals: Navigation ---
  await payload.updateGlobal({
    slug: 'navigation',
    data: {
      headerLinks: [
        { label: 'Approach', href: '#approach' },
        { label: 'Capabilities', href: '#capabilities' },
        { label: 'Safeguards', href: '#safeguards' },
      ],
      footerLinks: [
        { label: 'Privacy', href: '/policies/privacy' },
        { label: 'Safety', href: '/policies/safety' },
      ],
    },
    overrideAccess: true,
  })
  console.log('  Updated Navigation global')

  // --- Globals: LandingPage ---
  await payload.updateGlobal({
    slug: 'landing-page',
    data: {
      hero: {
        headline: 'Placeholder Headline — Creative Support, Real Outcomes',
        subheadline: 'Placeholder — NDIS-aligned programmes designed around what matters to you.',
        bullets: [
          { text: 'Placeholder bullet 1' },
          { text: 'Placeholder bullet 2' },
          { text: 'Placeholder bullet 3' },
        ],
        primaryCta: { label: 'Get in Touch', href: '/enquiry' },
        secondaryCta: { label: 'Make a Referral', href: '/referral' },
      },
      valueProps: [
        {
          title: 'Participant-Led',
          description: 'Placeholder — programmes shaped by the people in them.',
        },
        {
          title: 'Creative First',
          description: 'Placeholder — arts and creative practice as a vehicle for growth.',
        },
        {
          title: 'Evidence-Informed',
          description: 'Placeholder — we track real outcomes, not just attendance.',
        },
      ],
      capabilitiesIntro: {
        title: 'What We Do',
        description: 'Placeholder — an overview of our key capability areas.',
      },
      featuredCapabilities: [cap1.id, cap2.id, cap3.id],
      howItWorks: [
        { stepTitle: 'Reach Out', stepBody: 'Placeholder — get in touch via the enquiry form.' },
        { stepTitle: 'Meet & Plan', stepBody: 'Placeholder — we co-design a programme around goals.' },
        { stepTitle: 'Get Started', stepBody: 'Placeholder — begin attending sessions.' },
      ],
      proof: {
        featuredPeople: [person1.id, person2.id],
        featuredJourneys: [journey1.id],
        testimonials: [testimonial1.id, testimonial2.id],
        outcomesSummary: [metric1.id, metric2.id],
      },
      safeguardsTeaser: {
        title: 'Safety & Compliance',
        body: 'Placeholder — we take participant safety seriously. View our policies below.',
        policyLinks: [policy1.id, policy2.id],
      },
      ctaBlock: {
        title: 'Ready to Start?',
        body: 'Placeholder — whether you\'re a carer, professional, or participant, we\'d love to hear from you.',
        enquiryCtaLabel: 'Send an Enquiry',
        referralCtaLabel: 'Make a Referral',
      },
    },
    overrideAccess: true,
  })
  console.log('  Updated LandingPage global')

  console.log('\nSeed complete.')
  process.exit(0)
}

seed().catch((err) => {
  console.error('Seed failed:', err)
  process.exit(1)
})
