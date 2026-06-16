# CMS Contract (Payload) — v1

Editors can change content, but cannot change layout structure.
Pages are composed of a fixed set of section components.

## Globals
1) SiteSettings
- siteName
- primaryContactEmail
- primaryContactPhone
- address (optional)
- socialLinks
- seoDefaults { titleTemplate, defaultDescription, defaultOgImage }

2) Navigation
- headerLinks[]
- footerLinks[]

3) LandingPage (home page)
- hero { headline, subheadline, bullets[], primaryCta { label, href }, secondaryCta { label, href }, media }
- valueProps[] { title, description, icon?, media? }
- capabilitiesIntro { title, description }
- featuredCapabilities[] (relationship to Capability)
- howItWorks[] { stepTitle, stepBody }
- proof
  - featuredPeople[] (relationship to Person)
  - featuredJourneys[] (relationship to Journey)
  - testimonials[] (relationship to Testimonial)
  - outcomesSummary[] (relationship to OutcomeMetric)
- safeguardsTeaser { title, body, policyLinks[] (relationship to Policy) }
- ctaBlock { title, body, enquiryCtaLabel, referralCtaLabel }

## Collections
1) Capability
- title
- summary
- tags[]
- media
- ndisMappingNotes (internal-only field; not shown publicly by default)

2) Person
- name
- roleTitle
- bio
- photo
- disciplines/tags[]

3) Journey (case study)
- isAnonymised (bool)
- displayName
- startingPoint
- whatWeDid
- outcomes
- relatedCapabilities[] (relationship)
- relatedPeople[] (relationship)
- mediaGallery[]

4) Testimonial
- authorType (carer | participant | professional)
- quote
- attribution (rules: never reveal private details)

5) OutcomeMetric
- title
- description
- timeframe
- measurementNote (keep non-clinical)

6) Policy
- title
- summary
- version
- effectiveDate
- attachment (pdf/file) OR rich text page
- publicUrlSlug

7) Enquiry (operational)
- name
- email
- phone (optional)
- message
- status (new | in_review | contacted | closed)
- createdAt
- notes (internal)

8) Referral (operational)
- referrerType (professional | family)
- referrerName
- referrerEmail
- consentConfirmed (required bool)
- participantName (optional)
- message
- status pipeline as above

## Access control (intent)
- Only admins can read Enquiry/Referral collections.
- Public can submit via controlled route handlers, not via open collection access.