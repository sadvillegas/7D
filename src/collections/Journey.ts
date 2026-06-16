import type { CollectionConfig } from 'payload'
import { logAdminCollectionChange } from '@/util/logging'

/**
 * Case-study style stories showing participant journeys and outcomes.
 */
export const Journey: CollectionConfig = {
  slug: 'journeys',
  admin: {
    useAsTitle: 'displayName',
    defaultColumns: ['displayName', 'isAnonymised', 'updatedAt'],
  },
  access: {
    read: () => true,
    create: ({ req: { user } }) => Boolean(user),
    update: ({ req: { user } }) => Boolean(user),
    delete: ({ req: { user } }) => Boolean(user),
  },
  hooks: {
    // Track publish/update actions for compliance and change history.
    afterChange: [logAdminCollectionChange],
  },
  fields: [
    {
      name: 'isAnonymised',
      type: 'checkbox',
      defaultValue: true,
      admin: {
        description: 'If true, real identity details are withheld.',
      },
    },
    {
      name: 'displayName',
      type: 'text',
      required: true,
    },
    {
      name: 'startingPoint',
      type: 'textarea',
      required: true,
    },
    {
      name: 'whatWeDid',
      type: 'textarea',
      required: true,
    },
    {
      name: 'outcomes',
      type: 'textarea',
      required: true,
    },
    {
      name: 'relatedCapabilities',
      type: 'relationship',
      relationTo: 'capabilities',
      hasMany: true,
    },
    {
      name: 'relatedPeople',
      type: 'relationship',
      relationTo: 'people',
      hasMany: true,
    },
    {
      name: 'mediaGallery',
      type: 'array',
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          required: true,
        },
      ],
    },
  ],
}
