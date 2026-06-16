import type { CollectionConfig } from 'payload'
import { logAdminCollectionChange } from '@/util/logging'

/**
 * Outcome snippets surfaced in the "proof" sections of the landing page.
 */
export const OutcomeMetric: CollectionConfig = {
  slug: 'outcome-metrics',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'timeframe', 'updatedAt'],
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
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'description',
      type: 'textarea',
      required: true,
    },
    {
      name: 'timeframe',
      type: 'text',
      required: true,
    },
    {
      name: 'measurementNote',
      type: 'textarea',
      admin: {
        description: 'Keep non-clinical. Frame in everyday language.',
      },
    },
  ],
}
