import path from 'path'
import type { CollectionConfig } from 'payload'
import { logAdminCollectionChange } from '@/util/logging'

/**
 * Shared upload library for images and policy documents.
 */
export const Media: CollectionConfig = {
  slug: 'media',
  upload: {
    // Store uploads under Next.js public assets for direct serving.
    staticDir: path.resolve(process.cwd(), 'public', 'media'),
    mimeTypes: ['image/*', 'application/pdf'],
  },
  // Media can be rendered publicly once uploaded, but only admins can manage assets.
  access: {
    read: () => true,
    create: ({ req: { user } }) => Boolean(user),
    update: ({ req: { user } }) => Boolean(user),
    delete: ({ req: { user } }) => Boolean(user),
  },
  hooks: {
    // Record asset-level changes (new uploads, metadata edits, removals).
    afterChange: [logAdminCollectionChange],
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
    },
  ],
}
