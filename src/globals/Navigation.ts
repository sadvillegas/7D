import type { GlobalConfig } from 'payload'
import { logAdminGlobalChange } from '@/util/logging'

// Shared schema for header/footer links to keep navigation data consistent.
const linkFields = [
  {
    name: 'label',
    type: 'text' as const,
    required: true,
  },
  {
    name: 'href',
    type: 'text' as const,
    required: true,
  },
]

/**
 * Singleton navigation model used by frontend header/footer.
 */
export const Navigation: GlobalConfig = {
  slug: 'navigation',
  access: {
    read: () => true,
    update: ({ req: { user } }) => Boolean(user),
  },
  hooks: {
    // Track navigation edits for traceability.
    afterChange: [logAdminGlobalChange],
  },
  fields: [
    {
      name: 'headerLinks',
      type: 'array',
      fields: linkFields,
    },
    {
      name: 'footerLinks',
      type: 'array',
      fields: linkFields,
    },
  ],
}
