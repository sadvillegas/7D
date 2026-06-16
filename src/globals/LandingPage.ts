import type { GlobalConfig } from 'payload'
import { logAdminGlobalChange } from '@/util/logging'

/**
 * Single editable document that feeds the homepage sections in fixed order.
 * Editors can change copy/media but cannot change page structure.
 */
export const LandingPage: GlobalConfig = {
  slug: 'landing-page',
  access: {
    read: () => true,
    update: ({ req: { user } }) => Boolean(user),
  },
  hooks: {
    // Track all homepage content edits.
    afterChange: [logAdminGlobalChange],
  },
  fields: [
    // --- Hero ---
    {
      name: 'hero',
      type: 'group',
      fields: [
        { name: 'headline', type: 'text', required: true },
        { name: 'subheadline', type: 'text' },
        {
          name: 'bullets',
          type: 'array',
          fields: [{ name: 'text', type: 'text', required: true }],
        },
        {
          name: 'primaryCta',
          type: 'group',
          fields: [
            { name: 'label', type: 'text', required: true },
            { name: 'href', type: 'text', required: true },
          ],
        },
        {
          name: 'secondaryCta',
          type: 'group',
          fields: [
            { name: 'label', type: 'text' },
            { name: 'href', type: 'text' },
          ],
        },
        { name: 'media', type: 'upload', relationTo: 'media' },
      ],
    },

    // --- Value propositions ---
    {
      name: 'valueProps',
      type: 'array',
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'description', type: 'textarea', required: true },
        { name: 'icon', type: 'text' },
        { name: 'media', type: 'upload', relationTo: 'media' },
      ],
    },

    // --- Capabilities intro ---
    {
      name: 'capabilitiesIntro',
      type: 'group',
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'description', type: 'textarea' },
      ],
    },

    // --- Featured capabilities ---
    {
      name: 'featuredCapabilities',
      type: 'relationship',
      relationTo: 'capabilities',
      hasMany: true,
    },

    // --- How it works ---
    {
      name: 'howItWorks',
      type: 'array',
      fields: [
        { name: 'stepTitle', type: 'text', required: true },
        { name: 'stepBody', type: 'textarea', required: true },
      ],
    },

    // --- Proof ---
    {
      name: 'proof',
      type: 'group',
      fields: [
        {
          name: 'featuredPeople',
          type: 'relationship',
          relationTo: 'people',
          hasMany: true,
        },
        {
          name: 'featuredJourneys',
          type: 'relationship',
          relationTo: 'journeys',
          hasMany: true,
        },
        {
          name: 'testimonials',
          type: 'relationship',
          relationTo: 'testimonials',
          hasMany: true,
        },
        {
          name: 'outcomesSummary',
          type: 'relationship',
          relationTo: 'outcome-metrics',
          hasMany: true,
        },
      ],
    },

    // --- Safeguards teaser ---
    {
      name: 'safeguardsTeaser',
      type: 'group',
      fields: [
        { name: 'title', type: 'text' },
        { name: 'body', type: 'textarea' },
        {
          name: 'policyLinks',
          type: 'relationship',
          relationTo: 'policies',
          hasMany: true,
        },
      ],
    },

    // --- CTA block ---
    {
      name: 'ctaBlock',
      type: 'group',
      fields: [
        { name: 'title', type: 'text' },
        { name: 'body', type: 'textarea' },
        { name: 'enquiryCtaLabel', type: 'text' },
        { name: 'referralCtaLabel', type: 'text' },
      ],
    },
  ],
}
