import Link from 'next/link'
import { getPayload } from 'payload'
import config from '@payload-config'
import type {
  Capability,
  LandingPage,
  Navigation,
  OutcomeMetric,
  Policy,
  SiteSetting,
  Testimonial,
} from '@/payload-types'

// Rebuild homepage at most once per minute when statically rendered.
export const revalidate = 60

// Safe fallback content used when DB is unavailable (keeps build/dev resilient).
type HeroBullet = {
  text: string
}

type FallbackLanding = {
  hero: {
    headline: string
    subheadline: string
    bullets: HeroBullet[]
    primaryCta: {
      label: string
      href: string
    }
    secondaryCta: {
      label: string
      href: string
    }
  }
  valueProps: {
    title: string
    description: string
  }[]
  capabilitiesIntro: {
    title: string
    description: string
  }
  howItWorks: {
    stepTitle: string
    stepBody: string
  }[]
  ctaBlock: {
    title: string
    body: string
    enquiryCtaLabel: string
    referralCtaLabel: string
  }
}

const fallbackLanding: FallbackLanding = {
  hero: {
    headline: 'Creative support that feels human, not clinical.',
    subheadline:
      '7D is an NDIS-aligned collective delivering creative, community-led support for participants and their families.',
    bullets: [
      { text: 'Small group programmes with real-world outcomes' },
      { text: 'Experienced facilitators across creative disciplines' },
      { text: 'Clear pathways for families and referrers' },
    ],
    primaryCta: { label: 'Start an enquiry', href: '/enquiry' },
    secondaryCta: { label: 'Make a referral', href: '/referral' },
  },
  valueProps: [
    {
      title: 'Designed for trust',
      description: 'Transparent process, visible outcomes, and respect for family context.',
    },
    {
      title: 'Creative by nature',
      description: 'Arts-led practice that builds confidence, expression, and belonging.',
    },
    {
      title: 'NDIS-aligned',
      description: 'Supports mapped to participant goals without clinical overreach.',
    },
  ],
  capabilitiesIntro: {
    title: 'Capability-first support',
    description: 'We focus on strengths, then build a support pathway that holds.',
  },
  howItWorks: [
    { stepTitle: 'Listen', stepBody: 'Understand the participant, family, and supports.' },
    { stepTitle: 'Co-design', stepBody: 'Build a creative plan with clear outcomes.' },
    { stepTitle: 'Grow', stepBody: 'Deliver weekly programmes and review progress.' },
  ],
  ctaBlock: {
    title: 'Ready to start?',
    body: 'We respond within two business days with a clear next step.',
    enquiryCtaLabel: 'Enquire now',
    referralCtaLabel: 'Refer a participant',
  },
}

type FallbackSettings = {
  siteName: string
  primaryContactEmail: string
  primaryContactPhone: string
}

const fallbackSettings: FallbackSettings = {
  siteName: '7D',
  primaryContactEmail: 'hello@7d.placeholder',
  primaryContactPhone: '0400 000 000',
}

type NavigationLink = {
  label: string
  href: string
}

type FallbackNavigation = {
  headerLinks: NavigationLink[]
  footerLinks: NavigationLink[]
}

const fallbackNavigation: FallbackNavigation = {
  headerLinks: [
    { label: 'Approach', href: '#approach' },
    { label: 'Capabilities', href: '#capabilities' },
    { label: 'Safeguards', href: '#safeguards' },
  ],
  footerLinks: [
    { label: 'Policies', href: '#safeguards' },
    { label: 'Enquiry', href: '/enquiry' },
  ],
}

// Relationship fields can return either ids or populated docs depending on depth.
type RelationshipValue<T extends { id: number }> = T | number | null

// Narrows relationship values to populated objects only.
const asDoc = <T extends { id: number }>(value: RelationshipValue<T>) =>
  value && typeof value === 'object' ? value : null

const isDefined = <T,>(value: T | null): value is T => value !== null

/**
 * Marketing homepage.
 * Pulls editable content from Payload globals/relationships, with defensive fallbacks.
 */
