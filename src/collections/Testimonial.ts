import type { CollectionConfig } from 'payload'
import { logAdminCollectionChange } from '@/util/logging'

/**
 * Endorsements used as social proof on the public site.
 */
export const Testimonial: CollectionConfig = {
  slug: 'testimonials',
  admin: {
    useAsTitle: 'attribution',
    defaultColumns: ['attribution', 'authorType', 'updatedAt'],
  },
  access: {
    read: () => true,
    create: ({ req: { user } }) => Boolean(user),
    update: ({ req: { user } }) => Boolean(user),
    delete: ({ req: { user } }) => Boolean(user),
  },
  hooks: {
    // Keep a lightweight audit trail of content updates.
    afterChange: [logAdminCollectionChange],
  },
  fields: [
    {
      name: 'authorType',
      type: 'select',
      required: true,
      options: [
        { label: 'Carer', value: 'carer' },
        { label: 'Participant', value: 'participant' },
        { label: 'Professional', value: 'professional' },
      ],
    },
    {
      name: 'quote',
      type: 'textarea',
      required: true,
    },
    {
      name: 'attribution',
      type: 'text',
      required: true,
      admin: {
        description: 'Never reveal private identity details. Use first name or role only.',
      },
    },
  ],
}
