import type { Access } from 'payload'

/**
 * Gate helper for "authenticated admin only" operations.
 * Reused by collections/globals that should never be public.
 */
export const isAdmin: Access = ({ req: { user } }) => {
  return Boolean(user)
}
