// Normalizes unknown inputs to trimmed strings for route-level validation.
const toString = (value: unknown) => (typeof value === 'string' ? value.trim() : '')

/**
 * Enforces presence and maximum length for required free-text fields.
 */
export const requireText = (value: unknown, field: string, max = 500) => {
  const text = toString(value)
  if (!text) {
    throw new Error(`${field} is required.`)
  }
  if (text.length > max) {
    throw new Error(`${field} is too long.`)
  }
  return text
}

/**
 * Applies the same length checks as requireText, but allows empty values.
 */
export const optionalText = (value: unknown, max = 500) => {
  const text = toString(value)
  if (!text) return undefined
  if (text.length > max) {
    throw new Error('Value is too long.')
  }
  return text
}

/**
 * Minimal email format check for public form payloads.
 */
export const requireEmail = (value: unknown) => {
  const email = requireText(value, 'Email', 254)
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    throw new Error('Email is invalid.')
  }
  return email
}

/**
 * Accepts checkbox-style truthy values from HTML forms.
 */
export const requireConsent = (value: unknown) => {
  if (value === true) return true
  if (value === 'true' || value === 'on' || value === '1') return true
  throw new Error('Consent must be confirmed.')
}
