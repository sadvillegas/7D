import Link from 'next/link'
import ReferralForm from '@/components/ReferralForm'

/**
 * Public referral screen with explicit consent capture.
 */
export default function ReferralPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-20 md:px-12">
      <Link href="/" className="text-xs uppercase tracking-[0.3em] text-[var(--color-graphite)]">
        ← Back to 7D
      </Link>
      <h1 className="mt-6 font-display text-4xl">Make a referral</h1>
      <p className="mt-3 text-sm text-[var(--color-graphite)]">
        Provide consented referral details and we’ll follow up with next steps.
      </p>
      <div className="mt-10 rounded-[32px] border border-[var(--color-cloud)] bg-white/80 p-8">
        <ReferralForm />
      </div>
    </main>
  )
}
