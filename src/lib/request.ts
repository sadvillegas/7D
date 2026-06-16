/**
 * Best-effort IP extraction in proxied environments.
 */
export const getClientIp = (headers: Headers) => {
  const forwarded = headers.get('x-forwarded-for')
  if (forwarded) {
    // x-forwarded-for may contain a comma-delimited chain; first value is client IP.
    return forwarded.split(',')[0]?.trim() || 'unknown'
  }
  return headers.get('x-real-ip') || 'unknown'
}

/**
 * Trims IP precision before logging so analytics stay useful without storing full IP.
 */
export const anonymizeIp = (ip: string) => {
  // IPv4: zero out host octet.
  if (ip.includes('.')) {
    const parts = ip.split('.')
    if (parts.length === 4) {
      return `${parts[0]}.${parts[1]}.${parts[2]}.0`
    }
  }

  // IPv6: keep only first three groups.
  if (ip.includes(':')) {
    const parts = ip.split(':').filter(Boolean)
    return `${parts.slice(0, 3).join(':')}::`
  }

  return ip
}
