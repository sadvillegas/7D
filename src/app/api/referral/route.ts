import { getPayload } from 'payload'
import config from '@payload-config'
import { rateLimit } from '@/lib/rateLimit'
import { anonymizeIp, getClientIp } from '@/lib/request'
import { optionalText, requireConsent, requireEmail, requireText } from '@/lib/validation'

// Keeps the API contract explicit and rejects unknown values early.
type ReferrerType = 'professional' | 'family'
const validReferrerTypes = new Set<ReferrerType>(['professional', 'family'])

/**
 * Public endpoint for referral submissions.
 * Writes only through server-side validation + spam controls.
 */
export async function POST(request: Request) {
  const ip = getClientIp(request.headers)
  const limiter = rateLimit(`referral:${ip}`, { limit: 3, windowMs: 60_000 })
  if (!limiter.ok) {
    return Response.json({ ok: false, error: 'rate_limited' }, { status: 429 })
  }

  let data: Record<string, unknown>
  try {
    data = await request.json()
  } catch {
    return Response.json({ ok: false, error: 'invalid_json' }, { status: 400 })
  }

  // Honeypot trap. Bots that fill this field are silently accepted but ignored.
  if (data.company) {
    return Response.json({ ok: true })
  }

  try {
    // Explicit allow-list validation before any DB call.
    const referrerTypeCandidate = requireText(data.referrerType, 'Referrer type', 32)
    if (!validReferrerTypes.has(referrerTypeCandidate as ReferrerType)) {
      throw new Error('Invalid referrer type.')
    }
    const referrerType = referrerTypeCandidate as ReferrerType
    const referrerName = requireText(data.referrerName, 'Referrer name', 120)
    const referrerEmail = requireEmail(data.referrerEmail)
    const participantName = optionalText(data.participantName, 120)
    const message = requireText(data.message, 'Message', 2000)
    const consentConfirmed = requireConsent(data.consentConfirmed)

    const payload = await getPayload({ config })
    await payload.create({
      collection: 'referrals',
      data: {
        referrerType,
        referrerName,
        referrerEmail,
        participantName,
        message,
        consentConfirmed,
        status: 'new',
      },
      overrideAccess: true,
    })

    // Log only metadata (no message body / participant details).
    console.info('[forms] referral', {
      ip: anonymizeIp(ip),
      ua: request.headers.get('user-agent') || 'unknown',
      at: new Date().toISOString(),
    })

    return Response.json({ ok: true })
  } catch (error) {
    console.error('[forms] referral error', error)
    return Response.json({ ok: false, error: 'validation_error' }, { status: 400 })
  }
}
