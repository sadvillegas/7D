import type { Access, CollectionConfig } from 'payload'
import { isAdmin } from '@/access/isAdmin'
import { logAdminLogin } from '@/util/logging'

/**
 * Bootstrap helper:
 * - allow create when an authenticated admin exists, or
 * - allow first user creation in a fresh environment.
 */
const isAdminOrFirstUser: Access = async ({ req }) => {
  if (req.user) return true
  const users = await req.payload.find({ collection: 'users', limit: 0 })
  return users.totalDocs === 0
}

/**
 * Payload auth collection backing /admin login sessions.
 */
export const Users: CollectionConfig = {
  slug: 'users',
  auth: true,
  admin: {
    useAsTitle: 'email',
  },
  access: {
    read: isAdmin,
    create: isAdminOrFirstUser,
    update: isAdmin,
    delete: isAdmin,
  },
  hooks: {
    afterLogin: [logAdminLogin],
  },
  fields: [],
}
