import type { CollectionConfig } from 'payload'
import { logAdminCollectionChange } from '@/util/logging'

/**
 * Public policy records supporting safeguards/compliance communication.
 */
export const Policy: CollectionConfig = {
  slug: 'policies',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'version', 'effectiveDate', 'updatedAt'],
  },
  access: {
    read: () => true,
    create: ({ req: { user } }) => Boolean(user),
    update: ({ req: { user } }) => Boolean(user),
    delete: ({ req: { user } }) => Boolean(user),
  },
  hooks: {
    // Track compliance document updates over time.
    afterChange: [logAdminCollectionChange],
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'summary',
      type: 'textarea',
    },
    {
      name: 'version',
      type: 'text',
      required: true,
    },
    {
      name: 'effectiveDate',
      type: 'date',
      required: true,
    },
    {
      name: 'publicUrlSlug',
      type: 'text',
      unique: true,
      admin: {
        description: 'URL-friendly slug for the public policy page.',
      },
    },
    {
      name: 'attachment',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description: 'Upload a PDF or document. Leave empty to use rich text body below.',
      },
    },
    {
      name: 'body',
      type: 'richText',
      admin: {
        description: 'Rich text content. Used when no attachment is provided.',
      },
    },
  ],
}
