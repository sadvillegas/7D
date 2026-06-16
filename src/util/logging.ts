import type {
  CollectionAfterChangeHook,
  CollectionAfterLoginHook,
  GlobalAfterChangeHook,
} from 'payload'

type PayloadLogger = {
  logger?: {
    info?: (entry: Record<string, unknown>) => void
  }
}

/**
 * Centralized logger shim so hooks can use Payload's logger when available
 * and fall back to console in local/dev scripts.
 */
const log = (payload: PayloadLogger | undefined, message: string, data: Record<string, unknown>) => {
  if (payload?.logger?.info) {
    payload.logger.info({ ...data, message })
  } else {
    console.info(message, data)
  }
}

/**
 * Emits a minimal admin-login event for audit trails.
 */
export const logAdminLogin: CollectionAfterLoginHook = ({ req, user }) => {
  if (!user) return
  log(req.payload, '[admin] login', {
    userId: user.id,
    email: (user as { email?: string }).email,
    at: new Date().toISOString(),
  })
}

/**
 * Emits collection write events done by authenticated admins.
 */
export const logAdminCollectionChange: CollectionAfterChangeHook = ({
  req,
  collection,
  doc,
  operation,
}) => {
  if (!req.user) return doc
  log(req.payload, '[admin] content change', {
    collection: collection.slug,
    operation,
    docId: doc.id,
    userId: req.user.id,
    at: new Date().toISOString(),
  })
  return doc
}

/**
 * Emits global write events done by authenticated admins.
 */
export const logAdminGlobalChange: GlobalAfterChangeHook = ({ req, global, doc }) => {
  if (!req.user) return doc
  log(req.payload, '[admin] global change', {
    global: global.slug,
    docId: doc?.id,
    userId: req.user.id,
    at: new Date().toISOString(),
  })
  return doc
}
