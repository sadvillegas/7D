import Link from 'next/link'
import EnquiryForm from '@/components/EnquiryForm'

/**
 * Public enquiry screen. Keeps conversion flow isolated from the long-form homepage.
 */
export default function EnquiryPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-20 md:px-12">
      <Link href="/" className="text-xs uppercase tracking-[0.3em] text-[var(--color-graphite)]">
        ← Back to 7D
      </Link>
      <h1 className="mt-6 font-display text-4xl">Start an enquiry</h1>
      <p className="mt-3 text-sm text-[var(--color-graphite)]">
        Share a brief overview and we’ll respond within two business days.
      </p>
      <div className="mt-10 rounded-[32px] border border-[var(--color-cloud)] bg-white/80 p-8">
        <EnquiryForm />
      </div>
    </main>
  )
}
