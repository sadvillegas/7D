import type { GlobalConfig } from 'payload'
import { logAdminGlobalChange } from '@/util/logging'

/**
 * Singleton site-wide settings for branding, contact info, and SEO defaults.
 */
export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  access: {
    read: () => true,
    update: ({ req: { user } }) => Boolean(user),
  },
  hooks: {
    // Track settings updates for audit/change history.
    afterChange: [logAdminGlobalChange],
  },
  fields: [
    {
      name: 'siteName',
      type: 'text',
      required: true,
      defaultValue: '7D',
    },
    {
      name: 'primaryContactEmail',
      type: 'email',
      required: true,
    },
    {
      name: 'primaryContactPhone',
      type: 'text',
    },
    {
      name: 'address',
      type: 'textarea',
    },
    {
      name: 'socialLinks',
      type: 'array',
      fields: [
        {
          name: 'platform',
          type: 'text',
          required: true,
        },
        {
          name: 'url',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'seoDefaults',
      type: 'group',
      fields: [
        {
          name: 'titleTemplate',
          type: 'text',
          defaultValue: '%s | 7D',
          admin: {
            description: 'Use %s as a placeholder for the page title.',
          },
        },
        {
          name: 'defaultDescription',
          type: 'textarea',
        },
        {
          name: 'defaultOgImage',
          type: 'upload',
          relationTo: 'media',
        },
      ],
    },
  ],
}