export default async function Home() {
  let landingPage: LandingPage | null = null
  let siteSettings: SiteSetting | null = null
  let navigation: Navigation | null = null

  try {
    // Load all top-level page dependencies in parallel to reduce TTFB.
    const payload = await getPayload({ config })
    const [landing, settings, nav] = await Promise.all([
      payload.findGlobal({ slug: 'landing-page', depth: 2 }),
      payload.findGlobal({ slug: 'site-settings', depth: 1 }),
      payload.findGlobal({ slug: 'navigation', depth: 1 }),
    ])
    landingPage = landing
    siteSettings = settings
    navigation = nav
  } catch (error) {
    console.warn('[landing] Falling back to placeholder content.', error)
  }

  const hero = landingPage?.hero ?? fallbackLanding.hero
  const heroBullets =
    hero.bullets && hero.bullets.length > 0 ? hero.bullets : fallbackLanding.hero.bullets
  const valueProps =
    landingPage?.valueProps && landingPage.valueProps.length > 0
      ? landingPage.valueProps
      : fallbackLanding.valueProps
  const capabilitiesIntro = landingPage?.capabilitiesIntro ?? fallbackLanding.capabilitiesIntro
  const howItWorks =
    landingPage?.howItWorks && landingPage.howItWorks.length > 0
      ? landingPage.howItWorks
      : fallbackLanding.howItWorks
  const ctaBlock = landingPage?.ctaBlock ?? fallbackLanding.ctaBlock

  const featuredCapabilities = (landingPage?.featuredCapabilities ?? [])
    .map((entry) => asDoc<Capability>(entry))
    .filter(isDefined)
  const testimonials = (landingPage?.proof?.testimonials ?? [])
    .map((entry) => asDoc<Testimonial>(entry))
    .filter(isDefined)
  const outcomes = (landingPage?.proof?.outcomesSummary ?? [])
    .map((entry) => asDoc<OutcomeMetric>(entry))
    .filter(isDefined)
  const policies = (landingPage?.safeguardsTeaser?.policyLinks ?? [])
    .map((entry) => asDoc<Policy>(entry))
    .filter(isDefined)

  const headerLinks =
    navigation?.headerLinks && navigation.headerLinks.length > 0
      ? navigation.headerLinks
      : fallbackNavigation.headerLinks
  const footerLinks =
    navigation?.footerLinks && navigation.footerLinks.length > 0
      ? navigation.footerLinks
      : fallbackNavigation.footerLinks

  return (
    <main className="relative overflow-hidden">
      {/* Ambient background layers (decorative only). */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 right-[-10%] h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(208,100,59,0.35),transparent_70%)] blur-2xl" />
        <div className="absolute top-52 left-[-15%] h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(42,111,90,0.35),transparent_70%)] blur-2xl" />
        <div className="absolute bottom-[-10%] right-10 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(20,19,16,0.15),transparent_70%)] blur-2xl" />
      </div>

      {/* Primary site header and nav. */}
      <header className="flex items-center justify-between px-6 py-6 md:px-12">
        <div className="flex items-center gap-3 text-sm uppercase tracking-[0.2em] text-[var(--color-graphite)]">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-graphite)] text-base font-semibold">
            7D
          </span>
          <span>{siteSettings?.siteName ?? '7D'}</span>
        </div>
        <nav className="hidden items-center gap-6 text-sm font-medium text-[var(--color-graphite)] md:flex">
          {headerLinks.map((link) => (
            <Link key={link.href} href={link.href} className="transition hover:text-[var(--color-ember)]">
              {link.label}
            </Link>
          ))}
          <Link
            href="/admin"
            className="rounded-full border border-[var(--color-graphite)] px-4 py-2 text-xs uppercase tracking-[0.2em] transition hover:border-[var(--color-ember)] hover:text-[var(--color-ember)]"
          >
            Admin
          </Link>
        </nav>
      </header>

      {/* Hero + key conversion CTAs. */}
      <section className="mx-auto flex max-w-6xl flex-col gap-10 px-6 pb-20 pt-8 md:px-12 md:pt-16">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <p className="fade-up text-xs uppercase tracking-[0.3em] text-[var(--color-graphite)]">
              NDIS-aligned creative support
            </p>
            <h1 className="fade-up delay-1 font-display text-4xl leading-tight md:text-6xl">
              {hero?.headline ?? fallbackLanding.hero.headline}
            </h1>
            <p className="fade-up delay-2 mt-4 text-lg text-[var(--color-graphite)] md:text-xl">
              {hero?.subheadline ?? fallbackLanding.hero.subheadline}
            </p>
            <div className="fade-up delay-3 mt-8 flex flex-wrap gap-4">
              <Link
                href={hero?.primaryCta?.href ?? '/enquiry'}
                className="rounded-full bg-[var(--color-ink)] px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-paper)] shadow-lg transition hover:-translate-y-0.5 hover:bg-[var(--color-graphite)]"
              >
                {hero?.primaryCta?.label ?? 'Start an enquiry'}
              </Link>
              <Link
                href={hero?.secondaryCta?.href ?? '/referral'}
                className="rounded-full border border-[var(--color-ink)] px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-ink)] transition hover:-translate-y-0.5 hover:border-[var(--color-ember)] hover:text-[var(--color-ember)]"
              >
                {hero?.secondaryCta?.label ?? 'Make a referral'}
              </Link>
            </div>
          </div>

          <div className="floaty rounded-[32px] border border-[var(--color-cloud)] bg-white/70 p-6 shadow-[0_24px_60px_rgba(20,19,16,0.12)] backdrop-blur">
            <h2 className="font-display text-2xl">Families, carers, and coordinators first.</h2>
            <ul className="mt-4 space-y-3 text-sm text-[var(--color-graphite)]">
              {heroBullets.map((bullet, index) => (
                <li key={`${bullet?.text ?? bullet}-${index}`} className="flex gap-3">
                  <span className="mt-1 inline-block h-2 w-2 rounded-full bg-[var(--color-ember)]" />
                  <span>{bullet?.text ?? bullet}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-xs uppercase tracking-[0.3em] text-[var(--color-graphite)]">
              Response within 2 business days
            </p>
          </div>
        </div>
      </section>

      {/* Three high-level value propositions. */}
      <section id="approach" className="bg-[var(--color-cloud)]/60 py-16">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 md:grid-cols-3 md:px-12">
          {valueProps.map((item, index) => (
            <div key={`${item.title}-${index}`} className="rounded-3xl bg-white/80 p-6 shadow-sm">
              <h3 className="font-display text-xl">{item.title}</h3>
              <p className="mt-3 text-sm text-[var(--color-graphite)]">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Capability section driven by relationship data in LandingPage global. */}
      <section id="capabilities" className="mx-auto max-w-6xl px-6 py-20 md:px-12">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[var(--color-graphite)]">
              Capabilities
            </p>
            <h2 className="font-display text-3xl">{capabilitiesIntro?.title}</h2>
            <p className="mt-3 max-w-xl text-sm text-[var(--color-graphite)]">
              {capabilitiesIntro?.description}
            </p>
          </div>
          <Link
            href="/enquiry"
            className="rounded-full border border-[var(--color-graphite)] px-5 py-2 text-xs uppercase tracking-[0.2em] transition hover:border-[var(--color-ember)] hover:text-[var(--color-ember)]"
          >
            Build a plan
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {featuredCapabilities.length ? (
            featuredCapabilities.map((capability) => (
              <div key={capability.id} className="rounded-3xl border border-[var(--color-cloud)] bg-white/70 p-6">
                <h3 className="font-display text-xl">{capability.title}</h3>
                <p className="mt-3 text-sm text-[var(--color-graphite)]">{capability.summary}</p>
              </div>
            ))
          ) : (
            <div className="rounded-3xl border border-[var(--color-cloud)] bg-white/70 p-6 text-sm text-[var(--color-graphite)]">
              Add featured capabilities in Payload to populate this section.
            </div>
          )}
        </div>
      </section>

      {/* Fixed three-step process narrative. */}
      <section className="mx-auto max-w-6xl px-6 pb-20 md:px-12">
        <div className="grid gap-8 rounded-[40px] border border-[var(--color-cloud)] bg-[var(--color-ink)] px-8 py-10 text-[var(--color-paper)] md:grid-cols-3">
          {howItWorks.map((step, index) => (
            <div key={`${step.stepTitle}-${index}`}>
              <p className="text-xs uppercase tracking-[0.3em] text-[var(--color-paper)]/70">
                Step {index + 1}
              </p>
              <h3 className="mt-3 font-display text-xl">{step.stepTitle}</h3>
              <p className="mt-2 text-sm text-[var(--color-paper)]/80">{step.stepBody}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Social proof + measurable outcomes. */}
      <section className="mx-auto max-w-6xl px-6 pb-20 md:px-12">
        <div className="grid gap-8 md:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[32px] border border-[var(--color-cloud)] bg-white/80 p-8">
            <h2 className="font-display text-2xl">Proof, grounded in outcomes.</h2>
            <div className="mt-6 space-y-5">
              {testimonials.length ? (
                testimonials.map((testimonial) => (
                  <figure key={testimonial.id} className="rounded-2xl border border-[var(--color-cloud)] bg-white p-4">
                    <blockquote className="text-sm text-[var(--color-graphite)]">
                      “{testimonial.quote}”
                    </blockquote>
                    <figcaption className="mt-2 text-xs uppercase tracking-[0.2em] text-[var(--color-graphite)]">
                      {testimonial.attribution}
                    </figcaption>
                  </figure>
                ))
              ) : (
                <p className="text-sm text-[var(--color-graphite)]">
                  Add testimonials in Payload to highlight impact.
                </p>
              )}
            </div>
          </div>
          <div className="rounded-[32px] border border-[var(--color-cloud)] bg-[var(--color-cloud)]/70 p-8">
            <h3 className="font-display text-xl">Outcomes summary</h3>
            <div className="mt-4 space-y-4">
              {outcomes.length ? (
                outcomes.map((metric) => (
                  <div key={metric.id} className="rounded-2xl bg-white/80 p-4">
                    <p className="text-sm font-semibold">{metric.title}</p>
                    <p className="text-xs text-[var(--color-graphite)]">{metric.description}</p>
                    <p className="mt-2 text-xs uppercase tracking-[0.2em] text-[var(--color-graphite)]">
                      {metric.timeframe}
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-sm text-[var(--color-graphite)]">
                  Add outcome metrics in Payload to populate this list.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Safeguards teaser with linked policy references. */}
      <section id="safeguards" className="mx-auto max-w-6xl px-6 pb-24 md:px-12">
        <div className="rounded-[36px] border border-[var(--color-cloud)] bg-white/90 p-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="font-display text-2xl">
                {landingPage?.safeguardsTeaser?.title ?? 'Safeguards & policies'}
              </h2>
              <p className="mt-2 text-sm text-[var(--color-graphite)]">
                {landingPage?.safeguardsTeaser?.body ??
                  'Policies are visible and maintained to support participant wellbeing.'}
              </p>
            </div>
            <Link
              href="/admin"
              className="rounded-full border border-[var(--color-graphite)] px-5 py-2 text-xs uppercase tracking-[0.2em] transition hover:border-[var(--color-ember)] hover:text-[var(--color-ember)]"
            >
              Manage policies
            </Link>
          </div>
          <div className="mt-6 grid gap-3 md:grid-cols-3">
            {policies.length ? (
              policies.map((policy) => (
                <div key={policy.id} className="rounded-2xl border border-[var(--color-cloud)] bg-white p-4">
                  <p className="text-sm font-semibold">{policy.title}</p>
                  <p className="text-xs text-[var(--color-graphite)]">{policy.summary}</p>
                </div>
              ))
            ) : (
              <p className="text-sm text-[var(--color-graphite)]">
                Link key policies in Payload to surface them here.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Bottom CTA band for the two primary conversion routes. */}
      <section className="mx-auto max-w-6xl px-6 pb-24 md:px-12">
        <div className="grid gap-8 rounded-[42px] bg-[var(--color-ink)] px-10 py-12 text-[var(--color-paper)] md:grid-cols-[1.2fr_0.8fr]">
          <div>
            <h2 className="font-display text-3xl">{ctaBlock?.title}</h2>
            <p className="mt-3 text-sm text-[var(--color-paper)]/80">{ctaBlock?.body}</p>
          </div>
          <div className="flex flex-col gap-4">
            <Link
              href="/enquiry"
              className="rounded-full bg-[var(--color-paper)] px-6 py-3 text-center text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-ink)] transition hover:-translate-y-0.5"
            >
              {ctaBlock?.enquiryCtaLabel ?? 'Enquire now'}
            </Link>
            <Link
              href="/referral"
              className="rounded-full border border-[var(--color-paper)] px-6 py-3 text-center text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-paper)] transition hover:-translate-y-0.5"
            >
              {ctaBlock?.referralCtaLabel ?? 'Refer a participant'}
            </Link>
          </div>
        </div>
      </section>

      {/* Compact contact/footer links from Navigation + SiteSettings globals. */}
      <footer className="border-t border-[var(--color-cloud)] bg-white/60 px-6 py-10 md:px-12">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-lg">{siteSettings?.siteName ?? '7D'}</p>
            <p className="text-sm text-[var(--color-graphite)]">
              {siteSettings?.primaryContactEmail ?? fallbackSettings.primaryContactEmail}
            </p>
            <p className="text-sm text-[var(--color-graphite)]">
              {siteSettings?.primaryContactPhone ?? fallbackSettings.primaryContactPhone}
            </p>
          </div>
          <div className="flex flex-wrap gap-4 text-xs uppercase tracking-[0.2em] text-[var(--color-graphite)]">
            {footerLinks.map((link) => (
              <Link key={link.href} href={link.href} className="transition hover:text-[var(--color-ember)]">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </footer>
    </main>
  )
}
