"use client"

import { useState } from 'react'

// Mirrors API response states so the UI can give immediate feedback.
type FormStatus = 'idle' | 'loading' | 'success' | 'error' | 'rate-limit'

/**
 * Public enquiry form.
 * Posts to /api/enquiry where validation + spam controls are enforced.
 */
export default function EnquiryForm() {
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
      const response = await fetch('/api/enquiry', {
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
          Full name
          <input
            name="name"
            required
            className="mt-2 w-full rounded-2xl border border-[var(--color-cloud)] bg-white px-4 py-3 text-sm"
            placeholder="Your name"
          />
        </label>
        <label className="text-sm font-medium">
          Email
          <input
            name="email"
            type="email"
            required
            className="mt-2 w-full rounded-2xl border border-[var(--color-cloud)] bg-white px-4 py-3 text-sm"
            placeholder="you@email.com"
          />
        </label>
      </div>
      <label className="text-sm font-medium">
        Phone (optional)
        <input
          name="phone"
          className="mt-2 w-full rounded-2xl border border-[var(--color-cloud)] bg-white px-4 py-3 text-sm"
          placeholder="0400 000 000"
        />
      </label>
      <label className="text-sm font-medium">
        Message
        <textarea
          name="message"
          required
          rows={5}
          className="mt-2 w-full rounded-2xl border border-[var(--color-cloud)] bg-white px-4 py-3 text-sm"
          placeholder="Tell us a little about what support you’re looking for."
        />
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
        {status === 'loading' ? 'Sending…' : 'Send enquiry'}
      </button>

      {status === 'success' && (
        <p className="text-sm text-[var(--color-moss)]">Thanks — we’ll be in touch shortly.</p>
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
