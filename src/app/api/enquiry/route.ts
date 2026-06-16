import { getPayload } from 'payload'
import config from '@payload-config'
import { rateLimit } from '@/lib/rateLimit'
import { anonymizeIp, getClientIp } from '@/lib/request'
import { optionalText, requireEmail, requireText } from '@/lib/validation'

/**
 * Public endpoint for enquiry submissions.
 * Writes only through server-side validation + spam controls.
 */
export async function POST(request: Request) {
  const ip = getClientIp(request.headers)
  const limiter = rateLimit(`enquiry:${ip}`, { limit: 5, windowMs: 60_000 })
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
    const name = requireText(data.name, 'Name', 120)
    const email = requireEmail(data.email)
    const phone = optionalText(data.phone, 40)
    const message = requireText(data.message, 'Message', 2000)

    const payload = await getPayload({ config })
    await payload.create({
      collection: 'enquiries',
      data: {
        name,
        email,
        phone,
        message,
        status: 'new',
      },
      overrideAccess: true,
    })

    // Log only metadata (no message body / PII beyond masked IP).
    console.info('[forms] enquiry', {
      ip: anonymizeIp(ip),
      ua: request.headers.get('user-agent') || 'unknown',
      at: new Date().toISOString(),
    })

    return Response.json({ ok: true })
  } catch (error) {
    console.error('[forms] enquiry error', error)
    return Response.json({ ok: false, error: 'validation_error' }, { status: 400 })
  }
}
