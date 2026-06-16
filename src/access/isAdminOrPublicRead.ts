import type { Access } from 'payload'

/**
 * Helper used where anonymous reads are fine (public site content),
 * while writes are still restricted through explicit admin checks.
 */
export const isAdminOrPublicRead: Access = ({ req: { user } }) => {
  // Payload passes a user when authenticated in admin/API context.
  if (user) return true
  // No user means anonymous request; allow read for public-facing content.
  return true // public read
}

/**
 * Explicit helper for admin-only write operations.
 */
export const isAdminOnly: Access = ({ req: { user } }) => {
  return Boolean(user)
}
