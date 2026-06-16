"use client"

import { useState } from 'react'

// Mirrors API response states so the UI can give immediate feedback.
type FormStatus = 'idle' | 'loading' | 'success' | 'error' | 'rate-limit'

/**
 * Public referral form.
 * Posts to /api/referral where consent + payload validation are enforced.
 */
export default function ReferralForm() {
  const [status, setStatus] = useState<FormStatus>('idle')

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (status === 'loading') return
    setStatus('loading')

    const form = event.currentTarget
    const formData = new FormData(form)
    // Convert browser form data into a plain JSON payload for the route handler.
    const payload = Object.fromEntries(formData.entries())

    try {
      const response = await fetch('/api/referral', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (response.status === 429) {
        setStatus('rate-limit')
        return
      }

      if (!response.ok) {
        setStatus('error')
        return
      }

      form.reset()
      setStatus('success')
    } catch (error) {
      console.error(error)
      setStatus('error')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-4 md:grid-cols-2">
        <label className="text-sm font-medium">
          Referrer type
          <select
            name="referrerType"
            required
            className="mt-2 w-full rounded-2xl border border-[var(--color-cloud)] bg-white px-4 py-3 text-sm"
            defaultValue="professional"
          >
            <option value="professional">Professional</option>
            <option value="family">Family</option>
          </select>
        </label>
        <label className="text-sm font-medium">
          Referrer name
          <input
            name="referrerName"
            required
            className="mt-2 w-full rounded-2xl border border-[var(--color-cloud)] bg-white px-4 py-3 text-sm"
            placeholder="Your name"
          />
        </label>
      </div>
      <label className="text-sm font-medium">
        Referrer email
        <input
          name="referrerEmail"
          type="email"
          required
          className="mt-2 w-full rounded-2xl border border-[var(--color-cloud)] bg-white px-4 py-3 text-sm"
          placeholder="you@email.com"
        />
      </label>
      <label className="text-sm font-medium">
        Participant name (optional)
        <input
          name="participantName"
          className="mt-2 w-full rounded-2xl border border-[var(--color-cloud)] bg-white px-4 py-3 text-sm"
          placeholder="Participant name"
        />
      </label>
      <label className="text-sm font-medium">
        Message
        <textarea
          name="message"
          required
          rows={5}
          className="mt-2 w-full rounded-2xl border border-[var(--color-cloud)] bg-white px-4 py-3 text-sm"
          placeholder="Provide a short summary of support needs."
        />
      </label>
      <label className="flex items-start gap-3 text-sm">
        <input name="consentConfirmed" type="checkbox" required className="mt-1 h-4 w-4" />
        <span>I confirm consent has been obtained for this referral.</span>
      </label>

      {/* Honeypot field: legitimate users never see/fill this. */}
      <label className="hidden">
        Company
        <input name="company" tabIndex={-1} autoComplete="off" />
      </label>

      <button
        type="submit"
        className="rounded-full bg-[var(--color-ink)] px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-paper)] transition hover:-translate-y-0.5"
        disabled={status === 'loading'}
      >
        {status === 'loading' ? 'Sending…' : 'Submit referral'}
      </button>

      {status === 'success' && (
        <p className="text-sm text-[var(--color-moss)]">Thanks — we’ll review and respond soon.</p>
      )}
      {status === 'error' && (
        <p className="text-sm text-[var(--color-ember)]">Something went wrong. Please try again.</p>
      )}
      {status === 'rate-limit' && (
        <p className="text-sm text-[var(--color-ember)]">Too many attempts — try again in a minute.</p>
      )}
    </form>
  )
}
