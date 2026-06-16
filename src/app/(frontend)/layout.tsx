import React from 'react'

/**
 * Frontend route-group shell.
 * Keeps public routes visually consistent and separate from Payload admin shell.
 */
export default function FrontendLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen">{children}</div>
}
