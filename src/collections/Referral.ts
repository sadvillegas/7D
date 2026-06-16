import type { CollectionConfig } from 'payload'
import { logAdminCollectionChange } from '@/util/logging'

/**
 * Operational referral records submitted by family/professional referrers.
 */
export const Referral: CollectionConfig = {
  slug: 'referrals',
  admin: {
    useAsTitle: 'referrerName',
    defaultColumns: ['referrerName', 'referrerType', 'status', 'createdAt'],
  },
  // Admin-only in Payload API; public submissions are funneled through /api/referral.
  access: {
    read: ({ req: { user } }) => Boolean(user),
    create: ({ req: { user } }) => Boolean(user),
    update: ({ req: { user } }) => Boolean(user),
    delete: ({ req: { user } }) => Boolean(user),
  },
  hooks: {
    // Track lifecycle changes of inbound referrals.
    afterChange: [logAdminCollectionChange],
  },
  fields: [
    {
      name: 'referrerType',
      type: 'select',
      required: true,
      options: [
        { label: 'Professional', value: 'professional' },
        { label: 'Family', value: 'family' },
      ],
    },
    {
      name: 'referrerName',
      type: 'text',
      required: true,
    },
    {
      name: 'referrerEmail',
      type: 'email',
      required: true,
    },
    {
      name: 'consentConfirmed',
      type: 'checkbox',
      required: true,
      // Double-check consent server-side even if client sends malformed payloads.
      validate: (value: boolean | null | undefined) => {
        if (!value) return 'Consent must be confirmed before submitting a referral.'
        return true
      },
    },
    {
      name: 'participantName',
      type: 'text',
    },
    {
      name: 'message',
      type: 'textarea',
      required: true,
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'new',
      options: [
        { label: 'New', value: 'new' },
        { label: 'In Review', value: 'in_review' },
        { label: 'Contacted', value: 'contacted' },
        { label: 'Closed', value: 'closed' },
      ],
    },
    {
      name: 'notes',
      type: 'textarea',
      admin: {
        description: 'Internal notes — not visible externally.',
      },
    },
  ],
}
