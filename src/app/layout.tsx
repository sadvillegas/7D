import './globals.css'
import type { Metadata } from 'next'
import { Fraunces, Space_Grotesk } from 'next/font/google'

// Brand display font used for headings/hero moments.
const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})

// Primary sans font used for body/content readability.
const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

// Base metadata for all routes; page-level metadata can override this.
export const metadata: Metadata = {
  title: {
    default: '7D',
    template: '%s | 7D',
  },
  description: 'NDIS-aligned creative support collective.',
}

/**
 * Root HTML shell for the App Router tree.
 */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${spaceGrotesk.variable}`}>
      <body className="bg-[var(--color-paper)] text-[var(--color-ink)] antialiased">
        {children}
      </body>
    </html>
  )
}
