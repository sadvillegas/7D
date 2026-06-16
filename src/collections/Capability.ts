import type { CollectionConfig } from 'payload'
import { logAdminCollectionChange } from '@/util/logging'

/**
 * Public-facing catalogue of capability areas offered by 7D.
 */
export const Capability: CollectionConfig = {
  slug: 'capabilities',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'tags', 'updatedAt'],
  },
  // Readable on the website; writes are restricted to authenticated admins.
  access: {
    read: () => true,
    create: ({ req: { user } }) => Boolean(user),
    update: ({ req: { user } }) => Boolean(user),
    delete: ({ req: { user } }) => Boolean(user),
  },
  hooks: {
    // Record publish/update events for audit trails.
    afterChange: [logAdminCollectionChange],
  },
  // Field order here drives the admin editing form layout.
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'summary',
      type: 'textarea',
      required: true,
    },
    {
      name: 'tags',
      type: 'array',
      fields: [
        {
          name: 'tag',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'media',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'ndisMappingNotes',
      type: 'textarea',
      admin: {
        description: 'Internal only — not shown publicly by default.',
      },
    },
  ],
}
