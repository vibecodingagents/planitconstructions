import type { Access, FieldAccess, PayloadRequest } from 'payload'

type Role = 'admin' | 'editor'

const hasRole = (req: PayloadRequest, role: Role): boolean =>
  Boolean(req.user && 'role' in req.user && req.user.role === role)

export const isAdminRequest = (req: PayloadRequest): boolean => hasRole(req, 'admin')

/** Anyone, including anonymous visitors. */
export const anyone: Access = () => true

/** Any logged-in admin or editor. */
export const isStaff: Access = ({ req }) => Boolean(req.user)

/** Admins only. */
export const isAdmin: Access = ({ req }) => isAdminRequest(req)

export const isAdminField: FieldAccess = ({ req }) => isAdminRequest(req)

/** Admins, or the logged-in user acting on their own record. */
export const isAdminOrSelf: Access = ({ req }) => {
  if (!req.user) return false
  if (isAdminRequest(req)) return true
  return { id: { equals: req.user.id } }
}

/** Staff see drafts; the public only sees published documents. */
export const publishedOrStaff: Access = ({ req }) => {
  if (req.user) return true
  return { _status: { equals: 'published' } }
}
